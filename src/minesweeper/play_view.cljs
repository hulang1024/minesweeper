(ns minesweeper.play-view
  (:require-macros [cljss.core])
  (:require
    [clojure.string :as str]
    [cljss.core :as css :refer-macros [defstyles]]
    [minesweeper.game :as game]
    [minesweeper.random :as random]
    [reagent.core :as r]
    [reagent.dom.client :as rd]))

(defstyles play-view-class []
  {:flex-direction "column"
   :user-select "none"
   :image-rendering "pixelated"
   "select" {:padding "2px 4px"}})

(defstyles level-custom-class [visible?]
  {:display (if visible? "flex" "none")
   :align-items "center"})

(defstyles playfield-class []
  {:margin "1rem auto"
   :width "max-content"
   :background "#c0c0c0"
   :padding "0.2rem 1rem 1rem"
   :border "1px solid #bbb"})

(defstyles board-top-area-class []
  {:margin-top "1rem"
   :padding "4px"
   :border "4px inset #c0c0c0"
   :display "flex"
   :justify-content "space-between"
   :align-items "center"})

(defstyles counter-class []
  {:width "41px"
   :height "25px"
   :display "flex"
   :justify-content "space-evenly"
   :align-items "center"
   :background-image "url(assets/digit/bg.png)"
   :background-size "cover"
   :background-repeat "no-repeat"})

(defstyles counter-digit-class [d]
  {:width "11px"
   :height "21px"
   :background-image (str "url(assets/digit/d" d ".png)")
   :background-size "cover"
   :background-repeat "no-repeat"})
(defstyles custom-item-class []
  {:margin-right "1rem"
   "input" {:width "4rem"}
   ".label" {:padding-right "4px"}})

(defstyles button-class []
  {:padding "2px 4px" :min-width "4rem"})

(defstyles face-button-class [face-type]
  {:width "26px"
   :height "26px"
   :border 0
   :background-image (str "url(assets/face_" (name face-type) ".png)")
   :background-size "cover"
   :background-repeat "no-repeat"
   "&:active" {:background-image (str "url(assets/face_pressed.png)")}})

(defstyles board-container-class []
  {:margin-top "2px"
   :border "4px inset #c0c0c0"})

(defstyles board-class []
  {:border 0
   :border-collapse "collapse"
   :word-break "keep-all"
   :white-space "nowrap"})

(defstyles cell-class [sprite-name]
  {:width "var(--cell-size)"
   :height "var(--cell-size)"
   :display "inline-block"
   :border 0
   :background-image (str "url(assets/" sprite-name ".png)")
   :background-size "cover"
   :background-repeat "no-repeat"})

(defn- level->config [level custom]
  ({:1 [9 9 10]
    :2 [16 16 40]
    :3 [16 30 100]
    :custom [(:rows custom) (:cols custom) (:mine-number custom)]}
   level))

(defn- cell->sprite-name [{:keys [type state number]}]
  (case state
    :unknown "unknown"
    :flagged "flag"
    :exploded "exploded"
    :revealed (case type
                :number (str "number" number)
                :empty "empty"
                :mine "mine")
    "empty"))

(def app
  (r/atom {:game nil
           :level :2
           :custom {:rows 15 :cols 15 :mine-number 150}
           :cell-size 26
           :timer nil
           :timer-count 0}))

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

(defn- game->string [{:keys [board]}]
  (board->string board))

(add-watch
  app :watch
  (fn [_k _atom old-state new-state]
    (when (not= (:game old-state) (:game new-state))
      (tap> (game->string (:game new-state))))
    (when (not (:timer new-state))
      (js/clearInterval (:timer old-state)))))

(defn- add-timer-count! []
  (swap! app update :timer-count inc))

(defn- restart-game! []
  (let [{:keys [level custom]} @app
        [rows cols mn] (level->config level custom)
        seed (random/random-seed)]
    (swap! app assoc
           :game (game/make rows cols mn seed)
           :timer nil
           :timer-count 0)))

(defn- on-cell-click! [e pos]
  (.preventDefault e)
  (let [action-type ({0 :reveal 2 :flag} (.-button e))
        game-playing? (not= (get-in @app [:game :state]) :game-over)
        timer-started? (some? (:timer @app))
        timer (when (and game-playing? (not timer-started?))
                (js/setInterval add-timer-count! 1000))]
    (when (and game-playing? action-type)
      (swap! app
             (fn [state]
               (-> state
                   (cond-> timer
                     (assoc :timer timer :timer-count 0))
                   (update :game game/handle {:type action-type :pos pos}))))
      (when (= (get-in @app [:game :state]) :game-over)
        (swap! app assoc :timer nil)))))

(defn- on-apply-custom! [_e]
  (let [{{:keys [rows cols]} :custom} @app]
    (swap! app update-in [:custom :mine-number]
           #(min (max % 1) (* rows cols))))
  (restart-game!))

(defn- on-level-select-change! [e]
  (swap! app assoc :level (keyword (.. e -target -value)))
  (restart-game!))

(defn counter [count]
  [:div {:class (counter-class)}
   (let [digits (.padStart (str (min (max count 0) 999)) 3 "0")]
     (doall
       (map-indexed #(vector :div {:key %1 :class (counter-digit-class %2)}) digits)))])

(defn- timer-display [app]
  (r/with-let [tc (r/track #(:timer-count @app))]
    (counter @tc)))

(defn- level-select [level]
  [:select {:value level
            :on-change on-level-select-change!}
   [:option {:value :1} "初级"]
   [:option {:value :2} "中级"]
   [:option {:value :3} "高级"]
   [:option {:value :custom} "自定义"]])

(defn- custom-item [app label field-key]
  [:span {:class (custom-item-class)}
   [:span {:class "label"} label]
   [:input {:value (get-in @app [:custom field-key])
            :type "number"
            :min 1
            :on-change #(swap! app assoc-in [:custom field-key]
                               (js/parseInt (.. % -target -value)))}]])

(defn- level-custom [visible?]
  [:div {:class (level-custom-class visible?)}
   (custom-item app "宽度" :cols)
   (custom-item app "高度" :rows)
   (custom-item app "雷数" :mine-number)
   [:button {:class (button-class) :on-click on-apply-custom!} "刷新"]])

(defn- cell [cell pos pressed-pos highlight-pos]
  (r/with-let [hover? (r/track (fn [] (or (= pos @pressed-pos)
                                          (some #(= % pos) @highlight-pos))))]
    (tap> "render cell-view")
    [:td {:class [(cell-class (cell->sprite-name
                                (when-not (and (= (:state cell) :unknown) @hover?) cell)))]
          :on-mouse-down #(when (= (.-button %) 0)
                            (reset! pressed-pos pos)) 
          :on-mouse-enter #(when (and (> (.-buttons %) 0) (= (.-button %) 0))
                             (reset! pressed-pos pos))
          :on-click #(on-cell-click! % pos)
          :on-context-menu #(on-cell-click! % pos)}]))

(defn- board [app]
  (r/with-let [cell-size (r/track #(:cell-size @app))
               game (r/track #(:game @app))
               pressed-pos (r/atom nil)
               highlight-pos (r/track #(if (game/cell-is? (:board @game) @pressed-pos :number :revealed)
                                         (game/around-pos @game @pressed-pos)
                                         []))]
    (tap> "render board-view")
    (let [{:keys [rows cols board state]} @game]
      [:table {:class (board-class)
               :style {:pointer-events (when (= state :game-over) "none")
                       "--cell-size" (str @cell-size "px")}
               :on-mouse-up #(reset! pressed-pos nil)
               :on-mouse-leave #(reset! pressed-pos nil)}
       [:tbody
        (doall (for [r (range rows)]
                 [:tr {:key r}
                  (doall (for [c (range cols)
                               :let [v (get-in board [r c])]]
                           ^{:key [r c]} [cell v [r c] pressed-pos highlight-pos]))]))]])))

(defn- build [app]
  (r/with-let [state (r/track #(select-keys @app [:game :level]))]
    (let [{:keys [game level]} @state
          game-over? (= (:state game) :game-over)
          game-over-event (when game-over? (first (game/find-events game :game-over)))]
      [:div {:class (play-view-class)
             :on-context-menu #(.preventDefault %)}
       (level-select level)
       (level-custom (= level :custom))
       [:div {:class (playfield-class)}
        [:div {:class (board-top-area-class)}
         (counter (- (:mine-number game) (game/count-unflagged game)))
         [:button {:class (face-button-class (if game-over? (:cause game-over-event) :unpressed))
                   :on-click #(restart-game!)}]
         [timer-display app]]
        [:div {:class (board-container-class)}
         [board app]]]])))

(defonce ^:private root
  (delay (rd/create-root (.getElementById js/document "app"))))

(defn mount! []
  (restart-game!)
  (rd/render @root [build app]))
