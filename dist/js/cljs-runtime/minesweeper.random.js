goog.provide('minesweeper.random');
minesweeper.random.make_random = (function minesweeper$random$make_random(seed){
return seed;
});
minesweeper.random.next_int = (function minesweeper$random$next_int(random){
var n = cljs.core.mod((random * (16807)),(2147483647));
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [n,n], null);
});
minesweeper.random.random_seed = (function minesweeper$random$random_seed(){
return ((cljs.core.rand.cljs$core$IFn$_invoke$arity$0() * (100000)) | 0);
});

//# sourceMappingURL=minesweeper.random.js.map
