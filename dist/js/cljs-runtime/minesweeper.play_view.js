goog.provide('minesweeper.play_view');
minesweeper.play_view.play_view_class = (function minesweeper$play_view$play_view_class(){
return cljss.core.css("minesweeper_play-view__play-view-class",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [".minesweeper_play-view__play-view-class{flex-direction:column;user-select:none;}",".minesweeper_play-view__play-view-class select{padding:2px 4px;}",".minesweeper_play-view__play-view-class button{padding:2px 4px;min-width:4rem;}"], null),cljs.core.PersistentVector.EMPTY);
});
minesweeper.play_view.board_class = (function minesweeper$play_view$board_class(){
return cljss.core.css("minesweeper_play-view__board-class",new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [".minesweeper_play-view__board-class{border:0;border-collapse:collapse;}"], null),cljs.core.PersistentVector.EMPTY);
});
minesweeper.play_view.cell_class = (function minesweeper$play_view$cell_class(sprite_name){
return cljss.core.css("minesweeper_play-view__cell-class",new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [".minesweeper_play-view__cell-class{width:var(--cell-size);height:var(--cell-size);display:inline-block;border:0;background-size:cover;background-repeat:no-repeat;image-rendering:pixelated;background-image:var(--var-minesweeper_play-view__cell-class-0);}"], null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["--var-minesweeper_play-view__cell-class-0",(""+"url(assets/"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sprite_name)+".png)")], null)], null));
});
minesweeper.play_view.custom_item_class = (function minesweeper$play_view$custom_item_class(){
return cljss.core.css("minesweeper_play-view__custom-item-class",new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [".minesweeper_play-view__custom-item-class{margin-right:1rem;}",".minesweeper_play-view__custom-item-class input{width:4rem;}",".minesweeper_play-view__custom-item-class .label{padding-right:4px;}"], null),cljs.core.PersistentVector.EMPTY);
});
minesweeper.play_view.game_over_class = (function minesweeper$play_view$game_over_class(visible_QMARK_){
return cljss.core.css("minesweeper_play-view__game-over-class",new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [".minesweeper_play-view__game-over-class{font-size:2rem;visibility:var(--var-minesweeper_play-view__game-over-class-0);}"], null),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, ["--var-minesweeper_play-view__game-over-class-0",(cljs.core.truth_(visible_QMARK_)?"visible":"hidden")], null)], null));
});
minesweeper.play_view.app = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"game","game",-441523833),null,new cljs.core.Keyword(null,"level","level",1290497552),new cljs.core.Keyword(null,"2","2",-1645882217),new cljs.core.Keyword(null,"custom","custom",340151948),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"rows","rows",850049680),(15),new cljs.core.Keyword(null,"cols","cols",-1914801295),(15),new cljs.core.Keyword(null,"mine-number","mine-number",-546520377),(150)], null),new cljs.core.Keyword(null,"cell-size","cell-size",-1745492287),(26)], null));
cljs.core.add_watch(minesweeper.play_view.app,new cljs.core.Keyword(null,"watch","watch",380988277),(function (_k,_atom,_old_state,new_state){
return cljs.core.tap_GT_(minesweeper.game.__GT_string(new cljs.core.Keyword(null,"game","game",-441523833).cljs$core$IFn$_invoke$arity$1(new_state)));
}));
minesweeper.play_view.new_game_BANG_ = (function minesweeper$play_view$new_game_BANG_(){
var map__54968 = cljs.core.deref(minesweeper.play_view.app);
var map__54968__$1 = cljs.core.__destructure_map(map__54968);
var level = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__54968__$1,new cljs.core.Keyword(null,"level","level",1290497552));
var custom = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__54968__$1,new cljs.core.Keyword(null,"custom","custom",340151948));
var vec__54969 = (function (){var fexpr__54973 = new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"1","1",-521621649),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [(9),(9),(10)], null),new cljs.core.Keyword(null,"2","2",-1645882217),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [(16),(16),(40)], null),new cljs.core.Keyword(null,"3","3",2097825370),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [(16),(30),(100)], null),new cljs.core.Keyword(null,"custom","custom",340151948),(function (){var map__54974 = custom;
var map__54974__$1 = cljs.core.__destructure_map(map__54974);
var rows = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__54974__$1,new cljs.core.Keyword(null,"rows","rows",850049680));
var cols = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__54974__$1,new cljs.core.Keyword(null,"cols","cols",-1914801295));
var mine_number = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__54974__$1,new cljs.core.Keyword(null,"mine-number","mine-number",-546520377));
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [rows,cols,mine_number], null);
})()], null);
return (fexpr__54973.cljs$core$IFn$_invoke$arity$1 ? fexpr__54973.cljs$core$IFn$_invoke$arity$1(level) : fexpr__54973.call(null,level));
})();
var rows = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__54969,(0),null);
var cols = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__54969,(1),null);
var mn = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__54969,(2),null);
var seed = (function (){var or__5162__auto__ = (10000);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return minesweeper.random.random_seed();
}
})();
cljs.core.tap_GT_("new game!");

return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(minesweeper.play_view.app,cljs.core.assoc,new cljs.core.Keyword(null,"game","game",-441523833),minesweeper.game.make(rows,cols,mn,seed));
});
minesweeper.play_view.handle_cell_click = (function minesweeper$play_view$handle_cell_click(e,pos){
e.preventDefault();

var action_type = (function (){var G__54975 = e.button;
switch (G__54975) {
case (0):
return new cljs.core.Keyword(null,"reveal","reveal",-131374202);

break;
case (2):
return new cljs.core.Keyword(null,"flag","flag",1088647881);

break;
default:
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__54975))));

}
})();
cljs.core.tap_GT_((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(action_type)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(pos)));

console.time("handle");

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(minesweeper.play_view.app,cljs.core.update,new cljs.core.Keyword(null,"game","game",-441523833),minesweeper.game.handle,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"type","type",1174270348),action_type,new cljs.core.Keyword(null,"pos","pos",-864607220),pos], null)], 0));

return console.timeEnd("handle");
});
minesweeper.play_view.cell_view = (function minesweeper$play_view$cell_view(p__54980,pos,pressed_pos){
var map__54981 = p__54980;
var map__54981__$1 = cljs.core.__destructure_map(map__54981);
var cell = map__54981__$1;
var type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__54981__$1,new cljs.core.Keyword(null,"type","type",1174270348));
var state = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__54981__$1,new cljs.core.Keyword(null,"state","state",-1988618099));
var with_let54982 = reagent.ratom.with_let_values(new cljs.core.Keyword(null,"with-let54982","with-let54982",-816737900));
var temp__5829__auto___55011 = reagent.ratom._STAR_ratom_context_STAR_;
if((temp__5829__auto___55011 == null)){
} else {
var c__28828__auto___55012 = temp__5829__auto___55011;
if((with_let54982.generation === c__28828__auto___55012.ratomGeneration)){
if(reagent.debug.has_console){
((reagent.debug.tracking)?reagent.debug.track_console:console).error((""+"Warning: The same with-let is being used more "+"than once in the same reactive context."));
} else {
}
} else {
}

(with_let54982.generation = c__28828__auto___55012.ratomGeneration);
}

var init54983 = (with_let54982.length === (0));
var hover_QMARK_ = ((((init54983) || (cljs.core.not(with_let54982.hasOwnProperty((0))))))?(with_let54982[(0)] = reagent.core.track((function (){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(pos,cljs.core.deref(pressed_pos));
}))):(with_let54982[(0)]));
var res54984 = (function (){
cljs.core.tap_GT_("render cell-view");

var sprite_name = (function (){var G__54985 = state;
var G__54985__$1 = (((G__54985 instanceof cljs.core.Keyword))?G__54985.fqn:null);
switch (G__54985__$1) {
case "unknown":
return "TileUnknown";

break;
case "flagged":
return "TileFlag";

break;
case "exploded":
return "TileExploded";

break;
case "revealed":
var G__54986 = type;
var G__54986__$1 = (((G__54986 instanceof cljs.core.Keyword))?G__54986.fqn:null);
switch (G__54986__$1) {
case "number":
return (""+"Tile"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"number","number",1570378438).cljs$core$IFn$_invoke$arity$1(cell)));

break;
case "empty":
return "TileEmpty";

break;
case "mine":
return "TileMine";

break;
default:
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__54986__$1))));

}

break;
default:
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__54985__$1))));

}
})();
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"td","td",1479933353),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"class","class",-2030961996),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [minesweeper.play_view.cell_class((cljs.core.truth_((function (){var and__5160__auto__ = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"state","state",-1988618099).cljs$core$IFn$_invoke$arity$1(cell),new cljs.core.Keyword(null,"unknown","unknown",-935977881));
if(and__5160__auto__){
return cljs.core.deref(hover_QMARK_);
} else {
return and__5160__auto__;
}
})())?"TileEmpty":sprite_name))], null),new cljs.core.Keyword(null,"on-mouse-down","on-mouse-down",1147755470),(function (p1__54976_SHARP_){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(p1__54976_SHARP_.button,(0))){
return cljs.core.reset_BANG_(pressed_pos,pos);
} else {
return null;
}
}),new cljs.core.Keyword(null,"on-mouse-enter","on-mouse-enter",-1664921661),(function (p1__54977_SHARP_){
if((((p1__54977_SHARP_.buttons > (0))) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(p1__54977_SHARP_.button,(0))))){
return cljs.core.reset_BANG_(pressed_pos,pos);
} else {
return null;
}
}),new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (p1__54978_SHARP_){
return minesweeper.play_view.handle_cell_click(p1__54978_SHARP_,pos);
}),new cljs.core.Keyword(null,"on-context-menu","on-context-menu",-1330744340),(function (p1__54979_SHARP_){
return minesweeper.play_view.handle_cell_click(p1__54979_SHARP_,pos);
})], null)], null);
})()
;
return res54984;
});
minesweeper.play_view.board_view = (function minesweeper$play_view$board_view(p__54987){
var map__54988 = p__54987;
var map__54988__$1 = cljs.core.__destructure_map(map__54988);
var map__54989 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__54988__$1,new cljs.core.Keyword(null,"game","game",-441523833));
var map__54989__$1 = cljs.core.__destructure_map(map__54989);
var rows = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__54989__$1,new cljs.core.Keyword(null,"rows","rows",850049680));
var cols = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__54989__$1,new cljs.core.Keyword(null,"cols","cols",-1914801295));
var board = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__54989__$1,new cljs.core.Keyword(null,"board","board",-1907017633));
var state = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__54989__$1,new cljs.core.Keyword(null,"state","state",-1988618099));
var cell_size = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__54988__$1,new cljs.core.Keyword(null,"cell-size","cell-size",-1745492287));
var with_let54990 = reagent.ratom.with_let_values(new cljs.core.Keyword(null,"with-let54990","with-let54990",-920202742));
var temp__5829__auto___55021 = reagent.ratom._STAR_ratom_context_STAR_;
if((temp__5829__auto___55021 == null)){
} else {
var c__28828__auto___55022 = temp__5829__auto___55021;
if((with_let54990.generation === c__28828__auto___55022.ratomGeneration)){
if(reagent.debug.has_console){
((reagent.debug.tracking)?reagent.debug.track_console:console).error((""+"Warning: The same with-let is being used more "+"than once in the same reactive context."));
} else {
}
} else {
}

(with_let54990.generation = c__28828__auto___55022.ratomGeneration);
}

var init54991 = (with_let54990.length === (0));
var pressed_pos = ((((init54991) || (cljs.core.not(with_let54990.hasOwnProperty((0))))))?(with_let54990[(0)] = reagent.core.atom.cljs$core$IFn$_invoke$arity$1(null)):(with_let54990[(0)]));
var res54992 = (function (){
cljs.core.tap_GT_("render board-view");

return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"table","table",-564943036),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"class","class",-2030961996),minesweeper.play_view.board_class(),new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"pointer-events","pointer-events",-1053858853),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(state,new cljs.core.Keyword(null,"game-over","game-over",-607322695)))?"none":null),"--cell-size",(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cell_size)+"px")], null),new cljs.core.Keyword(null,"on-mouse-up","on-mouse-up",-1340533320),(function (){
return cljs.core.reset_BANG_(pressed_pos,null);
}),new cljs.core.Keyword(null,"on-mouse-leave","on-mouse-leave",-1864319528),(function (){
return cljs.core.reset_BANG_(pressed_pos,null);
})], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tbody","tbody",-80678300),cljs.core.doall.cljs$core$IFn$_invoke$arity$1((function (){var iter__5649__auto__ = (function minesweeper$play_view$board_view_$_iter__54993(s__54994){
return (new cljs.core.LazySeq(null,(function (){
var s__54994__$1 = s__54994;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__54994__$1);
if(temp__5825__auto__){
var s__54994__$2 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(s__54994__$2)){
var c__5647__auto__ = cljs.core.chunk_first(s__54994__$2);
var size__5648__auto__ = cljs.core.count(c__5647__auto__);
var b__54996 = cljs.core.chunk_buffer(size__5648__auto__);
if((function (){var i__54995 = (0);
while(true){
if((i__54995 < size__5648__auto__)){
var r = cljs.core._nth(c__5647__auto__,i__54995);
cljs.core.chunk_append(b__54996,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tr","tr",-1424774646),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),r], null),cljs.core.doall.cljs$core$IFn$_invoke$arity$1((function (){var iter__5649__auto__ = ((function (i__54995,r,c__5647__auto__,size__5648__auto__,b__54996,s__54994__$2,temp__5825__auto__,init54991,pressed_pos,with_let54990,map__54988,map__54988__$1,map__54989,map__54989__$1,rows,cols,board,state,cell_size){
return (function minesweeper$play_view$board_view_$_iter__54993_$_iter__54997(s__54998){
return (new cljs.core.LazySeq(null,((function (i__54995,r,c__5647__auto__,size__5648__auto__,b__54996,s__54994__$2,temp__5825__auto__,init54991,pressed_pos,with_let54990,map__54988,map__54988__$1,map__54989,map__54989__$1,rows,cols,board,state,cell_size){
return (function (){
var s__54998__$1 = s__54998;
while(true){
var temp__5825__auto____$1 = cljs.core.seq(s__54998__$1);
if(temp__5825__auto____$1){
var s__54998__$2 = temp__5825__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__54998__$2)){
var c__5647__auto____$1 = cljs.core.chunk_first(s__54998__$2);
var size__5648__auto____$1 = cljs.core.count(c__5647__auto____$1);
var b__55000 = cljs.core.chunk_buffer(size__5648__auto____$1);
if((function (){var i__54999 = (0);
while(true){
if((i__54999 < size__5648__auto____$1)){
var c = cljs.core._nth(c__5647__auto____$1,i__54999);
cljs.core.chunk_append(b__55000,cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [minesweeper.play_view.cell_view,cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(board,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [r,c], null)),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [r,c], null),pressed_pos], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [r,c], null)], null)));

var G__55023 = (i__54999 + (1));
i__54999 = G__55023;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__55000),minesweeper$play_view$board_view_$_iter__54993_$_iter__54997(cljs.core.chunk_rest(s__54998__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__55000),null);
}
} else {
var c = cljs.core.first(s__54998__$2);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [minesweeper.play_view.cell_view,cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(board,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [r,c], null)),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [r,c], null),pressed_pos], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [r,c], null)], null)),minesweeper$play_view$board_view_$_iter__54993_$_iter__54997(cljs.core.rest(s__54998__$2)));
}
} else {
return null;
}
break;
}
});})(i__54995,r,c__5647__auto__,size__5648__auto__,b__54996,s__54994__$2,temp__5825__auto__,init54991,pressed_pos,with_let54990,map__54988,map__54988__$1,map__54989,map__54989__$1,rows,cols,board,state,cell_size))
,null,null));
});})(i__54995,r,c__5647__auto__,size__5648__auto__,b__54996,s__54994__$2,temp__5825__auto__,init54991,pressed_pos,with_let54990,map__54988,map__54988__$1,map__54989,map__54989__$1,rows,cols,board,state,cell_size))
;
return iter__5649__auto__(cljs.core.range.cljs$core$IFn$_invoke$arity$1(cols));
})())], null));

var G__55024 = (i__54995 + (1));
i__54995 = G__55024;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__54996),minesweeper$play_view$board_view_$_iter__54993(cljs.core.chunk_rest(s__54994__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__54996),null);
}
} else {
var r = cljs.core.first(s__54994__$2);
return cljs.core.cons(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tr","tr",-1424774646),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),r], null),cljs.core.doall.cljs$core$IFn$_invoke$arity$1((function (){var iter__5649__auto__ = ((function (r,s__54994__$2,temp__5825__auto__,init54991,pressed_pos,with_let54990,map__54988,map__54988__$1,map__54989,map__54989__$1,rows,cols,board,state,cell_size){
return (function minesweeper$play_view$board_view_$_iter__54993_$_iter__55001(s__55002){
return (new cljs.core.LazySeq(null,(function (){
var s__55002__$1 = s__55002;
while(true){
var temp__5825__auto____$1 = cljs.core.seq(s__55002__$1);
if(temp__5825__auto____$1){
var s__55002__$2 = temp__5825__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__55002__$2)){
var c__5647__auto__ = cljs.core.chunk_first(s__55002__$2);
var size__5648__auto__ = cljs.core.count(c__5647__auto__);
var b__55004 = cljs.core.chunk_buffer(size__5648__auto__);
if((function (){var i__55003 = (0);
while(true){
if((i__55003 < size__5648__auto__)){
var c = cljs.core._nth(c__5647__auto__,i__55003);
cljs.core.chunk_append(b__55004,cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [minesweeper.play_view.cell_view,cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(board,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [r,c], null)),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [r,c], null),pressed_pos], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [r,c], null)], null)));

var G__55039 = (i__55003 + (1));
i__55003 = G__55039;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__55004),minesweeper$play_view$board_view_$_iter__54993_$_iter__55001(cljs.core.chunk_rest(s__55002__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__55004),null);
}
} else {
var c = cljs.core.first(s__55002__$2);
return cljs.core.cons(cljs.core.with_meta(new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [minesweeper.play_view.cell_view,cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(board,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [r,c], null)),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [r,c], null),pressed_pos], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"key","key",-1516042587),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [r,c], null)], null)),minesweeper$play_view$board_view_$_iter__54993_$_iter__55001(cljs.core.rest(s__55002__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});})(r,s__54994__$2,temp__5825__auto__,init54991,pressed_pos,with_let54990,map__54988,map__54988__$1,map__54989,map__54989__$1,rows,cols,board,state,cell_size))
;
return iter__5649__auto__(cljs.core.range.cljs$core$IFn$_invoke$arity$1(cols));
})())], null),minesweeper$play_view$board_view_$_iter__54993(cljs.core.rest(s__54994__$2)));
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
return res54992;
});
minesweeper.play_view.custom_item = (function minesweeper$play_view$custom_item(app,label,field_key){
return new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),minesweeper.play_view.custom_item_class()], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),"label"], null),label], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"input","input",556931961),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"value","value",305978217),cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(app),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"custom","custom",340151948),field_key], null)),new cljs.core.Keyword(null,"type","type",1174270348),"number",new cljs.core.Keyword(null,"min","min",444991522),(1),new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (p1__55005_SHARP_){
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(app,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"custom","custom",340151948),field_key], null),parseInt(p1__55005_SHARP_.target.value));
})], null)], null)], null);
});
minesweeper.play_view.build = (function minesweeper$play_view$build(){
var map__55007 = cljs.core.deref(minesweeper.play_view.app);
var map__55007__$1 = cljs.core.__destructure_map(map__55007);
var state = map__55007__$1;
var level = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__55007__$1,new cljs.core.Keyword(null,"level","level",1290497552));
var game = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__55007__$1,new cljs.core.Keyword(null,"game","game",-441523833));
return new cljs.core.PersistentVector(null, 7, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),minesweeper.play_view.play_view_class()], null),new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"select","select",1147833503),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"value","value",305978217),level,new cljs.core.Keyword(null,"on-change","on-change",-732046149),(function (e){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(minesweeper.play_view.app,cljs.core.assoc,new cljs.core.Keyword(null,"level","level",1290497552),cljs.core.keyword.cljs$core$IFn$_invoke$arity$1(e.target.value));

return minesweeper.play_view.new_game_BANG_();
})], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"option","option",65132272),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"value","value",305978217),new cljs.core.Keyword(null,"1","1",-521621649)], null),"\u521D\u7EA7"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"option","option",65132272),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"value","value",305978217),new cljs.core.Keyword(null,"2","2",-1645882217)], null),"\u4E2D\u7EA7"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"option","option",65132272),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"value","value",305978217),new cljs.core.Keyword(null,"3","3",2097825370)], null),"\u9AD8\u7EA7"], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"option","option",65132272),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"value","value",305978217),new cljs.core.Keyword(null,"custom","custom",340151948)], null),"\u81EA\u5B9A\u4E49"], null)], null),new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"style","style",-496642736),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"display","display",242065432),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(level,new cljs.core.Keyword(null,"custom","custom",340151948)))?"block":"none")], null)], null),minesweeper.play_view.custom_item(minesweeper.play_view.app,"\u5BBD\u5EA6",new cljs.core.Keyword(null,"rows","rows",850049680)),minesweeper.play_view.custom_item(minesweeper.play_view.app,"\u9AD8\u5EA6",new cljs.core.Keyword(null,"cols","cols",-1914801295)),minesweeper.play_view.custom_item(minesweeper.play_view.app,"\u96F7\u6570",new cljs.core.Keyword(null,"mine-number","mine-number",-546520377)),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (_){
var map__55008_55040 = cljs.core.deref(minesweeper.play_view.app);
var map__55008_55041__$1 = cljs.core.__destructure_map(map__55008_55040);
var map__55009_55042 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__55008_55041__$1,new cljs.core.Keyword(null,"custom","custom",340151948));
var map__55009_55043__$1 = cljs.core.__destructure_map(map__55009_55042);
var rows_55044 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__55009_55043__$1,new cljs.core.Keyword(null,"rows","rows",850049680));
var cols_55045 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__55009_55043__$1,new cljs.core.Keyword(null,"cols","cols",-1914801295));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(minesweeper.play_view.app,cljs.core.update_in,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"custom","custom",340151948),new cljs.core.Keyword(null,"mine-number","mine-number",-546520377)], null),(function (p1__55006_SHARP_){
return cljs.core.min.cljs$core$IFn$_invoke$arity$2(cljs.core.max.cljs$core$IFn$_invoke$arity$2(p1__55006_SHARP_,(1)),(rows_55044 * cols_55045));
}));

return minesweeper.play_view.new_game_BANG_();
})], null),"\u5237\u65B0"], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"button","button",1456579943),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"on-click","on-click",1632826543),(function (){
return minesweeper.play_view.new_game_BANG_();
})], null),"\u91CD\u6765"], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [minesweeper.play_view.board_view,state], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"div","div",1057191632),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"class","class",-2030961996),minesweeper.play_view.game_over_class(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"state","state",-1988618099).cljs$core$IFn$_invoke$arity$1(game),new cljs.core.Keyword(null,"game-over","game-over",-607322695)))], null),"\u6E38\u620F\u7ED3\u675F\uFF01"], null)], null);
});
if((typeof minesweeper !== 'undefined') && (typeof minesweeper.play_view !== 'undefined') && (typeof minesweeper.play_view.root !== 'undefined')){
} else {
minesweeper.play_view.root = (new cljs.core.Delay((function (){
return reagent.dom.client.create_root.cljs$core$IFn$_invoke$arity$1(document.getElementById("app"));
}),null));
}
minesweeper.play_view.mount = (function minesweeper$play_view$mount(){
minesweeper.play_view.new_game_BANG_();

return reagent.dom.client.render.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(minesweeper.play_view.root),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [minesweeper.play_view.build], null));
});

//# sourceMappingURL=minesweeper.play_view.js.map
