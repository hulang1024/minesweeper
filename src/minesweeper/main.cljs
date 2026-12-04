(ns minesweeper.main
  (:require-macros [cljss.core])
  (:require [cljss.core :as css]
            [minesweeper.play-view :as play-view]))

(defn load-global-styles []
  (css/inject-global
    {:* {:margin 0
         :padding 0}
     :html {:height "100vh"
            :font-size "14px"}
     :body {:width "100%"
            :height "100%"
            :display "flex"
            :justify-content "center"
            :align-items "center"
            :overflow "hidden"
            :background "#fafafa"
            :font-family "Helvetica Neue,Arial,sans-serif"
            :color "#111111"}
     "#app" {:width "100%"
             :height "100%"
             :display "flex"
             :overflow "auto"
             :justify-content "center"
             :align-items "center"}}))

(defn- load-assets []
  (let [images ["Tile1.png" "Tile2.png" "Tile3.png" "Tile4.png"
                "Tile5.png" "Tile6.png" "Tile7.png" "Tile8.png"
                "TileEmpty.png" "TileUnknown.png" "TileMine.png"
                "TileFlag.png" "TileExploded.png"]]
    (doseq [path images
            :let [img (js/Image.)]]
      (set! (.-src img) (str "./assets/" path)))))

(defn ^:async init []
  (when ^boolean goog/DEBUG
    (add-tap println))
  (load-global-styles)
  (load-assets)
  (play-view/mount))

(defn ^:async ^:dev/after-load reload []
  (tap> "reload")
  (css/remove-styles!)
  (load-global-styles)
  (play-view/mount))
