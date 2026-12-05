goog.provide('minesweeper.game');
minesweeper.game.Pos = new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"tuple","tuple",-472667284),new cljs.core.Keyword(null,"int","int",-1741416922),new cljs.core.Keyword(null,"int","int",-1741416922)], null);
minesweeper.game.Action = new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"map","map",1371690461),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"enum","enum",1679018432),new cljs.core.Keyword(null,"flag","flag",1088647881),new cljs.core.Keyword(null,"reveal","reveal",-131374202)], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),minesweeper.game.Pos], null)], null);
minesweeper.game.CellState = new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"enum","enum",1679018432),new cljs.core.Keyword(null,"unknown","unknown",-935977881),new cljs.core.Keyword(null,"flagged","flagged",-1918264054),new cljs.core.Keyword(null,"revealed","revealed",-1090849585),new cljs.core.Keyword(null,"exploded","exploded",-931450631)], null);
minesweeper.game.Cell = new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"map","map",1371690461),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"enum","enum",1679018432),new cljs.core.Keyword(null,"empty","empty",767870958),new cljs.core.Keyword(null,"mine","mine",-130428525),new cljs.core.Keyword(null,"number","number",1570378438)], null)], null),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"number","number",1570378438),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"optional","optional",2053951509),true], null),new cljs.core.Keyword(null,"int","int",-1741416922)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"state","state",-1988618099),minesweeper.game.CellState], null)], null);
minesweeper.game.event_schema = (function minesweeper$game$event_schema(var_args){
var args__5903__auto__ = [];
var len__5897__auto___39389 = arguments.length;
var i__5898__auto___39390 = (0);
while(true){
if((i__5898__auto___39390 < len__5897__auto___39389)){
args__5903__auto__.push((arguments[i__5898__auto___39390]));

var G__39391 = (i__5898__auto___39390 + (1));
i__5898__auto___39390 = G__39391;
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
(minesweeper.game.event_schema.cljs$lang$applyTo = (function (seq39318){
var G__39319 = cljs.core.first(seq39318);
var seq39318__$1 = cljs.core.next(seq39318);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__39319,seq39318__$1);
}));

minesweeper.game.Event = new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"multi","multi",-190293005),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"dispatch","dispatch",1319337009),new cljs.core.Keyword(null,"type","type",1174270348)], null),minesweeper.game.event_schema.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"game-over","game-over",-607322695),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"cause","cause",231901252),new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"enum","enum",1679018432),new cljs.core.Keyword(null,"win","win",-1624642689),new cljs.core.Keyword(null,"lose","lose",-1493527476)], null)], null)], 0)),minesweeper.game.event_schema.cljs$core$IFn$_invoke$arity$variadic(new cljs.core.Keyword(null,"cell-changed","cell-changed",-1507831657),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"pos","pos",-864607220),minesweeper.game.Pos], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"state","state",-1988618099),minesweeper.game.CellState], null)], 0))], null);
minesweeper.game.Game = new cljs.core.PersistentVector(null, 8, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"map","map",1371690461),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"state","state",-1988618099),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"enum","enum",1679018432),new cljs.core.Keyword(null,"ready","ready",1086465795),new cljs.core.Keyword(null,"playing","playing",70013335),new cljs.core.Keyword(null,"game-over","game-over",-607322695)], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"random","random",-557811113),cljs.core.some_QMARK_], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"rows","rows",850049680),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"int","int",-1741416922),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"min","min",444991522),(1)], null)], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"cols","cols",-1914801295),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"int","int",-1741416922),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"min","min",444991522),(1)], null)], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"mine-number","mine-number",-546520377),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"int","int",-1741416922),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"min","min",444991522),(1)], null)], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"board","board",-1907017633),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"vector","vector",1902966158),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"vector","vector",1902966158),minesweeper.game.Cell], null)], null)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"events","events",1792552201),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"vector","vector",1902966158),minesweeper.game.Event], null)], null)], null);
minesweeper.game.emit_event = (function minesweeper$game$emit_event(game,event){
return cljs.core.update.cljs$core$IFn$_invoke$arity$4(game,new cljs.core.Keyword(null,"events","events",1792552201),cljs.core.conj,event);
});
minesweeper.game.clear_events = (function minesweeper$game$clear_events(game){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(game,new cljs.core.Keyword(null,"events","events",1792552201),cljs.core.PersistentVector.EMPTY);
});
minesweeper.game.find_events = (function minesweeper$game$find_events(game,event_type){
return cljs.core.seq(cljs.core.filterv((function (p1__39320_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"type","type",1174270348).cljs$core$IFn$_invoke$arity$1(p1__39320_SHARP_),event_type);
}),new cljs.core.Keyword(null,"events","events",1792552201).cljs$core$IFn$_invoke$arity$1(game)));
});
minesweeper.game.valid_pos_QMARK_ = (function minesweeper$game$valid_pos_QMARK_(p__39321,p__39322){
var map__39323 = p__39321;
var map__39323__$1 = cljs.core.__destructure_map(map__39323);
var rows = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39323__$1,new cljs.core.Keyword(null,"rows","rows",850049680));
var cols = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39323__$1,new cljs.core.Keyword(null,"cols","cols",-1914801295));
var vec__39324 = p__39322;
var r = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39324,(0),null);
var c = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39324,(1),null);
return ((((((0) <= r)) && ((r <= (rows - (1)))))) && (((((0) <= c)) && ((c <= (cols - (1)))))));
});
minesweeper.game.cell_is_QMARK_ = (function minesweeper$game$cell_is_QMARK_(var_args){
var args__5903__auto__ = [];
var len__5897__auto___39392 = arguments.length;
var i__5898__auto___39393 = (0);
while(true){
if((i__5898__auto___39393 < len__5897__auto___39392)){
args__5903__auto__.push((arguments[i__5898__auto___39393]));

var G__39394 = (i__5898__auto___39393 + (1));
i__5898__auto___39393 = G__39394;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((3) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((3)),(0),null)):null);
return minesweeper.game.cell_is_QMARK_.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),argseq__5904__auto__);
});

(minesweeper.game.cell_is_QMARK_.cljs$core$IFn$_invoke$arity$variadic = (function (board,p__39331,type,p__39332){
var vec__39333 = p__39331;
var r = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39333,(0),null);
var c = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39333,(1),null);
var vec__39336 = p__39332;
var state = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39336,(0),null);
var cell = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(board,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [r,c], null));
return ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"type","type",1174270348).cljs$core$IFn$_invoke$arity$1(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(board,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [r,c], null))),type)) && (((cljs.core.not(state)) || (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"state","state",-1988618099).cljs$core$IFn$_invoke$arity$1(cell),state)))));
}));

(minesweeper.game.cell_is_QMARK_.cljs$lang$maxFixedArity = (3));

/** @this {Function} */
(minesweeper.game.cell_is_QMARK_.cljs$lang$applyTo = (function (seq39327){
var G__39328 = cljs.core.first(seq39327);
var seq39327__$1 = cljs.core.next(seq39327);
var G__39329 = cljs.core.first(seq39327__$1);
var seq39327__$2 = cljs.core.next(seq39327__$1);
var G__39330 = cljs.core.first(seq39327__$2);
var seq39327__$3 = cljs.core.next(seq39327__$2);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__39328,G__39329,G__39330,seq39327__$3);
}));

minesweeper.game.around_pos = (function minesweeper$game$around_pos(game,pos){
return cljs.core.filterv((function (p1__39340_SHARP_){
return minesweeper.game.valid_pos_QMARK_(game,p1__39340_SHARP_);
}),cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__39339_SHARP_){
return cljs.core.mapv.cljs$core$IFn$_invoke$arity$3(cljs.core._PLUS_,p1__39339_SHARP_,pos);
}),new cljs.core.PersistentVector(null, 8, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(-1),(-1)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(-1),(0)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(-1),(1)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(1)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(1),(1)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(1),(0)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(1),(-1)], null),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(0),(-1)], null)], null)));
});
minesweeper.game.all_pos = (function minesweeper$game$all_pos(p__39341){
var map__39342 = p__39341;
var map__39342__$1 = cljs.core.__destructure_map(map__39342);
var rows = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39342__$1,new cljs.core.Keyword(null,"rows","rows",850049680));
var cols = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39342__$1,new cljs.core.Keyword(null,"cols","cols",-1914801295));
var iter__5649__auto__ = (function minesweeper$game$all_pos_$_iter__39343(s__39344){
return (new cljs.core.LazySeq(null,(function (){
var s__39344__$1 = s__39344;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__39344__$1);
if(temp__5825__auto__){
var xs__6385__auto__ = temp__5825__auto__;
var r = cljs.core.first(xs__6385__auto__);
var iterys__5645__auto__ = ((function (s__39344__$1,r,xs__6385__auto__,temp__5825__auto__,map__39342,map__39342__$1,rows,cols){
return (function minesweeper$game$all_pos_$_iter__39343_$_iter__39345(s__39346){
return (new cljs.core.LazySeq(null,((function (s__39344__$1,r,xs__6385__auto__,temp__5825__auto__,map__39342,map__39342__$1,rows,cols){
return (function (){
var s__39346__$1 = s__39346;
while(true){
var temp__5825__auto____$1 = cljs.core.seq(s__39346__$1);
if(temp__5825__auto____$1){
var s__39346__$2 = temp__5825__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__39346__$2)){
var c__5647__auto__ = cljs.core.chunk_first(s__39346__$2);
var size__5648__auto__ = cljs.core.count(c__5647__auto__);
var b__39348 = cljs.core.chunk_buffer(size__5648__auto__);
if((function (){var i__39347 = (0);
while(true){
if((i__39347 < size__5648__auto__)){
var c = cljs.core._nth(c__5647__auto__,i__39347);
cljs.core.chunk_append(b__39348,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [r,c], null));

var G__39395 = (i__39347 + (1));
i__39347 = G__39395;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__39348),minesweeper$game$all_pos_$_iter__39343_$_iter__39345(cljs.core.chunk_rest(s__39346__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__39348),null);
}
} else {
var c = cljs.core.first(s__39346__$2);
return cljs.core.cons(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [r,c], null),minesweeper$game$all_pos_$_iter__39343_$_iter__39345(cljs.core.rest(s__39346__$2)));
}
} else {
return null;
}
break;
}
});})(s__39344__$1,r,xs__6385__auto__,temp__5825__auto__,map__39342,map__39342__$1,rows,cols))
,null,null));
});})(s__39344__$1,r,xs__6385__auto__,temp__5825__auto__,map__39342,map__39342__$1,rows,cols))
;
var fs__5646__auto__ = cljs.core.seq(iterys__5645__auto__(cljs.core.range.cljs$core$IFn$_invoke$arity$1(cols)));
if(fs__5646__auto__){
return cljs.core.concat.cljs$core$IFn$_invoke$arity$2(fs__5646__auto__,minesweeper$game$all_pos_$_iter__39343(cljs.core.rest(s__39344__$1)));
} else {
var G__39396 = cljs.core.rest(s__39344__$1);
s__39344__$1 = G__39396;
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
});
minesweeper.game.count_cell = (function minesweeper$game$count_cell(p__39349,pred){
var map__39350 = p__39349;
var map__39350__$1 = cljs.core.__destructure_map(map__39350);
var game = map__39350__$1;
var board = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39350__$1,new cljs.core.Keyword(null,"board","board",-1907017633));
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (acc,pos){
return (acc + (cljs.core.truth_((function (){var G__39351 = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(board,pos);
return (pred.cljs$core$IFn$_invoke$arity$1 ? pred.cljs$core$IFn$_invoke$arity$1(G__39351) : pred.call(null,G__39351));
})())?(1):(0)));
}),(0),minesweeper.game.all_pos(game));
});
minesweeper.game.count_unflagged = (function minesweeper$game$count_unflagged(game){
return minesweeper.game.count_cell(game,(function (p1__39352_SHARP_){
return cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"state","state",-1988618099).cljs$core$IFn$_invoke$arity$1(p1__39352_SHARP_),new cljs.core.Keyword(null,"flagged","flagged",-1918264054));
}));
});
minesweeper.game.game_over = (function minesweeper$game$game_over(game,cause){
return minesweeper.game.emit_event(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(game,new cljs.core.Keyword(null,"state","state",-1988618099),new cljs.core.Keyword(null,"game-over","game-over",-607322695)),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"game-over","game-over",-607322695),new cljs.core.Keyword(null,"cause","cause",231901252),cause], null));
});
minesweeper.game.init_board = (function minesweeper$game$init_board(p__39353,safe_pos){
var map__39354 = p__39353;
var map__39354__$1 = cljs.core.__destructure_map(map__39354);
var game = map__39354__$1;
var rows = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39354__$1,new cljs.core.Keyword(null,"rows","rows",850049680));
var cols = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39354__$1,new cljs.core.Keyword(null,"cols","cols",-1914801295));
var mine_number = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39354__$1,new cljs.core.Keyword(null,"mine-number","mine-number",-546520377));
var gen_mines = (function (game__$1){
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (p__39355,_){
var map__39356 = p__39355;
var map__39356__$1 = cljs.core.__destructure_map(map__39356);
var game__$2 = map__39356__$1;
var board = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39356__$1,new cljs.core.Keyword(null,"board","board",-1907017633));
var random = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39356__$1,new cljs.core.Keyword(null,"random","random",-557811113));
var vec__39357 = minesweeper.random.next_int(random);
var rn = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39357,(0),null);
var random__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39357,(1),null);
var mine_pos = (function (){var i = cljs.core.mod(rn,(rows * cols));
while(true){
var pos = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.quot(i,cols),cljs.core.mod(i,cols)], null);
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(pos,safe_pos)) || (minesweeper.game.cell_is_QMARK_(board,pos,new cljs.core.Keyword(null,"mine","mine",-130428525))))){
var G__39397 = (i + (1));
i = G__39397;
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
}),(0),minesweeper.game.around_pos(game,center));
});
var gen_numbers = (function (p__39360){
var map__39361 = p__39360;
var map__39361__$1 = cljs.core.__destructure_map(map__39361);
var game__$1 = map__39361__$1;
var board = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39361__$1,new cljs.core.Keyword(null,"board","board",-1907017633));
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
}),board,minesweeper.game.all_pos(game__$1)));
});
return gen_numbers(gen_mines(game));
});
minesweeper.game.change_cell = (function minesweeper$game$change_cell(game,pos,new_state){
return minesweeper.game.emit_event(cljs.core.update.cljs$core$IFn$_invoke$arity$variadic(game,new cljs.core.Keyword(null,"board","board",-1907017633),cljs.core.update_in,pos,cljs.core.assoc,new cljs.core.Keyword(null,"state","state",-1988618099),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new_state], 0)),new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"cell-changed","cell-changed",-1507831657),new cljs.core.Keyword(null,"pos","pos",-864607220),pos,new cljs.core.Keyword(null,"state","state",-1988618099),new_state], null));
});
minesweeper.game.try_flag = (function minesweeper$game$try_flag(p__39362,pos){
var map__39363 = p__39362;
var map__39363__$1 = cljs.core.__destructure_map(map__39363);
var game = map__39363__$1;
var board = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39363__$1,new cljs.core.Keyword(null,"board","board",-1907017633));
var s_old = new cljs.core.Keyword(null,"state","state",-1988618099).cljs$core$IFn$_invoke$arity$1(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(board,pos));
var s_new = (function (){var G__39364 = s_old;
var G__39364__$1 = (((G__39364 instanceof cljs.core.Keyword))?G__39364.fqn:null);
switch (G__39364__$1) {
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
minesweeper.game.explode = (function minesweeper$game$explode(p__39366,mine_pos){
var map__39367 = p__39366;
var map__39367__$1 = cljs.core.__destructure_map(map__39367);
var game = map__39367__$1;
var board = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39367__$1,new cljs.core.Keyword(null,"board","board",-1907017633));
return minesweeper.game.game_over(minesweeper.game.change_cell(cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (game__$1,mine_pos__$1){
return cljs.core.update.cljs$core$IFn$_invoke$arity$variadic(game__$1,new cljs.core.Keyword(null,"board","board",-1907017633),cljs.core.update_in,mine_pos__$1,cljs.core.assoc,new cljs.core.Keyword(null,"state","state",-1988618099),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"revealed","revealed",-1090849585)], 0));
}),game,cljs.core.filterv((function (p1__39365_SHARP_){
return minesweeper.game.cell_is_QMARK_(board,p1__39365_SHARP_,new cljs.core.Keyword(null,"mine","mine",-130428525));
}),minesweeper.game.all_pos(game))),mine_pos,new cljs.core.Keyword(null,"exploded","exploded",-931450631)),new cljs.core.Keyword(null,"lose","lose",-1493527476));
});
minesweeper.game.expand_safe_zone = (function minesweeper$game$expand_safe_zone(p__39369,orig_pos){
var map__39370 = p__39369;
var map__39370__$1 = cljs.core.__destructure_map(map__39370);
var game = map__39370__$1;
var board = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39370__$1,new cljs.core.Keyword(null,"board","board",-1907017633));
if(minesweeper.game.cell_is_QMARK_(board,orig_pos,new cljs.core.Keyword(null,"empty","empty",767870958))){
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (game__$1,p__39371){
var vec__39372 = p__39371;
var pos = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39372,(0),null);
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39372,(1),null);
var G__39375 = minesweeper.game.change_cell(game__$1,pos,new cljs.core.Keyword(null,"revealed","revealed",-1090849585));
var G__39376 = pos;
return (minesweeper.game.expand_safe_zone.cljs$core$IFn$_invoke$arity$2 ? minesweeper.game.expand_safe_zone.cljs$core$IFn$_invoke$arity$2(G__39375,G__39376) : minesweeper.game.expand_safe_zone.call(null,G__39375,G__39376));
}),game,cljs.core.filter.cljs$core$IFn$_invoke$arity$2((function (p__39377){
var vec__39378 = p__39377;
var _ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39378,(0),null);
var c = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__39378,(1),null);
return ((cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"type","type",1174270348).cljs$core$IFn$_invoke$arity$1(c),new cljs.core.Keyword(null,"mine","mine",-130428525))) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"state","state",-1988618099).cljs$core$IFn$_invoke$arity$1(c),new cljs.core.Keyword(null,"unknown","unknown",-935977881))));
}),cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__39368_SHARP_){
return (new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[p1__39368_SHARP_,cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(board,p1__39368_SHARP_)],null));
}),minesweeper.game.around_pos(game,orig_pos))));
} else {
return game;
}
});
minesweeper.game.try_reveal = (function minesweeper$game$try_reveal(p__39381,pos){
var map__39382 = p__39381;
var map__39382__$1 = cljs.core.__destructure_map(map__39382);
var game = map__39382__$1;
var board = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39382__$1,new cljs.core.Keyword(null,"board","board",-1907017633));
var cell = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(board,pos);
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"state","state",-1988618099).cljs$core$IFn$_invoke$arity$1(cell),new cljs.core.Keyword(null,"unknown","unknown",-935977881))){
return game;
} else {
var G__39383 = new cljs.core.Keyword(null,"type","type",1174270348).cljs$core$IFn$_invoke$arity$1(cell);
var G__39383__$1 = (((G__39383 instanceof cljs.core.Keyword))?G__39383.fqn:null);
switch (G__39383__$1) {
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
minesweeper.game.check_win = (function minesweeper$game$check_win(p__39385){
var map__39386 = p__39385;
var map__39386__$1 = cljs.core.__destructure_map(map__39386);
var game = map__39386__$1;
var mine_number = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__39386__$1,new cljs.core.Keyword(null,"mine-number","mine-number",-546520377));
var flagged_mine_cnt = minesweeper.game.count_cell(game,(function (p1__39384_SHARP_){
return ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"type","type",1174270348).cljs$core$IFn$_invoke$arity$1(p1__39384_SHARP_),new cljs.core.Keyword(null,"mine","mine",-130428525))) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"state","state",-1988618099).cljs$core$IFn$_invoke$arity$1(p1__39384_SHARP_),new cljs.core.Keyword(null,"flagged","flagged",-1918264054))));
}));
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(flagged_mine_cnt,mine_number)){
return minesweeper.game.game_over(game,new cljs.core.Keyword(null,"win","win",-1624642689));
} else {
return game;
}
});
minesweeper.game.make = (function minesweeper$game$make(rows,cols,mine_number,seed){
return new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"state","state",-1988618099),new cljs.core.Keyword(null,"ready","ready",1086465795),new cljs.core.Keyword(null,"random","random",-557811113),minesweeper.random.make_random(seed),new cljs.core.Keyword(null,"rows","rows",850049680),rows,new cljs.core.Keyword(null,"cols","cols",-1914801295),cols,new cljs.core.Keyword(null,"mine-number","mine-number",-546520377),mine_number,new cljs.core.Keyword(null,"board","board",-1907017633),cljs.core.vec(cljs.core.repeat.cljs$core$IFn$_invoke$arity$2(rows,cljs.core.vec(cljs.core.repeat.cljs$core$IFn$_invoke$arity$2(cols,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"empty","empty",767870958),new cljs.core.Keyword(null,"state","state",-1988618099),new cljs.core.Keyword(null,"unknown","unknown",-935977881)], null))))),new cljs.core.Keyword(null,"events","events",1792552201),cljs.core.PersistentVector.EMPTY], null);
});
minesweeper.game.handle = (function minesweeper$game$handle(game,action){
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"state","state",-1988618099).cljs$core$IFn$_invoke$arity$1(game),new cljs.core.Keyword(null,"game-over","game-over",-607322695))){
var G__39387 = new cljs.core.Keyword(null,"type","type",1174270348).cljs$core$IFn$_invoke$arity$1(action);
var G__39387__$1 = (((G__39387 instanceof cljs.core.Keyword))?G__39387.fqn:null);
switch (G__39387__$1) {
case "flag":
return minesweeper.game.check_win(minesweeper.game.try_flag(minesweeper.game.clear_events(game),new cljs.core.Keyword(null,"pos","pos",-864607220).cljs$core$IFn$_invoke$arity$1(action)));

break;
case "reveal":
return minesweeper.game.try_reveal((function (){var G__39388 = minesweeper.game.clear_events(game);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"state","state",-1988618099).cljs$core$IFn$_invoke$arity$1(game),new cljs.core.Keyword(null,"ready","ready",1086465795))){
return minesweeper.game.init_board(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__39388,new cljs.core.Keyword(null,"state","state",-1988618099),new cljs.core.Keyword(null,"playing","playing",70013335)),new cljs.core.Keyword(null,"pos","pos",-864607220).cljs$core$IFn$_invoke$arity$1(action));
} else {
return G__39388;
}
})(),new cljs.core.Keyword(null,"pos","pos",-864607220).cljs$core$IFn$_invoke$arity$1(action));

break;
default:
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__39387__$1))));

}
} else {
return game;
}
});

//# sourceMappingURL=minesweeper.game.js.map
