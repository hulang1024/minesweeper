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

(defn- preload-assets []
  (let [images ["number1.png" "number2.png" "number3.png" "number4.png"
                "number5.png" "number6.png" "number7.png" "number8.png"
                "empty.png" "unknown.png" "mine.png" "flag.png" "exploded.png"
                "face_win.png" "face_lose.png" "face_pressed.png" "face_unpressed.png" 
                "digit/bg.png" "digit/d0.png" "digit/d1.png" "digit/d2.png" 
                "digit/d3.png" "digit/d4.png" "digit/d5.png" "digit/d6.png"
                "digit/d7.png" "digit/d8.png" "digit/d9.png"]]
    (doseq [path images
            :let [img (js/Image.)]]
      (set! (.-src img) (str "assets/" path)))))

(defn ^:async init []
  (when ^boolean goog/DEBUG
    (add-tap println))
  (load-global-styles)
  (preload-assets)
  (play-view/mount!))

(defn ^:async ^:dev/after-load reload []
  (tap> "reload")
  (css/remove-styles!)
  (load-global-styles)
  (play-view/mount!))
