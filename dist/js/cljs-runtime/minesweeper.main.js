goog.provide('minesweeper.main');
minesweeper.main.load_global_styles = (function minesweeper$main$load_global_styles(){
cljss.core.css("*","*{margin:0;padding:0;}",cljs.core.PersistentVector.EMPTY);

cljss.core.css("html","html{height:100vh;font-size:14px;}",cljs.core.PersistentVector.EMPTY);

cljss.core.css("body","body{align-items:center;color:#111111;overflow:hidden;width:100%;background:#fafafa;justify-content:center;display:flex;font-family:Helvetica Neue,Arial,sans-serif;height:100%;}",cljs.core.PersistentVector.EMPTY);

return cljss.core.css("#app","#app{width:100%;height:100%;display:flex;overflow:auto;justify-content:center;align-items:center;}",cljs.core.PersistentVector.EMPTY);
});
minesweeper.main.preload_assets = (function minesweeper$main$preload_assets(){
var images = new cljs.core.PersistentVector(null, 28, 5, cljs.core.PersistentVector.EMPTY_NODE, ["number1.png","number2.png","number3.png","number4.png","number5.png","number6.png","number7.png","number8.png","empty.png","unknown.png","mine.png","flag.png","exploded.png","face_win.png","face_lose.png","face_pressed.png","face_unpressed.png","digit/bg.png","digit/d0.png","digit/d1.png","digit/d2.png","digit/d3.png","digit/d4.png","digit/d5.png","digit/d6.png","digit/d7.png","digit/d8.png","digit/d9.png"], null);
var seq__39460 = cljs.core.seq(images);
var chunk__39462 = null;
var count__39463 = (0);
var i__39464 = (0);
while(true){
if((i__39464 < count__39463)){
var path = chunk__39462.cljs$core$IIndexed$_nth$arity$2(null,i__39464);
var img_39468 = (new Image());
(img_39468.src = (""+"assets/"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(path)));


var G__39469 = seq__39460;
var G__39470 = chunk__39462;
var G__39471 = count__39463;
var G__39472 = (i__39464 + (1));
seq__39460 = G__39469;
chunk__39462 = G__39470;
count__39463 = G__39471;
i__39464 = G__39472;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__39460);
if(temp__5825__auto__){
var seq__39460__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__39460__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__39460__$1);
var G__39473 = cljs.core.chunk_rest(seq__39460__$1);
var G__39474 = c__5694__auto__;
var G__39475 = cljs.core.count(c__5694__auto__);
var G__39476 = (0);
seq__39460 = G__39473;
chunk__39462 = G__39474;
count__39463 = G__39475;
i__39464 = G__39476;
continue;
} else {
var path = cljs.core.first(seq__39460__$1);
var img_39477 = (new Image());
(img_39477.src = (""+"assets/"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(path)));


var G__39484 = cljs.core.next(seq__39460__$1);
var G__39485 = null;
var G__39486 = (0);
var G__39487 = (0);
seq__39460 = G__39484;
chunk__39462 = G__39485;
count__39463 = G__39486;
i__39464 = G__39487;
continue;
}
} else {
return null;
}
}
break;
}
});
minesweeper.main.init = (async function minesweeper$main$init(){
if(goog.DEBUG){
cljs.core.add_tap(cljs.core.println);
} else {
}

minesweeper.main.load_global_styles();

minesweeper.main.preload_assets();

return minesweeper.play_view.mount_BANG_();
});
minesweeper.main.reload = (async function minesweeper$main$reload(){
cljs.core.tap_GT_("reload");

cljss.core.remove_styles_BANG_();

minesweeper.main.load_global_styles();

return minesweeper.play_view.mount_BANG_();
});

//# sourceMappingURL=minesweeper.main.js.map
