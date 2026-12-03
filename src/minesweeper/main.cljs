(ns minesweeper.main
  (:require [cljss.core :as css]
            [minesweeper.play-view :as play-view]
            [minesweeper.styles :as styles]))

(defn ^:async init []
  (when ^boolean goog/DEBUG
    (add-tap println))
  (styles/load-global)
  (play-view/mount))

(defn ^:async ^:dev/after-load reload []
  (tap> "reload")
  (css/remove-styles!)
  (styles/load-global)
  (play-view/mount))
