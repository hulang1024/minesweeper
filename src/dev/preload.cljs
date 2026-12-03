(ns dev.preload
  {:dev/always true}
  (:require [minesweeper.main]
            [malli.dev.cljs :as dev]))

(defn ^:dev/after-load reload! []
  (dev/start!))

(reload!)
