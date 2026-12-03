(ns minesweeper.play-view
  (:require-macros [cljss.core])
  (:require
    [cljss.core :as css :refer-macros [defstyles]]
    [minesweeper.game :as game]
    [minesweeper.random :as random]
    [reagent.core :as r]
    [reagent.dom.client :as rd]))

(defstyles play-view-class []
  {:display "flex"
   :flex-direction "column"
   :user-select "none"})

(defstyles board-class []
  {:border 0
   :border-collapse "collapse"
   ".cell" {:width "24px"
            :height "24px"
            :border 0
            :background-size "contain"
            :background-repeat "no-repeat"
            :image-rendering "pixelated"}})

(def app (r/atom {:game nil}))

(add-watch
  app :watch
  (fn [_k _atom _old-state new-state]
    (tap> (game/->string (:game new-state)))))

(defn- new-game! []
  (let [[rows cols mn] ({1 [9 9 10] 3 [16 30 100]} 3)
        seed 10000 #_(random/random-seed)]
    (swap! app assoc :game (game/make rows cols mn seed))))

(defn- handle-cell-click [e pos]
  (.preventDefault e)
  (let [action-type (case (.-button e)
                      0 :reveal
                      2 :flag)]
    (tap> (str action-type " " pos))
    (swap! app update :game game/handle {:type action-type :pos pos})))

(defn cell [key {:keys [type state] :as cell} pos]
  (let [sprite-name (case state
                      :unknown "TileUnknown"
                      :flagged "TileFlag"
                      :exploded "TileExploded"
                      :revealed (case type
                                  :number (str "Tile" (:number cell))
                                  :empty "TileEmpty"
                                  :mine "TileMine"))]
    [:td {:key key
          :class "cell"
          :background (str "assets/" sprite-name ".png")
          :on-click #(handle-cell-click % pos)
          :onContextMenu #(handle-cell-click % pos)}]))

(defn board [{:keys [rows cols board] :as game}]
  [:table {:class (board-class)}
   [:tbody
    (for [r (range rows)]
      [:tr {:key r}
       (for [c (range cols)]
         (cell (* (inc r) c) (get-in board [r c]) [r c]))])]])

(defn build []
  (let [{:keys [game]} @app]
    [:div {:class (play-view-class)}
     [:button {:on-click #(new-game!)} "Restart"]
     (board game)]))

(defonce ^:private root
  (delay (rd/create-root (.getElementById js/document "app"))))

(defn mount []
  (new-game!)
  (rd/render @root [build]))
