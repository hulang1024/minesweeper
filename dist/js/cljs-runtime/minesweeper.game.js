goog.provide('minesweeper.game');
minesweeper.game.Pos = new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tuple","tuple",-472667284),new cljs.core.Keyword(null,"int","int",-1741416922),new cljs.core.Keyword(null,"int","int",-1741416922)], null);
minesweeper.game.Action = new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"map","map",1371690461),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"enum","enum",1679018432),new cljs.core.Keyword(null,"flag","flag",1088647881),new cljs.core.Keyword(null,"reveal","reveal",-131374202)], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),minesweeper.game.Pos], null)], null);
minesweeper.game.CellState = new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"enum","enum",1679018432),new cljs.core.Keyword(null,"unknown","unknown",-935977881),new cljs.core.Keyword(null,"flagged","flagged",-1918264054),new cljs.core.Keyword(null,"revealed","revealed",-1090849585),new cljs.core.Keyword(null,"exploded","exploded",-931450631)], null);
minesweeper.game.Cell = new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"map","map",1371690461),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"enum","enum",1679018432),new cljs.core.Keyword(null,"empty","empty",767870958),new cljs.core.Keyword(null,"mine","mine",-130428525),new cljs.core.Keyword(null,"number","number",1570378438)], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"number","number",1570378438),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"optional","optional",2053951509),true], null),new cljs.core.Keyword(null,"int","int",-1741416922)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"state","state",-1988618099),minesweeper.game.CellState], null)], null);
minesweeper.game.event_schema = (function minesweeper$game$event_schema(var_args){
var args__5903__auto__ = [];
var len__5897__auto___28714 = arguments.length;
var i__5898__auto___28715 = (0);
while(true){
if((i__5898__auto___28715 < len__5897__auto___28714)){
args__5903__auto__.push((arguments[i__5898__auto___28715]));

var G__28716 = (i__5898__auto___28715 + (1));
i__5898__auto___28715 = G__28716;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return minesweeper.game.event_schema.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(minesweeper.game.event_schema.cljs$core$IFn$_invoke$arity$variadic = (function (type,fields){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [type,cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"map","map",1371690461),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"=","=",1152933628),type], null)], null)], null),fields)], null);
}));

(minesweeper.game.event_schema.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(minesweeper.game.event_schema.cljs$lang$applyTo = (function (seq28401){
var G__28403 = cljs.core.first(seq28401);
var seq28401__$1 = cljs.core.next(seq28401);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__28403,seq28401__$1);
}));

minesweeper.game.Event = new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"multi","multi",-190293005),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.Keyword(null,"type","type",1174270348)], null),minesweeper.game.event_schema.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"game-over","game-over",-607322695),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"cause","cause",231901252),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"enum","enum",1679018432),new cljs.core.Keyword(null,"win","win",-1624642689),new cljs.core.Keyword(null,"lose","lose",-1493527476)], null)], null)], 0)),minesweeper.game.event_schema.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"cell-changed","cell-changed",-1507831657),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),minesweeper.game.Pos], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"state","state",-1988618099),minesweeper.game.CellState], null)], 0))], null);
minesweeper.game.Game = new cljs.core.PersistentVector(null, 8, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"map","map",1371690461),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"state","state",-1988618099),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"enum","enum",1679018432),new cljs.core.Keyword(null,"ready","ready",1086465795),new cljs.core.Keyword(null,"playing","playing",70013335),new cljs.core.Keyword(null,"game-over","game-over",-607322695)], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"random","random",-557811113),cljs.core.some_QMARK_], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"rows","rows",850049680),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"int","int",-1741416922),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"min","min",444991522),(1)], null)], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"cols","cols",-1914801295),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"int","int",-1741416922),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"min","min",444991522),(1)], null)], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"mine-number","mine-number",-546520377),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"int","int",-1741416922),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"min","min",444991522),(1)], null)], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"board","board",-1907017633),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"vector","vector",1902966158),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"vector","vector",1902966158),minesweeper.game.Cell], null)], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"events","events",1792552201),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"vector","vector",1902966158),minesweeper.game.Event], null)], null)], null);
minesweeper.game.around_vec = new cljs.core.PersistentVector(null, 8, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(-1),(-1)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(-1),(0)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(-1),(1)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(1),(1)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(1),(0)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(1),(-1)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(-1)], null)], null);
minesweeper.game.emit_event = (function minesweeper$game$emit_event(game,event){
return cljs.core.update.cljs$core$IFn$_invoke$arity$4(game,new cljs.core.Keyword(null,"events","events",1792552201),cljs.core.conj,event);
});
minesweeper.game.clear_events = (function minesweeper$game$clear_events(game){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(game,new cljs.core.Keyword(null,"events","events",1792552201),cljs.core.PersistentVector.EMPTY);
});
minesweeper.game.find_events = (function minesweeper$game$find_events(game,event_type){
return cljs.core.seq(cljs.core.filterv((function (p1__28473_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"type","type",1174270348).cljs$core$IFn$_invoke$arity$1(p1__28473_SHARP_),event_type);
}),new cljs.core.Keyword(null,"events","events",1792552201).cljs$core$IFn$_invoke$arity$1(game)));
});
minesweeper.game.board__GT_string = (function minesweeper$game$board__GT_string(board){
var cell__GT_str = (function (p__28494){
var map__28495 = p__28494;
var map__28495__$1 = cljs.core.__destructure_map(map__28495);
var cell = map__28495__$1;
var type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__28495__$1,new cljs.core.Keyword(null,"type","type",1174270348));
var state = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__28495__$1,new cljs.core.Keyword(null,"state","state",-1988618099));
return (""+"("+cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var G__28500 = type;
var G__28500__$1 = (((G__28500 instanceof cljs.core.Keyword))?G__28500.fqn:null);
switch (G__28500__$1) {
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
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__28500__$1))));

}
})())+cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var G__28508 = state;
var G__28508__$1 = (((G__28508 instanceof cljs.core.Keyword))?G__28508.fqn:null);
switch (G__28508__$1) {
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
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__28508__$1))));

}
})())+")");
});
return clojure.string.join.cljs$core$IFn$_invoke$arity$2("\n",cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__28486_SHARP_){
return clojure.string.join.cljs$core$IFn$_invoke$arity$2(" ",cljs.core.map.cljs$core$IFn$_invoke$arity$2(cell__GT_str,p1__28486_SHARP_));
}),board));
});
minesweeper.game.__GT_string = (function minesweeper$game$__GT_string(p__28513){
var map__28514 = p__28513;
var map__28514__$1 = cljs.core.__destructure_map(map__28514);
var board = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__28514__$1,new cljs.core.Keyword(null,"board","board",-1907017633));
return minesweeper.game.board__GT_string(board);
});
minesweeper.game.valid_pos_QMARK_ = (function minesweeper$game$valid_pos_QMARK_(p__28518,p__28519){
var map__28520 = p__28518;
var map__28520__$1 = cljs.core.__destructure_map(map__28520);
var rows = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__28520__$1,new cljs.core.Keyword(null,"rows","rows",850049680));
var cols = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__28520__$1,new cljs.core.Keyword(null,"cols","cols",-1914801295));
var vec__28521 = p__28519;
var r = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__28521,(0),null);
var c = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__28521,(1),null);
return ((((((0) <= r)) && ((r <= (rows - (1)))))) && (((((0) <= c)) && ((c <= (cols - (1)))))));
});
minesweeper.game.cell_is_QMARK_ = (function minesweeper$game$cell_is_QMARK_(board,p__28549,type){
var vec__28550 = p__28549;
var r = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__28550,(0),null);
var c = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__28550,(1),null);
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"type","type",1174270348).cljs$core$IFn$_invoke$arity$1(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(board,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [r,c], null))),type);
});
minesweeper.game.init_board = (function minesweeper$game$init_board(p__28555,safe_pos){
var map__28570 = p__28555;
var map__28570__$1 = cljs.core.__destructure_map(map__28570);
var game = map__28570__$1;
var rows = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__28570__$1,new cljs.core.Keyword(null,"rows","rows",850049680));
var cols = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__28570__$1,new cljs.core.Keyword(null,"cols","cols",-1914801295));
var mine_number = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__28570__$1,new cljs.core.Keyword(null,"mine-number","mine-number",-546520377));
var gen_mines = (function (game__$1){
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (p__28571,_){
var map__28572 = p__28571;
var map__28572__$1 = cljs.core.__destructure_map(map__28572);
var game__$2 = map__28572__$1;
var board = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__28572__$1,new cljs.core.Keyword(null,"board","board",-1907017633));
var random = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__28572__$1,new cljs.core.Keyword(null,"random","random",-557811113));
var vec__28573 = minesweeper.random.next_int(random);
var rn = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__28573,(0),null);
var random__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__28573,(1),null);
var mine_pos = (function (){var i = cljs.core.mod(rn,(rows * cols));
while(true){
var pos = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.quot(i,cols),cljs.core.mod(i,cols)], null);
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(pos,safe_pos)) || (minesweeper.game.cell_is_QMARK_(board,pos,new cljs.core.Keyword(null,"mine","mine",-130428525))))){
var G__28725 = (i + (1));
i = G__28725;
continue;
} else {
return pos;
}
break;
}
})();
if(minesweeper.game.valid_pos_QMARK_(game__$2,mine_pos)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(game__$2,new cljs.core.Keyword(null,"random","random",-557811113),random__$1,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"board","board",-1907017633),cljs.core.assoc_in(board,mine_pos,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"mine","mine",-130428525),new cljs.core.Keyword(null,"state","state",-1988618099),new cljs.core.Keyword(null,"unknown","unknown",-935977881)], null))], 0));
} else {
return game__$2;
}
}),game__$1,cljs.core.range.cljs$core$IFn$_invoke$arity$1(mine_number));
});
var count_around_mines = (function (board,center){
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (acc,pos){
return (acc + ((minesweeper.game.cell_is_QMARK_(board,pos,new cljs.core.Keyword(null,"mine","mine",-130428525)))?(1):(0)));
}),(0),cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__28554_SHARP_){
return minesweeper.game.valid_pos_QMARK_(game,p1__28554_SHARP_);
}),cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__28553_SHARP_){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$3(cljs.core._PLUS_,p1__28553_SHARP_,center);
}),minesweeper.game.around_vec)));
});
var gen_numbers = (function (p__28593){
var map__28594 = p__28593;
var map__28594__$1 = cljs.core.__destructure_map(map__28594);
var game__$1 = map__28594__$1;
var board = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__28594__$1,new cljs.core.Keyword(null,"board","board",-1907017633));
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(game__$1,new cljs.core.Keyword(null,"board","board",-1907017633),cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (board__$1,pos){
if(minesweeper.game.cell_is_QMARK_(board__$1,pos,new cljs.core.Keyword(null,"mine","mine",-130428525))){
return board__$1;
} else {
var cnt = count_around_mines(board__$1,pos);
if((cnt === (0))){
return board__$1;
} else {
return cljs.core.assoc_in(board__$1,pos,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"number","number",1570378438),new cljs.core.Keyword(null,"number","number",1570378438),cnt,new cljs.core.Keyword(null,"state","state",-1988618099),new cljs.core.Keyword(null,"unknown","unknown",-935977881)], null));
}
}
}),board,(function (){var iter__5649__auto__ = (function minesweeper$game$init_board_$_iter__28598(s__28599){
return (new cljs.core.LazySeq(null,(function (){
var s__28599__$1 = s__28599;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__28599__$1);
if(temp__5825__auto__){
var xs__6385__auto__ = temp__5825__auto__;
var r = cljs.core.first(xs__6385__auto__);
var iterys__5645__auto__ = ((function (s__28599__$1,r,xs__6385__auto__,temp__5825__auto__,map__28594,map__28594__$1,game__$1,board,gen_mines,count_around_mines,map__28570,map__28570__$1,game,rows,cols,mine_number){
return (function minesweeper$game$init_board_$_iter__28598_$_iter__28600(s__28601){
return (new cljs.core.LazySeq(null,((function (s__28599__$1,r,xs__6385__auto__,temp__5825__auto__,map__28594,map__28594__$1,game__$1,board,gen_mines,count_around_mines,map__28570,map__28570__$1,game,rows,cols,mine_number){
return (function (){
var s__28601__$1 = s__28601;
while(true){
var temp__5825__auto____$1 = cljs.core.seq(s__28601__$1);
if(temp__5825__auto____$1){
var s__28601__$2 = temp__5825__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__28601__$2)){
var c__5647__auto__ = cljs.core.chunk_first(s__28601__$2);
var size__5648__auto__ = cljs.core.count(c__5647__auto__);
var b__28603 = cljs.core.chunk_buffer(size__5648__auto__);
if((function (){var i__28602 = (0);
while(true){
if((i__28602 < size__5648__auto__)){
var c = cljs.core._nth(c__5647__auto__,i__28602);
cljs.core.chunk_append(b__28603,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [r,c], null));

var G__28731 = (i__28602 + (1));
i__28602 = G__28731;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__28603),minesweeper$game$init_board_$_iter__28598_$_iter__28600(cljs.core.chunk_rest(s__28601__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__28603),null);
}
} else {
var c = cljs.core.first(s__28601__$2);
return cljs.core.cons(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [r,c], null),minesweeper$game$init_board_$_iter__28598_$_iter__28600(cljs.core.rest(s__28601__$2)));
}
} else {
return null;
}
break;
}
});})(s__28599__$1,r,xs__6385__auto__,temp__5825__auto__,map__28594,map__28594__$1,game__$1,board,gen_mines,count_around_mines,map__28570,map__28570__$1,game,rows,cols,mine_number))
,null,null));
});})(s__28599__$1,r,xs__6385__auto__,temp__5825__auto__,map__28594,map__28594__$1,game__$1,board,gen_mines,count_around_mines,map__28570,map__28570__$1,game,rows,cols,mine_number))
;
var fs__5646__auto__ = cljs.core.seq(iterys__5645__auto__(cljs.core.range.cljs$core$IFn$_invoke$arity$1(cols)));
if(fs__5646__auto__){
return cljs.core.concat.cljs$core$IFn$_invoke$arity$2(fs__5646__auto__,minesweeper$game$init_board_$_iter__28598(cljs.core.rest(s__28599__$1)));
} else {
var G__28735 = cljs.core.rest(s__28599__$1);
s__28599__$1 = G__28735;
continue;
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5649__auto__(cljs.core.range.cljs$core$IFn$_invoke$arity$1(rows));
})()));
});
return gen_numbers(gen_mines(game));
});
minesweeper.game.change_cell = (function minesweeper$game$change_cell(game,pos,new_state){
return minesweeper.game.emit_event(cljs.core.update.cljs$core$IFn$_invoke$arity$variadic(game,new cljs.core.Keyword(null,"board","board",-1907017633),cljs.core.update_in,pos,cljs.core.assoc,new cljs.core.Keyword(null,"state","state",-1988618099),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new_state], 0)),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"cell-changed","cell-changed",-1507831657),new cljs.core.Keyword(null,"pos","pos",-864607220),pos,new cljs.core.Keyword(null,"state","state",-1988618099),new_state], null));
});
minesweeper.game.try_flag = (function minesweeper$game$try_flag(p__28638,pos){
var map__28639 = p__28638;
var map__28639__$1 = cljs.core.__destructure_map(map__28639);
var game = map__28639__$1;
var board = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__28639__$1,new cljs.core.Keyword(null,"board","board",-1907017633));
var s_old = new cljs.core.Keyword(null,"state","state",-1988618099).cljs$core$IFn$_invoke$arity$1(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(board,pos));
var s_new = (function (){var G__28642 = s_old;
var G__28642__$1 = (((G__28642 instanceof cljs.core.Keyword))?G__28642.fqn:null);
switch (G__28642__$1) {
case "unknown":
return new cljs.core.Keyword(null,"flagged","flagged",-1918264054);

break;
case "flagged":
return new cljs.core.Keyword(null,"unknown","unknown",-935977881);

break;
default:
return s_old;

}
})();
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(s_old,s_new)){
return game;
} else {
return minesweeper.game.change_cell(game,pos,s_new);
}
});
minesweeper.game.all_mine_pos = (function minesweeper$game$all_mine_pos(p__28644){
var map__28645 = p__28644;
var map__28645__$1 = cljs.core.__destructure_map(map__28645);
var rows = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__28645__$1,new cljs.core.Keyword(null,"rows","rows",850049680));
var cols = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__28645__$1,new cljs.core.Keyword(null,"cols","cols",-1914801295));
var board = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__28645__$1,new cljs.core.Keyword(null,"board","board",-1907017633));
return cljs.core.filterv((function (p1__28643_SHARP_){
return minesweeper.game.cell_is_QMARK_(board,p1__28643_SHARP_,new cljs.core.Keyword(null,"mine","mine",-130428525));
}),(function (){var iter__5649__auto__ = (function minesweeper$game$all_mine_pos_$_iter__28646(s__28647){
return (new cljs.core.LazySeq(null,(function (){
var s__28647__$1 = s__28647;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__28647__$1);
if(temp__5825__auto__){
var xs__6385__auto__ = temp__5825__auto__;
var r = cljs.core.first(xs__6385__auto__);
var iterys__5645__auto__ = ((function (s__28647__$1,r,xs__6385__auto__,temp__5825__auto__,map__28645,map__28645__$1,rows,cols,board){
return (function minesweeper$game$all_mine_pos_$_iter__28646_$_iter__28648(s__28649){
return (new cljs.core.LazySeq(null,((function (s__28647__$1,r,xs__6385__auto__,temp__5825__auto__,map__28645,map__28645__$1,rows,cols,board){
return (function (){
var s__28649__$1 = s__28649;
while(true){
var temp__5825__auto____$1 = cljs.core.seq(s__28649__$1);
if(temp__5825__auto____$1){
var s__28649__$2 = temp__5825__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__28649__$2)){
var c__5647__auto__ = cljs.core.chunk_first(s__28649__$2);
var size__5648__auto__ = cljs.core.count(c__5647__auto__);
var b__28651 = cljs.core.chunk_buffer(size__5648__auto__);
if((function (){var i__28650 = (0);
while(true){
if((i__28650 < size__5648__auto__)){
var c = cljs.core._nth(c__5647__auto__,i__28650);
cljs.core.chunk_append(b__28651,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [r,c], null));

var G__28737 = (i__28650 + (1));
i__28650 = G__28737;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__28651),minesweeper$game$all_mine_pos_$_iter__28646_$_iter__28648(cljs.core.chunk_rest(s__28649__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__28651),null);
}
} else {
var c = cljs.core.first(s__28649__$2);
return cljs.core.cons(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [r,c], null),minesweeper$game$all_mine_pos_$_iter__28646_$_iter__28648(cljs.core.rest(s__28649__$2)));
}
} else {
return null;
}
break;
}
});})(s__28647__$1,r,xs__6385__auto__,temp__5825__auto__,map__28645,map__28645__$1,rows,cols,board))
,null,null));
});})(s__28647__$1,r,xs__6385__auto__,temp__5825__auto__,map__28645,map__28645__$1,rows,cols,board))
;
var fs__5646__auto__ = cljs.core.seq(iterys__5645__auto__(cljs.core.range.cljs$core$IFn$_invoke$arity$1(cols)));
if(fs__5646__auto__){
return cljs.core.concat.cljs$core$IFn$_invoke$arity$2(fs__5646__auto__,minesweeper$game$all_mine_pos_$_iter__28646(cljs.core.rest(s__28647__$1)));
} else {
var G__28738 = cljs.core.rest(s__28647__$1);
s__28647__$1 = G__28738;
continue;
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5649__auto__(cljs.core.range.cljs$core$IFn$_invoke$arity$1(rows));
})());
});
minesweeper.game.explode = (function minesweeper$game$explode(game,mine_pos){
return minesweeper.game.emit_event(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(minesweeper.game.change_cell(cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (game__$1,mine_pos__$1){
return cljs.core.update.cljs$core$IFn$_invoke$arity$variadic(game__$1,new cljs.core.Keyword(null,"board","board",-1907017633),cljs.core.update_in,mine_pos__$1,cljs.core.assoc,new cljs.core.Keyword(null,"state","state",-1988618099),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"revealed","revealed",-1090849585)], 0));
}),game,minesweeper.game.all_mine_pos(game)),mine_pos,new cljs.core.Keyword(null,"exploded","exploded",-931450631)),new cljs.core.Keyword(null,"state","state",-1988618099),new cljs.core.Keyword(null,"game-over","game-over",-607322695)),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"game-over","game-over",-607322695),new cljs.core.Keyword(null,"cause","cause",231901252),new cljs.core.Keyword(null,"lose","lose",-1493527476)], null));
});
minesweeper.game.expand_safe_zone = (function minesweeper$game$expand_safe_zone(p__28656,orig_pos){
var map__28658 = p__28656;
var map__28658__$1 = cljs.core.__destructure_map(map__28658);
var game = map__28658__$1;
var board = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__28658__$1,new cljs.core.Keyword(null,"board","board",-1907017633));
if(minesweeper.game.cell_is_QMARK_(board,orig_pos,new cljs.core.Keyword(null,"empty","empty",767870958))){
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (game__$1,pos){
var cell = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(board,pos);
if(((cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"type","type",1174270348).cljs$core$IFn$_invoke$arity$1(cell),new cljs.core.Keyword(null,"mine","mine",-130428525))) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"state","state",-1988618099).cljs$core$IFn$_invoke$arity$1(cell),new cljs.core.Keyword(null,"unknown","unknown",-935977881))))){
var G__28671 = minesweeper.game.change_cell(game__$1,pos,new cljs.core.Keyword(null,"revealed","revealed",-1090849585));
var G__28672 = pos;
return (minesweeper.game.expand_safe_zone.cljs$core$IFn$_invoke$arity$2 ? minesweeper.game.expand_safe_zone.cljs$core$IFn$_invoke$arity$2(G__28671,G__28672) : minesweeper.game.expand_safe_zone.call(null,G__28671,G__28672));
} else {
return game__$1;
}
}),game,cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p1__28655_SHARP_){
return minesweeper.game.valid_pos_QMARK_(game,p1__28655_SHARP_);
}),cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__28654_SHARP_){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$3(cljs.core._PLUS_,p1__28654_SHARP_,orig_pos);
}),minesweeper.game.around_vec)));
} else {
return game;
}
});
minesweeper.game.try_reveal = (function minesweeper$game$try_reveal(p__28673,pos){
var map__28675 = p__28673;
var map__28675__$1 = cljs.core.__destructure_map(map__28675);
var game = map__28675__$1;
var board = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__28675__$1,new cljs.core.Keyword(null,"board","board",-1907017633));
var cell = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(board,pos);
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"state","state",-1988618099).cljs$core$IFn$_invoke$arity$1(cell),new cljs.core.Keyword(null,"unknown","unknown",-935977881))){
return game;
} else {
var G__28676 = new cljs.core.Keyword(null,"type","type",1174270348).cljs$core$IFn$_invoke$arity$1(cell);
var G__28676__$1 = (((G__28676 instanceof cljs.core.Keyword))?G__28676.fqn:null);
switch (G__28676__$1) {
case "empty":
return minesweeper.game.expand_safe_zone(minesweeper.game.change_cell(game,pos,new cljs.core.Keyword(null,"revealed","revealed",-1090849585)),pos);

break;
case "number":
return minesweeper.game.change_cell(game,pos,new cljs.core.Keyword(null,"revealed","revealed",-1090849585));

break;
case "mine":
return minesweeper.game.explode(game,pos);

break;
default:
return game;

}
}
});
minesweeper.game.check_win = (function minesweeper$game$check_win(p__28690){
var map__28692 = p__28690;
var map__28692__$1 = cljs.core.__destructure_map(map__28692);
var game = map__28692__$1;
var board = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__28692__$1,new cljs.core.Keyword(null,"board","board",-1907017633));
var mine_number = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__28692__$1,new cljs.core.Keyword(null,"mine-number","mine-number",-546520377));
var flag_mine_cnt = cljs.core.count(cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p__28702){
var map__28703 = p__28702;
var map__28703__$1 = cljs.core.__destructure_map(map__28703);
var type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__28703__$1,new cljs.core.Keyword(null,"type","type",1174270348));
var state = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__28703__$1,new cljs.core.Keyword(null,"state","state",-1988618099));
return ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(type,new cljs.core.Keyword(null,"mine","mine",-130428525))) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(state,new cljs.core.Keyword(null,"flagged","flagged",-1918264054))));
}),cljs.core.mapcat.cljs$core$IFn$_invoke$arity$variadic(cljs.core.identity,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([board], 0))));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(flag_mine_cnt,mine_number)){
return minesweeper.game.emit_event(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(game,new cljs.core.Keyword(null,"state","state",-1988618099),new cljs.core.Keyword(null,"game-over","game-over",-607322695)),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"game-over","game-over",-607322695),new cljs.core.Keyword(null,"cause","cause",231901252),new cljs.core.Keyword(null,"lose","lose",-1493527476)], null));
} else {
return game;
}
});
minesweeper.game.make = (function minesweeper$game$make(board_rows,board_cols,mine_number,seed){
return new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"state","state",-1988618099),new cljs.core.Keyword(null,"ready","ready",1086465795),new cljs.core.Keyword(null,"random","random",-557811113),minesweeper.random.make_random(seed),new cljs.core.Keyword(null,"rows","rows",850049680),board_rows,new cljs.core.Keyword(null,"cols","cols",-1914801295),board_cols,new cljs.core.Keyword(null,"mine-number","mine-number",-546520377),mine_number,new cljs.core.Keyword(null,"board","board",-1907017633),cljs.core.vec(cljs.core.repeat.cljs$core$IFn$_invoke$arity$2(board_rows,cljs.core.vec(cljs.core.repeat.cljs$core$IFn$_invoke$arity$2(board_cols,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"empty","empty",767870958),new cljs.core.Keyword(null,"state","state",-1988618099),new cljs.core.Keyword(null,"unknown","unknown",-935977881)], null))))),new cljs.core.Keyword(null,"events","events",1792552201),cljs.core.PersistentVector.EMPTY], null);
});
minesweeper.game.handle = (function minesweeper$game$handle(game,p__28710){
var map__28711 = p__28710;
var map__28711__$1 = cljs.core.__destructure_map(map__28711);
var act_type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__28711__$1,new cljs.core.Keyword(null,"type","type",1174270348));
var act_pos = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__28711__$1,new cljs.core.Keyword(null,"pos","pos",-864607220));
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"state","state",-1988618099).cljs$core$IFn$_invoke$arity$1(game),new cljs.core.Keyword(null,"game-over","game-over",-607322695))){
var G__28712 = act_type;
var G__28712__$1 = (((G__28712 instanceof cljs.core.Keyword))?G__28712.fqn:null);
switch (G__28712__$1) {
case "flag":
return minesweeper.game.check_win(minesweeper.game.try_flag(minesweeper.game.clear_events(game),act_pos));

break;
case "reveal":
return minesweeper.game.try_reveal(minesweeper.game.clear_events((function (){var G__28713 = game;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"state","state",-1988618099).cljs$core$IFn$_invoke$arity$1(game),new cljs.core.Keyword(null,"ready","ready",1086465795))){
return minesweeper.game.init_board(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__28713,new cljs.core.Keyword(null,"state","state",-1988618099),new cljs.core.Keyword(null,"playing","playing",70013335)),act_pos);
} else {
return G__28713;
}
})()),act_pos);

break;
default:
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__28712__$1))));

}
} else {
return game;
}
});

//# sourceMappingURL=minesweeper.game.js.map
