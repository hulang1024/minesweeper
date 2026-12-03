(ns minesweeper.game
  (:require [clojure.string :as str]
            [minesweeper.random :as random]))

(def Pos [:tuple :int :int])

(def Action
  [:map
   [:type [:enum :flag :reveal]]
   [:pos Pos]])

(def CellState [:enum :unknown :flagged :revealed :exploded])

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

(def ^:private around-vec [[-1 -1] [-1 0] [-1 1] [0 1]
                           [1 1] [1 0] [1 -1] [0 -1]])

(defn- emit-event [game event]
  (update game :events conj event))

(defn- clear-events [game] (assoc game :events []))

(defn find-events [game event-type]
  (seq (filterv #(= (:type %) event-type) (:events game))))

(defn- board->string [board]
  (let [cell->str
        (fn [{:keys [type state] :as cell}]
          (str "("
                 (case type
                   :number (:number cell)
                   :empty " "
                   :mine "*")
                 (case state
                   :unknown "?"
                   :flagged "F"
                   :exploded "E"
                   :revealed " ")
                 ")"))]
    (->> (map #(->> (map cell->str %) (str/join " ")) board)
         (str/join "\n"))))

(defn ->string [{:keys [board]}]
  (board->string board))

(defn- valid-pos? [{:keys [rows cols]} [r c]]
  (and (<= 0 r (dec rows)) (<= 0 c (dec cols))))

(defn- cell-is? [board [r c] type]
  (= (:type (get-in board [r c])) type))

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
          (->> (map #(mapv + % center) around-vec)
               (filter #(valid-pos? game %))
               (reduce (fn [acc pos]
                         (+ acc (if (cell-is? board pos :mine) 1 0)))
                       0)))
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
                         (for [r (range rows) c (range cols)] [r c]))))]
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

(defn- all-mine-pos [{:keys [rows cols board]}]
  (->> (for [r (range rows) c (range cols)] [r c])
       (filterv #(cell-is? board % :mine))))

(defn- explode [game mine-pos]
  (-> (reduce (fn [game mine-pos]
                (update game :board update-in mine-pos assoc :state :revealed))
              game
              (all-mine-pos game))
      (change-cell mine-pos :exploded)
      (assoc :state :game-over)
      (emit-event {:type :game-over :cause :lose})))

(defn- expand-safe-zone [{:keys [board] :as game} orig-pos]
  (if (cell-is? board orig-pos :empty)
    (->> (map #(mapv + % orig-pos) around-vec)
         (filter #(valid-pos? game %))
         (reduce
           (fn [game pos]
             (let [cell (get-in board pos)]
               (if (and (not= (:type cell) :mine)
                        (= (:state cell) :unknown))
                 (-> (change-cell game pos :revealed)
                     (expand-safe-zone pos))
                 game)))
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

(defn- check-win [{:keys [board mine-number] :as game}]
  (let [flag-mine-cnt (->> (mapcat identity board)
                           (filter (fn [{:keys [type state]}]
                                     (and (= type :mine) (= state :flagged))))
                           (count))]
    (if (= flag-mine-cnt mine-number)
      (-> (assoc game :state :game-over)
          (emit-event {:type :game-over :cause :lose}))
      game)))

(defn make
  {:malli/schema [:=> [:cat :int :int :int some?] Game]}
  [board-rows board-cols mine-number seed]
  (-> {:state :ready
       :random (random/make-random seed)
       :rows board-rows
       :cols board-cols
       :mine-number mine-number
       :board (vec (repeat board-rows
                           (vec (repeat board-cols {:type :empty :state :unknown}))))
       :events []}))

(defn handle
  {:malli/schema [:=> [:cat Game Action] Game]}
  [game {act-type :type act-pos :pos}]
  (if (not= (:state game) :game-over)
    (case act-type
      :flag (-> (clear-events game)
                (try-flag act-pos)
                (check-win))
      :reveal (-> (cond-> game
                    (= (:state game) :ready) (-> (assoc :state :playing)
                                                 (init-board act-pos)))
                  (clear-events)
                  (try-reveal act-pos)))
    game))
