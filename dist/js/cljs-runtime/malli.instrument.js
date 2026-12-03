goog.provide('malli.instrument');
goog.scope(function(){
  malli.instrument.goog$module$goog$object = goog.module.get('goog.object');
});
malli.instrument._ns_js_path = (function malli$instrument$_ns_js_path(ns){
return cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.munge,clojure.string.split.cljs$core$IFn$_invoke$arity$2((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ns)),/\./)));
});
malli.instrument._prop_js_path = (function malli$instrument$_prop_js_path(ns,prop){
return cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(cljs.core.map.cljs$core$IFn$_invoke$arity$2(cljs.core.munge,cljs.core.conj.cljs$core$IFn$_invoke$arity$2(clojure.string.split.cljs$core$IFn$_invoke$arity$2((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ns)),/\./),cljs.core.name(prop))));
});
malli.instrument._get_prop = (function malli$instrument$_get_prop(ns,prop){
return malli.instrument.goog$module$goog$object.getValueByKeys(goog.global,malli.instrument._prop_js_path(ns,prop));
});
malli.instrument._get_ns = (function malli$instrument$_get_ns(ns){
return malli.instrument.goog$module$goog$object.getValueByKeys(goog.global,malli.instrument._ns_js_path(ns));
});
malli.instrument._find_var = (function malli$instrument$_find_var(n,s){
return malli.instrument._get_prop(n,s);
});
malli.instrument._original = (function malli$instrument$_original(f){
return malli.instrument.goog$module$goog$object.get(f,"malli$instrument$original");
});
malli.instrument._instrumented_QMARK_ = (function malli$instrument$_instrumented_QMARK_(f){
return malli.instrument.goog$module$goog$object.get(f,"malli$instrument$instrumented?") === true;
});
malli.instrument.meta_fn = (function malli$instrument$meta_fn(f,m){
var new_f = goog.bind(f,({}));
Object.assign(new_f,f);

var x46834_47901 = new_f;
(x46834_47901.cljs$core$IMeta$ = cljs.core.PROTOCOL_SENTINEL);

(x46834_47901.cljs$core$IMeta$_meta$arity$1 = (function (_){
var ___$1 = this;
return m;
}));


return new_f;
});
malli.instrument._filter_ns = (function malli$instrument$_filter_ns(var_args){
var args__5903__auto__ = [];
var len__5897__auto___47903 = arguments.length;
var i__5898__auto___47904 = (0);
while(true){
if((i__5898__auto___47904 < len__5897__auto___47903)){
args__5903__auto__.push((arguments[i__5898__auto___47904]));

var G__47905 = (i__5898__auto___47904 + (1));
i__5898__auto___47904 = G__47905;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((0) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((0)),(0),null)):null);
return malli.instrument._filter_ns.cljs$core$IFn$_invoke$arity$variadic(argseq__5904__auto__);
});

(malli.instrument._filter_ns.cljs$core$IFn$_invoke$arity$variadic = (function (ns){
return (function (n,_,___$1){
var fexpr__46858 = cljs.core.set(ns);
return (fexpr__46858.cljs$core$IFn$_invoke$arity$1 ? fexpr__46858.cljs$core$IFn$_invoke$arity$1(n) : fexpr__46858.call(null,n));
});
}));

(malli.instrument._filter_ns.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(malli.instrument._filter_ns.cljs$lang$applyTo = (function (seq46839){
var self__5883__auto__ = this;
return self__5883__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq46839));
}));

malli.instrument._filter_var = (function malli$instrument$_filter_var(f){
return (function (n,s,d){
var G__46862 = (new cljs.core.Var(cljs.core.constantly(malli.instrument._find_var(n,s)),cljs.core.symbol.cljs$core$IFn$_invoke$arity$2(n,s),d));
return (f.cljs$core$IFn$_invoke$arity$1 ? f.cljs$core$IFn$_invoke$arity$1(G__46862) : f.call(null,G__46862));
});
});
malli.instrument._filter_schema = (function malli$instrument$_filter_schema(f){
return (function (_,___$1,p__46867){
var map__46868 = p__46867;
var map__46868__$1 = cljs.core.__destructure_map(map__46868);
var schema = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46868__$1,new cljs.core.Keyword(null,"schema","schema",-1582001791));
return (f.cljs$core$IFn$_invoke$arity$1 ? f.cljs$core$IFn$_invoke$arity$1(schema) : f.call(null,schema));
});
});
malli.instrument._arity__GT_schema = (function malli$instrument$_arity__GT_schema(fn_schema){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (schema){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"arity","arity",-1808556135).cljs$core$IFn$_invoke$arity$1(malli.core._function_info(malli.core.schema.cljs$core$IFn$_invoke$arity$1(schema))),schema], null);
}),cljs.core.rest(fn_schema)));
});
malli.instrument._variadic_QMARK_ = (function malli$instrument$_variadic_QMARK_(f){
return malli.instrument.goog$module$goog$object.get(f,"cljs$core$IFn$_invoke$arity$variadic");
});
malli.instrument._max_fixed_arity = (function malli$instrument$_max_fixed_arity(f){
return malli.instrument.goog$module$goog$object.get(f,"cljs$lang$maxFixedArity");
});
malli.instrument._pure_variadic_QMARK_ = (function malli$instrument$_pure_variadic_QMARK_(f){
var max_fixed_arity = malli.instrument._max_fixed_arity(f);
var and__5160__auto__ = max_fixed_arity;
if(cljs.core.truth_(and__5160__auto__)){
var and__5160__auto____$1 = malli.instrument._variadic_QMARK_(f);
if(cljs.core.truth_(and__5160__auto____$1)){
return cljs.core.every_QMARK_((function (p1__46876_SHARP_){
return (!(cljs.core.fn_QMARK_(malli.instrument.goog$module$goog$object.get(f,(""+"cljs$core$IFn$_invoke$arity$"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(p1__46876_SHARP_))))));
}),cljs.core.range.cljs$core$IFn$_invoke$arity$1((20)));
} else {
return and__5160__auto____$1;
}
} else {
return and__5160__auto__;
}
});
malli.instrument._replace_variadic_fn = (function malli$instrument$_replace_variadic_fn(original_fn,n,s,opts){
var accessor = "cljs$core$IFn$_invoke$arity$variadic";
var arity_fn = malli.instrument.goog$module$goog$object.get(original_fn,accessor);
if(cljs.core.truth_(arity_fn)){
malli.instrument.goog$module$goog$object.set(original_fn,"malli$instrument$instrumented?",true);

var max_fixed_arity = malli.instrument._max_fixed_arity(original_fn);
var instrumented_variadic_fn = malli.core._instrument.cljs$core$IFn$_invoke$arity$2(opts,(function() { 
var G__47909__delegate = function (args){
var vec__46887 = cljs.core.split_at(max_fixed_arity,cljs.core.vec(args));
var fixed_args = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__46887,(0),null);
var rest_args = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__46887,(1),null);
var final_args = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.vec(fixed_args),new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.not_empty(rest_args)], null));
return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(arity_fn,final_args);
};
var G__47909 = function (var_args){
var args = null;
if (arguments.length > 0) {
var G__47910__i = 0, G__47910__a = new Array(arguments.length -  0);
while (G__47910__i < G__47910__a.length) {G__47910__a[G__47910__i] = arguments[G__47910__i + 0]; ++G__47910__i;}
  args = new cljs.core.IndexedSeq(G__47910__a,0,null);
} 
return G__47909__delegate.call(this,args);};
G__47909.cljs$lang$maxFixedArity = 0;
G__47909.cljs$lang$applyTo = (function (arglist__47911){
var args = cljs.core.seq(arglist__47911);
return G__47909__delegate(args);
});
G__47909.cljs$core$IFn$_invoke$arity$variadic = G__47909__delegate;
return G__47909;
})()
);
var instrumented_wrapper = (function() { 
var G__47912__delegate = function (args){
var vec__46891 = cljs.core.split_at(max_fixed_arity,cljs.core.vec(args));
var fixed_args = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__46891,(0),null);
var rest_args = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__46891,(1),null);
var final_args = cljs.core.vec(cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.list_STAR_,cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.vec(fixed_args),cljs.core.not_empty(rest_args))));
return cljs.core.apply.cljs$core$IFn$_invoke$arity$2(instrumented_variadic_fn,final_args);
};
var G__47912 = function (var_args){
var args = null;
if (arguments.length > 0) {
var G__47914__i = 0, G__47914__a = new Array(arguments.length -  0);
while (G__47914__i < G__47914__a.length) {G__47914__a[G__47914__i] = arguments[G__47914__i + 0]; ++G__47914__i;}
  args = new cljs.core.IndexedSeq(G__47914__a,0,null);
} 
return G__47912__delegate.call(this,args);};
G__47912.cljs$lang$maxFixedArity = 0;
G__47912.cljs$lang$applyTo = (function (arglist__47915){
var args = cljs.core.seq(arglist__47915);
return G__47912__delegate(args);
});
G__47912.cljs$core$IFn$_invoke$arity$variadic = G__47912__delegate;
return G__47912;
})()
;
malli.instrument.goog$module$goog$object.set(instrumented_wrapper,"malli$instrument$original",arity_fn);

malli.instrument.goog$module$goog$object.set(malli.instrument._get_prop(n,s),"malli$instrument$instrumented?",true);

malli.instrument.goog$module$goog$object.set(malli.instrument._get_prop(n,s),accessor,instrumented_wrapper);

return malli.instrument.goog$module$goog$object.set(malli.instrument._get_ns(n),s,malli.instrument.meta_fn(original_fn,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"instrumented-symbol","instrumented-symbol",-216975268),cljs.core.symbol.cljs$core$IFn$_invoke$arity$2(n,s)], null)));
} else {
return null;
}
});
malli.instrument._replace_multi_arity = (function malli$instrument$_replace_multi_arity(original_fn,n,s,opts){
var schema = new cljs.core.Keyword(null,"schema","schema",-1582001791).cljs$core$IFn$_invoke$arity$1(opts);
malli.instrument.goog$module$goog$object.set(original_fn,"malli$instrument$instrumented?",true);

malli.instrument.goog$module$goog$object.set(malli.instrument._get_ns(n),s,malli.instrument.meta_fn(original_fn,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"instrumented-symbol","instrumented-symbol",-216975268),cljs.core.symbol.cljs$core$IFn$_invoke$arity$2(n,s)], null)));

var seq__46901 = cljs.core.seq(malli.instrument._arity__GT_schema(schema));
var chunk__46902 = null;
var count__46903 = (0);
var i__46904 = (0);
while(true){
if((i__46904 < count__46903)){
var vec__46923 = chunk__46902.cljs$core$IIndexed$_nth$arity$2(null,i__46904);
var arity = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__46923,(0),null);
var f_schema = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__46923,(1),null);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(arity,new cljs.core.Keyword(null,"varargs","varargs",1030150858))){
malli.instrument._replace_variadic_fn(original_fn,n,s,opts);
} else {
var accessor_47928 = (""+"cljs$core$IFn$_invoke$arity$"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(arity));
var arity_fn_47929 = malli.instrument.goog$module$goog$object.get(original_fn,accessor_47928);
if(cljs.core.truth_(arity_fn_47929)){
var instrumented_fn_47930 = malli.core._instrument.cljs$core$IFn$_invoke$arity$2(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(opts,new cljs.core.Keyword(null,"schema","schema",-1582001791),f_schema),arity_fn_47929);
malli.instrument.goog$module$goog$object.set(instrumented_fn_47930,"malli$instrument$original",arity_fn_47929);

malli.instrument.goog$module$goog$object.set(instrumented_fn_47930,"malli$instrument$instrumented?",true);

malli.instrument.goog$module$goog$object.set(malli.instrument._get_prop(n,s),accessor_47928,instrumented_fn_47930);
} else {
}
}


var G__47931 = seq__46901;
var G__47932 = chunk__46902;
var G__47933 = count__46903;
var G__47934 = (i__46904 + (1));
seq__46901 = G__47931;
chunk__46902 = G__47932;
count__46903 = G__47933;
i__46904 = G__47934;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__46901);
if(temp__5825__auto__){
var seq__46901__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__46901__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__46901__$1);
var G__47936 = cljs.core.chunk_rest(seq__46901__$1);
var G__47937 = c__5694__auto__;
var G__47938 = cljs.core.count(c__5694__auto__);
var G__47939 = (0);
seq__46901 = G__47936;
chunk__46902 = G__47937;
count__46903 = G__47938;
i__46904 = G__47939;
continue;
} else {
var vec__46937 = cljs.core.first(seq__46901__$1);
var arity = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__46937,(0),null);
var f_schema = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__46937,(1),null);
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(arity,new cljs.core.Keyword(null,"varargs","varargs",1030150858))){
malli.instrument._replace_variadic_fn(original_fn,n,s,opts);
} else {
var accessor_47940 = (""+"cljs$core$IFn$_invoke$arity$"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(arity));
var arity_fn_47941 = malli.instrument.goog$module$goog$object.get(original_fn,accessor_47940);
if(cljs.core.truth_(arity_fn_47941)){
var instrumented_fn_47942 = malli.core._instrument.cljs$core$IFn$_invoke$arity$2(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(opts,new cljs.core.Keyword(null,"schema","schema",-1582001791),f_schema),arity_fn_47941);
malli.instrument.goog$module$goog$object.set(instrumented_fn_47942,"malli$instrument$original",arity_fn_47941);

malli.instrument.goog$module$goog$object.set(instrumented_fn_47942,"malli$instrument$instrumented?",true);

malli.instrument.goog$module$goog$object.set(malli.instrument._get_prop(n,s),accessor_47940,instrumented_fn_47942);
} else {
}
}


var G__47943 = cljs.core.next(seq__46901__$1);
var G__47944 = null;
var G__47945 = (0);
var G__47946 = (0);
seq__46901 = G__47943;
chunk__46902 = G__47944;
count__46903 = G__47945;
i__46904 = G__47946;
continue;
}
} else {
return null;
}
}
break;
}
});
malli.instrument._replace_fn = (function malli$instrument$_replace_fn(original_fn,n,s,opts){
try{if(cljs.core.truth_(malli.instrument._pure_variadic_QMARK_(original_fn))){
return malli.instrument._replace_variadic_fn(original_fn,n,s,opts);
} else {
if(cljs.core.truth_(malli.instrument._max_fixed_arity(original_fn))){
return malli.instrument._replace_multi_arity(original_fn,n,s,opts);
} else {
var instrumented_fn = malli.instrument.meta_fn(malli.core._instrument.cljs$core$IFn$_invoke$arity$2(opts,original_fn),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"instrumented-symbol","instrumented-symbol",-216975268),cljs.core.symbol.cljs$core$IFn$_invoke$arity$2(cljs.core.name(n),cljs.core.name(s))], null));
malli.instrument.goog$module$goog$object.set(original_fn,"malli$instrument$instrumented?",true);

malli.instrument.goog$module$goog$object.set(instrumented_fn,"malli$instrument$instrumented?",true);

malli.instrument.goog$module$goog$object.set(instrumented_fn,"malli$instrument$original",original_fn);

return malli.instrument.goog$module$goog$object.set(malli.instrument._get_ns(n),cljs.core.munge(cljs.core.name(s)),instrumented_fn);

}
}
}catch (e46943){var e = e46943;
if((e instanceof cljs.core.ExceptionInfo)){
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2((""+"Schema error when instrumenting function: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.symbol.cljs$core$IFn$_invoke$arity$2(cljs.core.name(n),cljs.core.name(s)))+" - "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.ex_message(e))),cljs.core.ex_data(e));
} else {
throw (new Error((""+"Schema error when instrumenting function: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.symbol.cljs$core$IFn$_invoke$arity$2(cljs.core.name(n),cljs.core.name(s)))+". "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(e))));
}
}});
malli.instrument._strument_BANG_ = (function malli$instrument$_strument_BANG_(var_args){
var G__46955 = arguments.length;
switch (G__46955) {
case 0:
return malli.instrument._strument_BANG_.cljs$core$IFn$_invoke$arity$0();

break;
case 1:
return malli.instrument._strument_BANG_.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(malli.instrument._strument_BANG_.cljs$core$IFn$_invoke$arity$0 = (function (){
return malli.instrument._strument_BANG_.cljs$core$IFn$_invoke$arity$1(null);
}));

(malli.instrument._strument_BANG_.cljs$core$IFn$_invoke$arity$1 = (function (p__46958){
var map__46960 = p__46958;
var map__46960__$1 = cljs.core.__destructure_map(map__46960);
var options = map__46960__$1;
var mode = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__46960__$1,new cljs.core.Keyword(null,"mode","mode",654403691),new cljs.core.Keyword(null,"instrument","instrument",-960698844));
var data = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__46960__$1,new cljs.core.Keyword(null,"data","data",-232669377),malli.core.function_schemas.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"cljs","cljs",1492417629)));
var filters = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46960__$1,new cljs.core.Keyword(null,"filters","filters",974726919));
var gen = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46960__$1,new cljs.core.Keyword(null,"gen","gen",142575302));
var report = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__46960__$1,new cljs.core.Keyword(null,"report","report",1394055010));
var skip_instrumented_QMARK_ = cljs.core.get.cljs$core$IFn$_invoke$arity$3(map__46960__$1,new cljs.core.Keyword(null,"skip-instrumented?","skip-instrumented?",1366613843),false);
var seq__46965 = cljs.core.seq(data);
var chunk__46970 = null;
var count__46971 = (0);
var i__46972 = (0);
while(true){
if((i__46972 < count__46971)){
var vec__47498 = chunk__46970.cljs$core$IIndexed$_nth$arity$2(null,i__46972);
var n = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47498,(0),null);
var d = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47498,(1),null);
var seq__46973_47957 = cljs.core.seq(d);
var chunk__46974_47958 = null;
var count__46975_47959 = (0);
var i__46976_47960 = (0);
while(true){
if((i__46976_47960 < count__46975_47959)){
var vec__47579_47964 = chunk__46974_47958.cljs$core$IIndexed$_nth$arity$2(null,i__46976_47960);
var s_47965 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47579_47964,(0),null);
var d_47966__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47579_47964,(1),null);
var temp__5825__auto___47972 = malli.instrument._find_var(n,s_47965);
if(cljs.core.truth_(temp__5825__auto___47972)){
var v_47977 = temp__5825__auto___47972;
if(cljs.core.truth_((function (){var or__5162__auto__ = cljs.core.not(filters);
if(or__5162__auto__){
return or__5162__auto__;
} else {
return cljs.core.some(((function (seq__46973_47957,chunk__46974_47958,count__46975_47959,i__46976_47960,seq__46965,chunk__46970,count__46971,i__46972,or__5162__auto__,v_47977,temp__5825__auto___47972,vec__47579_47964,s_47965,d_47966__$1,vec__47498,n,d,map__46960,map__46960__$1,options,mode,data,filters,gen,report,skip_instrumented_QMARK_){
return (function (p1__46950_SHARP_){
return (p1__46950_SHARP_.cljs$core$IFn$_invoke$arity$3 ? p1__46950_SHARP_.cljs$core$IFn$_invoke$arity$3(n,s_47965,d_47966__$1) : p1__46950_SHARP_.call(null,n,s_47965,d_47966__$1));
});})(seq__46973_47957,chunk__46974_47958,count__46975_47959,i__46976_47960,seq__46965,chunk__46970,count__46971,i__46972,or__5162__auto__,v_47977,temp__5825__auto___47972,vec__47579_47964,s_47965,d_47966__$1,vec__47498,n,d,map__46960,map__46960__$1,options,mode,data,filters,gen,report,skip_instrumented_QMARK_))
,filters);
}
})())){
var G__47582_47994 = mode;
var G__47582_47995__$1 = (((G__47582_47994 instanceof cljs.core.Keyword))?G__47582_47994.fqn:null);
switch (G__47582_47995__$1) {
case "instrument":
var original_fn_47997 = (function (){var or__5162__auto__ = malli.instrument._original(v_47977);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return v_47977;
}
})();
var dgen_47998 = (function (){var $ = cljs.core.select_keys(options,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"scope","scope",-439358418),new cljs.core.Keyword(null,"report","report",1394055010),new cljs.core.Keyword(null,"gen","gen",142575302)], null));
var $__$1 = (function (){var G__47591 = $;
if(cljs.core.truth_(report)){
return cljs.core.update.cljs$core$IFn$_invoke$arity$3(G__47591,new cljs.core.Keyword(null,"report","report",1394055010),((function (seq__46973_47957,chunk__46974_47958,count__46975_47959,i__46976_47960,seq__46965,chunk__46970,count__46971,i__46972,G__47591,$,original_fn_47997,G__47582_47994,G__47582_47995__$1,v_47977,temp__5825__auto___47972,vec__47579_47964,s_47965,d_47966__$1,vec__47498,n,d,map__46960,map__46960__$1,options,mode,data,filters,gen,report,skip_instrumented_QMARK_){
return (function (r){
return ((function (seq__46973_47957,chunk__46974_47958,count__46975_47959,i__46976_47960,seq__46965,chunk__46970,count__46971,i__46972,G__47591,$,original_fn_47997,G__47582_47994,G__47582_47995__$1,v_47977,temp__5825__auto___47972,vec__47579_47964,s_47965,d_47966__$1,vec__47498,n,d,map__46960,map__46960__$1,options,mode,data,filters,gen,report,skip_instrumented_QMARK_){
return (function (t,data__$1){
var G__47592 = t;
var G__47593 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(data__$1,new cljs.core.Keyword(null,"fn-name","fn-name",-766594004),cljs.core.symbol.cljs$core$IFn$_invoke$arity$2(cljs.core.name(n),cljs.core.name(s_47965)));
return (r.cljs$core$IFn$_invoke$arity$2 ? r.cljs$core$IFn$_invoke$arity$2(G__47592,G__47593) : r.call(null,G__47592,G__47593));
});
;})(seq__46973_47957,chunk__46974_47958,count__46975_47959,i__46976_47960,seq__46965,chunk__46970,count__46971,i__46972,G__47591,$,original_fn_47997,G__47582_47994,G__47582_47995__$1,v_47977,temp__5825__auto___47972,vec__47579_47964,s_47965,d_47966__$1,vec__47498,n,d,map__46960,map__46960__$1,options,mode,data,filters,gen,report,skip_instrumented_QMARK_))
});})(seq__46973_47957,chunk__46974_47958,count__46975_47959,i__46976_47960,seq__46965,chunk__46970,count__46971,i__46972,G__47591,$,original_fn_47997,G__47582_47994,G__47582_47995__$1,v_47977,temp__5825__auto___47972,vec__47579_47964,s_47965,d_47966__$1,vec__47498,n,d,map__46960,map__46960__$1,options,mode,data,filters,gen,report,skip_instrumented_QMARK_))
);
} else {
return G__47591;
}
})();
var $__$2 = cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([$__$1,d_47966__$1], 0));
if(cljs.core.truth_((function (){var and__5160__auto__ = gen;
if(cljs.core.truth_(and__5160__auto__)){
return new cljs.core.Keyword(null,"gen","gen",142575302).cljs$core$IFn$_invoke$arity$1(d_47966__$1) === true;
} else {
return and__5160__auto__;
}
})())){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3($__$2,new cljs.core.Keyword(null,"gen","gen",142575302),gen);
} else {
if(new cljs.core.Keyword(null,"gen","gen",142575302).cljs$core$IFn$_invoke$arity$1(d_47966__$1) === true){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2($__$2,new cljs.core.Keyword(null,"gen","gen",142575302));
} else {
return $__$2;

}
}
})();
if(cljs.core.truth_((function (){var and__5160__auto__ = original_fn_47997;
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core.not((function (){var and__5160__auto____$1 = skip_instrumented_QMARK_;
if(cljs.core.truth_(and__5160__auto____$1)){
return malli.instrument._instrumented_QMARK_(v_47977);
} else {
return and__5160__auto____$1;
}
})());
} else {
return and__5160__auto__;
}
})())){
malli.instrument._replace_fn(original_fn_47997,n,s_47965,dgen_47998);
} else {
}

break;
case "unstrument":
if(malli.instrument._instrumented_QMARK_(v_47977)){
var original_fn_48007 = (function (){var or__5162__auto__ = malli.instrument._original(v_47977);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return v_47977;
}
})();
if(cljs.core.truth_(malli.instrument._pure_variadic_QMARK_(original_fn_48007))){
var accessor_48008 = "cljs$core$IFn$_invoke$arity$variadic";
var variadic_fn_48009 = malli.instrument.goog$module$goog$object.get(v_47977,accessor_48008);
var orig_variadic_fn_48010 = malli.instrument.goog$module$goog$object.get(variadic_fn_48009,"malli$instrument$original");
malli.instrument.goog$module$goog$object.set(original_fn_48007,accessor_48008,orig_variadic_fn_48010);
} else {
if(cljs.core.truth_(malli.instrument._max_fixed_arity(original_fn_48007))){
var seq__47603_48016 = cljs.core.seq(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core.range.cljs$core$IFn$_invoke$arity$1((20)),"variadic"));
var chunk__47606_48017 = null;
var count__47607_48018 = (0);
var i__47608_48019 = (0);
while(true){
if((i__47608_48019 < count__47607_48018)){
var arity_48022 = chunk__47606_48017.cljs$core$IIndexed$_nth$arity$2(null,i__47608_48019);
var accessor_48023 = (""+"cljs$core$IFn$_invoke$arity$"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(arity_48022));
var arity_fn_48024 = malli.instrument.goog$module$goog$object.get(original_fn_48007,accessor_48023);
if(cljs.core.truth_(arity_fn_48024)){
var orig_48029 = malli.instrument.goog$module$goog$object.get(arity_fn_48024,"malli$instrument$original");
malli.instrument.goog$module$goog$object.set(original_fn_48007,accessor_48023,orig_48029);


var G__48031 = seq__47603_48016;
var G__48032 = chunk__47606_48017;
var G__48033 = count__47607_48018;
var G__48034 = (i__47608_48019 + (1));
seq__47603_48016 = G__48031;
chunk__47606_48017 = G__48032;
count__47607_48018 = G__48033;
i__47608_48019 = G__48034;
continue;
} else {
var G__48035 = seq__47603_48016;
var G__48036 = chunk__47606_48017;
var G__48037 = count__47607_48018;
var G__48038 = (i__47608_48019 + (1));
seq__47603_48016 = G__48035;
chunk__47606_48017 = G__48036;
count__47607_48018 = G__48037;
i__47608_48019 = G__48038;
continue;
}
} else {
var temp__5825__auto___48039__$1 = cljs.core.seq(seq__47603_48016);
if(temp__5825__auto___48039__$1){
var seq__47603_48040__$1 = temp__5825__auto___48039__$1;
if(cljs.core.chunked_seq_QMARK_(seq__47603_48040__$1)){
var c__5694__auto___48046 = cljs.core.chunk_first(seq__47603_48040__$1);
var G__48048 = cljs.core.chunk_rest(seq__47603_48040__$1);
var G__48049 = c__5694__auto___48046;
var G__48050 = cljs.core.count(c__5694__auto___48046);
var G__48051 = (0);
seq__47603_48016 = G__48048;
chunk__47606_48017 = G__48049;
count__47607_48018 = G__48050;
i__47608_48019 = G__48051;
continue;
} else {
var arity_48056 = cljs.core.first(seq__47603_48040__$1);
var accessor_48057 = (""+"cljs$core$IFn$_invoke$arity$"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(arity_48056));
var arity_fn_48058 = malli.instrument.goog$module$goog$object.get(original_fn_48007,accessor_48057);
if(cljs.core.truth_(arity_fn_48058)){
var orig_48059 = malli.instrument.goog$module$goog$object.get(arity_fn_48058,"malli$instrument$original");
malli.instrument.goog$module$goog$object.set(original_fn_48007,accessor_48057,orig_48059);


var G__48060 = cljs.core.next(seq__47603_48040__$1);
var G__48061 = null;
var G__48062 = (0);
var G__48063 = (0);
seq__47603_48016 = G__48060;
chunk__47606_48017 = G__48061;
count__47607_48018 = G__48062;
i__47608_48019 = G__48063;
continue;
} else {
var G__48064 = cljs.core.next(seq__47603_48040__$1);
var G__48065 = null;
var G__48066 = (0);
var G__48067 = (0);
seq__47603_48016 = G__48064;
chunk__47606_48017 = G__48065;
count__47607_48018 = G__48066;
i__47608_48019 = G__48067;
continue;
}
}
} else {
}
}
break;
}
} else {
malli.instrument.goog$module$goog$object.set(malli.instrument._get_ns(n),cljs.core.munge(cljs.core.name(s_47965)),original_fn_48007);

}
}
} else {
}

break;
default:
(mode.cljs$core$IFn$_invoke$arity$2 ? mode.cljs$core$IFn$_invoke$arity$2(v_47977,d_47966__$1) : mode.call(null,v_47977,d_47966__$1));

}
} else {
}
} else {
}


var G__48070 = seq__46973_47957;
var G__48071 = chunk__46974_47958;
var G__48072 = count__46975_47959;
var G__48073 = (i__46976_47960 + (1));
seq__46973_47957 = G__48070;
chunk__46974_47958 = G__48071;
count__46975_47959 = G__48072;
i__46976_47960 = G__48073;
continue;
} else {
var temp__5825__auto___48074 = cljs.core.seq(seq__46973_47957);
if(temp__5825__auto___48074){
var seq__46973_48075__$1 = temp__5825__auto___48074;
if(cljs.core.chunked_seq_QMARK_(seq__46973_48075__$1)){
var c__5694__auto___48076 = cljs.core.chunk_first(seq__46973_48075__$1);
var G__48077 = cljs.core.chunk_rest(seq__46973_48075__$1);
var G__48078 = c__5694__auto___48076;
var G__48079 = cljs.core.count(c__5694__auto___48076);
var G__48080 = (0);
seq__46973_47957 = G__48077;
chunk__46974_47958 = G__48078;
count__46975_47959 = G__48079;
i__46976_47960 = G__48080;
continue;
} else {
var vec__47617_48081 = cljs.core.first(seq__46973_48075__$1);
var s_48082 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47617_48081,(0),null);
var d_48083__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47617_48081,(1),null);
var temp__5825__auto___48084__$1 = malli.instrument._find_var(n,s_48082);
if(cljs.core.truth_(temp__5825__auto___48084__$1)){
var v_48088 = temp__5825__auto___48084__$1;
if(cljs.core.truth_((function (){var or__5162__auto__ = cljs.core.not(filters);
if(or__5162__auto__){
return or__5162__auto__;
} else {
return cljs.core.some(((function (seq__46973_47957,chunk__46974_47958,count__46975_47959,i__46976_47960,seq__46965,chunk__46970,count__46971,i__46972,or__5162__auto__,v_48088,temp__5825__auto___48084__$1,vec__47617_48081,s_48082,d_48083__$1,seq__46973_48075__$1,temp__5825__auto___48074,vec__47498,n,d,map__46960,map__46960__$1,options,mode,data,filters,gen,report,skip_instrumented_QMARK_){
return (function (p1__46950_SHARP_){
return (p1__46950_SHARP_.cljs$core$IFn$_invoke$arity$3 ? p1__46950_SHARP_.cljs$core$IFn$_invoke$arity$3(n,s_48082,d_48083__$1) : p1__46950_SHARP_.call(null,n,s_48082,d_48083__$1));
});})(seq__46973_47957,chunk__46974_47958,count__46975_47959,i__46976_47960,seq__46965,chunk__46970,count__46971,i__46972,or__5162__auto__,v_48088,temp__5825__auto___48084__$1,vec__47617_48081,s_48082,d_48083__$1,seq__46973_48075__$1,temp__5825__auto___48074,vec__47498,n,d,map__46960,map__46960__$1,options,mode,data,filters,gen,report,skip_instrumented_QMARK_))
,filters);
}
})())){
var G__47624_48092 = mode;
var G__47624_48093__$1 = (((G__47624_48092 instanceof cljs.core.Keyword))?G__47624_48092.fqn:null);
switch (G__47624_48093__$1) {
case "instrument":
var original_fn_48096 = (function (){var or__5162__auto__ = malli.instrument._original(v_48088);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return v_48088;
}
})();
var dgen_48097 = (function (){var $ = cljs.core.select_keys(options,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"scope","scope",-439358418),new cljs.core.Keyword(null,"report","report",1394055010),new cljs.core.Keyword(null,"gen","gen",142575302)], null));
var $__$1 = (function (){var G__47629 = $;
if(cljs.core.truth_(report)){
return cljs.core.update.cljs$core$IFn$_invoke$arity$3(G__47629,new cljs.core.Keyword(null,"report","report",1394055010),((function (seq__46973_47957,chunk__46974_47958,count__46975_47959,i__46976_47960,seq__46965,chunk__46970,count__46971,i__46972,G__47629,$,original_fn_48096,G__47624_48092,G__47624_48093__$1,v_48088,temp__5825__auto___48084__$1,vec__47617_48081,s_48082,d_48083__$1,seq__46973_48075__$1,temp__5825__auto___48074,vec__47498,n,d,map__46960,map__46960__$1,options,mode,data,filters,gen,report,skip_instrumented_QMARK_){
return (function (r){
return ((function (seq__46973_47957,chunk__46974_47958,count__46975_47959,i__46976_47960,seq__46965,chunk__46970,count__46971,i__46972,G__47629,$,original_fn_48096,G__47624_48092,G__47624_48093__$1,v_48088,temp__5825__auto___48084__$1,vec__47617_48081,s_48082,d_48083__$1,seq__46973_48075__$1,temp__5825__auto___48074,vec__47498,n,d,map__46960,map__46960__$1,options,mode,data,filters,gen,report,skip_instrumented_QMARK_){
return (function (t,data__$1){
var G__47631 = t;
var G__47632 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(data__$1,new cljs.core.Keyword(null,"fn-name","fn-name",-766594004),cljs.core.symbol.cljs$core$IFn$_invoke$arity$2(cljs.core.name(n),cljs.core.name(s_48082)));
return (r.cljs$core$IFn$_invoke$arity$2 ? r.cljs$core$IFn$_invoke$arity$2(G__47631,G__47632) : r.call(null,G__47631,G__47632));
});
;})(seq__46973_47957,chunk__46974_47958,count__46975_47959,i__46976_47960,seq__46965,chunk__46970,count__46971,i__46972,G__47629,$,original_fn_48096,G__47624_48092,G__47624_48093__$1,v_48088,temp__5825__auto___48084__$1,vec__47617_48081,s_48082,d_48083__$1,seq__46973_48075__$1,temp__5825__auto___48074,vec__47498,n,d,map__46960,map__46960__$1,options,mode,data,filters,gen,report,skip_instrumented_QMARK_))
});})(seq__46973_47957,chunk__46974_47958,count__46975_47959,i__46976_47960,seq__46965,chunk__46970,count__46971,i__46972,G__47629,$,original_fn_48096,G__47624_48092,G__47624_48093__$1,v_48088,temp__5825__auto___48084__$1,vec__47617_48081,s_48082,d_48083__$1,seq__46973_48075__$1,temp__5825__auto___48074,vec__47498,n,d,map__46960,map__46960__$1,options,mode,data,filters,gen,report,skip_instrumented_QMARK_))
);
} else {
return G__47629;
}
})();
var $__$2 = cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([$__$1,d_48083__$1], 0));
if(cljs.core.truth_((function (){var and__5160__auto__ = gen;
if(cljs.core.truth_(and__5160__auto__)){
return new cljs.core.Keyword(null,"gen","gen",142575302).cljs$core$IFn$_invoke$arity$1(d_48083__$1) === true;
} else {
return and__5160__auto__;
}
})())){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3($__$2,new cljs.core.Keyword(null,"gen","gen",142575302),gen);
} else {
if(new cljs.core.Keyword(null,"gen","gen",142575302).cljs$core$IFn$_invoke$arity$1(d_48083__$1) === true){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2($__$2,new cljs.core.Keyword(null,"gen","gen",142575302));
} else {
return $__$2;

}
}
})();
if(cljs.core.truth_((function (){var and__5160__auto__ = original_fn_48096;
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core.not((function (){var and__5160__auto____$1 = skip_instrumented_QMARK_;
if(cljs.core.truth_(and__5160__auto____$1)){
return malli.instrument._instrumented_QMARK_(v_48088);
} else {
return and__5160__auto____$1;
}
})());
} else {
return and__5160__auto__;
}
})())){
malli.instrument._replace_fn(original_fn_48096,n,s_48082,dgen_48097);
} else {
}

break;
case "unstrument":
if(malli.instrument._instrumented_QMARK_(v_48088)){
var original_fn_48112 = (function (){var or__5162__auto__ = malli.instrument._original(v_48088);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return v_48088;
}
})();
if(cljs.core.truth_(malli.instrument._pure_variadic_QMARK_(original_fn_48112))){
var accessor_48113 = "cljs$core$IFn$_invoke$arity$variadic";
var variadic_fn_48114 = malli.instrument.goog$module$goog$object.get(v_48088,accessor_48113);
var orig_variadic_fn_48115 = malli.instrument.goog$module$goog$object.get(variadic_fn_48114,"malli$instrument$original");
malli.instrument.goog$module$goog$object.set(original_fn_48112,accessor_48113,orig_variadic_fn_48115);
} else {
if(cljs.core.truth_(malli.instrument._max_fixed_arity(original_fn_48112))){
var seq__47634_48116 = cljs.core.seq(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core.range.cljs$core$IFn$_invoke$arity$1((20)),"variadic"));
var chunk__47637_48117 = null;
var count__47638_48118 = (0);
var i__47639_48119 = (0);
while(true){
if((i__47639_48119 < count__47638_48118)){
var arity_48120 = chunk__47637_48117.cljs$core$IIndexed$_nth$arity$2(null,i__47639_48119);
var accessor_48121 = (""+"cljs$core$IFn$_invoke$arity$"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(arity_48120));
var arity_fn_48122 = malli.instrument.goog$module$goog$object.get(original_fn_48112,accessor_48121);
if(cljs.core.truth_(arity_fn_48122)){
var orig_48124 = malli.instrument.goog$module$goog$object.get(arity_fn_48122,"malli$instrument$original");
malli.instrument.goog$module$goog$object.set(original_fn_48112,accessor_48121,orig_48124);


var G__48126 = seq__47634_48116;
var G__48127 = chunk__47637_48117;
var G__48128 = count__47638_48118;
var G__48129 = (i__47639_48119 + (1));
seq__47634_48116 = G__48126;
chunk__47637_48117 = G__48127;
count__47638_48118 = G__48128;
i__47639_48119 = G__48129;
continue;
} else {
var G__48131 = seq__47634_48116;
var G__48132 = chunk__47637_48117;
var G__48133 = count__47638_48118;
var G__48134 = (i__47639_48119 + (1));
seq__47634_48116 = G__48131;
chunk__47637_48117 = G__48132;
count__47638_48118 = G__48133;
i__47639_48119 = G__48134;
continue;
}
} else {
var temp__5825__auto___48136__$2 = cljs.core.seq(seq__47634_48116);
if(temp__5825__auto___48136__$2){
var seq__47634_48137__$1 = temp__5825__auto___48136__$2;
if(cljs.core.chunked_seq_QMARK_(seq__47634_48137__$1)){
var c__5694__auto___48138 = cljs.core.chunk_first(seq__47634_48137__$1);
var G__48139 = cljs.core.chunk_rest(seq__47634_48137__$1);
var G__48140 = c__5694__auto___48138;
var G__48141 = cljs.core.count(c__5694__auto___48138);
var G__48142 = (0);
seq__47634_48116 = G__48139;
chunk__47637_48117 = G__48140;
count__47638_48118 = G__48141;
i__47639_48119 = G__48142;
continue;
} else {
var arity_48143 = cljs.core.first(seq__47634_48137__$1);
var accessor_48144 = (""+"cljs$core$IFn$_invoke$arity$"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(arity_48143));
var arity_fn_48145 = malli.instrument.goog$module$goog$object.get(original_fn_48112,accessor_48144);
if(cljs.core.truth_(arity_fn_48145)){
var orig_48146 = malli.instrument.goog$module$goog$object.get(arity_fn_48145,"malli$instrument$original");
malli.instrument.goog$module$goog$object.set(original_fn_48112,accessor_48144,orig_48146);


var G__48147 = cljs.core.next(seq__47634_48137__$1);
var G__48148 = null;
var G__48149 = (0);
var G__48150 = (0);
seq__47634_48116 = G__48147;
chunk__47637_48117 = G__48148;
count__47638_48118 = G__48149;
i__47639_48119 = G__48150;
continue;
} else {
var G__48152 = cljs.core.next(seq__47634_48137__$1);
var G__48153 = null;
var G__48154 = (0);
var G__48155 = (0);
seq__47634_48116 = G__48152;
chunk__47637_48117 = G__48153;
count__47638_48118 = G__48154;
i__47639_48119 = G__48155;
continue;
}
}
} else {
}
}
break;
}
} else {
malli.instrument.goog$module$goog$object.set(malli.instrument._get_ns(n),cljs.core.munge(cljs.core.name(s_48082)),original_fn_48112);

}
}
} else {
}

break;
default:
(mode.cljs$core$IFn$_invoke$arity$2 ? mode.cljs$core$IFn$_invoke$arity$2(v_48088,d_48083__$1) : mode.call(null,v_48088,d_48083__$1));

}
} else {
}
} else {
}


var G__48156 = cljs.core.next(seq__46973_48075__$1);
var G__48157 = null;
var G__48158 = (0);
var G__48159 = (0);
seq__46973_47957 = G__48156;
chunk__46974_47958 = G__48157;
count__46975_47959 = G__48158;
i__46976_47960 = G__48159;
continue;
}
} else {
}
}
break;
}

var G__48160 = seq__46965;
var G__48161 = chunk__46970;
var G__48162 = count__46971;
var G__48163 = (i__46972 + (1));
seq__46965 = G__48160;
chunk__46970 = G__48161;
count__46971 = G__48162;
i__46972 = G__48163;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__46965);
if(temp__5825__auto__){
var seq__46965__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__46965__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__46965__$1);
var G__48167 = cljs.core.chunk_rest(seq__46965__$1);
var G__48168 = c__5694__auto__;
var G__48169 = cljs.core.count(c__5694__auto__);
var G__48170 = (0);
seq__46965 = G__48167;
chunk__46970 = G__48168;
count__46971 = G__48169;
i__46972 = G__48170;
continue;
} else {
var vec__47660 = cljs.core.first(seq__46965__$1);
var n = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47660,(0),null);
var d = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47660,(1),null);
var seq__46966_48173 = cljs.core.seq(d);
var chunk__46967_48174 = null;
var count__46968_48175 = (0);
var i__46969_48176 = (0);
while(true){
if((i__46969_48176 < count__46968_48175)){
var vec__47755_48177 = chunk__46967_48174.cljs$core$IIndexed$_nth$arity$2(null,i__46969_48176);
var s_48178 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47755_48177,(0),null);
var d_48179__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47755_48177,(1),null);
var temp__5825__auto___48181__$1 = malli.instrument._find_var(n,s_48178);
if(cljs.core.truth_(temp__5825__auto___48181__$1)){
var v_48182 = temp__5825__auto___48181__$1;
if(cljs.core.truth_((function (){var or__5162__auto__ = cljs.core.not(filters);
if(or__5162__auto__){
return or__5162__auto__;
} else {
return cljs.core.some(((function (seq__46966_48173,chunk__46967_48174,count__46968_48175,i__46969_48176,seq__46965,chunk__46970,count__46971,i__46972,or__5162__auto__,v_48182,temp__5825__auto___48181__$1,vec__47755_48177,s_48178,d_48179__$1,vec__47660,n,d,seq__46965__$1,temp__5825__auto__,map__46960,map__46960__$1,options,mode,data,filters,gen,report,skip_instrumented_QMARK_){
return (function (p1__46950_SHARP_){
return (p1__46950_SHARP_.cljs$core$IFn$_invoke$arity$3 ? p1__46950_SHARP_.cljs$core$IFn$_invoke$arity$3(n,s_48178,d_48179__$1) : p1__46950_SHARP_.call(null,n,s_48178,d_48179__$1));
});})(seq__46966_48173,chunk__46967_48174,count__46968_48175,i__46969_48176,seq__46965,chunk__46970,count__46971,i__46972,or__5162__auto__,v_48182,temp__5825__auto___48181__$1,vec__47755_48177,s_48178,d_48179__$1,vec__47660,n,d,seq__46965__$1,temp__5825__auto__,map__46960,map__46960__$1,options,mode,data,filters,gen,report,skip_instrumented_QMARK_))
,filters);
}
})())){
var G__47758_48185 = mode;
var G__47758_48186__$1 = (((G__47758_48185 instanceof cljs.core.Keyword))?G__47758_48185.fqn:null);
switch (G__47758_48186__$1) {
case "instrument":
var original_fn_48188 = (function (){var or__5162__auto__ = malli.instrument._original(v_48182);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return v_48182;
}
})();
var dgen_48189 = (function (){var $ = cljs.core.select_keys(options,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"scope","scope",-439358418),new cljs.core.Keyword(null,"report","report",1394055010),new cljs.core.Keyword(null,"gen","gen",142575302)], null));
var $__$1 = (function (){var G__47759 = $;
if(cljs.core.truth_(report)){
return cljs.core.update.cljs$core$IFn$_invoke$arity$3(G__47759,new cljs.core.Keyword(null,"report","report",1394055010),((function (seq__46966_48173,chunk__46967_48174,count__46968_48175,i__46969_48176,seq__46965,chunk__46970,count__46971,i__46972,G__47759,$,original_fn_48188,G__47758_48185,G__47758_48186__$1,v_48182,temp__5825__auto___48181__$1,vec__47755_48177,s_48178,d_48179__$1,vec__47660,n,d,seq__46965__$1,temp__5825__auto__,map__46960,map__46960__$1,options,mode,data,filters,gen,report,skip_instrumented_QMARK_){
return (function (r){
return ((function (seq__46966_48173,chunk__46967_48174,count__46968_48175,i__46969_48176,seq__46965,chunk__46970,count__46971,i__46972,G__47759,$,original_fn_48188,G__47758_48185,G__47758_48186__$1,v_48182,temp__5825__auto___48181__$1,vec__47755_48177,s_48178,d_48179__$1,vec__47660,n,d,seq__46965__$1,temp__5825__auto__,map__46960,map__46960__$1,options,mode,data,filters,gen,report,skip_instrumented_QMARK_){
return (function (t,data__$1){
var G__47762 = t;
var G__47763 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(data__$1,new cljs.core.Keyword(null,"fn-name","fn-name",-766594004),cljs.core.symbol.cljs$core$IFn$_invoke$arity$2(cljs.core.name(n),cljs.core.name(s_48178)));
return (r.cljs$core$IFn$_invoke$arity$2 ? r.cljs$core$IFn$_invoke$arity$2(G__47762,G__47763) : r.call(null,G__47762,G__47763));
});
;})(seq__46966_48173,chunk__46967_48174,count__46968_48175,i__46969_48176,seq__46965,chunk__46970,count__46971,i__46972,G__47759,$,original_fn_48188,G__47758_48185,G__47758_48186__$1,v_48182,temp__5825__auto___48181__$1,vec__47755_48177,s_48178,d_48179__$1,vec__47660,n,d,seq__46965__$1,temp__5825__auto__,map__46960,map__46960__$1,options,mode,data,filters,gen,report,skip_instrumented_QMARK_))
});})(seq__46966_48173,chunk__46967_48174,count__46968_48175,i__46969_48176,seq__46965,chunk__46970,count__46971,i__46972,G__47759,$,original_fn_48188,G__47758_48185,G__47758_48186__$1,v_48182,temp__5825__auto___48181__$1,vec__47755_48177,s_48178,d_48179__$1,vec__47660,n,d,seq__46965__$1,temp__5825__auto__,map__46960,map__46960__$1,options,mode,data,filters,gen,report,skip_instrumented_QMARK_))
);
} else {
return G__47759;
}
})();
var $__$2 = cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([$__$1,d_48179__$1], 0));
if(cljs.core.truth_((function (){var and__5160__auto__ = gen;
if(cljs.core.truth_(and__5160__auto__)){
return new cljs.core.Keyword(null,"gen","gen",142575302).cljs$core$IFn$_invoke$arity$1(d_48179__$1) === true;
} else {
return and__5160__auto__;
}
})())){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3($__$2,new cljs.core.Keyword(null,"gen","gen",142575302),gen);
} else {
if(new cljs.core.Keyword(null,"gen","gen",142575302).cljs$core$IFn$_invoke$arity$1(d_48179__$1) === true){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2($__$2,new cljs.core.Keyword(null,"gen","gen",142575302));
} else {
return $__$2;

}
}
})();
if(cljs.core.truth_((function (){var and__5160__auto__ = original_fn_48188;
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core.not((function (){var and__5160__auto____$1 = skip_instrumented_QMARK_;
if(cljs.core.truth_(and__5160__auto____$1)){
return malli.instrument._instrumented_QMARK_(v_48182);
} else {
return and__5160__auto____$1;
}
})());
} else {
return and__5160__auto__;
}
})())){
malli.instrument._replace_fn(original_fn_48188,n,s_48178,dgen_48189);
} else {
}

break;
case "unstrument":
if(malli.instrument._instrumented_QMARK_(v_48182)){
var original_fn_48192 = (function (){var or__5162__auto__ = malli.instrument._original(v_48182);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return v_48182;
}
})();
if(cljs.core.truth_(malli.instrument._pure_variadic_QMARK_(original_fn_48192))){
var accessor_48193 = "cljs$core$IFn$_invoke$arity$variadic";
var variadic_fn_48194 = malli.instrument.goog$module$goog$object.get(v_48182,accessor_48193);
var orig_variadic_fn_48195 = malli.instrument.goog$module$goog$object.get(variadic_fn_48194,"malli$instrument$original");
malli.instrument.goog$module$goog$object.set(original_fn_48192,accessor_48193,orig_variadic_fn_48195);
} else {
if(cljs.core.truth_(malli.instrument._max_fixed_arity(original_fn_48192))){
var seq__47773_48196 = cljs.core.seq(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core.range.cljs$core$IFn$_invoke$arity$1((20)),"variadic"));
var chunk__47776_48197 = null;
var count__47777_48198 = (0);
var i__47778_48199 = (0);
while(true){
if((i__47778_48199 < count__47777_48198)){
var arity_48200 = chunk__47776_48197.cljs$core$IIndexed$_nth$arity$2(null,i__47778_48199);
var accessor_48201 = (""+"cljs$core$IFn$_invoke$arity$"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(arity_48200));
var arity_fn_48202 = malli.instrument.goog$module$goog$object.get(original_fn_48192,accessor_48201);
if(cljs.core.truth_(arity_fn_48202)){
var orig_48203 = malli.instrument.goog$module$goog$object.get(arity_fn_48202,"malli$instrument$original");
malli.instrument.goog$module$goog$object.set(original_fn_48192,accessor_48201,orig_48203);


var G__48204 = seq__47773_48196;
var G__48205 = chunk__47776_48197;
var G__48206 = count__47777_48198;
var G__48207 = (i__47778_48199 + (1));
seq__47773_48196 = G__48204;
chunk__47776_48197 = G__48205;
count__47777_48198 = G__48206;
i__47778_48199 = G__48207;
continue;
} else {
var G__48208 = seq__47773_48196;
var G__48209 = chunk__47776_48197;
var G__48210 = count__47777_48198;
var G__48211 = (i__47778_48199 + (1));
seq__47773_48196 = G__48208;
chunk__47776_48197 = G__48209;
count__47777_48198 = G__48210;
i__47778_48199 = G__48211;
continue;
}
} else {
var temp__5825__auto___48212__$2 = cljs.core.seq(seq__47773_48196);
if(temp__5825__auto___48212__$2){
var seq__47773_48217__$1 = temp__5825__auto___48212__$2;
if(cljs.core.chunked_seq_QMARK_(seq__47773_48217__$1)){
var c__5694__auto___48218 = cljs.core.chunk_first(seq__47773_48217__$1);
var G__48219 = cljs.core.chunk_rest(seq__47773_48217__$1);
var G__48220 = c__5694__auto___48218;
var G__48221 = cljs.core.count(c__5694__auto___48218);
var G__48222 = (0);
seq__47773_48196 = G__48219;
chunk__47776_48197 = G__48220;
count__47777_48198 = G__48221;
i__47778_48199 = G__48222;
continue;
} else {
var arity_48223 = cljs.core.first(seq__47773_48217__$1);
var accessor_48224 = (""+"cljs$core$IFn$_invoke$arity$"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(arity_48223));
var arity_fn_48225 = malli.instrument.goog$module$goog$object.get(original_fn_48192,accessor_48224);
if(cljs.core.truth_(arity_fn_48225)){
var orig_48226 = malli.instrument.goog$module$goog$object.get(arity_fn_48225,"malli$instrument$original");
malli.instrument.goog$module$goog$object.set(original_fn_48192,accessor_48224,orig_48226);


var G__48227 = cljs.core.next(seq__47773_48217__$1);
var G__48228 = null;
var G__48229 = (0);
var G__48230 = (0);
seq__47773_48196 = G__48227;
chunk__47776_48197 = G__48228;
count__47777_48198 = G__48229;
i__47778_48199 = G__48230;
continue;
} else {
var G__48231 = cljs.core.next(seq__47773_48217__$1);
var G__48232 = null;
var G__48233 = (0);
var G__48234 = (0);
seq__47773_48196 = G__48231;
chunk__47776_48197 = G__48232;
count__47777_48198 = G__48233;
i__47778_48199 = G__48234;
continue;
}
}
} else {
}
}
break;
}
} else {
malli.instrument.goog$module$goog$object.set(malli.instrument._get_ns(n),cljs.core.munge(cljs.core.name(s_48178)),original_fn_48192);

}
}
} else {
}

break;
default:
(mode.cljs$core$IFn$_invoke$arity$2 ? mode.cljs$core$IFn$_invoke$arity$2(v_48182,d_48179__$1) : mode.call(null,v_48182,d_48179__$1));

}
} else {
}
} else {
}


var G__48237 = seq__46966_48173;
var G__48238 = chunk__46967_48174;
var G__48239 = count__46968_48175;
var G__48240 = (i__46969_48176 + (1));
seq__46966_48173 = G__48237;
chunk__46967_48174 = G__48238;
count__46968_48175 = G__48239;
i__46969_48176 = G__48240;
continue;
} else {
var temp__5825__auto___48241__$1 = cljs.core.seq(seq__46966_48173);
if(temp__5825__auto___48241__$1){
var seq__46966_48242__$1 = temp__5825__auto___48241__$1;
if(cljs.core.chunked_seq_QMARK_(seq__46966_48242__$1)){
var c__5694__auto___48243 = cljs.core.chunk_first(seq__46966_48242__$1);
var G__48245 = cljs.core.chunk_rest(seq__46966_48242__$1);
var G__48246 = c__5694__auto___48243;
var G__48247 = cljs.core.count(c__5694__auto___48243);
var G__48248 = (0);
seq__46966_48173 = G__48245;
chunk__46967_48174 = G__48246;
count__46968_48175 = G__48247;
i__46969_48176 = G__48248;
continue;
} else {
var vec__47785_48250 = cljs.core.first(seq__46966_48242__$1);
var s_48251 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47785_48250,(0),null);
var d_48252__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47785_48250,(1),null);
var temp__5825__auto___48253__$2 = malli.instrument._find_var(n,s_48251);
if(cljs.core.truth_(temp__5825__auto___48253__$2)){
var v_48254 = temp__5825__auto___48253__$2;
if(cljs.core.truth_((function (){var or__5162__auto__ = cljs.core.not(filters);
if(or__5162__auto__){
return or__5162__auto__;
} else {
return cljs.core.some(((function (seq__46966_48173,chunk__46967_48174,count__46968_48175,i__46969_48176,seq__46965,chunk__46970,count__46971,i__46972,or__5162__auto__,v_48254,temp__5825__auto___48253__$2,vec__47785_48250,s_48251,d_48252__$1,seq__46966_48242__$1,temp__5825__auto___48241__$1,vec__47660,n,d,seq__46965__$1,temp__5825__auto__,map__46960,map__46960__$1,options,mode,data,filters,gen,report,skip_instrumented_QMARK_){
return (function (p1__46950_SHARP_){
return (p1__46950_SHARP_.cljs$core$IFn$_invoke$arity$3 ? p1__46950_SHARP_.cljs$core$IFn$_invoke$arity$3(n,s_48251,d_48252__$1) : p1__46950_SHARP_.call(null,n,s_48251,d_48252__$1));
});})(seq__46966_48173,chunk__46967_48174,count__46968_48175,i__46969_48176,seq__46965,chunk__46970,count__46971,i__46972,or__5162__auto__,v_48254,temp__5825__auto___48253__$2,vec__47785_48250,s_48251,d_48252__$1,seq__46966_48242__$1,temp__5825__auto___48241__$1,vec__47660,n,d,seq__46965__$1,temp__5825__auto__,map__46960,map__46960__$1,options,mode,data,filters,gen,report,skip_instrumented_QMARK_))
,filters);
}
})())){
var G__47796_48257 = mode;
var G__47796_48258__$1 = (((G__47796_48257 instanceof cljs.core.Keyword))?G__47796_48257.fqn:null);
switch (G__47796_48258__$1) {
case "instrument":
var original_fn_48260 = (function (){var or__5162__auto__ = malli.instrument._original(v_48254);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return v_48254;
}
})();
var dgen_48261 = (function (){var $ = cljs.core.select_keys(options,new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"scope","scope",-439358418),new cljs.core.Keyword(null,"report","report",1394055010),new cljs.core.Keyword(null,"gen","gen",142575302)], null));
var $__$1 = (function (){var G__47805 = $;
if(cljs.core.truth_(report)){
return cljs.core.update.cljs$core$IFn$_invoke$arity$3(G__47805,new cljs.core.Keyword(null,"report","report",1394055010),((function (seq__46966_48173,chunk__46967_48174,count__46968_48175,i__46969_48176,seq__46965,chunk__46970,count__46971,i__46972,G__47805,$,original_fn_48260,G__47796_48257,G__47796_48258__$1,v_48254,temp__5825__auto___48253__$2,vec__47785_48250,s_48251,d_48252__$1,seq__46966_48242__$1,temp__5825__auto___48241__$1,vec__47660,n,d,seq__46965__$1,temp__5825__auto__,map__46960,map__46960__$1,options,mode,data,filters,gen,report,skip_instrumented_QMARK_){
return (function (r){
return ((function (seq__46966_48173,chunk__46967_48174,count__46968_48175,i__46969_48176,seq__46965,chunk__46970,count__46971,i__46972,G__47805,$,original_fn_48260,G__47796_48257,G__47796_48258__$1,v_48254,temp__5825__auto___48253__$2,vec__47785_48250,s_48251,d_48252__$1,seq__46966_48242__$1,temp__5825__auto___48241__$1,vec__47660,n,d,seq__46965__$1,temp__5825__auto__,map__46960,map__46960__$1,options,mode,data,filters,gen,report,skip_instrumented_QMARK_){
return (function (t,data__$1){
var G__47810 = t;
var G__47811 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(data__$1,new cljs.core.Keyword(null,"fn-name","fn-name",-766594004),cljs.core.symbol.cljs$core$IFn$_invoke$arity$2(cljs.core.name(n),cljs.core.name(s_48251)));
return (r.cljs$core$IFn$_invoke$arity$2 ? r.cljs$core$IFn$_invoke$arity$2(G__47810,G__47811) : r.call(null,G__47810,G__47811));
});
;})(seq__46966_48173,chunk__46967_48174,count__46968_48175,i__46969_48176,seq__46965,chunk__46970,count__46971,i__46972,G__47805,$,original_fn_48260,G__47796_48257,G__47796_48258__$1,v_48254,temp__5825__auto___48253__$2,vec__47785_48250,s_48251,d_48252__$1,seq__46966_48242__$1,temp__5825__auto___48241__$1,vec__47660,n,d,seq__46965__$1,temp__5825__auto__,map__46960,map__46960__$1,options,mode,data,filters,gen,report,skip_instrumented_QMARK_))
});})(seq__46966_48173,chunk__46967_48174,count__46968_48175,i__46969_48176,seq__46965,chunk__46970,count__46971,i__46972,G__47805,$,original_fn_48260,G__47796_48257,G__47796_48258__$1,v_48254,temp__5825__auto___48253__$2,vec__47785_48250,s_48251,d_48252__$1,seq__46966_48242__$1,temp__5825__auto___48241__$1,vec__47660,n,d,seq__46965__$1,temp__5825__auto__,map__46960,map__46960__$1,options,mode,data,filters,gen,report,skip_instrumented_QMARK_))
);
} else {
return G__47805;
}
})();
var $__$2 = cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([$__$1,d_48252__$1], 0));
if(cljs.core.truth_((function (){var and__5160__auto__ = gen;
if(cljs.core.truth_(and__5160__auto__)){
return new cljs.core.Keyword(null,"gen","gen",142575302).cljs$core$IFn$_invoke$arity$1(d_48252__$1) === true;
} else {
return and__5160__auto__;
}
})())){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3($__$2,new cljs.core.Keyword(null,"gen","gen",142575302),gen);
} else {
if(new cljs.core.Keyword(null,"gen","gen",142575302).cljs$core$IFn$_invoke$arity$1(d_48252__$1) === true){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2($__$2,new cljs.core.Keyword(null,"gen","gen",142575302));
} else {
return $__$2;

}
}
})();
if(cljs.core.truth_((function (){var and__5160__auto__ = original_fn_48260;
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core.not((function (){var and__5160__auto____$1 = skip_instrumented_QMARK_;
if(cljs.core.truth_(and__5160__auto____$1)){
return malli.instrument._instrumented_QMARK_(v_48254);
} else {
return and__5160__auto____$1;
}
})());
} else {
return and__5160__auto__;
}
})())){
malli.instrument._replace_fn(original_fn_48260,n,s_48251,dgen_48261);
} else {
}

break;
case "unstrument":
if(malli.instrument._instrumented_QMARK_(v_48254)){
var original_fn_48264 = (function (){var or__5162__auto__ = malli.instrument._original(v_48254);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return v_48254;
}
})();
if(cljs.core.truth_(malli.instrument._pure_variadic_QMARK_(original_fn_48264))){
var accessor_48265 = "cljs$core$IFn$_invoke$arity$variadic";
var variadic_fn_48266 = malli.instrument.goog$module$goog$object.get(v_48254,accessor_48265);
var orig_variadic_fn_48267 = malli.instrument.goog$module$goog$object.get(variadic_fn_48266,"malli$instrument$original");
malli.instrument.goog$module$goog$object.set(original_fn_48264,accessor_48265,orig_variadic_fn_48267);
} else {
if(cljs.core.truth_(malli.instrument._max_fixed_arity(original_fn_48264))){
var seq__47821_48268 = cljs.core.seq(cljs.core.conj.cljs$core$IFn$_invoke$arity$2(cljs.core.range.cljs$core$IFn$_invoke$arity$1((20)),"variadic"));
var chunk__47824_48269 = null;
var count__47825_48270 = (0);
var i__47826_48271 = (0);
while(true){
if((i__47826_48271 < count__47825_48270)){
var arity_48272 = chunk__47824_48269.cljs$core$IIndexed$_nth$arity$2(null,i__47826_48271);
var accessor_48273 = (""+"cljs$core$IFn$_invoke$arity$"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(arity_48272));
var arity_fn_48274 = malli.instrument.goog$module$goog$object.get(original_fn_48264,accessor_48273);
if(cljs.core.truth_(arity_fn_48274)){
var orig_48275 = malli.instrument.goog$module$goog$object.get(arity_fn_48274,"malli$instrument$original");
malli.instrument.goog$module$goog$object.set(original_fn_48264,accessor_48273,orig_48275);


var G__48277 = seq__47821_48268;
var G__48278 = chunk__47824_48269;
var G__48279 = count__47825_48270;
var G__48280 = (i__47826_48271 + (1));
seq__47821_48268 = G__48277;
chunk__47824_48269 = G__48278;
count__47825_48270 = G__48279;
i__47826_48271 = G__48280;
continue;
} else {
var G__48281 = seq__47821_48268;
var G__48282 = chunk__47824_48269;
var G__48283 = count__47825_48270;
var G__48284 = (i__47826_48271 + (1));
seq__47821_48268 = G__48281;
chunk__47824_48269 = G__48282;
count__47825_48270 = G__48283;
i__47826_48271 = G__48284;
continue;
}
} else {
var temp__5825__auto___48286__$3 = cljs.core.seq(seq__47821_48268);
if(temp__5825__auto___48286__$3){
var seq__47821_48290__$1 = temp__5825__auto___48286__$3;
if(cljs.core.chunked_seq_QMARK_(seq__47821_48290__$1)){
var c__5694__auto___48291 = cljs.core.chunk_first(seq__47821_48290__$1);
var G__48292 = cljs.core.chunk_rest(seq__47821_48290__$1);
var G__48293 = c__5694__auto___48291;
var G__48294 = cljs.core.count(c__5694__auto___48291);
var G__48295 = (0);
seq__47821_48268 = G__48292;
chunk__47824_48269 = G__48293;
count__47825_48270 = G__48294;
i__47826_48271 = G__48295;
continue;
} else {
var arity_48296 = cljs.core.first(seq__47821_48290__$1);
var accessor_48298 = (""+"cljs$core$IFn$_invoke$arity$"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(arity_48296));
var arity_fn_48299 = malli.instrument.goog$module$goog$object.get(original_fn_48264,accessor_48298);
if(cljs.core.truth_(arity_fn_48299)){
var orig_48300 = malli.instrument.goog$module$goog$object.get(arity_fn_48299,"malli$instrument$original");
malli.instrument.goog$module$goog$object.set(original_fn_48264,accessor_48298,orig_48300);


var G__48301 = cljs.core.next(seq__47821_48290__$1);
var G__48302 = null;
var G__48303 = (0);
var G__48304 = (0);
seq__47821_48268 = G__48301;
chunk__47824_48269 = G__48302;
count__47825_48270 = G__48303;
i__47826_48271 = G__48304;
continue;
} else {
var G__48305 = cljs.core.next(seq__47821_48290__$1);
var G__48306 = null;
var G__48307 = (0);
var G__48308 = (0);
seq__47821_48268 = G__48305;
chunk__47824_48269 = G__48306;
count__47825_48270 = G__48307;
i__47826_48271 = G__48308;
continue;
}
}
} else {
}
}
break;
}
} else {
malli.instrument.goog$module$goog$object.set(malli.instrument._get_ns(n),cljs.core.munge(cljs.core.name(s_48251)),original_fn_48264);

}
}
} else {
}

break;
default:
(mode.cljs$core$IFn$_invoke$arity$2 ? mode.cljs$core$IFn$_invoke$arity$2(v_48254,d_48252__$1) : mode.call(null,v_48254,d_48252__$1));

}
} else {
}
} else {
}


var G__48309 = cljs.core.next(seq__46966_48242__$1);
var G__48310 = null;
var G__48311 = (0);
var G__48312 = (0);
seq__46966_48173 = G__48309;
chunk__46967_48174 = G__48310;
count__46968_48175 = G__48311;
i__46969_48176 = G__48312;
continue;
}
} else {
}
}
break;
}

var G__48313 = cljs.core.next(seq__46965__$1);
var G__48314 = null;
var G__48315 = (0);
var G__48316 = (0);
seq__46965 = G__48313;
chunk__46970 = G__48314;
count__46971 = G__48315;
i__46972 = G__48316;
continue;
}
} else {
return null;
}
}
break;
}
}));

(malli.instrument._strument_BANG_.cljs$lang$maxFixedArity = 1);

/**
 * Checks all registered function schemas using generative testing.
 * Returns nil or a map of symbol -> explanation in case of errors.
 */
malli.instrument.check = (function malli$instrument$check(var_args){
var G__47863 = arguments.length;
switch (G__47863) {
case 0:
return malli.instrument.check.cljs$core$IFn$_invoke$arity$0();

break;
case 1:
return malli.instrument.check.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(malli.instrument.check.cljs$core$IFn$_invoke$arity$0 = (function (){
return malli.instrument.check.cljs$core$IFn$_invoke$arity$1(null);
}));

(malli.instrument.check.cljs$core$IFn$_invoke$arity$1 = (function (options){
var res_STAR_ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
malli.instrument._strument_BANG_.cljs$core$IFn$_invoke$arity$1(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(options,new cljs.core.Keyword(null,"mode","mode",654403691),(function (v,p__47870){
var map__47871 = p__47870;
var map__47871__$1 = cljs.core.__destructure_map(map__47871);
var schema = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__47871__$1,new cljs.core.Keyword(null,"schema","schema",-1582001791));
var ns = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__47871__$1,new cljs.core.Keyword(null,"ns","ns",441598760));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__47871__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var G__47872 = malli.generator.check.cljs$core$IFn$_invoke$arity$2(schema,malli.instrument._original(v));
if((G__47872 == null)){
return null;
} else {
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(res_STAR_,cljs.core.assoc,cljs.core.symbol.cljs$core$IFn$_invoke$arity$2(ns,name),G__47872);
}
})));

return cljs.core.not_empty(cljs.core.deref(res_STAR_));
}));

(malli.instrument.check.cljs$lang$maxFixedArity = 1);

/**
 * Applies instrumentation for a filtered set of function Vars (e.g. `defn`s).
 * See [[malli.core/-instrument]] for possible options.
 */
malli.instrument.instrument_BANG_ = (function malli$instrument$instrument_BANG_(var_args){
var G__47879 = arguments.length;
switch (G__47879) {
case 0:
return malli.instrument.instrument_BANG_.cljs$core$IFn$_invoke$arity$0();

break;
case 1:
return malli.instrument.instrument_BANG_.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(malli.instrument.instrument_BANG_.cljs$core$IFn$_invoke$arity$0 = (function (){
return malli.instrument.instrument_BANG_.cljs$core$IFn$_invoke$arity$1(null);
}));

(malli.instrument.instrument_BANG_.cljs$core$IFn$_invoke$arity$1 = (function (options){
return malli.instrument._strument_BANG_.cljs$core$IFn$_invoke$arity$1(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(options,new cljs.core.Keyword(null,"mode","mode",654403691),new cljs.core.Keyword(null,"instrument","instrument",-960698844)));
}));

(malli.instrument.instrument_BANG_.cljs$lang$maxFixedArity = 1);

/**
 * Removes instrumentation from a filtered set of function Vars (e.g. `defn`s).
 * See [[malli.core/-instrument]] for possible options.
 */
malli.instrument.unstrument_BANG_ = (function malli$instrument$unstrument_BANG_(var_args){
var G__47885 = arguments.length;
switch (G__47885) {
case 0:
return malli.instrument.unstrument_BANG_.cljs$core$IFn$_invoke$arity$0();

break;
case 1:
return malli.instrument.unstrument_BANG_.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(malli.instrument.unstrument_BANG_.cljs$core$IFn$_invoke$arity$0 = (function (){
return malli.instrument.unstrument_BANG_.cljs$core$IFn$_invoke$arity$1(null);
}));

(malli.instrument.unstrument_BANG_.cljs$core$IFn$_invoke$arity$1 = (function (options){
return malli.instrument._strument_BANG_.cljs$core$IFn$_invoke$arity$1(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(options,new cljs.core.Keyword(null,"mode","mode",654403691),new cljs.core.Keyword(null,"unstrument","unstrument",-312041116)));
}));

(malli.instrument.unstrument_BANG_.cljs$lang$maxFixedArity = 1);


//# sourceMappingURL=malli.instrument.js.map
