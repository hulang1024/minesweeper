goog.provide('cljs.repl');
cljs.repl.print_doc = (function cljs$repl$print_doc(p__46822){
var map__46824 = p__46822;
var map__46824__$1 = cljs.core.__destructure_map(map__46824);
var m = map__46824__$1;
var n = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46824__$1,new cljs.core.Keyword(null,"ns","ns",441598760));
var nm = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46824__$1,new cljs.core.Keyword(null,"name","name",1843675177));
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["-------------------------"], 0));

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(function (){var or__5162__auto__ = new cljs.core.Keyword(null,"spec","spec",347520401).cljs$core$IFn$_invoke$arity$1(m);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var temp__5825__auto__ = new cljs.core.Keyword(null,"ns","ns",441598760).cljs$core$IFn$_invoke$arity$1(m);
if(cljs.core.truth_(temp__5825__auto__)){
var ns = temp__5825__auto__;
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ns)+"/");
} else {
return null;
}
})())+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(m)));
}
})()], 0));

if(cljs.core.truth_(new cljs.core.Keyword(null,"protocol","protocol",652470118).cljs$core$IFn$_invoke$arity$1(m))){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Protocol"], 0));
} else {
}

if(cljs.core.truth_(new cljs.core.Keyword(null,"forms","forms",2045992350).cljs$core$IFn$_invoke$arity$1(m))){
var seq__46826_47038 = cljs.core.seq(new cljs.core.Keyword(null,"forms","forms",2045992350).cljs$core$IFn$_invoke$arity$1(m));
var chunk__46827_47039 = null;
var count__46828_47040 = (0);
var i__46829_47041 = (0);
while(true){
if((i__46829_47041 < count__46828_47040)){
var f_47043 = chunk__46827_47039.cljs$core$IIndexed$_nth$arity$2(null,i__46829_47041);
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["  ",f_47043], 0));


var G__47047 = seq__46826_47038;
var G__47048 = chunk__46827_47039;
var G__47049 = count__46828_47040;
var G__47050 = (i__46829_47041 + (1));
seq__46826_47038 = G__47047;
chunk__46827_47039 = G__47048;
count__46828_47040 = G__47049;
i__46829_47041 = G__47050;
continue;
} else {
var temp__5825__auto___47056 = cljs.core.seq(seq__46826_47038);
if(temp__5825__auto___47056){
var seq__46826_47058__$1 = temp__5825__auto___47056;
if(cljs.core.chunked_seq_QMARK_(seq__46826_47058__$1)){
var c__5694__auto___47059 = cljs.core.chunk_first(seq__46826_47058__$1);
var G__47060 = cljs.core.chunk_rest(seq__46826_47058__$1);
var G__47061 = c__5694__auto___47059;
var G__47062 = cljs.core.count(c__5694__auto___47059);
var G__47063 = (0);
seq__46826_47038 = G__47060;
chunk__46827_47039 = G__47061;
count__46828_47040 = G__47062;
i__46829_47041 = G__47063;
continue;
} else {
var f_47064 = cljs.core.first(seq__46826_47058__$1);
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["  ",f_47064], 0));


var G__47065 = cljs.core.next(seq__46826_47058__$1);
var G__47066 = null;
var G__47067 = (0);
var G__47068 = (0);
seq__46826_47038 = G__47065;
chunk__46827_47039 = G__47066;
count__46828_47040 = G__47067;
i__46829_47041 = G__47068;
continue;
}
} else {
}
}
break;
}
} else {
if(cljs.core.truth_(new cljs.core.Keyword(null,"arglists","arglists",1661989754).cljs$core$IFn$_invoke$arity$1(m))){
var arglists_47069 = new cljs.core.Keyword(null,"arglists","arglists",1661989754).cljs$core$IFn$_invoke$arity$1(m);
if(cljs.core.truth_((function (){var or__5162__auto__ = new cljs.core.Keyword(null,"macro","macro",-867863404).cljs$core$IFn$_invoke$arity$1(m);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return new cljs.core.Keyword(null,"repl-special-function","repl-special-function",1262603725).cljs$core$IFn$_invoke$arity$1(m);
}
})())){
cljs.core.prn.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([arglists_47069], 0));
} else {
cljs.core.prn.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Symbol(null,"quote","quote",1377916282,null),cljs.core.first(arglists_47069)))?cljs.core.second(arglists_47069):arglists_47069)], 0));
}
} else {
}
}

if(cljs.core.truth_(new cljs.core.Keyword(null,"special-form","special-form",-1326536374).cljs$core$IFn$_invoke$arity$1(m))){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Special Form"], 0));

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",new cljs.core.Keyword(null,"doc","doc",1913296891).cljs$core$IFn$_invoke$arity$1(m)], 0));

if(cljs.core.contains_QMARK_(m,new cljs.core.Keyword(null,"url","url",276297046))){
if(cljs.core.truth_(new cljs.core.Keyword(null,"url","url",276297046).cljs$core$IFn$_invoke$arity$1(m))){
return cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(""+"\n  Please see http://clojure.org/"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"url","url",276297046).cljs$core$IFn$_invoke$arity$1(m)))], 0));
} else {
return null;
}
} else {
return cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(""+"\n  Please see http://clojure.org/special_forms#"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"name","name",1843675177).cljs$core$IFn$_invoke$arity$1(m)))], 0));
}
} else {
if(cljs.core.truth_(new cljs.core.Keyword(null,"macro","macro",-867863404).cljs$core$IFn$_invoke$arity$1(m))){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Macro"], 0));
} else {
}

if(cljs.core.truth_(new cljs.core.Keyword(null,"spec","spec",347520401).cljs$core$IFn$_invoke$arity$1(m))){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Spec"], 0));
} else {
}

if(cljs.core.truth_(new cljs.core.Keyword(null,"repl-special-function","repl-special-function",1262603725).cljs$core$IFn$_invoke$arity$1(m))){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["REPL Special Function"], 0));
} else {
}

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",new cljs.core.Keyword(null,"doc","doc",1913296891).cljs$core$IFn$_invoke$arity$1(m)], 0));

if(cljs.core.truth_(new cljs.core.Keyword(null,"protocol","protocol",652470118).cljs$core$IFn$_invoke$arity$1(m))){
var seq__46841_47070 = cljs.core.seq(new cljs.core.Keyword(null,"methods","methods",453930866).cljs$core$IFn$_invoke$arity$1(m));
var chunk__46842_47071 = null;
var count__46843_47072 = (0);
var i__46844_47073 = (0);
while(true){
if((i__46844_47073 < count__46843_47072)){
var vec__46863_47074 = chunk__46842_47071.cljs$core$IIndexed$_nth$arity$2(null,i__46844_47073);
var name_47075 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__46863_47074,(0),null);
var map__46866_47076 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__46863_47074,(1),null);
var map__46866_47077__$1 = cljs.core.__destructure_map(map__46866_47076);
var doc_47078 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46866_47077__$1,new cljs.core.Keyword(null,"doc","doc",1913296891));
var arglists_47079 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46866_47077__$1,new cljs.core.Keyword(null,"arglists","arglists",1661989754));
cljs.core.println();

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",name_47075], 0));

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",arglists_47079], 0));

if(cljs.core.truth_(doc_47078)){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",doc_47078], 0));
} else {
}


var G__47080 = seq__46841_47070;
var G__47081 = chunk__46842_47071;
var G__47082 = count__46843_47072;
var G__47083 = (i__46844_47073 + (1));
seq__46841_47070 = G__47080;
chunk__46842_47071 = G__47081;
count__46843_47072 = G__47082;
i__46844_47073 = G__47083;
continue;
} else {
var temp__5825__auto___47084 = cljs.core.seq(seq__46841_47070);
if(temp__5825__auto___47084){
var seq__46841_47088__$1 = temp__5825__auto___47084;
if(cljs.core.chunked_seq_QMARK_(seq__46841_47088__$1)){
var c__5694__auto___47089 = cljs.core.chunk_first(seq__46841_47088__$1);
var G__47090 = cljs.core.chunk_rest(seq__46841_47088__$1);
var G__47091 = c__5694__auto___47089;
var G__47092 = cljs.core.count(c__5694__auto___47089);
var G__47093 = (0);
seq__46841_47070 = G__47090;
chunk__46842_47071 = G__47091;
count__46843_47072 = G__47092;
i__46844_47073 = G__47093;
continue;
} else {
var vec__46872_47094 = cljs.core.first(seq__46841_47088__$1);
var name_47095 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__46872_47094,(0),null);
var map__46875_47096 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__46872_47094,(1),null);
var map__46875_47097__$1 = cljs.core.__destructure_map(map__46875_47096);
var doc_47098 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46875_47097__$1,new cljs.core.Keyword(null,"doc","doc",1913296891));
var arglists_47099 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46875_47097__$1,new cljs.core.Keyword(null,"arglists","arglists",1661989754));
cljs.core.println();

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",name_47095], 0));

cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",arglists_47099], 0));

if(cljs.core.truth_(doc_47098)){
cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([" ",doc_47098], 0));
} else {
}


var G__47100 = cljs.core.next(seq__46841_47088__$1);
var G__47101 = null;
var G__47102 = (0);
var G__47103 = (0);
seq__46841_47070 = G__47100;
chunk__46842_47071 = G__47101;
count__46843_47072 = G__47102;
i__46844_47073 = G__47103;
continue;
}
} else {
}
}
break;
}
} else {
}

if(cljs.core.truth_(n)){
var temp__5825__auto__ = cljs.spec.alpha.get_spec(cljs.core.symbol.cljs$core$IFn$_invoke$arity$2((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.ns_name(n))),cljs.core.name(nm)));
if(cljs.core.truth_(temp__5825__auto__)){
var fnspec = temp__5825__auto__;
cljs.core.print.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["Spec"], 0));

var seq__46880 = cljs.core.seq(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"args","args",1315556576),new cljs.core.Keyword(null,"ret","ret",-468222814),new cljs.core.Keyword(null,"fn","fn",-1175266204)], null));
var chunk__46881 = null;
var count__46882 = (0);
var i__46883 = (0);
while(true){
if((i__46883 < count__46882)){
var role = chunk__46881.cljs$core$IIndexed$_nth$arity$2(null,i__46883);
var temp__5825__auto___47105__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(fnspec,role);
if(cljs.core.truth_(temp__5825__auto___47105__$1)){
var spec_47110 = temp__5825__auto___47105__$1;
cljs.core.print.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(""+"\n "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.name(role))+":"),cljs.spec.alpha.describe(spec_47110)], 0));
} else {
}


var G__47112 = seq__46880;
var G__47113 = chunk__46881;
var G__47114 = count__46882;
var G__47115 = (i__46883 + (1));
seq__46880 = G__47112;
chunk__46881 = G__47113;
count__46882 = G__47114;
i__46883 = G__47115;
continue;
} else {
var temp__5825__auto____$1 = cljs.core.seq(seq__46880);
if(temp__5825__auto____$1){
var seq__46880__$1 = temp__5825__auto____$1;
if(cljs.core.chunked_seq_QMARK_(seq__46880__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__46880__$1);
var G__47116 = cljs.core.chunk_rest(seq__46880__$1);
var G__47117 = c__5694__auto__;
var G__47118 = cljs.core.count(c__5694__auto__);
var G__47119 = (0);
seq__46880 = G__47116;
chunk__46881 = G__47117;
count__46882 = G__47118;
i__46883 = G__47119;
continue;
} else {
var role = cljs.core.first(seq__46880__$1);
var temp__5825__auto___47120__$2 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(fnspec,role);
if(cljs.core.truth_(temp__5825__auto___47120__$2)){
var spec_47121 = temp__5825__auto___47120__$2;
cljs.core.print.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(""+"\n "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.name(role))+":"),cljs.spec.alpha.describe(spec_47121)], 0));
} else {
}


var G__47125 = cljs.core.next(seq__46880__$1);
var G__47126 = null;
var G__47127 = (0);
var G__47128 = (0);
seq__46880 = G__47125;
chunk__46881 = G__47126;
count__46882 = G__47127;
i__46883 = G__47128;
continue;
}
} else {
return null;
}
}
break;
}
} else {
return null;
}
} else {
return null;
}
}
});
/**
 * Constructs a data representation for a Error with keys:
 *  :cause - root cause message
 *  :phase - error phase
 *  :via - cause chain, with cause keys:
 *           :type - exception class symbol
 *           :message - exception message
 *           :data - ex-data
 *           :at - top stack element
 *  :trace - root cause stack elements
 */
cljs.repl.Error__GT_map = (function cljs$repl$Error__GT_map(o){
return cljs.core.Throwable__GT_map(o);
});
/**
 * Returns an analysis of the phase, error, cause, and location of an error that occurred
 *   based on Throwable data, as returned by Throwable->map. All attributes other than phase
 *   are optional:
 *  :clojure.error/phase - keyword phase indicator, one of:
 *    :read-source :compile-syntax-check :compilation :macro-syntax-check :macroexpansion
 *    :execution :read-eval-result :print-eval-result
 *  :clojure.error/source - file name (no path)
 *  :clojure.error/line - integer line number
 *  :clojure.error/column - integer column number
 *  :clojure.error/symbol - symbol being expanded/compiled/invoked
 *  :clojure.error/class - cause exception class symbol
 *  :clojure.error/cause - cause exception message
 *  :clojure.error/spec - explain-data for spec error
 */
cljs.repl.ex_triage = (function cljs$repl$ex_triage(datafied_throwable){
var map__46905 = datafied_throwable;
var map__46905__$1 = cljs.core.__destructure_map(map__46905);
var via = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46905__$1,new cljs.core.Keyword(null,"via","via",-1904457336));
var trace = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46905__$1,new cljs.core.Keyword(null,"trace","trace",-1082747415));
var phase = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__46905__$1,new cljs.core.Keyword(null,"phase","phase",575722892),new cljs.core.Keyword(null,"execution","execution",253283524));
var map__46906 = cljs.core.last(via);
var map__46906__$1 = cljs.core.__destructure_map(map__46906);
var type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46906__$1,new cljs.core.Keyword(null,"type","type",1174270348));
var message = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46906__$1,new cljs.core.Keyword(null,"message","message",-406056002));
var data = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46906__$1,new cljs.core.Keyword(null,"data","data",-232669377));
var map__46907 = data;
var map__46907__$1 = cljs.core.__destructure_map(map__46907);
var problems = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46907__$1,new cljs.core.Keyword("cljs.spec.alpha","problems","cljs.spec.alpha/problems",447400814));
var fn = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46907__$1,new cljs.core.Keyword("cljs.spec.alpha","fn","cljs.spec.alpha/fn",408600443));
var caller = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46907__$1,new cljs.core.Keyword("cljs.spec.test.alpha","caller","cljs.spec.test.alpha/caller",-398302390));
var map__46908 = new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(cljs.core.first(via));
var map__46908__$1 = cljs.core.__destructure_map(map__46908);
var top_data = map__46908__$1;
var source = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46908__$1,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397));
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3((function (){var G__46912 = phase;
var G__46912__$1 = (((G__46912 instanceof cljs.core.Keyword))?G__46912.fqn:null);
switch (G__46912__$1) {
case "read-source":
var map__46919 = data;
var map__46919__$1 = cljs.core.__destructure_map(map__46919);
var line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46919__$1,new cljs.core.Keyword("clojure.error","line","clojure.error/line",-1816287471));
var column = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46919__$1,new cljs.core.Keyword("clojure.error","column","clojure.error/column",304721553));
var G__46920 = cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"data","data",-232669377).cljs$core$IFn$_invoke$arity$1(cljs.core.second(via)),top_data], 0));
var G__46920__$1 = (cljs.core.truth_(source)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__46920,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397),source):G__46920);
var G__46920__$2 = (cljs.core.truth_((function (){var fexpr__46921 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["NO_SOURCE_PATH",null,"NO_SOURCE_FILE",null], null), null);
return (fexpr__46921.cljs$core$IFn$_invoke$arity$1 ? fexpr__46921.cljs$core$IFn$_invoke$arity$1(source) : fexpr__46921.call(null,source));
})())?cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(G__46920__$1,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397)):G__46920__$1);
if(cljs.core.truth_(message)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__46920__$2,new cljs.core.Keyword("clojure.error","cause","clojure.error/cause",-1879175742),message);
} else {
return G__46920__$2;
}

break;
case "compile-syntax-check":
case "compilation":
case "macro-syntax-check":
case "macroexpansion":
var G__46922 = top_data;
var G__46922__$1 = (cljs.core.truth_(source)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__46922,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397),source):G__46922);
var G__46922__$2 = (cljs.core.truth_((function (){var fexpr__46926 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["NO_SOURCE_PATH",null,"NO_SOURCE_FILE",null], null), null);
return (fexpr__46926.cljs$core$IFn$_invoke$arity$1 ? fexpr__46926.cljs$core$IFn$_invoke$arity$1(source) : fexpr__46926.call(null,source));
})())?cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(G__46922__$1,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397)):G__46922__$1);
var G__46922__$3 = (cljs.core.truth_(type)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__46922__$2,new cljs.core.Keyword("clojure.error","class","clojure.error/class",278435890),type):G__46922__$2);
var G__46922__$4 = (cljs.core.truth_(message)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__46922__$3,new cljs.core.Keyword("clojure.error","cause","clojure.error/cause",-1879175742),message):G__46922__$3);
if(cljs.core.truth_(problems)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__46922__$4,new cljs.core.Keyword("clojure.error","spec","clojure.error/spec",2055032595),data);
} else {
return G__46922__$4;
}

break;
case "read-eval-result":
case "print-eval-result":
var vec__46932 = cljs.core.first(trace);
var source__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__46932,(0),null);
var method = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__46932,(1),null);
var file = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__46932,(2),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__46932,(3),null);
var G__46936 = top_data;
var G__46936__$1 = (cljs.core.truth_(line)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__46936,new cljs.core.Keyword("clojure.error","line","clojure.error/line",-1816287471),line):G__46936);
var G__46936__$2 = (cljs.core.truth_(file)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__46936__$1,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397),file):G__46936__$1);
var G__46936__$3 = (cljs.core.truth_((function (){var and__5160__auto__ = source__$1;
if(cljs.core.truth_(and__5160__auto__)){
return method;
} else {
return and__5160__auto__;
}
})())?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__46936__$2,new cljs.core.Keyword("clojure.error","symbol","clojure.error/symbol",1544821994),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[source__$1,method],null))):G__46936__$2);
var G__46936__$4 = (cljs.core.truth_(type)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__46936__$3,new cljs.core.Keyword("clojure.error","class","clojure.error/class",278435890),type):G__46936__$3);
if(cljs.core.truth_(message)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__46936__$4,new cljs.core.Keyword("clojure.error","cause","clojure.error/cause",-1879175742),message);
} else {
return G__46936__$4;
}

break;
case "execution":
var vec__46940 = cljs.core.first(trace);
var source__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__46940,(0),null);
var method = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__46940,(1),null);
var file = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__46940,(2),null);
var line = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__46940,(3),null);
var file__$1 = cljs.core.first(cljs.core.remove.cljs$core$IFn$_invoke$arity$2((function (p1__46897_SHARP_){
var or__5162__auto__ = (p1__46897_SHARP_ == null);
if(or__5162__auto__){
return or__5162__auto__;
} else {
var fexpr__46944 = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["NO_SOURCE_PATH",null,"NO_SOURCE_FILE",null], null), null);
return (fexpr__46944.cljs$core$IFn$_invoke$arity$1 ? fexpr__46944.cljs$core$IFn$_invoke$arity$1(p1__46897_SHARP_) : fexpr__46944.call(null,p1__46897_SHARP_));
}
}),new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"file","file",-1269645878).cljs$core$IFn$_invoke$arity$1(caller),file], null)));
var err_line = (function (){var or__5162__auto__ = new cljs.core.Keyword(null,"line","line",212345235).cljs$core$IFn$_invoke$arity$1(caller);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return line;
}
})();
var G__46948 = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword("clojure.error","class","clojure.error/class",278435890),type], null);
var G__46948__$1 = (cljs.core.truth_(err_line)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__46948,new cljs.core.Keyword("clojure.error","line","clojure.error/line",-1816287471),err_line):G__46948);
var G__46948__$2 = (cljs.core.truth_(message)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__46948__$1,new cljs.core.Keyword("clojure.error","cause","clojure.error/cause",-1879175742),message):G__46948__$1);
var G__46948__$3 = (cljs.core.truth_((function (){var or__5162__auto__ = fn;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var and__5160__auto__ = source__$1;
if(cljs.core.truth_(and__5160__auto__)){
return method;
} else {
return and__5160__auto__;
}
}
})())?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__46948__$2,new cljs.core.Keyword("clojure.error","symbol","clojure.error/symbol",1544821994),(function (){var or__5162__auto__ = fn;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return (new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[source__$1,method],null));
}
})()):G__46948__$2);
var G__46948__$4 = (cljs.core.truth_(file__$1)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__46948__$3,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397),file__$1):G__46948__$3);
if(cljs.core.truth_(problems)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__46948__$4,new cljs.core.Keyword("clojure.error","spec","clojure.error/spec",2055032595),data);
} else {
return G__46948__$4;
}

break;
default:
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__46912__$1))));

}
})(),new cljs.core.Keyword("clojure.error","phase","clojure.error/phase",275140358),phase);
});
/**
 * Returns a string from exception data, as produced by ex-triage.
 *   The first line summarizes the exception phase and location.
 *   The subsequent lines describe the cause.
 */
cljs.repl.ex_str = (function cljs$repl$ex_str(p__46977){
var map__46978 = p__46977;
var map__46978__$1 = cljs.core.__destructure_map(map__46978);
var triage_data = map__46978__$1;
var phase = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46978__$1,new cljs.core.Keyword("clojure.error","phase","clojure.error/phase",275140358));
var source = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46978__$1,new cljs.core.Keyword("clojure.error","source","clojure.error/source",-2011936397));
var line = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46978__$1,new cljs.core.Keyword("clojure.error","line","clojure.error/line",-1816287471));
var column = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46978__$1,new cljs.core.Keyword("clojure.error","column","clojure.error/column",304721553));
var symbol = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46978__$1,new cljs.core.Keyword("clojure.error","symbol","clojure.error/symbol",1544821994));
var class$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46978__$1,new cljs.core.Keyword("clojure.error","class","clojure.error/class",278435890));
var cause = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46978__$1,new cljs.core.Keyword("clojure.error","cause","clojure.error/cause",-1879175742));
var spec = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46978__$1,new cljs.core.Keyword("clojure.error","spec","clojure.error/spec",2055032595));
var loc = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var or__5162__auto__ = source;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "<cljs repl>";
}
})())+":"+cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var or__5162__auto__ = line;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return (1);
}
})())+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(column)?(""+":"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(column)):"")));
var class_name = cljs.core.name((function (){var or__5162__auto__ = class$;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return "";
}
})());
var simple_class = class_name;
var cause_type = ((cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, ["RuntimeException",null,"Exception",null], null), null),simple_class))?"":(""+" ("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(simple_class)+")"));
var format = goog.string.format;
var G__46986 = phase;
var G__46986__$1 = (((G__46986 instanceof cljs.core.Keyword))?G__46986.fqn:null);
switch (G__46986__$1) {
case "read-source":
return (format.cljs$core$IFn$_invoke$arity$3 ? format.cljs$core$IFn$_invoke$arity$3("Syntax error reading source at (%s).\n%s\n",loc,cause) : format.call(null,"Syntax error reading source at (%s).\n%s\n",loc,cause));

break;
case "macro-syntax-check":
var G__46991 = "Syntax error macroexpanding %sat (%s).\n%s";
var G__46992 = (cljs.core.truth_(symbol)?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(symbol)+" "):"");
var G__46993 = loc;
var G__46994 = (cljs.core.truth_(spec)?(function (){var sb__5816__auto__ = (new goog.string.StringBuffer());
var _STAR_print_newline_STAR__orig_val__46995_47190 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_fn_STAR__orig_val__46996_47191 = cljs.core._STAR_print_fn_STAR_;
var _STAR_print_newline_STAR__temp_val__46997_47192 = true;
var _STAR_print_fn_STAR__temp_val__46998_47193 = (function (x__5817__auto__){
return sb__5816__auto__.append(x__5817__auto__);
});
(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__46997_47192);

(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__temp_val__46998_47193);

try{cljs.spec.alpha.explain_out(cljs.core.update.cljs$core$IFn$_invoke$arity$3(spec,new cljs.core.Keyword("cljs.spec.alpha","problems","cljs.spec.alpha/problems",447400814),(function (probs){
return cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__46963_SHARP_){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(p1__46963_SHARP_,new cljs.core.Keyword(null,"in","in",-1531184865));
}),probs);
}))
);
}finally {(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__orig_val__46996_47191);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__46995_47190);
}
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sb__5816__auto__));
})():(format.cljs$core$IFn$_invoke$arity$2 ? format.cljs$core$IFn$_invoke$arity$2("%s\n",cause) : format.call(null,"%s\n",cause)));
return (format.cljs$core$IFn$_invoke$arity$4 ? format.cljs$core$IFn$_invoke$arity$4(G__46991,G__46992,G__46993,G__46994) : format.call(null,G__46991,G__46992,G__46993,G__46994));

break;
case "macroexpansion":
var G__47001 = "Unexpected error%s macroexpanding %sat (%s).\n%s\n";
var G__47002 = cause_type;
var G__47003 = (cljs.core.truth_(symbol)?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(symbol)+" "):"");
var G__47004 = loc;
var G__47005 = cause;
return (format.cljs$core$IFn$_invoke$arity$5 ? format.cljs$core$IFn$_invoke$arity$5(G__47001,G__47002,G__47003,G__47004,G__47005) : format.call(null,G__47001,G__47002,G__47003,G__47004,G__47005));

break;
case "compile-syntax-check":
var G__47007 = "Syntax error%s compiling %sat (%s).\n%s\n";
var G__47008 = cause_type;
var G__47009 = (cljs.core.truth_(symbol)?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(symbol)+" "):"");
var G__47010 = loc;
var G__47011 = cause;
return (format.cljs$core$IFn$_invoke$arity$5 ? format.cljs$core$IFn$_invoke$arity$5(G__47007,G__47008,G__47009,G__47010,G__47011) : format.call(null,G__47007,G__47008,G__47009,G__47010,G__47011));

break;
case "compilation":
var G__47012 = "Unexpected error%s compiling %sat (%s).\n%s\n";
var G__47013 = cause_type;
var G__47014 = (cljs.core.truth_(symbol)?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(symbol)+" "):"");
var G__47015 = loc;
var G__47016 = cause;
return (format.cljs$core$IFn$_invoke$arity$5 ? format.cljs$core$IFn$_invoke$arity$5(G__47012,G__47013,G__47014,G__47015,G__47016) : format.call(null,G__47012,G__47013,G__47014,G__47015,G__47016));

break;
case "read-eval-result":
return (format.cljs$core$IFn$_invoke$arity$5 ? format.cljs$core$IFn$_invoke$arity$5("Error reading eval result%s at %s (%s).\n%s\n",cause_type,symbol,loc,cause) : format.call(null,"Error reading eval result%s at %s (%s).\n%s\n",cause_type,symbol,loc,cause));

break;
case "print-eval-result":
return (format.cljs$core$IFn$_invoke$arity$5 ? format.cljs$core$IFn$_invoke$arity$5("Error printing return value%s at %s (%s).\n%s\n",cause_type,symbol,loc,cause) : format.call(null,"Error printing return value%s at %s (%s).\n%s\n",cause_type,symbol,loc,cause));

break;
case "execution":
if(cljs.core.truth_(spec)){
var G__47019 = "Execution error - invalid arguments to %s at (%s).\n%s";
var G__47020 = symbol;
var G__47021 = loc;
var G__47022 = (function (){var sb__5816__auto__ = (new goog.string.StringBuffer());
var _STAR_print_newline_STAR__orig_val__47023_47194 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_fn_STAR__orig_val__47024_47195 = cljs.core._STAR_print_fn_STAR_;
var _STAR_print_newline_STAR__temp_val__47025_47196 = true;
var _STAR_print_fn_STAR__temp_val__47026_47197 = (function (x__5817__auto__){
return sb__5816__auto__.append(x__5817__auto__);
});
(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__47025_47196);

(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__temp_val__47026_47197);

try{cljs.spec.alpha.explain_out(cljs.core.update.cljs$core$IFn$_invoke$arity$3(spec,new cljs.core.Keyword("cljs.spec.alpha","problems","cljs.spec.alpha/problems",447400814),(function (probs){
return cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p1__46964_SHARP_){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(p1__46964_SHARP_,new cljs.core.Keyword(null,"in","in",-1531184865));
}),probs);
}))
);
}finally {(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__orig_val__47024_47195);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__47023_47194);
}
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sb__5816__auto__));
})();
return (format.cljs$core$IFn$_invoke$arity$4 ? format.cljs$core$IFn$_invoke$arity$4(G__47019,G__47020,G__47021,G__47022) : format.call(null,G__47019,G__47020,G__47021,G__47022));
} else {
var G__47033 = "Execution error%s at %s(%s).\n%s\n";
var G__47034 = cause_type;
var G__47035 = (cljs.core.truth_(symbol)?(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(symbol)+" "):"");
var G__47036 = loc;
var G__47037 = cause;
return (format.cljs$core$IFn$_invoke$arity$5 ? format.cljs$core$IFn$_invoke$arity$5(G__47033,G__47034,G__47035,G__47036,G__47037) : format.call(null,G__47033,G__47034,G__47035,G__47036,G__47037));
}

break;
default:
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__46986__$1))));

}
});
cljs.repl.error__GT_str = (function cljs$repl$error__GT_str(error){
return cljs.repl.ex_str(cljs.repl.ex_triage(cljs.repl.Error__GT_map(error)));
});

//# sourceMappingURL=cljs.repl.js.map
