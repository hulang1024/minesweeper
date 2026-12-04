(ns minesweeper.play-view
  (:require-macros [cljss.core])
  (:require
    [cljss.core :as css :refer-macros [defstyles]]
    [minesweeper.game :as game]
    [minesweeper.random :as random]
    [reagent.core :as r]
    [reagent.dom.client :as rd]))

(defstyles play-view-class []
  {:flex-direction "column"
   :user-select "none"
   "select" {:padding "2px 4px"}
   "button" {:padding "2px 4px" :min-width "4rem"}})

(defstyles board-class []
  {:margin-top "1rem"
   :border 0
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
   :background-repeat "no-repeat"
   :image-rendering "pixelated"})

(defstyles custom-item-class []
  {:margin-right "1rem"
   "input" {:width "4rem"}
   ".label" {:padding-right "4px"}})

(defstyles game-over-class [visible?]
  {:font-size "2rem"
   :visibility (if visible? "visible" "hidden")})

(def app (r/atom {:game nil
                  :level :2
                  :custom {:rows 15 :cols 15 :mine-number 150}
                  :cell-size 26}))

(add-watch
  app :watch
  (fn [_k _atom _old-state new-state]
    (tap> (game/->string (:game new-state)))))

(defn- new-game! []
  (let [{:keys [level custom]} @app
        [rows cols mn] ({:1 [9 9 10]
                         :2 [16 16 40]
                         :3 [16 30 100]
                         :custom (let [{:keys [rows cols mine-number]} custom]
                                   [rows cols mine-number])}
                        level)
        seed (random/random-seed)]
    (tap> "new game!")
    (swap! app assoc :game (game/make rows cols mn seed))))

(defn- handle-cell-click [e pos]
  (.preventDefault e)
  (let [action-type (case (.-button e)
                      0 :reveal
                      2 :flag)]
    (tap> (str action-type " " pos))
    (js/console.time "handle")
    (swap! app update :game game/handle {:type action-type :pos pos})
    (js/console.timeEnd "handle")))

(defn cell-view [{:keys [type state] :as cell} pos pressed-pos]
  (r/with-let [hover? (r/track #(= pos @pressed-pos))]
    (tap> "render cell-view")
    (let [sprite-name (case state
                        :unknown "TileUnknown"
                        :flagged "TileFlag"
                        :exploded "TileExploded"
                        :revealed (case type
                                    :number (str "Tile" (:number cell))
                                    :empty "TileEmpty"
                                    :mine "TileMine"))]
      [:td {:class [(cell-class (if (and (= (:state cell) :unknown) @hover?)
                                  "TileEmpty"
                                  sprite-name))]
            :on-mouse-down #(when (= (.-button %) 0)
                              (reset! pressed-pos pos)) 
            :on-mouse-enter #(when (and (> (.-buttons %) 0) (= (.-button %) 0))
                               (reset! pressed-pos pos))
            :on-click #(handle-cell-click % pos)
            :on-context-menu #(handle-cell-click % pos)}])))

(defn board-view [{{:keys [rows cols board state]} :game
                   :keys [cell-size]}]
  (r/with-let [pressed-pos (r/atom nil)]
    (tap> "render board-view")
    [:table {:class (board-class)
             :style {:pointer-events (when (= state :game-over) "none")
                     "--cell-size" (str cell-size "px")}
             :on-mouse-up #(reset! pressed-pos nil)
             :on-mouse-leave #(reset! pressed-pos nil)}
     [:tbody
      (doall (for [r (range rows)]
               [:tr {:key r}
                (doall (for [c (range cols)]
                         ^{:key [r c]} [cell-view (get-in board [r c]) [r c] pressed-pos]))]))]]))

(defn- custom-item [app label field-key]
  [:span {:class (custom-item-class)}
   [:span {:class "label"} label]
   [:input {:value (get-in @app [:custom field-key])
            :type "number"
            :min 1
            :on-change #(swap! app assoc-in [:custom field-key]
                               (js/parseInt (.. % -target -value)))}]])

(defn build []
  (let [{:keys [level game] :as state} @app]
    [:div {:class (play-view-class)}
     [:select {:value level
               :on-change (fn [e]
                            (swap! app assoc :level (keyword (.. e -target -value)))
                            (new-game!))}
      [:option {:value :1} "初级"]
      [:option {:value :2} "中级"]
      [:option {:value :3} "高级"]
      [:option {:value :custom} "自定义"]]
     [:div {:style {:display (if (= level :custom) "block" "none")}}
      (custom-item app "宽度" :cols)
      (custom-item app "高度" :rows)
      (custom-item app "雷数" :mine-number)
      [:button {:on-click
                (fn [_]
                  (let [{{:keys [rows cols]} :custom} @app]
                    (swap! app update-in [:custom :mine-number]
                           #(min (max % 1) (* rows cols))))
                  (new-game!))} "刷新"]]
     [:button {:on-click #(new-game!)} "重来"]
     [board-view state]
     [:div {:class (game-over-class (= (:state game) :game-over))}
      "游戏结束！"]]))

(defonce ^:private root
  (delay (rd/create-root (.getElementById js/document "app"))))

(defn mount []
  (new-game!)
  (rd/render @root [build]))
