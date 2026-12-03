goog.provide('shadow.cljs.devtools.client.browser');
shadow.cljs.devtools.client.browser.devtools_msg = (function shadow$cljs$devtools$client$browser$devtools_msg(var_args){
var args__5903__auto__ = [];
var len__5897__auto___53817 = arguments.length;
var i__5898__auto___53818 = (0);
while(true){
if((i__5898__auto___53818 < len__5897__auto___53817)){
args__5903__auto__.push((arguments[i__5898__auto___53818]));

var G__53819 = (i__5898__auto___53818 + (1));
i__5898__auto___53818 = G__53819;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic = (function (msg,args){
if(shadow.cljs.devtools.client.env.log){
if(cljs.core.seq(shadow.cljs.devtools.client.env.log_style)){
return console.log.apply(console,cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(""+"%cshadow-cljs: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(msg)),shadow.cljs.devtools.client.env.log_style], null),args)));
} else {
return console.log.apply(console,cljs.core.into_array.cljs$core$IFn$_invoke$arity$1(cljs.core.into.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [(""+"shadow-cljs: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(msg))], null),args)));
}
} else {
return null;
}
}));

(shadow.cljs.devtools.client.browser.devtools_msg.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(shadow.cljs.devtools.client.browser.devtools_msg.cljs$lang$applyTo = (function (seq53527){
var G__53528 = cljs.core.first(seq53527);
var seq53527__$1 = cljs.core.next(seq53527);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__53528,seq53527__$1);
}));

shadow.cljs.devtools.client.browser.script_eval = (function shadow$cljs$devtools$client$browser$script_eval(code){
return goog.globalEval(code);
});
shadow.cljs.devtools.client.browser.do_js_load = (function shadow$cljs$devtools$client$browser$do_js_load(sources){
var seq__53532 = cljs.core.seq(sources);
var chunk__53533 = null;
var count__53534 = (0);
var i__53535 = (0);
while(true){
if((i__53535 < count__53534)){
var map__53542 = chunk__53533.cljs$core$IIndexed$_nth$arity$2(null,i__53535);
var map__53542__$1 = cljs.core.__destructure_map(map__53542);
var src = map__53542__$1;
var resource_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__53542__$1,new cljs.core.Keyword(null,"resource-id","resource-id",-1308422582));
var output_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__53542__$1,new cljs.core.Keyword(null,"output-name","output-name",-1769107767));
var resource_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__53542__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
var js = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__53542__$1,new cljs.core.Keyword(null,"js","js",1768080579));
$CLJS.SHADOW_ENV.setLoaded(output_name);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load JS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([resource_name], 0));

shadow.cljs.devtools.client.env.before_load_src(src);

try{shadow.cljs.devtools.client.browser.script_eval((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(js)+"\n//# sourceURL="+cljs.core.str.cljs$core$IFn$_invoke$arity$1($CLJS.SHADOW_ENV.scriptBase)+cljs.core.str.cljs$core$IFn$_invoke$arity$1(output_name)));
}catch (e53543){var e_53820 = e53543;
if(shadow.cljs.devtools.client.env.log){
console.error((""+"Failed to load "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name)),e_53820);
} else {
}

throw (new Error((""+"Failed to load "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name)+": "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(e_53820.message))));
}

var G__53821 = seq__53532;
var G__53822 = chunk__53533;
var G__53823 = count__53534;
var G__53824 = (i__53535 + (1));
seq__53532 = G__53821;
chunk__53533 = G__53822;
count__53534 = G__53823;
i__53535 = G__53824;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__53532);
if(temp__5825__auto__){
var seq__53532__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__53532__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__53532__$1);
var G__53825 = cljs.core.chunk_rest(seq__53532__$1);
var G__53826 = c__5694__auto__;
var G__53827 = cljs.core.count(c__5694__auto__);
var G__53828 = (0);
seq__53532 = G__53825;
chunk__53533 = G__53826;
count__53534 = G__53827;
i__53535 = G__53828;
continue;
} else {
var map__53544 = cljs.core.first(seq__53532__$1);
var map__53544__$1 = cljs.core.__destructure_map(map__53544);
var src = map__53544__$1;
var resource_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__53544__$1,new cljs.core.Keyword(null,"resource-id","resource-id",-1308422582));
var output_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__53544__$1,new cljs.core.Keyword(null,"output-name","output-name",-1769107767));
var resource_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__53544__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
var js = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__53544__$1,new cljs.core.Keyword(null,"js","js",1768080579));
$CLJS.SHADOW_ENV.setLoaded(output_name);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load JS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([resource_name], 0));

shadow.cljs.devtools.client.env.before_load_src(src);

try{shadow.cljs.devtools.client.browser.script_eval((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(js)+"\n//# sourceURL="+cljs.core.str.cljs$core$IFn$_invoke$arity$1($CLJS.SHADOW_ENV.scriptBase)+cljs.core.str.cljs$core$IFn$_invoke$arity$1(output_name)));
}catch (e53545){var e_53829 = e53545;
if(shadow.cljs.devtools.client.env.log){
console.error((""+"Failed to load "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name)),e_53829);
} else {
}

throw (new Error((""+"Failed to load "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name)+": "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(e_53829.message))));
}

var G__53830 = cljs.core.next(seq__53532__$1);
var G__53831 = null;
var G__53832 = (0);
var G__53833 = (0);
seq__53532 = G__53830;
chunk__53533 = G__53831;
count__53534 = G__53832;
i__53535 = G__53833;
continue;
}
} else {
return null;
}
}
break;
}
});
shadow.cljs.devtools.client.browser.do_js_reload = (function shadow$cljs$devtools$client$browser$do_js_reload(msg,sources,complete_fn,failure_fn){
return shadow.cljs.devtools.client.env.do_js_reload.cljs$core$IFn$_invoke$arity$4(cljs.core.assoc.cljs$core$IFn$_invoke$arity$variadic(msg,new cljs.core.Keyword(null,"log-missing-fn","log-missing-fn",732676765),(function (fn_sym){
return null;
}),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"log-call-async","log-call-async",183826192),(function (fn_sym){
return shadow.cljs.devtools.client.browser.devtools_msg((""+"call async "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym)));
}),new cljs.core.Keyword(null,"log-call","log-call",412404391),(function (fn_sym){
return shadow.cljs.devtools.client.browser.devtools_msg((""+"call "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym)));
})], 0)),(function (next){
shadow.cljs.devtools.client.browser.do_js_load(sources);

return (next.cljs$core$IFn$_invoke$arity$0 ? next.cljs$core$IFn$_invoke$arity$0() : next.call(null));
}),complete_fn,failure_fn);
});
/**
 * when (require '["some-str" :as x]) is done at the REPL we need to manually call the shadow.js.require for it
 * since the file only adds the shadow$provide. only need to do this for shadow-js.
 */
shadow.cljs.devtools.client.browser.do_js_requires = (function shadow$cljs$devtools$client$browser$do_js_requires(js_requires){
var seq__53547 = cljs.core.seq(js_requires);
var chunk__53548 = null;
var count__53549 = (0);
var i__53550 = (0);
while(true){
if((i__53550 < count__53549)){
var js_ns = chunk__53548.cljs$core$IIndexed$_nth$arity$2(null,i__53550);
var require_str_53834 = (""+"var "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(js_ns)+" = shadow.js.require(\""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(js_ns)+"\");");
shadow.cljs.devtools.client.browser.script_eval(require_str_53834);


var G__53835 = seq__53547;
var G__53836 = chunk__53548;
var G__53837 = count__53549;
var G__53838 = (i__53550 + (1));
seq__53547 = G__53835;
chunk__53548 = G__53836;
count__53549 = G__53837;
i__53550 = G__53838;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__53547);
if(temp__5825__auto__){
var seq__53547__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__53547__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__53547__$1);
var G__53839 = cljs.core.chunk_rest(seq__53547__$1);
var G__53840 = c__5694__auto__;
var G__53841 = cljs.core.count(c__5694__auto__);
var G__53842 = (0);
seq__53547 = G__53839;
chunk__53548 = G__53840;
count__53549 = G__53841;
i__53550 = G__53842;
continue;
} else {
var js_ns = cljs.core.first(seq__53547__$1);
var require_str_53843 = (""+"var "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(js_ns)+" = shadow.js.require(\""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(js_ns)+"\");");
shadow.cljs.devtools.client.browser.script_eval(require_str_53843);


var G__53844 = cljs.core.next(seq__53547__$1);
var G__53845 = null;
var G__53846 = (0);
var G__53847 = (0);
seq__53547 = G__53844;
chunk__53548 = G__53845;
count__53549 = G__53846;
i__53550 = G__53847;
continue;
}
} else {
return null;
}
}
break;
}
});
shadow.cljs.devtools.client.browser.handle_build_complete = (function shadow$cljs$devtools$client$browser$handle_build_complete(runtime,p__53553){
var map__53554 = p__53553;
var map__53554__$1 = cljs.core.__destructure_map(map__53554);
var msg = map__53554__$1;
var info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__53554__$1,new cljs.core.Keyword(null,"info","info",-317069002));
var reload_info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__53554__$1,new cljs.core.Keyword(null,"reload-info","reload-info",1648088086));
var warnings = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentVector.EMPTY,cljs.core.distinct.cljs$core$IFn$_invoke$arity$1((function (){var iter__5649__auto__ = (function shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__53555(s__53556){
return (new cljs.core.LazySeq(null,(function (){
var s__53556__$1 = s__53556;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__53556__$1);
if(temp__5825__auto__){
var xs__6385__auto__ = temp__5825__auto__;
var map__53561 = cljs.core.first(xs__6385__auto__);
var map__53561__$1 = cljs.core.__destructure_map(map__53561);
var src = map__53561__$1;
var resource_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__53561__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
var warnings = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__53561__$1,new cljs.core.Keyword(null,"warnings","warnings",-735437651));
if(cljs.core.not(new cljs.core.Keyword(null,"from-jar","from-jar",1050932827).cljs$core$IFn$_invoke$arity$1(src))){
var iterys__5645__auto__ = ((function (s__53556__$1,map__53561,map__53561__$1,src,resource_name,warnings,xs__6385__auto__,temp__5825__auto__,map__53554,map__53554__$1,msg,info,reload_info){
return (function shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__53555_$_iter__53557(s__53558){
return (new cljs.core.LazySeq(null,((function (s__53556__$1,map__53561,map__53561__$1,src,resource_name,warnings,xs__6385__auto__,temp__5825__auto__,map__53554,map__53554__$1,msg,info,reload_info){
return (function (){
var s__53558__$1 = s__53558;
while(true){
var temp__5825__auto____$1 = cljs.core.seq(s__53558__$1);
if(temp__5825__auto____$1){
var s__53558__$2 = temp__5825__auto____$1;
if(cljs.core.chunked_seq_QMARK_(s__53558__$2)){
var c__5647__auto__ = cljs.core.chunk_first(s__53558__$2);
var size__5648__auto__ = cljs.core.count(c__5647__auto__);
var b__53560 = cljs.core.chunk_buffer(size__5648__auto__);
if((function (){var i__53559 = (0);
while(true){
if((i__53559 < size__5648__auto__)){
var warning = cljs.core._nth(c__5647__auto__,i__53559);
cljs.core.chunk_append(b__53560,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(warning,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100),resource_name));

var G__53848 = (i__53559 + (1));
i__53559 = G__53848;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__53560),shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__53555_$_iter__53557(cljs.core.chunk_rest(s__53558__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__53560),null);
}
} else {
var warning = cljs.core.first(s__53558__$2);
return cljs.core.cons(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(warning,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100),resource_name),shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__53555_$_iter__53557(cljs.core.rest(s__53558__$2)));
}
} else {
return null;
}
break;
}
});})(s__53556__$1,map__53561,map__53561__$1,src,resource_name,warnings,xs__6385__auto__,temp__5825__auto__,map__53554,map__53554__$1,msg,info,reload_info))
,null,null));
});})(s__53556__$1,map__53561,map__53561__$1,src,resource_name,warnings,xs__6385__auto__,temp__5825__auto__,map__53554,map__53554__$1,msg,info,reload_info))
;
var fs__5646__auto__ = cljs.core.seq(iterys__5645__auto__(warnings));
if(fs__5646__auto__){
return cljs.core.concat.cljs$core$IFn$_invoke$arity$2(fs__5646__auto__,shadow$cljs$devtools$client$browser$handle_build_complete_$_iter__53555(cljs.core.rest(s__53556__$1)));
} else {
var G__53849 = cljs.core.rest(s__53556__$1);
s__53556__$1 = G__53849;
continue;
}
} else {
var G__53850 = cljs.core.rest(s__53556__$1);
s__53556__$1 = G__53850;
continue;
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5649__auto__(new cljs.core.Keyword(null,"sources","sources",-321166424).cljs$core$IFn$_invoke$arity$1(info));
})()));
if(shadow.cljs.devtools.client.env.log){
var seq__53562_53851 = cljs.core.seq(warnings);
var chunk__53563_53852 = null;
var count__53564_53853 = (0);
var i__53565_53854 = (0);
while(true){
if((i__53565_53854 < count__53564_53853)){
var map__53568_53855 = chunk__53563_53852.cljs$core$IIndexed$_nth$arity$2(null,i__53565_53854);
var map__53568_53856__$1 = cljs.core.__destructure_map(map__53568_53855);
var w_53857 = map__53568_53856__$1;
var msg_53858__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__53568_53856__$1,new cljs.core.Keyword(null,"msg","msg",-1386103444));
var line_53859 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__53568_53856__$1,new cljs.core.Keyword(null,"line","line",212345235));
var column_53860 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__53568_53856__$1,new cljs.core.Keyword(null,"column","column",2078222095));
var resource_name_53861 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__53568_53856__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
console.warn((""+"BUILD-WARNING in "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name_53861)+" at ["+cljs.core.str.cljs$core$IFn$_invoke$arity$1(line_53859)+":"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(column_53860)+"]\n\t"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(msg_53858__$1)));


var G__53862 = seq__53562_53851;
var G__53863 = chunk__53563_53852;
var G__53864 = count__53564_53853;
var G__53865 = (i__53565_53854 + (1));
seq__53562_53851 = G__53862;
chunk__53563_53852 = G__53863;
count__53564_53853 = G__53864;
i__53565_53854 = G__53865;
continue;
} else {
var temp__5825__auto___53866 = cljs.core.seq(seq__53562_53851);
if(temp__5825__auto___53866){
var seq__53562_53867__$1 = temp__5825__auto___53866;
if(cljs.core.chunked_seq_QMARK_(seq__53562_53867__$1)){
var c__5694__auto___53868 = cljs.core.chunk_first(seq__53562_53867__$1);
var G__53869 = cljs.core.chunk_rest(seq__53562_53867__$1);
var G__53870 = c__5694__auto___53868;
var G__53871 = cljs.core.count(c__5694__auto___53868);
var G__53872 = (0);
seq__53562_53851 = G__53869;
chunk__53563_53852 = G__53870;
count__53564_53853 = G__53871;
i__53565_53854 = G__53872;
continue;
} else {
var map__53569_53873 = cljs.core.first(seq__53562_53867__$1);
var map__53569_53874__$1 = cljs.core.__destructure_map(map__53569_53873);
var w_53875 = map__53569_53874__$1;
var msg_53876__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__53569_53874__$1,new cljs.core.Keyword(null,"msg","msg",-1386103444));
var line_53877 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__53569_53874__$1,new cljs.core.Keyword(null,"line","line",212345235));
var column_53878 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__53569_53874__$1,new cljs.core.Keyword(null,"column","column",2078222095));
var resource_name_53879 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__53569_53874__$1,new cljs.core.Keyword(null,"resource-name","resource-name",2001617100));
console.warn((""+"BUILD-WARNING in "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(resource_name_53879)+" at ["+cljs.core.str.cljs$core$IFn$_invoke$arity$1(line_53877)+":"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(column_53878)+"]\n\t"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(msg_53876__$1)));


var G__53880 = cljs.core.next(seq__53562_53867__$1);
var G__53881 = null;
var G__53882 = (0);
var G__53883 = (0);
seq__53562_53851 = G__53880;
chunk__53563_53852 = G__53881;
count__53564_53853 = G__53882;
i__53565_53854 = G__53883;
continue;
}
} else {
}
}
break;
}
} else {
}

if((!(shadow.cljs.devtools.client.env.autoload))){
return shadow.cljs.devtools.client.hud.load_end_success();
} else {
if(((cljs.core.empty_QMARK_(warnings)) || (shadow.cljs.devtools.client.env.ignore_warnings))){
var sources_to_get = shadow.cljs.devtools.client.env.filter_reload_sources(info,reload_info);
if(cljs.core.not(cljs.core.seq(sources_to_get))){
return shadow.cljs.devtools.client.hud.load_end_success();
} else {
if(cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"after-load","after-load",-1278503285)], null)))){
} else {
shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("reloading code but no :after-load hooks are configured!",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2(["https://shadow-cljs.github.io/docs/UsersGuide.html#_lifecycle_hooks"], 0));
}

return shadow.cljs.devtools.client.shared.load_sources(runtime,sources_to_get,(function (p1__53552_SHARP_){
return shadow.cljs.devtools.client.browser.do_js_reload(msg,p1__53552_SHARP_,shadow.cljs.devtools.client.hud.load_end_success,shadow.cljs.devtools.client.hud.load_failure);
}));
}
} else {
return null;
}
}
});
shadow.cljs.devtools.client.browser.page_load_uri = (cljs.core.truth_(goog.global.document)?goog.Uri.parse(document.location.href):null);
shadow.cljs.devtools.client.browser.match_paths = (function shadow$cljs$devtools$client$browser$match_paths(old,new$){
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2("file",shadow.cljs.devtools.client.browser.page_load_uri.getScheme())){
var rel_new = cljs.core.subs.cljs$core$IFn$_invoke$arity$2(new$,(1));
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(old,rel_new)) || (clojure.string.starts_with_QMARK_(old,(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(rel_new)+"?"))))){
return rel_new;
} else {
return null;
}
} else {
var node_uri = goog.Uri.parse(old);
var node_uri_resolved = shadow.cljs.devtools.client.browser.page_load_uri.resolve(node_uri);
var node_abs = node_uri_resolved.getPath();
var and__5160__auto__ = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$1(shadow.cljs.devtools.client.browser.page_load_uri.hasSameDomainAs(node_uri))) || (cljs.core.not(node_uri.hasDomain())));
if(and__5160__auto__){
var and__5160__auto____$1 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(node_abs,new$);
if(and__5160__auto____$1){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((function (){var G__53570 = node_uri;
G__53570.setQuery(null);

G__53570.setPath(new$);

return G__53570;
})()));
} else {
return and__5160__auto____$1;
}
} else {
return and__5160__auto__;
}
}
});
shadow.cljs.devtools.client.browser.handle_asset_update = (function shadow$cljs$devtools$client$browser$handle_asset_update(p__53571){
var map__53572 = p__53571;
var map__53572__$1 = cljs.core.__destructure_map(map__53572);
var msg = map__53572__$1;
var updates = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__53572__$1,new cljs.core.Keyword(null,"updates","updates",2013983452));
var reload_info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__53572__$1,new cljs.core.Keyword(null,"reload-info","reload-info",1648088086));
var seq__53573 = cljs.core.seq(updates);
var chunk__53575 = null;
var count__53576 = (0);
var i__53577 = (0);
while(true){
if((i__53577 < count__53576)){
var path = chunk__53575.cljs$core$IIndexed$_nth$arity$2(null,i__53577);
if(clojure.string.ends_with_QMARK_(path,"css")){
var seq__53687_53884 = cljs.core.seq(cljs.core.array_seq.cljs$core$IFn$_invoke$arity$1(document.querySelectorAll("link[rel=\"stylesheet\"]")));
var chunk__53691_53885 = null;
var count__53692_53886 = (0);
var i__53693_53887 = (0);
while(true){
if((i__53693_53887 < count__53692_53886)){
var node_53888 = chunk__53691_53885.cljs$core$IIndexed$_nth$arity$2(null,i__53693_53887);
if(cljs.core.not(node_53888.shadow$old)){
var path_match_53889 = shadow.cljs.devtools.client.browser.match_paths(node_53888.getAttribute("href"),path);
if(cljs.core.truth_(path_match_53889)){
var new_link_53890 = (function (){var G__53719 = node_53888.cloneNode(true);
G__53719.setAttribute("href",(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_match_53889)+"?r="+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand.cljs$core$IFn$_invoke$arity$0())));

return G__53719;
})();
(node_53888.shadow$old = true);

(new_link_53890.onload = ((function (seq__53687_53884,chunk__53691_53885,count__53692_53886,i__53693_53887,seq__53573,chunk__53575,count__53576,i__53577,new_link_53890,path_match_53889,node_53888,path,map__53572,map__53572__$1,msg,updates,reload_info){
return (function (e){
var seq__53720_53891 = cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"asset-load","asset-load",-1925902322)], null)));
var chunk__53722_53892 = null;
var count__53723_53893 = (0);
var i__53724_53894 = (0);
while(true){
if((i__53724_53894 < count__53723_53893)){
var map__53728_53895 = chunk__53722_53892.cljs$core$IIndexed$_nth$arity$2(null,i__53724_53894);
var map__53728_53896__$1 = cljs.core.__destructure_map(map__53728_53895);
var task_53897 = map__53728_53896__$1;
var fn_str_53898 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__53728_53896__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_53899 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__53728_53896__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_53900 = goog.getObjectByName(fn_str_53898,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg((""+"call "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_53899)));

(fn_obj_53900.cljs$core$IFn$_invoke$arity$2 ? fn_obj_53900.cljs$core$IFn$_invoke$arity$2(path,new_link_53890) : fn_obj_53900.call(null,path,new_link_53890));


var G__53901 = seq__53720_53891;
var G__53902 = chunk__53722_53892;
var G__53903 = count__53723_53893;
var G__53904 = (i__53724_53894 + (1));
seq__53720_53891 = G__53901;
chunk__53722_53892 = G__53902;
count__53723_53893 = G__53903;
i__53724_53894 = G__53904;
continue;
} else {
var temp__5825__auto___53905 = cljs.core.seq(seq__53720_53891);
if(temp__5825__auto___53905){
var seq__53720_53906__$1 = temp__5825__auto___53905;
if(cljs.core.chunked_seq_QMARK_(seq__53720_53906__$1)){
var c__5694__auto___53907 = cljs.core.chunk_first(seq__53720_53906__$1);
var G__53908 = cljs.core.chunk_rest(seq__53720_53906__$1);
var G__53909 = c__5694__auto___53907;
var G__53910 = cljs.core.count(c__5694__auto___53907);
var G__53911 = (0);
seq__53720_53891 = G__53908;
chunk__53722_53892 = G__53909;
count__53723_53893 = G__53910;
i__53724_53894 = G__53911;
continue;
} else {
var map__53729_53912 = cljs.core.first(seq__53720_53906__$1);
var map__53729_53913__$1 = cljs.core.__destructure_map(map__53729_53912);
var task_53914 = map__53729_53913__$1;
var fn_str_53915 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__53729_53913__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_53916 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__53729_53913__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_53917 = goog.getObjectByName(fn_str_53915,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg((""+"call "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_53916)));

(fn_obj_53917.cljs$core$IFn$_invoke$arity$2 ? fn_obj_53917.cljs$core$IFn$_invoke$arity$2(path,new_link_53890) : fn_obj_53917.call(null,path,new_link_53890));


var G__53918 = cljs.core.next(seq__53720_53906__$1);
var G__53919 = null;
var G__53920 = (0);
var G__53921 = (0);
seq__53720_53891 = G__53918;
chunk__53722_53892 = G__53919;
count__53723_53893 = G__53920;
i__53724_53894 = G__53921;
continue;
}
} else {
}
}
break;
}

return goog.dom.removeNode(node_53888);
});})(seq__53687_53884,chunk__53691_53885,count__53692_53886,i__53693_53887,seq__53573,chunk__53575,count__53576,i__53577,new_link_53890,path_match_53889,node_53888,path,map__53572,map__53572__$1,msg,updates,reload_info))
);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load CSS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([path_match_53889], 0));

goog.dom.insertSiblingAfter(new_link_53890,node_53888);


var G__53922 = seq__53687_53884;
var G__53923 = chunk__53691_53885;
var G__53924 = count__53692_53886;
var G__53925 = (i__53693_53887 + (1));
seq__53687_53884 = G__53922;
chunk__53691_53885 = G__53923;
count__53692_53886 = G__53924;
i__53693_53887 = G__53925;
continue;
} else {
var G__53926 = seq__53687_53884;
var G__53927 = chunk__53691_53885;
var G__53928 = count__53692_53886;
var G__53929 = (i__53693_53887 + (1));
seq__53687_53884 = G__53926;
chunk__53691_53885 = G__53927;
count__53692_53886 = G__53928;
i__53693_53887 = G__53929;
continue;
}
} else {
var G__53930 = seq__53687_53884;
var G__53931 = chunk__53691_53885;
var G__53932 = count__53692_53886;
var G__53933 = (i__53693_53887 + (1));
seq__53687_53884 = G__53930;
chunk__53691_53885 = G__53931;
count__53692_53886 = G__53932;
i__53693_53887 = G__53933;
continue;
}
} else {
var temp__5825__auto___53934 = cljs.core.seq(seq__53687_53884);
if(temp__5825__auto___53934){
var seq__53687_53935__$1 = temp__5825__auto___53934;
if(cljs.core.chunked_seq_QMARK_(seq__53687_53935__$1)){
var c__5694__auto___53936 = cljs.core.chunk_first(seq__53687_53935__$1);
var G__53937 = cljs.core.chunk_rest(seq__53687_53935__$1);
var G__53938 = c__5694__auto___53936;
var G__53939 = cljs.core.count(c__5694__auto___53936);
var G__53940 = (0);
seq__53687_53884 = G__53937;
chunk__53691_53885 = G__53938;
count__53692_53886 = G__53939;
i__53693_53887 = G__53940;
continue;
} else {
var node_53941 = cljs.core.first(seq__53687_53935__$1);
if(cljs.core.not(node_53941.shadow$old)){
var path_match_53942 = shadow.cljs.devtools.client.browser.match_paths(node_53941.getAttribute("href"),path);
if(cljs.core.truth_(path_match_53942)){
var new_link_53943 = (function (){var G__53730 = node_53941.cloneNode(true);
G__53730.setAttribute("href",(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_match_53942)+"?r="+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand.cljs$core$IFn$_invoke$arity$0())));

return G__53730;
})();
(node_53941.shadow$old = true);

(new_link_53943.onload = ((function (seq__53687_53884,chunk__53691_53885,count__53692_53886,i__53693_53887,seq__53573,chunk__53575,count__53576,i__53577,new_link_53943,path_match_53942,node_53941,seq__53687_53935__$1,temp__5825__auto___53934,path,map__53572,map__53572__$1,msg,updates,reload_info){
return (function (e){
var seq__53731_53944 = cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"asset-load","asset-load",-1925902322)], null)));
var chunk__53733_53945 = null;
var count__53734_53946 = (0);
var i__53735_53947 = (0);
while(true){
if((i__53735_53947 < count__53734_53946)){
var map__53739_53948 = chunk__53733_53945.cljs$core$IIndexed$_nth$arity$2(null,i__53735_53947);
var map__53739_53949__$1 = cljs.core.__destructure_map(map__53739_53948);
var task_53950 = map__53739_53949__$1;
var fn_str_53951 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__53739_53949__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_53952 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__53739_53949__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_53953 = goog.getObjectByName(fn_str_53951,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg((""+"call "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_53952)));

(fn_obj_53953.cljs$core$IFn$_invoke$arity$2 ? fn_obj_53953.cljs$core$IFn$_invoke$arity$2(path,new_link_53943) : fn_obj_53953.call(null,path,new_link_53943));


var G__53954 = seq__53731_53944;
var G__53955 = chunk__53733_53945;
var G__53956 = count__53734_53946;
var G__53957 = (i__53735_53947 + (1));
seq__53731_53944 = G__53954;
chunk__53733_53945 = G__53955;
count__53734_53946 = G__53956;
i__53735_53947 = G__53957;
continue;
} else {
var temp__5825__auto___53958__$1 = cljs.core.seq(seq__53731_53944);
if(temp__5825__auto___53958__$1){
var seq__53731_53959__$1 = temp__5825__auto___53958__$1;
if(cljs.core.chunked_seq_QMARK_(seq__53731_53959__$1)){
var c__5694__auto___53960 = cljs.core.chunk_first(seq__53731_53959__$1);
var G__53961 = cljs.core.chunk_rest(seq__53731_53959__$1);
var G__53962 = c__5694__auto___53960;
var G__53963 = cljs.core.count(c__5694__auto___53960);
var G__53964 = (0);
seq__53731_53944 = G__53961;
chunk__53733_53945 = G__53962;
count__53734_53946 = G__53963;
i__53735_53947 = G__53964;
continue;
} else {
var map__53740_53965 = cljs.core.first(seq__53731_53959__$1);
var map__53740_53966__$1 = cljs.core.__destructure_map(map__53740_53965);
var task_53967 = map__53740_53966__$1;
var fn_str_53968 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__53740_53966__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_53969 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__53740_53966__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_53970 = goog.getObjectByName(fn_str_53968,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg((""+"call "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_53969)));

(fn_obj_53970.cljs$core$IFn$_invoke$arity$2 ? fn_obj_53970.cljs$core$IFn$_invoke$arity$2(path,new_link_53943) : fn_obj_53970.call(null,path,new_link_53943));


var G__53971 = cljs.core.next(seq__53731_53959__$1);
var G__53972 = null;
var G__53973 = (0);
var G__53974 = (0);
seq__53731_53944 = G__53971;
chunk__53733_53945 = G__53972;
count__53734_53946 = G__53973;
i__53735_53947 = G__53974;
continue;
}
} else {
}
}
break;
}

return goog.dom.removeNode(node_53941);
});})(seq__53687_53884,chunk__53691_53885,count__53692_53886,i__53693_53887,seq__53573,chunk__53575,count__53576,i__53577,new_link_53943,path_match_53942,node_53941,seq__53687_53935__$1,temp__5825__auto___53934,path,map__53572,map__53572__$1,msg,updates,reload_info))
);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load CSS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([path_match_53942], 0));

goog.dom.insertSiblingAfter(new_link_53943,node_53941);


var G__53975 = cljs.core.next(seq__53687_53935__$1);
var G__53976 = null;
var G__53977 = (0);
var G__53978 = (0);
seq__53687_53884 = G__53975;
chunk__53691_53885 = G__53976;
count__53692_53886 = G__53977;
i__53693_53887 = G__53978;
continue;
} else {
var G__53979 = cljs.core.next(seq__53687_53935__$1);
var G__53980 = null;
var G__53981 = (0);
var G__53982 = (0);
seq__53687_53884 = G__53979;
chunk__53691_53885 = G__53980;
count__53692_53886 = G__53981;
i__53693_53887 = G__53982;
continue;
}
} else {
var G__53983 = cljs.core.next(seq__53687_53935__$1);
var G__53984 = null;
var G__53985 = (0);
var G__53986 = (0);
seq__53687_53884 = G__53983;
chunk__53691_53885 = G__53984;
count__53692_53886 = G__53985;
i__53693_53887 = G__53986;
continue;
}
}
} else {
}
}
break;
}


var G__53987 = seq__53573;
var G__53988 = chunk__53575;
var G__53989 = count__53576;
var G__53990 = (i__53577 + (1));
seq__53573 = G__53987;
chunk__53575 = G__53988;
count__53576 = G__53989;
i__53577 = G__53990;
continue;
} else {
var G__53991 = seq__53573;
var G__53992 = chunk__53575;
var G__53993 = count__53576;
var G__53994 = (i__53577 + (1));
seq__53573 = G__53991;
chunk__53575 = G__53992;
count__53576 = G__53993;
i__53577 = G__53994;
continue;
}
} else {
var temp__5825__auto__ = cljs.core.seq(seq__53573);
if(temp__5825__auto__){
var seq__53573__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__53573__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__53573__$1);
var G__53995 = cljs.core.chunk_rest(seq__53573__$1);
var G__53996 = c__5694__auto__;
var G__53997 = cljs.core.count(c__5694__auto__);
var G__53998 = (0);
seq__53573 = G__53995;
chunk__53575 = G__53996;
count__53576 = G__53997;
i__53577 = G__53998;
continue;
} else {
var path = cljs.core.first(seq__53573__$1);
if(clojure.string.ends_with_QMARK_(path,"css")){
var seq__53741_53999 = cljs.core.seq(cljs.core.array_seq.cljs$core$IFn$_invoke$arity$1(document.querySelectorAll("link[rel=\"stylesheet\"]")));
var chunk__53745_54000 = null;
var count__53746_54001 = (0);
var i__53747_54002 = (0);
while(true){
if((i__53747_54002 < count__53746_54001)){
var node_54003 = chunk__53745_54000.cljs$core$IIndexed$_nth$arity$2(null,i__53747_54002);
if(cljs.core.not(node_54003.shadow$old)){
var path_match_54004 = shadow.cljs.devtools.client.browser.match_paths(node_54003.getAttribute("href"),path);
if(cljs.core.truth_(path_match_54004)){
var new_link_54005 = (function (){var G__53773 = node_54003.cloneNode(true);
G__53773.setAttribute("href",(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_match_54004)+"?r="+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand.cljs$core$IFn$_invoke$arity$0())));

return G__53773;
})();
(node_54003.shadow$old = true);

(new_link_54005.onload = ((function (seq__53741_53999,chunk__53745_54000,count__53746_54001,i__53747_54002,seq__53573,chunk__53575,count__53576,i__53577,new_link_54005,path_match_54004,node_54003,path,seq__53573__$1,temp__5825__auto__,map__53572,map__53572__$1,msg,updates,reload_info){
return (function (e){
var seq__53774_54006 = cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"asset-load","asset-load",-1925902322)], null)));
var chunk__53776_54007 = null;
var count__53777_54008 = (0);
var i__53778_54009 = (0);
while(true){
if((i__53778_54009 < count__53777_54008)){
var map__53782_54010 = chunk__53776_54007.cljs$core$IIndexed$_nth$arity$2(null,i__53778_54009);
var map__53782_54011__$1 = cljs.core.__destructure_map(map__53782_54010);
var task_54012 = map__53782_54011__$1;
var fn_str_54013 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__53782_54011__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_54014 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__53782_54011__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_54015 = goog.getObjectByName(fn_str_54013,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg((""+"call "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_54014)));

(fn_obj_54015.cljs$core$IFn$_invoke$arity$2 ? fn_obj_54015.cljs$core$IFn$_invoke$arity$2(path,new_link_54005) : fn_obj_54015.call(null,path,new_link_54005));


var G__54016 = seq__53774_54006;
var G__54017 = chunk__53776_54007;
var G__54018 = count__53777_54008;
var G__54019 = (i__53778_54009 + (1));
seq__53774_54006 = G__54016;
chunk__53776_54007 = G__54017;
count__53777_54008 = G__54018;
i__53778_54009 = G__54019;
continue;
} else {
var temp__5825__auto___54020__$1 = cljs.core.seq(seq__53774_54006);
if(temp__5825__auto___54020__$1){
var seq__53774_54021__$1 = temp__5825__auto___54020__$1;
if(cljs.core.chunked_seq_QMARK_(seq__53774_54021__$1)){
var c__5694__auto___54022 = cljs.core.chunk_first(seq__53774_54021__$1);
var G__54023 = cljs.core.chunk_rest(seq__53774_54021__$1);
var G__54024 = c__5694__auto___54022;
var G__54025 = cljs.core.count(c__5694__auto___54022);
var G__54026 = (0);
seq__53774_54006 = G__54023;
chunk__53776_54007 = G__54024;
count__53777_54008 = G__54025;
i__53778_54009 = G__54026;
continue;
} else {
var map__53783_54027 = cljs.core.first(seq__53774_54021__$1);
var map__53783_54028__$1 = cljs.core.__destructure_map(map__53783_54027);
var task_54029 = map__53783_54028__$1;
var fn_str_54030 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__53783_54028__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_54031 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__53783_54028__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_54032 = goog.getObjectByName(fn_str_54030,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg((""+"call "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_54031)));

(fn_obj_54032.cljs$core$IFn$_invoke$arity$2 ? fn_obj_54032.cljs$core$IFn$_invoke$arity$2(path,new_link_54005) : fn_obj_54032.call(null,path,new_link_54005));


var G__54033 = cljs.core.next(seq__53774_54021__$1);
var G__54034 = null;
var G__54035 = (0);
var G__54036 = (0);
seq__53774_54006 = G__54033;
chunk__53776_54007 = G__54034;
count__53777_54008 = G__54035;
i__53778_54009 = G__54036;
continue;
}
} else {
}
}
break;
}

return goog.dom.removeNode(node_54003);
});})(seq__53741_53999,chunk__53745_54000,count__53746_54001,i__53747_54002,seq__53573,chunk__53575,count__53576,i__53577,new_link_54005,path_match_54004,node_54003,path,seq__53573__$1,temp__5825__auto__,map__53572,map__53572__$1,msg,updates,reload_info))
);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load CSS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([path_match_54004], 0));

goog.dom.insertSiblingAfter(new_link_54005,node_54003);


var G__54037 = seq__53741_53999;
var G__54038 = chunk__53745_54000;
var G__54039 = count__53746_54001;
var G__54040 = (i__53747_54002 + (1));
seq__53741_53999 = G__54037;
chunk__53745_54000 = G__54038;
count__53746_54001 = G__54039;
i__53747_54002 = G__54040;
continue;
} else {
var G__54041 = seq__53741_53999;
var G__54042 = chunk__53745_54000;
var G__54043 = count__53746_54001;
var G__54044 = (i__53747_54002 + (1));
seq__53741_53999 = G__54041;
chunk__53745_54000 = G__54042;
count__53746_54001 = G__54043;
i__53747_54002 = G__54044;
continue;
}
} else {
var G__54045 = seq__53741_53999;
var G__54046 = chunk__53745_54000;
var G__54047 = count__53746_54001;
var G__54048 = (i__53747_54002 + (1));
seq__53741_53999 = G__54045;
chunk__53745_54000 = G__54046;
count__53746_54001 = G__54047;
i__53747_54002 = G__54048;
continue;
}
} else {
var temp__5825__auto___54049__$1 = cljs.core.seq(seq__53741_53999);
if(temp__5825__auto___54049__$1){
var seq__53741_54050__$1 = temp__5825__auto___54049__$1;
if(cljs.core.chunked_seq_QMARK_(seq__53741_54050__$1)){
var c__5694__auto___54051 = cljs.core.chunk_first(seq__53741_54050__$1);
var G__54052 = cljs.core.chunk_rest(seq__53741_54050__$1);
var G__54053 = c__5694__auto___54051;
var G__54054 = cljs.core.count(c__5694__auto___54051);
var G__54055 = (0);
seq__53741_53999 = G__54052;
chunk__53745_54000 = G__54053;
count__53746_54001 = G__54054;
i__53747_54002 = G__54055;
continue;
} else {
var node_54056 = cljs.core.first(seq__53741_54050__$1);
if(cljs.core.not(node_54056.shadow$old)){
var path_match_54057 = shadow.cljs.devtools.client.browser.match_paths(node_54056.getAttribute("href"),path);
if(cljs.core.truth_(path_match_54057)){
var new_link_54058 = (function (){var G__53784 = node_54056.cloneNode(true);
G__53784.setAttribute("href",(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(path_match_54057)+"?r="+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.rand.cljs$core$IFn$_invoke$arity$0())));

return G__53784;
})();
(node_54056.shadow$old = true);

(new_link_54058.onload = ((function (seq__53741_53999,chunk__53745_54000,count__53746_54001,i__53747_54002,seq__53573,chunk__53575,count__53576,i__53577,new_link_54058,path_match_54057,node_54056,seq__53741_54050__$1,temp__5825__auto___54049__$1,path,seq__53573__$1,temp__5825__auto__,map__53572,map__53572__$1,msg,updates,reload_info){
return (function (e){
var seq__53785_54059 = cljs.core.seq(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(msg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"reload-info","reload-info",1648088086),new cljs.core.Keyword(null,"asset-load","asset-load",-1925902322)], null)));
var chunk__53787_54060 = null;
var count__53788_54061 = (0);
var i__53789_54062 = (0);
while(true){
if((i__53789_54062 < count__53788_54061)){
var map__53793_54063 = chunk__53787_54060.cljs$core$IIndexed$_nth$arity$2(null,i__53789_54062);
var map__53793_54064__$1 = cljs.core.__destructure_map(map__53793_54063);
var task_54065 = map__53793_54064__$1;
var fn_str_54066 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__53793_54064__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_54067 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__53793_54064__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_54068 = goog.getObjectByName(fn_str_54066,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg((""+"call "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_54067)));

(fn_obj_54068.cljs$core$IFn$_invoke$arity$2 ? fn_obj_54068.cljs$core$IFn$_invoke$arity$2(path,new_link_54058) : fn_obj_54068.call(null,path,new_link_54058));


var G__54069 = seq__53785_54059;
var G__54070 = chunk__53787_54060;
var G__54071 = count__53788_54061;
var G__54072 = (i__53789_54062 + (1));
seq__53785_54059 = G__54069;
chunk__53787_54060 = G__54070;
count__53788_54061 = G__54071;
i__53789_54062 = G__54072;
continue;
} else {
var temp__5825__auto___54073__$2 = cljs.core.seq(seq__53785_54059);
if(temp__5825__auto___54073__$2){
var seq__53785_54074__$1 = temp__5825__auto___54073__$2;
if(cljs.core.chunked_seq_QMARK_(seq__53785_54074__$1)){
var c__5694__auto___54075 = cljs.core.chunk_first(seq__53785_54074__$1);
var G__54076 = cljs.core.chunk_rest(seq__53785_54074__$1);
var G__54077 = c__5694__auto___54075;
var G__54078 = cljs.core.count(c__5694__auto___54075);
var G__54079 = (0);
seq__53785_54059 = G__54076;
chunk__53787_54060 = G__54077;
count__53788_54061 = G__54078;
i__53789_54062 = G__54079;
continue;
} else {
var map__53794_54080 = cljs.core.first(seq__53785_54074__$1);
var map__53794_54081__$1 = cljs.core.__destructure_map(map__53794_54080);
var task_54082 = map__53794_54081__$1;
var fn_str_54083 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__53794_54081__$1,new cljs.core.Keyword(null,"fn-str","fn-str",-1348506402));
var fn_sym_54084 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__53794_54081__$1,new cljs.core.Keyword(null,"fn-sym","fn-sym",1423988510));
var fn_obj_54085 = goog.getObjectByName(fn_str_54083,$CLJS);
shadow.cljs.devtools.client.browser.devtools_msg((""+"call "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(fn_sym_54084)));

(fn_obj_54085.cljs$core$IFn$_invoke$arity$2 ? fn_obj_54085.cljs$core$IFn$_invoke$arity$2(path,new_link_54058) : fn_obj_54085.call(null,path,new_link_54058));


var G__54086 = cljs.core.next(seq__53785_54074__$1);
var G__54087 = null;
var G__54088 = (0);
var G__54089 = (0);
seq__53785_54059 = G__54086;
chunk__53787_54060 = G__54087;
count__53788_54061 = G__54088;
i__53789_54062 = G__54089;
continue;
}
} else {
}
}
break;
}

return goog.dom.removeNode(node_54056);
});})(seq__53741_53999,chunk__53745_54000,count__53746_54001,i__53747_54002,seq__53573,chunk__53575,count__53576,i__53577,new_link_54058,path_match_54057,node_54056,seq__53741_54050__$1,temp__5825__auto___54049__$1,path,seq__53573__$1,temp__5825__auto__,map__53572,map__53572__$1,msg,updates,reload_info))
);

shadow.cljs.devtools.client.browser.devtools_msg.cljs$core$IFn$_invoke$arity$variadic("load CSS",cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([path_match_54057], 0));

goog.dom.insertSiblingAfter(new_link_54058,node_54056);


var G__54090 = cljs.core.next(seq__53741_54050__$1);
var G__54091 = null;
var G__54092 = (0);
var G__54093 = (0);
seq__53741_53999 = G__54090;
chunk__53745_54000 = G__54091;
count__53746_54001 = G__54092;
i__53747_54002 = G__54093;
continue;
} else {
var G__54094 = cljs.core.next(seq__53741_54050__$1);
var G__54095 = null;
var G__54096 = (0);
var G__54097 = (0);
seq__53741_53999 = G__54094;
chunk__53745_54000 = G__54095;
count__53746_54001 = G__54096;
i__53747_54002 = G__54097;
continue;
}
} else {
var G__54098 = cljs.core.next(seq__53741_54050__$1);
var G__54099 = null;
var G__54100 = (0);
var G__54101 = (0);
seq__53741_53999 = G__54098;
chunk__53745_54000 = G__54099;
count__53746_54001 = G__54100;
i__53747_54002 = G__54101;
continue;
}
}
} else {
}
}
break;
}


var G__54102 = cljs.core.next(seq__53573__$1);
var G__54103 = null;
var G__54104 = (0);
var G__54105 = (0);
seq__53573 = G__54102;
chunk__53575 = G__54103;
count__53576 = G__54104;
i__53577 = G__54105;
continue;
} else {
var G__54106 = cljs.core.next(seq__53573__$1);
var G__54107 = null;
var G__54108 = (0);
var G__54109 = (0);
seq__53573 = G__54106;
chunk__53575 = G__54107;
count__53576 = G__54108;
i__53577 = G__54109;
continue;
}
}
} else {
return null;
}
}
break;
}
});
shadow.cljs.devtools.client.browser.global_eval = (function shadow$cljs$devtools$client$browser$global_eval(js){
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2("undefined",typeof(module))){
return eval(js);
} else {
return (0,eval)(js);;
}
});
shadow.cljs.devtools.client.browser.runtime_info = (((typeof SHADOW_CONFIG !== 'undefined'))?shadow.json.to_clj.cljs$core$IFn$_invoke$arity$1(SHADOW_CONFIG):null);
shadow.cljs.devtools.client.browser.client_info = cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([shadow.cljs.devtools.client.browser.runtime_info,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"host","host",-1558485167),(cljs.core.truth_(goog.global.document)?new cljs.core.Keyword(null,"browser","browser",828191719):new cljs.core.Keyword(null,"browser-worker","browser-worker",1638998282)),new cljs.core.Keyword(null,"user-agent","user-agent",1220426212),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((cljs.core.truth_(goog.userAgent.OPERA)?"Opera":(cljs.core.truth_(goog.userAgent.product.CHROME)?"Chrome":(cljs.core.truth_(goog.userAgent.IE)?"MSIE":(cljs.core.truth_(goog.userAgent.EDGE)?"Edge":(cljs.core.truth_(goog.userAgent.GECKO)?"Firefox":(cljs.core.truth_(goog.userAgent.SAFARI)?"Safari":(cljs.core.truth_(goog.userAgent.WEBKIT)?"Webkit":null))))))))+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(goog.userAgent.VERSION)+" ["+cljs.core.str.cljs$core$IFn$_invoke$arity$1(goog.userAgent.PLATFORM)+"]"),new cljs.core.Keyword(null,"dom","dom",-1236537922),(!((goog.global.document == null)))], null)], 0));
if((typeof shadow !== 'undefined') && (typeof shadow.cljs !== 'undefined') && (typeof shadow.cljs.devtools !== 'undefined') && (typeof shadow.cljs.devtools.client !== 'undefined') && (typeof shadow.cljs.devtools.client.browser !== 'undefined') && (typeof shadow.cljs.devtools.client.browser.ws_was_welcome_ref !== 'undefined')){
} else {
shadow.cljs.devtools.client.browser.ws_was_welcome_ref = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(false);
}
if(((shadow.cljs.devtools.client.env.enabled) && ((shadow.cljs.devtools.client.env.worker_client_id > (0))))){
(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$remote$runtime$api$IEvalJS$ = cljs.core.PROTOCOL_SENTINEL);

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$remote$runtime$api$IEvalJS$_js_eval$arity$4 = (function (this$,code,success,fail){
var this$__$1 = this;
try{var G__53796 = shadow.cljs.devtools.client.browser.global_eval(code);
return (success.cljs$core$IFn$_invoke$arity$1 ? success.cljs$core$IFn$_invoke$arity$1(G__53796) : success.call(null,G__53796));
}catch (e53795){var e = e53795;
return (fail.cljs$core$IFn$_invoke$arity$1 ? fail.cljs$core$IFn$_invoke$arity$1(e) : fail.call(null,e));
}}));

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$cljs$devtools$client$shared$IHostSpecific$ = cljs.core.PROTOCOL_SENTINEL);

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$cljs$devtools$client$shared$IHostSpecific$do_invoke$arity$5 = (function (this$,ns,p__53797,success,fail){
var map__53798 = p__53797;
var map__53798__$1 = cljs.core.__destructure_map(map__53798);
var js = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__53798__$1,new cljs.core.Keyword(null,"js","js",1768080579));
var this$__$1 = this;
try{var G__53800 = shadow.cljs.devtools.client.browser.global_eval(js);
return (success.cljs$core$IFn$_invoke$arity$1 ? success.cljs$core$IFn$_invoke$arity$1(G__53800) : success.call(null,G__53800));
}catch (e53799){var e = e53799;
return (fail.cljs$core$IFn$_invoke$arity$1 ? fail.cljs$core$IFn$_invoke$arity$1(e) : fail.call(null,e));
}}));

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$cljs$devtools$client$shared$IHostSpecific$do_repl_init$arity$4 = (function (runtime,p__53801,done,error){
var map__53802 = p__53801;
var map__53802__$1 = cljs.core.__destructure_map(map__53802);
var repl_sources = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__53802__$1,new cljs.core.Keyword(null,"repl-sources","repl-sources",723867535));
var runtime__$1 = this;
return shadow.cljs.devtools.client.shared.load_sources(runtime__$1,cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentVector.EMPTY,cljs.core.remove.cljs$core$IFn$_invoke$arity$2(shadow.cljs.devtools.client.env.src_is_loaded_QMARK_,repl_sources)),(function (sources){
shadow.cljs.devtools.client.browser.do_js_load(sources);

return (done.cljs$core$IFn$_invoke$arity$0 ? done.cljs$core$IFn$_invoke$arity$0() : done.call(null));
}));
}));

(shadow.cljs.devtools.client.shared.Runtime.prototype.shadow$cljs$devtools$client$shared$IHostSpecific$do_repl_require$arity$4 = (function (runtime,p__53803,done,error){
var map__53804 = p__53803;
var map__53804__$1 = cljs.core.__destructure_map(map__53804);
var msg = map__53804__$1;
var sources = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__53804__$1,new cljs.core.Keyword(null,"sources","sources",-321166424));
var reload_namespaces = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__53804__$1,new cljs.core.Keyword(null,"reload-namespaces","reload-namespaces",250210134));
var js_requires = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__53804__$1,new cljs.core.Keyword(null,"js-requires","js-requires",-1311472051));
var runtime__$1 = this;
var sources_to_load = cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentVector.EMPTY,cljs.core.remove.cljs$core$IFn$_invoke$arity$2((function (p__53805){
var map__53806 = p__53805;
var map__53806__$1 = cljs.core.__destructure_map(map__53806);
var src = map__53806__$1;
var provides = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__53806__$1,new cljs.core.Keyword(null,"provides","provides",-1634397992));
var and__5160__auto__ = shadow.cljs.devtools.client.env.src_is_loaded_QMARK_(src);
if(cljs.core.truth_(and__5160__auto__)){
return cljs.core.not(cljs.core.some(reload_namespaces,provides));
} else {
return and__5160__auto__;
}
}),sources));
if(cljs.core.not(cljs.core.seq(sources_to_load))){
var G__53807 = cljs.core.PersistentVector.EMPTY;
return (done.cljs$core$IFn$_invoke$arity$1 ? done.cljs$core$IFn$_invoke$arity$1(G__53807) : done.call(null,G__53807));
} else {
return shadow.remote.runtime.shared.call.cljs$core$IFn$_invoke$arity$3(runtime__$1,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"cljs-load-sources","cljs-load-sources",-1458295962),new cljs.core.Keyword(null,"to","to",192099007),shadow.cljs.devtools.client.env.worker_client_id,new cljs.core.Keyword(null,"sources","sources",-321166424),cljs.core.into.cljs$core$IFn$_invoke$arity$3(cljs.core.PersistentVector.EMPTY,cljs.core.map.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"resource-id","resource-id",-1308422582)),sources_to_load)], null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"cljs-sources","cljs-sources",31121610),(function (p__53808){
var map__53809 = p__53808;
var map__53809__$1 = cljs.core.__destructure_map(map__53809);
var msg__$1 = map__53809__$1;
var sources__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__53809__$1,new cljs.core.Keyword(null,"sources","sources",-321166424));
try{shadow.cljs.devtools.client.browser.do_js_load(sources__$1);

if(cljs.core.seq(js_requires)){
shadow.cljs.devtools.client.browser.do_js_requires(js_requires);
} else {
}

return (done.cljs$core$IFn$_invoke$arity$1 ? done.cljs$core$IFn$_invoke$arity$1(sources_to_load) : done.call(null,sources_to_load));
}catch (e53810){var ex = e53810;
return (error.cljs$core$IFn$_invoke$arity$1 ? error.cljs$core$IFn$_invoke$arity$1(ex) : error.call(null,ex));
}})], null));
}
}));

shadow.cljs.devtools.client.shared.add_plugin_BANG_(new cljs.core.Keyword("shadow.cljs.devtools.client.browser","client","shadow.cljs.devtools.client.browser/client",-1461019282),cljs.core.PersistentHashSet.EMPTY,(function (p__53811){
var map__53812 = p__53811;
var map__53812__$1 = cljs.core.__destructure_map(map__53812);
var env = map__53812__$1;
var runtime = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__53812__$1,new cljs.core.Keyword(null,"runtime","runtime",-1331573996));
var svc = new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"runtime","runtime",-1331573996),runtime], null);
shadow.remote.runtime.api.add_extension(runtime,new cljs.core.Keyword("shadow.cljs.devtools.client.browser","client","shadow.cljs.devtools.client.browser/client",-1461019282),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"on-welcome","on-welcome",1895317125),(function (){
cljs.core.reset_BANG_(shadow.cljs.devtools.client.browser.ws_was_welcome_ref,true);

shadow.cljs.devtools.client.hud.connection_error_clear_BANG_();

shadow.cljs.devtools.client.env.patch_goog_BANG_();

return shadow.cljs.devtools.client.browser.devtools_msg((""+"#"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"client-id","client-id",-464622140).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(new cljs.core.Keyword(null,"state-ref","state-ref",2127874952).cljs$core$IFn$_invoke$arity$1(runtime))))+" ready!"));
}),new cljs.core.Keyword(null,"on-disconnect","on-disconnect",-809021814),(function (e){
if(cljs.core.truth_(cljs.core.deref(shadow.cljs.devtools.client.browser.ws_was_welcome_ref))){
shadow.cljs.devtools.client.hud.connection_error("The Websocket connection was closed!");

return cljs.core.reset_BANG_(shadow.cljs.devtools.client.browser.ws_was_welcome_ref,false);
} else {
return null;
}
}),new cljs.core.Keyword(null,"on-reconnect","on-reconnect",1239988702),(function (e){
return shadow.cljs.devtools.client.hud.connection_error("Reconnecting ...");
}),new cljs.core.Keyword(null,"ops","ops",1237330063),new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"access-denied","access-denied",959449406),(function (msg){
cljs.core.reset_BANG_(shadow.cljs.devtools.client.browser.ws_was_welcome_ref,false);

return shadow.cljs.devtools.client.hud.connection_error((""+"Stale Output! Your loaded JS was not produced by the running shadow-cljs instance."+" Is the watch for this build running?"));
}),new cljs.core.Keyword(null,"cljs-asset-update","cljs-asset-update",1224093028),(function (msg){
return shadow.cljs.devtools.client.browser.handle_asset_update(msg);
}),new cljs.core.Keyword(null,"cljs-build-configure","cljs-build-configure",-2089891268),(function (msg){
return null;
}),new cljs.core.Keyword(null,"cljs-build-start","cljs-build-start",-725781241),(function (msg){
shadow.cljs.devtools.client.hud.hud_hide();

shadow.cljs.devtools.client.hud.load_start();

return shadow.cljs.devtools.client.env.run_custom_notify_BANG_(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(msg,new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"build-start","build-start",-959649480)));
}),new cljs.core.Keyword(null,"cljs-build-complete","cljs-build-complete",273626153),(function (msg){
var msg__$1 = shadow.cljs.devtools.client.env.add_warnings_to_info(msg);
shadow.cljs.devtools.client.hud.connection_error_clear_BANG_();

shadow.cljs.devtools.client.hud.hud_warnings(msg__$1);

shadow.cljs.devtools.client.browser.handle_build_complete(runtime,msg__$1);

return shadow.cljs.devtools.client.env.run_custom_notify_BANG_(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(msg__$1,new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"build-complete","build-complete",-501868472)));
}),new cljs.core.Keyword(null,"cljs-build-failure","cljs-build-failure",1718154990),(function (msg){
shadow.cljs.devtools.client.hud.load_end();

shadow.cljs.devtools.client.hud.hud_error(msg);

return shadow.cljs.devtools.client.env.run_custom_notify_BANG_(cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(msg,new cljs.core.Keyword(null,"type","type",1174270348),new cljs.core.Keyword(null,"build-failure","build-failure",-2107487466)));
}),new cljs.core.Keyword("shadow.cljs.devtools.client.env","worker-notify","shadow.cljs.devtools.client.env/worker-notify",-1456820670),(function (p__53813){
var map__53814 = p__53813;
var map__53814__$1 = cljs.core.__destructure_map(map__53814);
var event_op = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__53814__$1,new cljs.core.Keyword(null,"event-op","event-op",200358057));
var client_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__53814__$1,new cljs.core.Keyword(null,"client-id","client-id",-464622140));
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"client-disconnect","client-disconnect",640227957),event_op)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(client_id,shadow.cljs.devtools.client.env.worker_client_id)))){
shadow.cljs.devtools.client.hud.connection_error_clear_BANG_();

return shadow.cljs.devtools.client.hud.connection_error("The watch for this build was stopped!");
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"client-connect","client-connect",-1113973888),event_op)){
shadow.cljs.devtools.client.hud.connection_error_clear_BANG_();

return shadow.cljs.devtools.client.hud.connection_error("The watch for this build was restarted. Reload required!");
} else {
return null;
}
}
})], null)], null));

return svc;
}),(function (p__53815){
var map__53816 = p__53815;
var map__53816__$1 = cljs.core.__destructure_map(map__53816);
var svc = map__53816__$1;
var runtime = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__53816__$1,new cljs.core.Keyword(null,"runtime","runtime",-1331573996));
return shadow.remote.runtime.api.del_extension(runtime,new cljs.core.Keyword("shadow.cljs.devtools.client.browser","client","shadow.cljs.devtools.client.browser/client",-1461019282));
}));

shadow.cljs.devtools.client.shared.init_runtime_BANG_(shadow.cljs.devtools.client.browser.client_info,shadow.cljs.devtools.client.websocket.start,shadow.cljs.devtools.client.websocket.send,shadow.cljs.devtools.client.websocket.stop);
} else {
}

//# sourceMappingURL=shadow.cljs.devtools.client.browser.js.map
