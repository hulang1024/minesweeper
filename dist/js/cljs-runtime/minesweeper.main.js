goog.provide('minesweeper.main');
minesweeper.main.load_global_styles = (function minesweeper$main$load_global_styles(){
cljss.core.css("*","*{margin:0;padding:0;}",cljs.core.PersistentVector.EMPTY);

cljss.core.css("html","html{height:100vh;font-size:14px;}",cljs.core.PersistentVector.EMPTY);

cljss.core.css("body","body{align-items:center;color:#111111;overflow:hidden;width:100%;background:#faf8ef;justify-content:center;display:flex;font-family:Helvetica Neue,Arial,sans-serif;height:100%;}",cljs.core.PersistentVector.EMPTY);

return cljss.core.css("#app","#app{width:100%;height:100%;display:flex;justify-content:center;align-items:center;}",cljs.core.PersistentVector.EMPTY);
});
minesweeper.main.load_assets = (function minesweeper$main$load_assets(){
var images = new cljs.core.PersistentVector(null, 13, 5, cljs.core.PersistentVector.EMPTY_NODE, ["Tile1.png","Tile2.png","Tile3.png","Tile4.png","Tile5.png","Tile6.png","Tile7.png","Tile8.png","TileEmpty.png","TileUnknown.png","TileMine.png","TileFlag.png","TileExploded.png"], null);
var seq__55345 = cljs.core.seq(images);
var chunk__55347 = null;
var count__55348 = (0);
var i__55349 = (0);
while(true){
if((i__55349 < count__55348)){
var path = chunk__55347.cljs$core$IIndexed$_nth$arity$2(null,i__55349);
var img_55351 = (new Image());
(img_55351.src = (""+"./assets/"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(path)));


var G__55352 = seq__55345;
var G__55353 = chunk__55347;
var G__55354 = count__55348;
var G__55355 = (i__55349 + (1));
seq__55345 = G__55352;
chunk__55347 = G__55353;
count__55348 = G__55354;
i__55349 = G__55355;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__55345);
if(temp__5825__auto__){
var seq__55345__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__55345__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__55345__$1);
var G__55356 = cljs.core.chunk_rest(seq__55345__$1);
var G__55357 = c__5694__auto__;
var G__55358 = cljs.core.count(c__5694__auto__);
var G__55359 = (0);
seq__55345 = G__55356;
chunk__55347 = G__55357;
count__55348 = G__55358;
i__55349 = G__55359;
continue;
} else {
var path = cljs.core.first(seq__55345__$1);
var img_55360 = (new Image());
(img_55360.src = (""+"./assets/"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(path)));


var G__55361 = cljs.core.next(seq__55345__$1);
var G__55362 = null;
var G__55363 = (0);
var G__55364 = (0);
seq__55345 = G__55361;
chunk__55347 = G__55362;
count__55348 = G__55363;
i__55349 = G__55364;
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

minesweeper.main.load_assets();

return minesweeper.play_view.mount();
});
minesweeper.main.reload = (async function minesweeper$main$reload(){
cljs.core.tap_GT_("reload");

cljss.core.remove_styles_BANG_();

minesweeper.main.load_global_styles();

return minesweeper.play_view.mount();
});

//# sourceMappingURL=minesweeper.main.js.map
