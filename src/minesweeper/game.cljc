(ns minesweeper.game
  (:require [minesweeper.random :as random]))

(def Pos [:tuple :int :int])

(def Action
  [:map
   [:type [:enum :flag :reveal]]
   [:pos Pos]])

(def CellState
  [:enum :unknown :flagged :revealed :exploded])

(def Cell
  [:map
   [:type [:enum :empty :mine :number]]
   [:number {:optional true} :int]
   [:state CellState]])

(defn- event-schema [type & fields]
  [type (into [:map [:type [:= type]]] fields)])

(def Event
  [:multi {:dispatch :type}
   (event-schema :game-over
                 [:cause [:enum :win :lose]])
   (event-schema :cell-changed
                 [:pos Pos]
                 [:state CellState])])

(def Game
  [:map
   [:state [:enum :ready :playing :game-over]]
   [:random some?]
   [:rows [:int {:min 1}]]
   [:cols [:int {:min 1}]]
   [:mine-number [:int {:min 1}]]
   [:board [:vector [:vector Cell]]]
   [:events [:vector Event]]])

(defn- emit-event [game event]
  (update game :events conj event))

(defn- clear-events [game] (assoc game :events []))

(defn find-events [game event-type]
  (seq (filterv #(= (:type %) event-type) (:events game))))

(defn- valid-pos? [{:keys [rows cols]} [r c]]
  (and (<= 0 r (dec rows)) (<= 0 c (dec cols))))

(defn cell-is? [board [r c] type & [state]]
  (let [cell (get-in board [r c])]
   (and (= (:type (get-in board [r c])) type)
        (or (not state) (= (:state cell) state)))))

(defn around-pos [game pos]
  (->> [[-1 -1] [-1 0] [-1 1] [0 1]
        [1 1] [1 0] [1 -1] [0 -1]]
       (map #(mapv + % pos))
       (filterv #(valid-pos? game %))))

(defn- all-pos [{:keys [rows cols]}]
  (for [r (range rows) c (range cols)] [r c]))

(defn- count-cell [{:keys [board] :as game} pred]
  (reduce (fn [acc pos]
            (+ acc (if (pred (get-in board pos)) 1 0)))
          0
          (all-pos game)))

(defn count-unflagged [game]
  (count-cell game #(= (:state %) :flagged)))

(defn- game-over [game cause]
  (-> (assoc game :state :game-over)
      (emit-event {:type :game-over :cause cause})))

(defn- init-board [{:keys [rows cols mine-number] :as game} safe-pos]
  (let [gen-mines
        (fn [game]
          (reduce (fn [{:keys [board random] :as game} _]
                    (let [[rn random] (random/next-int random)
                          mine-pos (loop [i (mod rn (* rows cols))]
                                     (let [pos [(quot i cols) (mod i cols)]]
                                       (if (or (= pos safe-pos)
                                               (cell-is? board pos :mine))
                                         (recur (inc i))
                                         pos)))]
                      (if (valid-pos? game mine-pos)
                        (assoc game
                               :random random
                               :board (assoc-in board mine-pos {:type :mine :state :unknown}))
                        game)))
                  game
                  (range mine-number)))
        count-around-mines
        (fn [board center]
          (reduce (fn [acc pos]
                    (+ acc (if (cell-is? board pos :mine) 1 0)))
                  0
                  (around-pos game center)))
        gen-numbers
        (fn [{:keys [board] :as game}]
          (assoc game :board
                 (reduce (fn [board pos]
                           (if (cell-is? board pos :mine)
                             board
                             (let [cnt (count-around-mines board pos)]
                               (if (zero? cnt)
                                 board
                                 (assoc-in board pos {:type :number :number cnt :state :unknown})))))
                         board
                         (all-pos game))))]
    (-> (gen-mines game)
        (gen-numbers))))

(defn- change-cell [game pos new-state]
  (-> (update game :board update-in pos assoc :state new-state)
      (emit-event {:type :cell-changed :pos pos :state new-state})))

(defn- try-flag [{:keys [board] :as game} pos]
  (let [s-old (:state (get-in board pos))
        s-new (case s-old
                :unknown :flagged
                :flagged :unknown
                s-old)]
    (if (= s-old s-new)
      game
      (change-cell game pos s-new))))

(defn- explode [{:keys [board] :as game} mine-pos]
  (-> (->> (all-pos game)
           (filterv #(cell-is? board % :mine))
           (reduce (fn [game mine-pos]
                     (update game :board update-in mine-pos assoc :state :revealed))
                   game))
      (change-cell mine-pos :exploded)
      (game-over :lose)))

(defn- expand-safe-zone [{:keys [board] :as game} orig-pos]
  (if (cell-is? board orig-pos :empty)
    (->> (around-pos game orig-pos)
         (map #(vector % (get-in board %)))
         (filter (fn [[_ c]] (and (not= (:type c) :mine) (= (:state c) :unknown))))
         (reduce
           (fn [game [pos _]]
             (-> (change-cell game pos :revealed)
                 (expand-safe-zone pos)))
           game))
    game))

(defn- try-reveal [{:keys [board] :as game} pos]
  (let [cell (get-in board pos)]
    (if (not= (:state cell) :unknown)
      game
      (case (:type cell)
        :empty (-> (change-cell game pos :revealed)
                   (expand-safe-zone pos))
        :number (change-cell game pos :revealed)
        :mine (explode game pos)
        game))))

(defn- check-win [{:keys [mine-number] :as game}]
  (let [flagged-mine-cnt (count-cell game
                                     #(and (= (:type %) :mine) (= (:state %) :flagged)))]
    (if (= flagged-mine-cnt mine-number)
      (game-over game :win)
      game)))

(defn make
  {:malli/schema [:=> [:cat :int :int :int some?] Game]}
  [rows cols mine-number seed]
  {:state :ready
   :random (random/make-random seed)
   :rows rows
   :cols cols
   :mine-number mine-number
   :board (vec (repeat rows (vec (repeat cols {:type :empty :state :unknown}))))
   :events []})

(defn handle
  {:malli/schema [:=> [:cat Game Action] Game]}
  [game action]
  (if (not= (:state game) :game-over)
    (case (:type action)
      :flag (-> (clear-events game)
                (try-flag (:pos action))
                (check-win))
      :reveal (-> (clear-events game)
                  (cond-> (= (:state game) :ready)
                    (-> (assoc :state :playing)
                        (init-board (:pos action))))
                  (try-reveal (:pos action))))
    game))
