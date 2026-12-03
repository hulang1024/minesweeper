(ns minesweeper.styles
  (:require-macros [cljss.core])
  (:require [cljss.core :as css]))

(defn load-global []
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
            :background "#faf8ef"
            :font-family "Helvetica Neue,Arial,sans-serif"
            :color "#111111"}
     "#app" {:width "100%"
             :height "100%"
             :display "flex"
             :justify-content "center"
             :align-items "center"}}))
