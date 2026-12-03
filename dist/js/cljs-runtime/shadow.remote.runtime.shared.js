goog.provide('shadow.remote.runtime.shared');
shadow.remote.runtime.shared.init_state = (function shadow$remote$runtime$shared$init_state(client_info){
return new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"extensions","extensions",-1103629196),cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"ops","ops",1237330063),cljs.core.PersistentArrayMap.EMPTY,new cljs.core.Keyword(null,"client-info","client-info",1958982504),client_info,new cljs.core.Keyword(null,"call-id-seq","call-id-seq",-1679248218),(0),new cljs.core.Keyword(null,"call-handlers","call-handlers",386605551),cljs.core.PersistentArrayMap.EMPTY], null);
});
shadow.remote.runtime.shared.now = (function shadow$remote$runtime$shared$now(){
return Date.now();
});
shadow.remote.runtime.shared.get_client_id = (function shadow$remote$runtime$shared$get_client_id(p__43955){
var map__43956 = p__43955;
var map__43956__$1 = cljs.core.__destructure_map(map__43956);
var runtime = map__43956__$1;
var state_ref = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__43956__$1,new cljs.core.Keyword(null,"state-ref","state-ref",2127874952));
var or__5162__auto__ = new cljs.core.Keyword(null,"client-id","client-id",-464622140).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(state_ref));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("runtime has no assigned runtime-id",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"runtime","runtime",-1331573996),runtime], null));
}
});
shadow.remote.runtime.shared.relay_msg = (function shadow$remote$runtime$shared$relay_msg(runtime,msg){
var self_id_44157 = shadow.remote.runtime.shared.get_client_id(runtime);
if(cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"to","to",192099007).cljs$core$IFn$_invoke$arity$1(msg),self_id_44157)){
shadow.remote.runtime.api.relay_msg(runtime,msg);
} else {
Promise.resolve((1)).then((function (){
var G__43963 = runtime;
var G__43964 = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(msg,new cljs.core.Keyword(null,"from","from",1815293044),self_id_44157);
return (shadow.remote.runtime.shared.process.cljs$core$IFn$_invoke$arity$2 ? shadow.remote.runtime.shared.process.cljs$core$IFn$_invoke$arity$2(G__43963,G__43964) : shadow.remote.runtime.shared.process.call(null,G__43963,G__43964));
}));
}

return msg;
});
shadow.remote.runtime.shared.reply = (function shadow$remote$runtime$shared$reply(runtime,p__43973,res){
var map__43974 = p__43973;
var map__43974__$1 = cljs.core.__destructure_map(map__43974);
var call_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__43974__$1,new cljs.core.Keyword(null,"call-id","call-id",1043012968));
var from = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__43974__$1,new cljs.core.Keyword(null,"from","from",1815293044));
var res__$1 = (function (){var G__43975 = res;
var G__43975__$1 = (cljs.core.truth_(call_id)?cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__43975,new cljs.core.Keyword(null,"call-id","call-id",1043012968),call_id):G__43975);
if(cljs.core.truth_(from)){
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(G__43975__$1,new cljs.core.Keyword(null,"to","to",192099007),from);
} else {
return G__43975__$1;
}
})();
return shadow.remote.runtime.api.relay_msg(runtime,res__$1);
});
shadow.remote.runtime.shared.call = (function shadow$remote$runtime$shared$call(var_args){
var G__43977 = arguments.length;
switch (G__43977) {
case 3:
return shadow.remote.runtime.shared.call.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 4:
return shadow.remote.runtime.shared.call.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(shadow.remote.runtime.shared.call.cljs$core$IFn$_invoke$arity$3 = (function (runtime,msg,handlers){
return shadow.remote.runtime.shared.call.cljs$core$IFn$_invoke$arity$4(runtime,msg,handlers,(0));
}));

(shadow.remote.runtime.shared.call.cljs$core$IFn$_invoke$arity$4 = (function (p__43984,msg,handlers,timeout_after_ms){
var map__43985 = p__43984;
var map__43985__$1 = cljs.core.__destructure_map(map__43985);
var runtime = map__43985__$1;
var state_ref = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__43985__$1,new cljs.core.Keyword(null,"state-ref","state-ref",2127874952));
if(cljs.core.map_QMARK_(msg)){
} else {
throw (new Error("Assert failed: (map? msg)"));
}

if(cljs.core.map_QMARK_(handlers)){
} else {
throw (new Error("Assert failed: (map? handlers)"));
}

if(cljs.core.nat_int_QMARK_(timeout_after_ms)){
} else {
throw (new Error("Assert failed: (nat-int? timeout-after-ms)"));
}

var call_id = new cljs.core.Keyword(null,"call-id-seq","call-id-seq",-1679248218).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(state_ref));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(state_ref,cljs.core.update,new cljs.core.Keyword(null,"call-id-seq","call-id-seq",-1679248218),cljs.core.inc);

cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(state_ref,cljs.core.assoc_in,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"call-handlers","call-handlers",386605551),call_id], null),new cljs.core.PersistentArrayMap(null, 4, [new cljs.core.Keyword(null,"handlers","handlers",79528781),handlers,new cljs.core.Keyword(null,"called-at","called-at",607081160),shadow.remote.runtime.shared.now(),new cljs.core.Keyword(null,"msg","msg",-1386103444),msg,new cljs.core.Keyword(null,"timeout","timeout",-318625318),timeout_after_ms], null));

return shadow.remote.runtime.api.relay_msg(runtime,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(msg,new cljs.core.Keyword(null,"call-id","call-id",1043012968),call_id));
}));

(shadow.remote.runtime.shared.call.cljs$lang$maxFixedArity = 4);

shadow.remote.runtime.shared.trigger_BANG_ = (function shadow$remote$runtime$shared$trigger_BANG_(var_args){
var args__5903__auto__ = [];
var len__5897__auto___44168 = arguments.length;
var i__5898__auto___44169 = (0);
while(true){
if((i__5898__auto___44169 < len__5897__auto___44168)){
args__5903__auto__.push((arguments[i__5898__auto___44169]));

var G__44171 = (i__5898__auto___44169 + (1));
i__5898__auto___44169 = G__44171;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((2) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((2)),(0),null)):null);
return shadow.remote.runtime.shared.trigger_BANG_.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),argseq__5904__auto__);
});

(shadow.remote.runtime.shared.trigger_BANG_.cljs$core$IFn$_invoke$arity$variadic = (function (p__44001,ev,args){
var map__44002 = p__44001;
var map__44002__$1 = cljs.core.__destructure_map(map__44002);
var runtime = map__44002__$1;
var state_ref = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__44002__$1,new cljs.core.Keyword(null,"state-ref","state-ref",2127874952));
var seq__44006 = cljs.core.seq(cljs.core.vals(new cljs.core.Keyword(null,"extensions","extensions",-1103629196).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(state_ref))));
var chunk__44009 = null;
var count__44010 = (0);
var i__44011 = (0);
while(true){
if((i__44011 < count__44010)){
var ext = chunk__44009.cljs$core$IIndexed$_nth$arity$2(null,i__44011);
var ev_fn = cljs.core.get.cljs$core$IFn$_invoke$arity$2(ext,ev);
if(cljs.core.truth_(ev_fn)){
cljs.core.apply.cljs$core$IFn$_invoke$arity$2(ev_fn,args);


var G__44173 = seq__44006;
var G__44174 = chunk__44009;
var G__44175 = count__44010;
var G__44176 = (i__44011 + (1));
seq__44006 = G__44173;
chunk__44009 = G__44174;
count__44010 = G__44175;
i__44011 = G__44176;
continue;
} else {
var G__44177 = seq__44006;
var G__44178 = chunk__44009;
var G__44179 = count__44010;
var G__44180 = (i__44011 + (1));
seq__44006 = G__44177;
chunk__44009 = G__44178;
count__44010 = G__44179;
i__44011 = G__44180;
continue;
}
} else {
var temp__5825__auto__ = cljs.core.seq(seq__44006);
if(temp__5825__auto__){
var seq__44006__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__44006__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__44006__$1);
var G__44181 = cljs.core.chunk_rest(seq__44006__$1);
var G__44182 = c__5694__auto__;
var G__44183 = cljs.core.count(c__5694__auto__);
var G__44184 = (0);
seq__44006 = G__44181;
chunk__44009 = G__44182;
count__44010 = G__44183;
i__44011 = G__44184;
continue;
} else {
var ext = cljs.core.first(seq__44006__$1);
var ev_fn = cljs.core.get.cljs$core$IFn$_invoke$arity$2(ext,ev);
if(cljs.core.truth_(ev_fn)){
cljs.core.apply.cljs$core$IFn$_invoke$arity$2(ev_fn,args);


var G__44187 = cljs.core.next(seq__44006__$1);
var G__44188 = null;
var G__44189 = (0);
var G__44190 = (0);
seq__44006 = G__44187;
chunk__44009 = G__44188;
count__44010 = G__44189;
i__44011 = G__44190;
continue;
} else {
var G__44191 = cljs.core.next(seq__44006__$1);
var G__44192 = null;
var G__44193 = (0);
var G__44194 = (0);
seq__44006 = G__44191;
chunk__44009 = G__44192;
count__44010 = G__44193;
i__44011 = G__44194;
continue;
}
}
} else {
return null;
}
}
break;
}
}));

(shadow.remote.runtime.shared.trigger_BANG_.cljs$lang$maxFixedArity = (2));

/** @this {Function} */
(shadow.remote.runtime.shared.trigger_BANG_.cljs$lang$applyTo = (function (seq43997){
var G__43998 = cljs.core.first(seq43997);
var seq43997__$1 = cljs.core.next(seq43997);
var G__43999 = cljs.core.first(seq43997__$1);
var seq43997__$2 = cljs.core.next(seq43997__$1);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__43998,G__43999,seq43997__$2);
}));

shadow.remote.runtime.shared.welcome = (function shadow$remote$runtime$shared$welcome(p__44024,p__44025){
var map__44026 = p__44024;
var map__44026__$1 = cljs.core.__destructure_map(map__44026);
var runtime = map__44026__$1;
var state_ref = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__44026__$1,new cljs.core.Keyword(null,"state-ref","state-ref",2127874952));
var map__44027 = p__44025;
var map__44027__$1 = cljs.core.__destructure_map(map__44027);
var msg = map__44027__$1;
var client_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__44027__$1,new cljs.core.Keyword(null,"client-id","client-id",-464622140));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(state_ref,cljs.core.assoc,new cljs.core.Keyword(null,"client-id","client-id",-464622140),client_id,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"welcome","welcome",-578152123),true], 0));

var map__44028 = cljs.core.deref(state_ref);
var map__44028__$1 = cljs.core.__destructure_map(map__44028);
var client_info = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__44028__$1,new cljs.core.Keyword(null,"client-info","client-info",1958982504));
var extensions = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__44028__$1,new cljs.core.Keyword(null,"extensions","extensions",-1103629196));
shadow.remote.runtime.shared.relay_msg(runtime,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"hello","hello",-245025397),new cljs.core.Keyword(null,"client-info","client-info",1958982504),client_info], null));

return shadow.remote.runtime.shared.trigger_BANG_(runtime,new cljs.core.Keyword(null,"on-welcome","on-welcome",1895317125));
});
shadow.remote.runtime.shared.ping = (function shadow$remote$runtime$shared$ping(runtime,msg){
return shadow.remote.runtime.shared.reply(runtime,msg,new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"pong","pong",-172484958)], null));
});
shadow.remote.runtime.shared.request_supported_ops = (function shadow$remote$runtime$shared$request_supported_ops(p__44030,msg){
var map__44032 = p__44030;
var map__44032__$1 = cljs.core.__destructure_map(map__44032);
var runtime = map__44032__$1;
var state_ref = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__44032__$1,new cljs.core.Keyword(null,"state-ref","state-ref",2127874952));
return shadow.remote.runtime.shared.reply(runtime,msg,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"supported-ops","supported-ops",337914702),new cljs.core.Keyword(null,"ops","ops",1237330063),cljs.core.disj.cljs$core$IFn$_invoke$arity$variadic(cljs.core.set(cljs.core.keys(new cljs.core.Keyword(null,"ops","ops",1237330063).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(state_ref)))),new cljs.core.Keyword(null,"welcome","welcome",-578152123),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"unknown-relay-op","unknown-relay-op",170832753),new cljs.core.Keyword(null,"unknown-op","unknown-op",1900385996),new cljs.core.Keyword(null,"request-supported-ops","request-supported-ops",-1034994502),new cljs.core.Keyword(null,"tool-disconnect","tool-disconnect",189103996)], 0))], null));
});
shadow.remote.runtime.shared.unknown_relay_op = (function shadow$remote$runtime$shared$unknown_relay_op(msg){
return console.warn("unknown-relay-op",msg);
});
shadow.remote.runtime.shared.unknown_op = (function shadow$remote$runtime$shared$unknown_op(msg){
return console.warn("unknown-op",msg);
});
shadow.remote.runtime.shared.add_extension_STAR_ = (function shadow$remote$runtime$shared$add_extension_STAR_(p__44048,key,p__44049){
var map__44050 = p__44048;
var map__44050__$1 = cljs.core.__destructure_map(map__44050);
var state = map__44050__$1;
var extensions = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__44050__$1,new cljs.core.Keyword(null,"extensions","extensions",-1103629196));
var map__44051 = p__44049;
var map__44051__$1 = cljs.core.__destructure_map(map__44051);
var spec = map__44051__$1;
var ops = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__44051__$1,new cljs.core.Keyword(null,"ops","ops",1237330063));
var transit_write_handlers = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__44051__$1,new cljs.core.Keyword(null,"transit-write-handlers","transit-write-handlers",1886308716));
if(cljs.core.contains_QMARK_(extensions,key)){
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("extension already registered",new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"key","key",-1516042587),key,new cljs.core.Keyword(null,"spec","spec",347520401),spec], null));
} else {
}

return cljs.core.reduce_kv((function (state__$1,op_kw,op_handler){
if(cljs.core.truth_(cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state__$1,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ops","ops",1237330063),op_kw], null)))){
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("op already registered",new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"key","key",-1516042587),key,new cljs.core.Keyword(null,"op","op",-1882987955),op_kw], null));
} else {
}

return cljs.core.assoc_in(state__$1,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ops","ops",1237330063),op_kw], null),op_handler);
}),cljs.core.assoc_in(state,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"extensions","extensions",-1103629196),key], null),spec),ops);
});
shadow.remote.runtime.shared.add_extension = (function shadow$remote$runtime$shared$add_extension(p__44072,key,spec){
var map__44073 = p__44072;
var map__44073__$1 = cljs.core.__destructure_map(map__44073);
var runtime = map__44073__$1;
var state_ref = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__44073__$1,new cljs.core.Keyword(null,"state-ref","state-ref",2127874952));
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(state_ref,shadow.remote.runtime.shared.add_extension_STAR_,key,spec);

var temp__5829__auto___44216 = new cljs.core.Keyword(null,"on-welcome","on-welcome",1895317125).cljs$core$IFn$_invoke$arity$1(spec);
if((temp__5829__auto___44216 == null)){
} else {
var on_welcome_44218 = temp__5829__auto___44216;
if(cljs.core.truth_(new cljs.core.Keyword(null,"welcome","welcome",-578152123).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(state_ref)))){
(on_welcome_44218.cljs$core$IFn$_invoke$arity$0 ? on_welcome_44218.cljs$core$IFn$_invoke$arity$0() : on_welcome_44218.call(null));
} else {
}
}

return runtime;
});
shadow.remote.runtime.shared.add_defaults = (function shadow$remote$runtime$shared$add_defaults(runtime){
return shadow.remote.runtime.shared.add_extension(runtime,new cljs.core.Keyword("shadow.remote.runtime.shared","defaults","shadow.remote.runtime.shared/defaults",-1821257543),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"ops","ops",1237330063),new cljs.core.PersistentArrayMap(null, 5, [new cljs.core.Keyword(null,"welcome","welcome",-578152123),(function (p1__44077_SHARP_){
return shadow.remote.runtime.shared.welcome(runtime,p1__44077_SHARP_);
}),new cljs.core.Keyword(null,"unknown-relay-op","unknown-relay-op",170832753),(function (p1__44078_SHARP_){
return shadow.remote.runtime.shared.unknown_relay_op(p1__44078_SHARP_);
}),new cljs.core.Keyword(null,"unknown-op","unknown-op",1900385996),(function (p1__44079_SHARP_){
return shadow.remote.runtime.shared.unknown_op(p1__44079_SHARP_);
}),new cljs.core.Keyword(null,"ping","ping",-1670114784),(function (p1__44080_SHARP_){
return shadow.remote.runtime.shared.ping(runtime,p1__44080_SHARP_);
}),new cljs.core.Keyword(null,"request-supported-ops","request-supported-ops",-1034994502),(function (p1__44081_SHARP_){
return shadow.remote.runtime.shared.request_supported_ops(runtime,p1__44081_SHARP_);
})], null)], null));
});
shadow.remote.runtime.shared.del_extension_STAR_ = (function shadow$remote$runtime$shared$del_extension_STAR_(state,key){
var ext = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"extensions","extensions",-1103629196),key], null));
if(cljs.core.not(ext)){
return state;
} else {
return cljs.core.reduce_kv((function (state__$1,op_kw,op_handler){
return cljs.core.update_in.cljs$core$IFn$_invoke$arity$4(state__$1,new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ops","ops",1237330063)], null),cljs.core.dissoc,op_kw);
}),cljs.core.update.cljs$core$IFn$_invoke$arity$4(state,new cljs.core.Keyword(null,"extensions","extensions",-1103629196),cljs.core.dissoc,key),new cljs.core.Keyword(null,"ops","ops",1237330063).cljs$core$IFn$_invoke$arity$1(ext));
}
});
shadow.remote.runtime.shared.del_extension = (function shadow$remote$runtime$shared$del_extension(p__44090,key){
var map__44091 = p__44090;
var map__44091__$1 = cljs.core.__destructure_map(map__44091);
var state_ref = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__44091__$1,new cljs.core.Keyword(null,"state-ref","state-ref",2127874952));
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(state_ref,shadow.remote.runtime.shared.del_extension_STAR_,key);
});
shadow.remote.runtime.shared.unhandled_call_result = (function shadow$remote$runtime$shared$unhandled_call_result(call_config,msg){
return console.warn("unhandled call result",msg,call_config);
});
shadow.remote.runtime.shared.unhandled_client_not_found = (function shadow$remote$runtime$shared$unhandled_client_not_found(p__44098,msg){
var map__44099 = p__44098;
var map__44099__$1 = cljs.core.__destructure_map(map__44099);
var runtime = map__44099__$1;
var state_ref = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__44099__$1,new cljs.core.Keyword(null,"state-ref","state-ref",2127874952));
return shadow.remote.runtime.shared.trigger_BANG_.cljs$core$IFn$_invoke$arity$variadic(runtime,new cljs.core.Keyword(null,"on-client-not-found","on-client-not-found",-642452849),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([msg], 0));
});
shadow.remote.runtime.shared.reply_unknown_op = (function shadow$remote$runtime$shared$reply_unknown_op(runtime,msg){
return shadow.remote.runtime.shared.reply(runtime,msg,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"op","op",-1882987955),new cljs.core.Keyword(null,"unknown-op","unknown-op",1900385996),new cljs.core.Keyword(null,"msg","msg",-1386103444),msg], null));
});
shadow.remote.runtime.shared.process = (function shadow$remote$runtime$shared$process(p__44101,p__44102){
var map__44103 = p__44101;
var map__44103__$1 = cljs.core.__destructure_map(map__44103);
var runtime = map__44103__$1;
var state_ref = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__44103__$1,new cljs.core.Keyword(null,"state-ref","state-ref",2127874952));
var map__44104 = p__44102;
var map__44104__$1 = cljs.core.__destructure_map(map__44104);
var msg = map__44104__$1;
var op = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__44104__$1,new cljs.core.Keyword(null,"op","op",-1882987955));
var call_id = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__44104__$1,new cljs.core.Keyword(null,"call-id","call-id",1043012968));
var state = cljs.core.deref(state_ref);
var op_handler = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ops","ops",1237330063),op], null));
if(cljs.core.truth_(call_id)){
var cfg = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(state,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"call-handlers","call-handlers",386605551),call_id], null));
var call_handler = cljs.core.get_in.cljs$core$IFn$_invoke$arity$2(cfg,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"handlers","handlers",79528781),op], null));
if(cljs.core.truth_(call_handler)){
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$variadic(state_ref,cljs.core.update,new cljs.core.Keyword(null,"call-handlers","call-handlers",386605551),cljs.core.dissoc,cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([call_id], 0));

return (call_handler.cljs$core$IFn$_invoke$arity$1 ? call_handler.cljs$core$IFn$_invoke$arity$1(msg) : call_handler.call(null,msg));
} else {
if(cljs.core.truth_(op_handler)){
return (op_handler.cljs$core$IFn$_invoke$arity$1 ? op_handler.cljs$core$IFn$_invoke$arity$1(msg) : op_handler.call(null,msg));
} else {
return shadow.remote.runtime.shared.unhandled_call_result(cfg,msg);

}
}
} else {
if(cljs.core.truth_(op_handler)){
return (op_handler.cljs$core$IFn$_invoke$arity$1 ? op_handler.cljs$core$IFn$_invoke$arity$1(msg) : op_handler.call(null,msg));
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"client-not-found","client-not-found",-1754042614),op)){
return shadow.remote.runtime.shared.unhandled_client_not_found(runtime,msg);
} else {
return shadow.remote.runtime.shared.reply_unknown_op(runtime,msg);

}
}
}
});
shadow.remote.runtime.shared.run_on_idle = (function shadow$remote$runtime$shared$run_on_idle(state_ref){
var seq__44111 = cljs.core.seq(cljs.core.vals(new cljs.core.Keyword(null,"extensions","extensions",-1103629196).cljs$core$IFn$_invoke$arity$1(cljs.core.deref(state_ref))));
var chunk__44113 = null;
var count__44114 = (0);
var i__44115 = (0);
while(true){
if((i__44115 < count__44114)){
var map__44139 = chunk__44113.cljs$core$IIndexed$_nth$arity$2(null,i__44115);
var map__44139__$1 = cljs.core.__destructure_map(map__44139);
var on_idle = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__44139__$1,new cljs.core.Keyword(null,"on-idle","on-idle",2044706602));
if(cljs.core.truth_(on_idle)){
(on_idle.cljs$core$IFn$_invoke$arity$0 ? on_idle.cljs$core$IFn$_invoke$arity$0() : on_idle.call(null));


var G__44254 = seq__44111;
var G__44255 = chunk__44113;
var G__44256 = count__44114;
var G__44257 = (i__44115 + (1));
seq__44111 = G__44254;
chunk__44113 = G__44255;
count__44114 = G__44256;
i__44115 = G__44257;
continue;
} else {
var G__44258 = seq__44111;
var G__44259 = chunk__44113;
var G__44260 = count__44114;
var G__44261 = (i__44115 + (1));
seq__44111 = G__44258;
chunk__44113 = G__44259;
count__44114 = G__44260;
i__44115 = G__44261;
continue;
}
} else {
var temp__5825__auto__ = cljs.core.seq(seq__44111);
if(temp__5825__auto__){
var seq__44111__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__44111__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__44111__$1);
var G__44262 = cljs.core.chunk_rest(seq__44111__$1);
var G__44263 = c__5694__auto__;
var G__44264 = cljs.core.count(c__5694__auto__);
var G__44265 = (0);
seq__44111 = G__44262;
chunk__44113 = G__44263;
count__44114 = G__44264;
i__44115 = G__44265;
continue;
} else {
var map__44144 = cljs.core.first(seq__44111__$1);
var map__44144__$1 = cljs.core.__destructure_map(map__44144);
var on_idle = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__44144__$1,new cljs.core.Keyword(null,"on-idle","on-idle",2044706602));
if(cljs.core.truth_(on_idle)){
(on_idle.cljs$core$IFn$_invoke$arity$0 ? on_idle.cljs$core$IFn$_invoke$arity$0() : on_idle.call(null));


var G__44270 = cljs.core.next(seq__44111__$1);
var G__44271 = null;
var G__44272 = (0);
var G__44273 = (0);
seq__44111 = G__44270;
chunk__44113 = G__44271;
count__44114 = G__44272;
i__44115 = G__44273;
continue;
} else {
var G__44274 = cljs.core.next(seq__44111__$1);
var G__44275 = null;
var G__44276 = (0);
var G__44277 = (0);
seq__44111 = G__44274;
chunk__44113 = G__44275;
count__44114 = G__44276;
i__44115 = G__44277;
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

//# sourceMappingURL=shadow.remote.runtime.shared.js.map
