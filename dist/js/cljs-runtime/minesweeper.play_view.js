goog.provide('minesweeper.play_view');
minesweeper.play_view.play_view_class = (function minesweeper$play_view$play_view_class(){
return cljss.core.css("minesweeper_play-view__play-view-class",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [".minesweeper_play-view__play-view-class{flex-direction:column;user-select:none;image-rendering:pixelated;}",".minesweeper_play-view__play-view-class select{padding:2px 4px;}"], null),cljs.core.PersistentVector.EMPTY);
});
minesweeper.play_view.level_custom_class = (function minesweeper$play_view$level_custom_class(visible_QMARK_){
return cljss.core.css("minesweeper_play-view__level-custom-class",new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [".minesweeper_play-view__level-custom-class{align-items:center;display:var(--var-minesweeper_play-view__level-custom-class-0);}"], null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["--var-minesweeper_play-view__level-custom-class-0",(cljs.core.truth_(visible_QMARK_)?"flex":"none")], null)], null));
});
minesweeper.play_view.playfield_class = (function minesweeper$play_view$playfield_class(){
return cljss.core.css("minesweeper_play-view__playfield-class",new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [".minesweeper_play-view__playfield-class{margin-top:1rem;background:#c0c0c0;padding:0.2rem 1rem 1rem;border:1px solid #bbb;}"], null),cljs.core.PersistentVector.EMPTY);
});
minesweeper.play_view.board_top_area_class = (function minesweeper$play_view$board_top_area_class(){
return cljss.core.css("minesweeper_play-view__board-top-area-class",new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [".minesweeper_play-view__board-top-area-class{margin-top:1rem;padding:4px;border:4px inset #c0c0c0;display:flex;justify-content:space-between;align-items:center;}"], null),cljs.core.PersistentVector.EMPTY);
});
minesweeper.play_view.counter_class = (function minesweeper$play_view$counter_class(){
return cljss.core.css("minesweeper_play-view__counter-class",new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [".minesweeper_play-view__counter-class{width:41px;height:25px;display:flex;justify-content:space-evenly;align-items:center;background-image:url(assets/digit/bg.png);background-size:cover;background-repeat:no-repeat;}"], null),cljs.core.PersistentVector.EMPTY);
});
minesweeper.play_view.counter_digit_class = (function minesweeper$play_view$counter_digit_class(d){
return cljss.core.css("minesweeper_play-view__counter-digit-class",new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [".minesweeper_play-view__counter-digit-class{width:11px;height:21px;background-size:cover;background-repeat:no-repeat;background-image:var(--var-minesweeper_play-view__counter-digit-class-0);}"], null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["--var-minesweeper_play-view__counter-digit-class-0",(""+"url(assets/digit/d"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(d)+".png)")], null)], null));
});
minesweeper.play_view.custom_item_class = (function minesweeper$play_view$custom_item_class(){
return cljss.core.css("minesweeper_play-view__custom-item-class",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [".minesweeper_play-view__custom-item-class{margin-right:1rem;}",".minesweeper_play-view__custom-item-class input{width:4rem;}",".minesweeper_play-view__custom-item-class .label{padding-right:4px;}"], null),cljs.core.PersistentVector.EMPTY);
});
minesweeper.play_view.button_class = (function minesweeper$play_view$button_class(){
return cljss.core.css("minesweeper_play-view__button-class",new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [".minesweeper_play-view__button-class{padding:2px 4px;min-width:4rem;}"], null),cljs.core.PersistentVector.EMPTY);
});
minesweeper.play_view.face_button_class = (function minesweeper$play_view$face_button_class(face_type){
return cljss.core.css("minesweeper_play-view__face-button-class",new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [".minesweeper_play-view__face-button-class{width:26px;height:26px;border:0;background-size:cover;background-repeat:no-repeat;background-image:var(--var-minesweeper_play-view__face-button-class-0);}",".minesweeper_play-view__face-button-class:active{background-image:var(--var-minesweeper_play-view__face-button-class-1);}"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["--var-minesweeper_play-view__face-button-class-0",(""+"url(assets/face_"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.name(face_type))+".png)")], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["--var-minesweeper_play-view__face-button-class-1",(""+"url(assets/face_pressed.png)")], null)], null));
});
minesweeper.play_view.board_container_class = (function minesweeper$play_view$board_container_class(){
return cljss.core.css("minesweeper_play-view__board-container-class",new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [".minesweeper_play-view__board-container-class{margin-top:2px;border:4px inset #c0c0c0;}"], null),cljs.core.PersistentVector.EMPTY);
});
minesweeper.play_view.board_class = (function minesweeper$play_view$board_class(){
return cljss.core.css("minesweeper_play-view__board-class",new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [".minesweeper_play-view__board-class{border:0;border-collapse:collapse;word-break:keep-all;white-space:nowrap;}"], null),cljs.core.PersistentVector.EMPTY);
});
minesweeper.play_view.cell_class = (function minesweeper$play_view$cell_class(sprite_name){
return cljss.core.css("minesweeper_play-view__cell-class",new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [".minesweeper_play-view__cell-class{width:var(--cell-size);height:var(--cell-size);display:inline-block;border:0;background-size:cover;background-repeat:no-repeat;background-image:var(--var-minesweeper_play-view__cell-class-0);}"], null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["--var-minesweeper_play-view__cell-class-0",(""+"url(assets/"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sprite_name)+".png)")], null)], null));
});
minesweeper.play_view.level__GT_config = (function minesweeper$play_view$level__GT_config(level,custom){
var fexpr__39399 = new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"1","1",-521621649),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [(9),(9),(10)], null),new cljs.core.Keyword(null,"2","2",-1645882217),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [(16),(16),(40)], null),new cljs.core.Keyword(null,"3","3",2097825370),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [(16),(30),(100)], null),new cljs.core.Keyword(null,"custom","custom",340151948),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"rows","rows",850049680).cljs$core$IFn$_invoke$arity$1(custom),new cljs.core.Keyword(null,"cols","cols",-1914801295).cljs$core$IFn$_invoke$arity$1(custom),new cljs.core.Keyword(null,"mine-number","mine-number",-546520377).cljs$core$IFn$_invoke$arity$1(custom)], null)], null);
return (fexpr__39399.cljs$core$IFn$_invoke$arity$1 ? fexpr__39399.cljs$core$IFn$_invoke$arity$1(level) : fexpr__39399.call(null,level));
});
minesweeper.play_view.cell__GT_sprite_name = (function minesweeper$play_view$cell__GT_sprite_name(p__39401){
var map__39402 = p__39401;
var map__39402__$1 = cljs.core.__destructure_map(map__39402);
var type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39402__$1,new cljs.core.Keyword(null,"type","type",1174270348));
var state = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39402__$1,new cljs.core.Keyword(null,"state","state",-1988618099));
var number = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39402__$1,new cljs.core.Keyword(null,"number","number",1570378438));
var G__39404 = state;
var G__39404__$1 = (((G__39404 instanceof cljs.core.Keyword))?G__39404.fqn:null);
switch (G__39404__$1) {
case "unknown":
return "unknown";

break;
case "flagged":
return "flag";

break;
case "exploded":
return "exploded";

break;
case "revealed":
var G__39405 = type;
var G__39405__$1 = (((G__39405 instanceof cljs.core.Keyword))?G__39405.fqn:null);
switch (G__39405__$1) {
case "number":
return (""+"number"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(number));

break;
case "empty":
return "empty";

break;
case "mine":
return "mine";

break;
default:
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__39405__$1))));

}

break;
default:
return "empty";

}
});
minesweeper.play_view.app = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"game","game",-441523833),null,new cljs.core.Keyword(null,"level","level",1290497552),new cljs.core.Keyword(null,"2","2",-1645882217),new cljs.core.Keyword(null,"custom","custom",340151948),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"rows","rows",850049680),(15),new cljs.core.Keyword(null,"cols","cols",-1914801295),(15),new cljs.core.Keyword(null,"mine-number","mine-number",-546520377),(150)], null),new cljs.core.Keyword(null,"cell-size","cell-size",-1745492287),(26),new cljs.core.Keyword(null,"timer","timer",-1266967739),null,new cljs.core.Keyword(null,"timer-count","timer-count",490153208),(0)], null));
minesweeper.play_view.board__GT_string = (function minesweeper$play_view$board__GT_string(board){
var cell__GT_str = (function (p__39407){
var map__39408 = p__39407;
var map__39408__$1 = cljs.core.__destructure_map(map__39408);
var cell = map__39408__$1;
var type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39408__$1,new cljs.core.Keyword(null,"type","type",1174270348));
var state = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39408__$1,new cljs.core.Keyword(null,"state","state",-1988618099));
return (""+"("+cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var G__39409 = type;
var G__39409__$1 = (((G__39409 instanceof cljs.core.Keyword))?G__39409.fqn:null);
switch (G__39409__$1) {
case "number":
return new cljs.core.Keyword(null,"number","number",1570378438).cljs$core$IFn$_invoke$arity$1(cell);

break;
case "empty":
return " ";

break;
case "mine":
return "*";

break;
default:
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__39409__$1))));

}
})())+cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var G__39410 = state;
var G__39410__$1 = (((G__39410 instanceof cljs.core.Keyword))?G__39410.fqn:null);
switch (G__39410__$1) {
case "unknown":
return "?";

break;
case "flagged":
return "F";

break;
case "exploded":
return "E";

break;
case "revealed":
return " ";

break;
default:
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__39410__$1))));

}
})())+")");
});
return clojure.string.join.cljs$core$IFn$_invoke$arity$2("\n",cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__39406_SHARP_){
return clojure.string.join.cljs$core$IFn$_invoke$arity$2(" ",cljs.core.map.cljs$core$IFn$_invoke$arity$2(cell__GT_str,p1__39406_SHARP_));
}),board));
});
minesweeper.play_view.game__GT_string = (function minesweeper$play_view$game__GT_string(p__39411){
var map__39412 = p__39411;
var map__39412__$1 = cljs.core.__destructure_map(map__39412);
var board = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39412__$1,new cljs.core.Keyword(null,"board","board",-1907017633));
return minesweeper.play_view.board__GT_string(board);
});
cljs.core.add_watch(minesweeper.play_view.app,new cljs.core.Keyword(null,"watch","watch",380988277),(function (_k,_atom,old_state,new_state){
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"game","game",-441523833).cljs$core$IFn$_invoke$arity$1(old_state),new cljs.core.Keyword(null,"game","game",-441523833).cljs$core$IFn$_invoke$arity$1(new_state))){
cljs.core.tap_GT_(minesweeper.play_view.game__GT_string(new cljs.core.Keyword(null,"game","game",-441523833).cljs$core$IFn$_invoke$arity$1(new_state)));
} else {
}

if(cljs.core.not(new cljs.core.Keyword(null,"timer","timer",-1266967739).cljs$core$IFn$_invoke$arity$1(new_state))){
return clearInterval(new cljs.core.Keyword(null,"timer","timer",-1266967739).cljs$core$IFn$_invoke$arity$1(old_state));
} else {
return null;
}
}));
minesweeper.play_view.add_timer_count_BANG_ = (function minesweeper$play_view$add_timer_count_BANG_(){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(minesweeper.play_view.app,cljs.core.update,new cljs.core.Keyword(null,"timer-count","timer-count",490153208),cljs.core.inc);
});
minesweeper.play_view.restart_game_BANG_ = (function minesweeper$play_view$restart_game_BANG_(){
var map__39413 = cljs.core.deref(minesweeper.play_view.app);
var map__39413__$1 = cljs.core.__destructure_map(map__39413);
var level = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39413__$1,new cljs.core.Keyword(null,"level","level",1290497552));
var custom = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39413__$1,new cljs.core.Keyword(null,"custom","custom",340151948));
var vec__39414 = minesweeper.play_view.level__GT_config(level,custom);
var rows = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39414,(0),null);
var cols = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39414,(1),null);
var mn = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39414,(2),null);
var seed = minesweeper.random.random_seed();
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(minesweeper.play_view.app,cljs.core.assoc,new cljs.core.Keyword(null,"game","game",-441523833),minesweeper.game.make(rows,cols,mn,seed),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"timer","timer",-1266967739),null,new cljs.core.Keyword(null,"timer-count","timer-count",490153208),(0)], 0));
});
minesweeper.play_view.on_cell_click_BANG_ = (function minesweeper$play_view$on_cell_click_BANG_(e,pos){
e.preventDefault();

var action_type = (function (){var G__39418 = e.button;
var fexpr__39417 = new cljs.core.PersistentArrayMap(null, 2, [(0),new cljs.core.Keyword(null,"reveal","reveal",-131374202),(2),new cljs.core.Keyword(null,"flag","flag",1088647881)], null);
return (fexpr__39417.cljs$core$IFn$_invoke$arity$1 ? fexpr__39417.cljs$core$IFn$_invoke$arity$1(G__39418) : fexpr__39417.call(null,G__39418));
})();
var game_playing_QMARK_ = cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(minesweeper.play_view.app),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"game","game",-441523833),new cljs.core.Keyword(null,"state","state",-1988618099)], null)),new cljs.core.Keyword(null,"game-over","game-over",-607322695));
var timer_started_QMARK_ = (!((new cljs.core.Keyword(null,"timer","timer",-1266967739).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(minesweeper.play_view.app)) == null)));
var timer = ((((game_playing_QMARK_) && ((!(timer_started_QMARK_)))))?setInterval(minesweeper.play_view.add_timer_count_BANG_,(1000)):null);
if(cljs.core.truth_((function (){var and__5160__auto__ = game_playing_QMARK_;
if(and__5160__auto__){
return action_type;
} else {
return and__5160__auto__;
}
})())){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(minesweeper.play_view.app,(function (state){
return cljs.core.update.cljs$core$IFn$_invoke$arity$4((function (){var G__39419 = state;
if(cljs.core.truth_(timer)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(G__39419,new cljs.core.Keyword(null,"timer","timer",-1266967739),timer,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"timer-count","timer-count",490153208),(0)], 0));
} else {
return G__39419;
}
})(),new cljs.core.Keyword(null,"game","game",-441523833),minesweeper.game.handle,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"type","type",1174270348),action_type,new cljs.core.Keyword(null,"pos","pos",-864607220),pos], null));
}));

if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(minesweeper.play_view.app),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"game","game",-441523833),new cljs.core.Keyword(null,"state","state",-1988618099)], null)),new cljs.core.Keyword(null,"game-over","game-over",-607322695))){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(minesweeper.play_view.app,cljs.core.assoc,new cljs.core.Keyword(null,"timer","timer",-1266967739),null);
} else {
return null;
}
} else {
return null;
}
});
minesweeper.play_view.on_apply_custom_BANG_ = (function minesweeper$play_view$on_apply_custom_BANG_(_e){
var map__39421_39478 = cljs.core.deref(minesweeper.play_view.app);
var map__39421_39479__$1 = cljs.core.__destructure_map(map__39421_39478);
var map__39422_39480 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39421_39479__$1,new cljs.core.Keyword(null,"custom","custom",340151948));
var map__39422_39481__$1 = cljs.core.__destructure_map(map__39422_39480);
var rows_39482 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39422_39481__$1,new cljs.core.Keyword(null,"rows","rows",850049680));
var cols_39483 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39422_39481__$1,new cljs.core.Keyword(null,"cols","cols",-1914801295));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(minesweeper.play_view.app,cljs.core.update_in,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"custom","custom",340151948),new cljs.core.Keyword(null,"mine-number","mine-number",-546520377)], null),(function (p1__39420_SHARP_){
return cljs.core.min.cljs$core$IFn$_invoke$arity$2(cljs.core.max.cljs$core$IFn$_invoke$arity$2(p1__39420_SHARP_,(1)),(rows_39482 * cols_39483));
}));

return minesweeper.play_view.restart_game_BANG_();
});
minesweeper.play_view.on_level_select_change_BANG_ = (function minesweeper$play_view$on_level_select_change_BANG_(e){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(minesweeper.play_view.app,cljs.core.assoc,new cljs.core.Keyword(null,"level","level",1290497552),cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(e.target.value));

return minesweeper.play_view.restart_game_BANG_();
});
minesweeper.play_view.counter = (function minesweeper$play_view$counter(count){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),minesweeper.play_view.counter_class()], null),(function (){var digits = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.min.cljs$core$IFn$_invoke$arity$2(cljs.core.max.cljs$core$IFn$_invoke$arity$2(count,(0)),(999)))).padStart((3),"0");
return cljs.core.doall.cljs$core$IFn$_invoke$arity$1(cljs.core.map_indexed.cljs$core$IFn$_invoke$arity$2((function (p1__39423_SHARP_,p2__39424_SHARP_){
return (new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"key","key",-1516042587),p1__39423_SHARP_,new cljs.core.Keyword(null,"class","class",-2030961996),minesweeper.play_view.counter_digit_class(p2__39424_SHARP_)], null)],null));
}),digits));
})()], null);
});
minesweeper.play_view.timer_display = (function minesweeper$play_view$timer_display(app){
var with_let39425 = reagent.ratom.with_let_values(new cljs.core.Keyword(null,"with-let39425","with-let39425",748092755));
var temp__5829__auto___39488 = reagent.ratom._STAR_ratom_context_STAR_;
if((temp__5829__auto___39488 == null)){
} else {
var c__26916__auto___39489 = temp__5829__auto___39488;
if((with_let39425.generation === c__26916__auto___39489.ratomGeneration)){
if(reagent.debug.has_console){
((reagent.debug.tracking)?reagent.debug.track_console:console).error((""+"Warning: The same with-let is being used more "+"than once in the same reactive context."));
} else {
}
} else {
}

(with_let39425.generation = c__26916__auto___39489.ratomGeneration);
}

var init39426 = (with_let39425.length === (0));
var tc = ((((init39426) || (cljs.core.not(with_let39425.hasOwnProperty((0))))))?(with_let39425[(0)] = reagent.core.track((function (){
return new cljs.core.Keyword(null,"timer-count","timer-count",490153208).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(app));
}))):(with_let39425[(0)]));
var res39427 = minesweeper.play_view.counter(cljs.core.deref(tc));
return res39427;
});
minesweeper.play_view.level_select = (function minesweeper$play_view$level_select(level){
return new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"select","select",1147833503),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"value","value",305978217),level,new cljs.core.Keyword(null,"on-change","on-change",-732046149),minesweeper.play_view.on_level_select_change_BANG_], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"option","option",65132272),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"value","value",305978217),new cljs.core.Keyword(null,"1","1",-521621649)], null),"\u521D\u7EA7"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"option","option",65132272),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"value","value",305978217),new cljs.core.Keyword(null,"2","2",-1645882217)], null),"\u4E2D\u7EA7"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"option","option",65132272),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"value","value",305978217),new cljs.core.Keyword(null,"3","3",2097825370)], null),"\u9AD8\u7EA7"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"option","option",65132272),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"value","value",305978217),new cljs.core.Keyword(null,"custom","custom",340151948)], null),"\u81EA\u5B9A\u4E49"], null)], null);
});
minesweeper.play_view.custom_item = (function minesweeper$play_view$custom_item(app,label,field_key){
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),minesweeper.play_view.custom_item_class()], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"label"], null),label], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"input","input",556931961),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"value","value",305978217),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(app),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"custom","custom",340151948),field_key], null)),new cljs.core.Keyword(null,"type","type",1174270348),"number",new cljs.core.Keyword(null,"min","min",444991522),(1),new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (p1__39428_SHARP_){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(app,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"custom","custom",340151948),field_key], null),parseInt(p1__39428_SHARP_.target.value));
})], null)], null)], null);
});
minesweeper.play_view.level_custom = (function minesweeper$play_view$level_custom(visible_QMARK_){
return new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),minesweeper.play_view.level_custom_class(visible_QMARK_)], null),minesweeper.play_view.custom_item(minesweeper.play_view.app,"\u5BBD\u5EA6",new cljs.core.Keyword(null,"cols","cols",-1914801295)),minesweeper.play_view.custom_item(minesweeper.play_view.app,"\u9AD8\u5EA6",new cljs.core.Keyword(null,"rows","rows",850049680)),minesweeper.play_view.custom_item(minesweeper.play_view.app,"\u96F7\u6570",new cljs.core.Keyword(null,"mine-number","mine-number",-546520377)),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"class","class",-2030961996),minesweeper.play_view.button_class(),new cljs.core.Keyword(null,"on-click","on-click",1632826543),minesweeper.play_view.on_apply_custom_BANG_], null),"\u5237\u65B0"], null)], null);
});
minesweeper.play_view.cell = (function minesweeper$play_view$cell(cell,pos,pressed_pos,highlight_pos){
var with_let39434 = reagent.ratom.with_let_values(new cljs.core.Keyword(null,"with-let39434","with-let39434",785180544));
var temp__5829__auto___39490 = reagent.ratom._STAR_ratom_context_STAR_;
if((temp__5829__auto___39490 == null)){
} else {
var c__26916__auto___39491 = temp__5829__auto___39490;
if((with_let39434.generation === c__26916__auto___39491.ratomGeneration)){
if(reagent.debug.has_console){
((reagent.debug.tracking)?reagent.debug.track_console:console).error((""+"Warning: The same with-let is being used more "+"than once in the same reactive context."));
} else {
}
} else {
}

(with_let39434.generation = c__26916__auto___39491.ratomGeneration);
}

var init39435 = (with_let39434.length === (0));
var hover_QMARK_ = ((((init39435) || (cljs.core.not(with_let39434.hasOwnProperty((0))))))?(with_let39434[(0)] = reagent.core.track((function (){
var or__5162__auto__ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(pos,cljs.core.deref(pressed_pos));
if(or__5162__auto__){
return or__5162__auto__;
} else {
return cljs.core.some((function (p1__39429_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(p1__39429_SHARP_,pos);
}),cljs.core.deref(highlight_pos));
}
}))):(with_let39434[(0)]));
var res39436 = (function (){
cljs.core.tap_GT_("render cell-view");

return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"td","td",1479933353),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"class","class",-2030961996),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [minesweeper.play_view.cell_class(minesweeper.play_view.cell__GT_sprite_name((cljs.core.truth_((function (){var and__5160__auto__ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"state","state",-1988618099).cljs$core$IFn$_invoke$arity$1(cell),new cljs.core.Keyword(null,"unknown","unknown",-935977881));
if(and__5160__auto__){
return cljs.core.deref(hover_QMARK_);
} else {
return and__5160__auto__;
}
})())?null:cell)))], null),new cljs.core.Keyword(null,"on-mouse-down","on-mouse-down",1147755470),(function (p1__39430_SHARP_){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(p1__39430_SHARP_.button,(0))){
return cljs.core.reset_BANG_(pressed_pos,pos);
} else {
return null;
}
}),new cljs.core.Keyword(null,"on-mouse-enter","on-mouse-enter",-1664921661),(function (p1__39431_SHARP_){
if((((p1__39431_SHARP_.buttons > (0))) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(p1__39431_SHARP_.button,(0))))){
return cljs.core.reset_BANG_(pressed_pos,pos);
} else {
return null;
}
}),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (p1__39432_SHARP_){
return minesweeper.play_view.on_cell_click_BANG_(p1__39432_SHARP_,pos);
}),new cljs.core.Keyword(null,"on-context-menu","on-context-menu",-1330744340),(function (p1__39433_SHARP_){
return minesweeper.play_view.on_cell_click_BANG_(p1__39433_SHARP_,pos);
})], null)], null);
})()
;
return res39436;
});
minesweeper.play_view.board = (function minesweeper$play_view$board(app){
var with_let39437 = reagent.ratom.with_let_values(new cljs.core.Keyword(null,"with-let39437","with-let39437",-1561452580));
var temp__5829__auto___39492 = reagent.ratom._STAR_ratom_context_STAR_;
if((temp__5829__auto___39492 == null)){
} else {
var c__26916__auto___39493 = temp__5829__auto___39492;
if((with_let39437.generation === c__26916__auto___39493.ratomGeneration)){
if(reagent.debug.has_console){
((reagent.debug.tracking)?reagent.debug.track_console:console).error((""+"Warning: The same with-let is being used more "+"than once in the same reactive context."));
} else {
}
} else {
}

(with_let39437.generation = c__26916__auto___39493.ratomGeneration);
}

var init39438 = (with_let39437.length === (0));
var cell_size = ((((init39438) || (cljs.core.not(with_let39437.hasOwnProperty((0))))))?(with_let39437[(0)] = reagent.core.track((function (){
return new cljs.core.Keyword(null,"cell-size","cell-size",-1745492287).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(app));
}))):(with_let39437[(0)]));
var game = ((((init39438) || (cljs.core.not(with_let39437.hasOwnProperty((1))))))?(with_let39437[(1)] = reagent.core.track((function (){
return new cljs.core.Keyword(null,"game","game",-441523833).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(app));
}))):(with_let39437[(1)]));
var pressed_pos = ((((init39438) || (cljs.core.not(with_let39437.hasOwnProperty((2))))))?(with_let39437[(2)] = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(null)):(with_let39437[(2)]));
var highlight_pos = ((((init39438) || (cljs.core.not(with_let39437.hasOwnProperty((3))))))?(with_let39437[(3)] = reagent.core.track((function (){
if(minesweeper.game.cell_is_QMARK_.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"board","board",-1907017633).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(game)),cljs.core.deref(pressed_pos),new cljs.core.Keyword(null,"number","number",1570378438),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"revealed","revealed",-1090849585)], 0))){
return minesweeper.game.around_pos(cljs.core.deref(game),cljs.core.deref(pressed_pos));
} else {
return cljs.core.PersistentVector.EMPTY;
}
}))):(with_let39437[(3)]));
var res39439 = (function (){
cljs.core.tap_GT_("render board-view");

var map__39440 = cljs.core.deref(game);
var map__39440__$1 = cljs.core.__destructure_map(map__39440);
var rows = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39440__$1,new cljs.core.Keyword(null,"rows","rows",850049680));
var cols = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39440__$1,new cljs.core.Keyword(null,"cols","cols",-1914801295));
var board = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39440__$1,new cljs.core.Keyword(null,"board","board",-1907017633));
var state = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39440__$1,new cljs.core.Keyword(null,"state","state",-1988618099));
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"table","table",-564943036),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"class","class",-2030961996),minesweeper.play_view.board_class(),new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"pointer-events","pointer-events",-1053858853),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(state,new cljs.core.Keyword(null,"game-over","game-over",-607322695)))?"none":null),"--cell-size",(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.deref(cell_size))+"px")], null),new cljs.core.Keyword(null,"on-mouse-up","on-mouse-up",-1340533320),(function (){
return cljs.core.reset_BANG_(pressed_pos,null);
}),new cljs.core.Keyword(null,"on-mouse-leave","on-mouse-leave",-1864319528),(function (){
return cljs.core.reset_BANG_(pressed_pos,null);
})], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tbody","tbody",-80678300),cljs.core.doall.cljs$core$IFn$_invoke$arity$1((function (){var iter__5649__auto__ = (function minesweeper$play_view$board_$_iter__39441(s__39442){
return (new cljs.core.LazySeq(null,(function (){
var s__39442__$1 = s__39442;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__39442__$1);
if(temp__5825__auto__){
var s__39442__$2 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(s__39442__$2)){
var c__5647__auto__ = cljs.core.chunk_first(s__39442__$2);
var size__5648__auto__ = cljs.core.count(c__5647__auto__);
var b__39444 = cljs.core.chunk_buffer(size__5648__auto__);
if((function (){var i__39443 = (0);
while(true){
if((i__39443 < size__5648__auto__)){
var r = cljs.core._nth(c__5647__auto__,i__39443);
cljs.core.chunk_append(b__39444,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tr","tr",-1424774646),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),r], null),cljs.core.doall.cljs$core$IFn$_invoke$arity$1((function (){var iter__5649__auto__ = ((function (i__39443,r,c__5647__auto__,size__5648__auto__,b__39444,s__39442__$2,temp__5825__auto__,map__39440,map__39440__$1,rows,cols,board,state,init39438,cell_size,game,pressed_pos,highlight_pos,with_let39437){
return (function minesweeper$play_view$board_$_iter__39441_$_iter__39445(s__39446){
return (new cljs.core.LazySeq(null,((function (i__39443,r,c__5647__auto__,size__5648__auto__,b__39444,s__39442__$2,temp__5825__auto__,map__39440,map__39440__$1,rows,cols,board,state,init39438,cell_size,game,pressed_pos,highlight_pos,with_let39437){
return (function (){
var s__39446__$1 = s__39446;
while(true){
var temp__5825__auto____$1 = cljs.core.seq(s__39446__$1);
if(temp__5825__auto____$1){
var s__39446__$2 = temp__5825__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__39446__$2)){
var c__5647__auto____$1 = cljs.core.chunk_first(s__39446__$2);
var size__5648__auto____$1 = cljs.core.count(c__5647__auto____$1);
var b__39448 = cljs.core.chunk_buffer(size__5648__auto____$1);
if((function (){var i__39447 = (0);
while(true){
if((i__39447 < size__5648__auto____$1)){
var c = cljs.core._nth(c__5647__auto____$1,i__39447);
var v = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(board,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [r,c], null));
cljs.core.chunk_append(b__39448,cljs.core.with_meta(new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [minesweeper.play_view.cell,v,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [r,c], null),pressed_pos,highlight_pos], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [r,c], null)], null)));

var G__39494 = (i__39447 + (1));
i__39447 = G__39494;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__39448),minesweeper$play_view$board_$_iter__39441_$_iter__39445(cljs.core.chunk_rest(s__39446__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__39448),null);
}
} else {
var c = cljs.core.first(s__39446__$2);
var v = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(board,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [r,c], null));
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [minesweeper.play_view.cell,v,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [r,c], null),pressed_pos,highlight_pos], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [r,c], null)], null)),minesweeper$play_view$board_$_iter__39441_$_iter__39445(cljs.core.rest(s__39446__$2)));
}
} else {
return null;
}
break;
}
});})(i__39443,r,c__5647__auto__,size__5648__auto__,b__39444,s__39442__$2,temp__5825__auto__,map__39440,map__39440__$1,rows,cols,board,state,init39438,cell_size,game,pressed_pos,highlight_pos,with_let39437))
,null,null));
});})(i__39443,r,c__5647__auto__,size__5648__auto__,b__39444,s__39442__$2,temp__5825__auto__,map__39440,map__39440__$1,rows,cols,board,state,init39438,cell_size,game,pressed_pos,highlight_pos,with_let39437))
;
return iter__5649__auto__(cljs.core.range.cljs$core$IFn$_invoke$arity$1(cols));
})())], null));

var G__39495 = (i__39443 + (1));
i__39443 = G__39495;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__39444),minesweeper$play_view$board_$_iter__39441(cljs.core.chunk_rest(s__39442__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__39444),null);
}
} else {
var r = cljs.core.first(s__39442__$2);
return cljs.core.cons(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tr","tr",-1424774646),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),r], null),cljs.core.doall.cljs$core$IFn$_invoke$arity$1((function (){var iter__5649__auto__ = ((function (r,s__39442__$2,temp__5825__auto__,map__39440,map__39440__$1,rows,cols,board,state,init39438,cell_size,game,pressed_pos,highlight_pos,with_let39437){
return (function minesweeper$play_view$board_$_iter__39441_$_iter__39449(s__39450){
return (new cljs.core.LazySeq(null,(function (){
var s__39450__$1 = s__39450;
while(true){
var temp__5825__auto____$1 = cljs.core.seq(s__39450__$1);
if(temp__5825__auto____$1){
var s__39450__$2 = temp__5825__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__39450__$2)){
var c__5647__auto__ = cljs.core.chunk_first(s__39450__$2);
var size__5648__auto__ = cljs.core.count(c__5647__auto__);
var b__39452 = cljs.core.chunk_buffer(size__5648__auto__);
if((function (){var i__39451 = (0);
while(true){
if((i__39451 < size__5648__auto__)){
var c = cljs.core._nth(c__5647__auto__,i__39451);
var v = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(board,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [r,c], null));
cljs.core.chunk_append(b__39452,cljs.core.with_meta(new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [minesweeper.play_view.cell,v,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [r,c], null),pressed_pos,highlight_pos], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [r,c], null)], null)));

var G__39496 = (i__39451 + (1));
i__39451 = G__39496;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__39452),minesweeper$play_view$board_$_iter__39441_$_iter__39449(cljs.core.chunk_rest(s__39450__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__39452),null);
}
} else {
var c = cljs.core.first(s__39450__$2);
var v = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(board,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [r,c], null));
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [minesweeper.play_view.cell,v,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [r,c], null),pressed_pos,highlight_pos], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [r,c], null)], null)),minesweeper$play_view$board_$_iter__39441_$_iter__39449(cljs.core.rest(s__39450__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});})(r,s__39442__$2,temp__5825__auto__,map__39440,map__39440__$1,rows,cols,board,state,init39438,cell_size,game,pressed_pos,highlight_pos,with_let39437))
;
return iter__5649__auto__(cljs.core.range.cljs$core$IFn$_invoke$arity$1(cols));
})())], null),minesweeper$play_view$board_$_iter__39441(cljs.core.rest(s__39442__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5649__auto__(cljs.core.range.cljs$core$IFn$_invoke$arity$1(rows));
})())], null)], null);
})()
;
return res39439;
});
minesweeper.play_view.build = (function minesweeper$play_view$build(app){
var with_let39454 = reagent.ratom.with_let_values(new cljs.core.Keyword(null,"with-let39454","with-let39454",-1873452150));
var temp__5829__auto___39497 = reagent.ratom._STAR_ratom_context_STAR_;
if((temp__5829__auto___39497 == null)){
} else {
var c__26916__auto___39498 = temp__5829__auto___39497;
if((with_let39454.generation === c__26916__auto___39498.ratomGeneration)){
if(reagent.debug.has_console){
((reagent.debug.tracking)?reagent.debug.track_console:console).error((""+"Warning: The same with-let is being used more "+"than once in the same reactive context."));
} else {
}
} else {
}

(with_let39454.generation = c__26916__auto___39498.ratomGeneration);
}

var init39455 = (with_let39454.length === (0));
var state = ((((init39455) || (cljs.core.not(with_let39454.hasOwnProperty((0))))))?(with_let39454[(0)] = reagent.core.track((function (){
return cljs.core.select_keys(cljs.core.deref(app),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"game","game",-441523833),new cljs.core.Keyword(null,"level","level",1290497552)], null));
}))):(with_let39454[(0)]));
var res39456 = (function (){var map__39457 = cljs.core.deref(state);
var map__39457__$1 = cljs.core.__destructure_map(map__39457);
var game = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39457__$1,new cljs.core.Keyword(null,"game","game",-441523833));
var level = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39457__$1,new cljs.core.Keyword(null,"level","level",1290497552));
var game_over_QMARK_ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"state","state",-1988618099).cljs$core$IFn$_invoke$arity$1(game),new cljs.core.Keyword(null,"game-over","game-over",-607322695));
var game_over_event = ((game_over_QMARK_)?cljs.core.first(minesweeper.game.find_events(game,new cljs.core.Keyword(null,"game-over","game-over",-607322695))):null);
return new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"class","class",-2030961996),minesweeper.play_view.play_view_class(),new cljs.core.Keyword(null,"on-context-menu","on-context-menu",-1330744340),(function (p1__39453_SHARP_){
return p1__39453_SHARP_.preventDefault();
})], null),minesweeper.play_view.level_select(level),minesweeper.play_view.level_custom(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(level,new cljs.core.Keyword(null,"custom","custom",340151948))),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),minesweeper.play_view.playfield_class()], null),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),minesweeper.play_view.board_top_area_class()], null),minesweeper.play_view.counter((new cljs.core.Keyword(null,"mine-number","mine-number",-546520377).cljs$core$IFn$_invoke$arity$1(game) - minesweeper.game.count_unflagged(game))),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"class","class",-2030961996),minesweeper.play_view.face_button_class(((game_over_QMARK_)?new cljs.core.Keyword(null,"cause","cause",231901252).cljs$core$IFn$_invoke$arity$1(game_over_event):new cljs.core.Keyword(null,"unpressed","unpressed",-1197793099))),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return minesweeper.play_view.restart_game_BANG_();
})], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [minesweeper.play_view.timer_display,app], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),minesweeper.play_view.board_container_class()], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [minesweeper.play_view.board,app], null)], null)], null)], null);
})();
return res39456;
});
if((typeof minesweeper !== 'undefined') && (typeof minesweeper.play_view !== 'undefined') && (typeof minesweeper.play_view.root !== 'undefined')){
} else {
minesweeper.play_view.root = (new cljs.core.Delay((function (){
return reagent.dom.client.create_root.cljs$core$IFn$_invoke$arity$1(document.getElementById("app"));
}),null));
}
minesweeper.play_view.mount_BANG_ = (function minesweeper$play_view$mount_BANG_(){
minesweeper.play_view.restart_game_BANG_();

return reagent.dom.client.render.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(minesweeper.play_view.root),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [minesweeper.play_view.build,minesweeper.play_view.app], null));
});

//# sourceMappingURL=minesweeper.play_view.js.map
