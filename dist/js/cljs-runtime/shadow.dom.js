goog.provide('shadow.dom');
shadow.dom.transition_supported_QMARK_ = true;

/**
 * @interface
 */
shadow.dom.IElement = function(){};

var shadow$dom$IElement$_to_dom$dyn_48190 = (function (this$){
var x__5519__auto__ = (((this$ == null))?null:this$);
var m__5520__auto__ = (shadow.dom._to_dom[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5520__auto__.call(null,this$));
} else {
var m__5518__auto__ = (shadow.dom._to_dom["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5518__auto__.call(null,this$));
} else {
throw cljs.core.missing_protocol("IElement.-to-dom",this$);
}
}
});
shadow.dom._to_dom = (function shadow$dom$_to_dom(this$){
if((((!((this$ == null)))) && ((!((this$.shadow$dom$IElement$_to_dom$arity$1 == null)))))){
return this$.shadow$dom$IElement$_to_dom$arity$1(this$);
} else {
return shadow$dom$IElement$_to_dom$dyn_48190(this$);
}
});


/**
 * @interface
 */
shadow.dom.SVGElement = function(){};

var shadow$dom$SVGElement$_to_svg$dyn_48191 = (function (this$){
var x__5519__auto__ = (((this$ == null))?null:this$);
var m__5520__auto__ = (shadow.dom._to_svg[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5520__auto__.call(null,this$));
} else {
var m__5518__auto__ = (shadow.dom._to_svg["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5518__auto__.call(null,this$));
} else {
throw cljs.core.missing_protocol("SVGElement.-to-svg",this$);
}
}
});
shadow.dom._to_svg = (function shadow$dom$_to_svg(this$){
if((((!((this$ == null)))) && ((!((this$.shadow$dom$SVGElement$_to_svg$arity$1 == null)))))){
return this$.shadow$dom$SVGElement$_to_svg$arity$1(this$);
} else {
return shadow$dom$SVGElement$_to_svg$dyn_48191(this$);
}
});

shadow.dom.lazy_native_coll_seq = (function shadow$dom$lazy_native_coll_seq(coll,idx){
if((idx < coll.length)){
return (new cljs.core.LazySeq(null,(function (){
return cljs.core.cons((coll[idx]),(function (){var G__46927 = coll;
var G__46928 = (idx + (1));
return (shadow.dom.lazy_native_coll_seq.cljs$core$IFn$_invoke$arity$2 ? shadow.dom.lazy_native_coll_seq.cljs$core$IFn$_invoke$arity$2(G__46927,G__46928) : shadow.dom.lazy_native_coll_seq.call(null,G__46927,G__46928));
})());
}),null,null));
} else {
return null;
}
});

/**
* @constructor
 * @implements {cljs.core.IIndexed}
 * @implements {cljs.core.ICounted}
 * @implements {cljs.core.ISeqable}
 * @implements {cljs.core.IDeref}
 * @implements {shadow.dom.IElement}
*/
shadow.dom.NativeColl = (function (coll){
this.coll = coll;
this.cljs$lang$protocol_mask$partition0$ = 8421394;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(shadow.dom.NativeColl.prototype.cljs$core$IDeref$_deref$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
return self__.coll;
}));

(shadow.dom.NativeColl.prototype.cljs$core$IIndexed$_nth$arity$2 = (function (this$,n){
var self__ = this;
var this$__$1 = this;
return (self__.coll[n]);
}));

(shadow.dom.NativeColl.prototype.cljs$core$IIndexed$_nth$arity$3 = (function (this$,n,not_found){
var self__ = this;
var this$__$1 = this;
var or__5162__auto__ = (self__.coll[n]);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return not_found;
}
}));

(shadow.dom.NativeColl.prototype.cljs$core$ICounted$_count$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
return self__.coll.length;
}));

(shadow.dom.NativeColl.prototype.cljs$core$ISeqable$_seq$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
return shadow.dom.lazy_native_coll_seq(self__.coll,(0));
}));

(shadow.dom.NativeColl.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(shadow.dom.NativeColl.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var self__ = this;
var this$__$1 = this;
return self__.coll;
}));

(shadow.dom.NativeColl.getBasis = (function (){
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"coll","coll",-1006698606,null)], null);
}));

(shadow.dom.NativeColl.cljs$lang$type = true);

(shadow.dom.NativeColl.cljs$lang$ctorStr = "shadow.dom/NativeColl");

(shadow.dom.NativeColl.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"shadow.dom/NativeColl");
}));

/**
 * Positional factory function for shadow.dom/NativeColl.
 */
shadow.dom.__GT_NativeColl = (function shadow$dom$__GT_NativeColl(coll){
return (new shadow.dom.NativeColl(coll));
});

shadow.dom.native_coll = (function shadow$dom$native_coll(coll){
return (new shadow.dom.NativeColl(coll));
});
shadow.dom.dom_node = (function shadow$dom$dom_node(el){
if((el == null)){
return null;
} else {
if((((!((el == null))))?((((false) || ((cljs.core.PROTOCOL_SENTINEL === el.shadow$dom$IElement$))))?true:false):false)){
return el.shadow$dom$IElement$_to_dom$arity$1(null);
} else {
if(typeof el === 'string'){
return document.createTextNode(el);
} else {
if(typeof el === 'number'){
return document.createTextNode((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(el)));
} else {
return el;

}
}
}
}
});
shadow.dom.query_one = (function shadow$dom$query_one(var_args){
var G__46962 = arguments.length;
switch (G__46962) {
case 1:
return shadow.dom.query_one.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.query_one.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(shadow.dom.query_one.cljs$core$IFn$_invoke$arity$1 = (function (sel){
return document.querySelector(sel);
}));

(shadow.dom.query_one.cljs$core$IFn$_invoke$arity$2 = (function (sel,root){
return shadow.dom.dom_node(root).querySelector(sel);
}));

(shadow.dom.query_one.cljs$lang$maxFixedArity = 2);

shadow.dom.query = (function shadow$dom$query(var_args){
var G__46988 = arguments.length;
switch (G__46988) {
case 1:
return shadow.dom.query.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.query.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(shadow.dom.query.cljs$core$IFn$_invoke$arity$1 = (function (sel){
return (new shadow.dom.NativeColl(document.querySelectorAll(sel)));
}));

(shadow.dom.query.cljs$core$IFn$_invoke$arity$2 = (function (sel,root){
return (new shadow.dom.NativeColl(shadow.dom.dom_node(root).querySelectorAll(sel)));
}));

(shadow.dom.query.cljs$lang$maxFixedArity = 2);

shadow.dom.by_id = (function shadow$dom$by_id(var_args){
var G__47006 = arguments.length;
switch (G__47006) {
case 2:
return shadow.dom.by_id.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 1:
return shadow.dom.by_id.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(shadow.dom.by_id.cljs$core$IFn$_invoke$arity$2 = (function (id,el){
return shadow.dom.dom_node(el).getElementById(id);
}));

(shadow.dom.by_id.cljs$core$IFn$_invoke$arity$1 = (function (id){
return document.getElementById(id);
}));

(shadow.dom.by_id.cljs$lang$maxFixedArity = 2);

shadow.dom.build = shadow.dom.dom_node;
shadow.dom.ev_stop = (function shadow$dom$ev_stop(var_args){
var G__47032 = arguments.length;
switch (G__47032) {
case 1:
return shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 4:
return shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$1 = (function (e){
if(cljs.core.truth_(e.stopPropagation)){
e.stopPropagation();

e.preventDefault();
} else {
(e.cancelBubble = true);

(e.returnValue = false);
}

return e;
}));

(shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$2 = (function (e,el){
shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$1(e);

return el;
}));

(shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$4 = (function (e,el,scope,owner){
shadow.dom.ev_stop.cljs$core$IFn$_invoke$arity$1(e);

return el;
}));

(shadow.dom.ev_stop.cljs$lang$maxFixedArity = 4);

/**
 * check wether a parent node (or the document) contains the child
 */
shadow.dom.contains_QMARK_ = (function shadow$dom$contains_QMARK_(var_args){
var G__47057 = arguments.length;
switch (G__47057) {
case 1:
return shadow.dom.contains_QMARK_.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.contains_QMARK_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(shadow.dom.contains_QMARK_.cljs$core$IFn$_invoke$arity$1 = (function (el){
return goog.dom.contains(document,shadow.dom.dom_node(el));
}));

(shadow.dom.contains_QMARK_.cljs$core$IFn$_invoke$arity$2 = (function (parent,el){
return goog.dom.contains(shadow.dom.dom_node(parent),shadow.dom.dom_node(el));
}));

(shadow.dom.contains_QMARK_.cljs$lang$maxFixedArity = 2);

shadow.dom.add_class = (function shadow$dom$add_class(el,cls){
return goog.dom.classlist.add(shadow.dom.dom_node(el),cls);
});
shadow.dom.remove_class = (function shadow$dom$remove_class(el,cls){
return goog.dom.classlist.remove(shadow.dom.dom_node(el),cls);
});
shadow.dom.toggle_class = (function shadow$dom$toggle_class(var_args){
var G__47111 = arguments.length;
switch (G__47111) {
case 2:
return shadow.dom.toggle_class.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return shadow.dom.toggle_class.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(shadow.dom.toggle_class.cljs$core$IFn$_invoke$arity$2 = (function (el,cls){
return goog.dom.classlist.toggle(shadow.dom.dom_node(el),cls);
}));

(shadow.dom.toggle_class.cljs$core$IFn$_invoke$arity$3 = (function (el,cls,v){
if(cljs.core.truth_(v)){
return shadow.dom.add_class(el,cls);
} else {
return shadow.dom.remove_class(el,cls);
}
}));

(shadow.dom.toggle_class.cljs$lang$maxFixedArity = 3);

shadow.dom.dom_listen = (cljs.core.truth_((function (){var or__5162__auto__ = (!((typeof document !== 'undefined')));
if(or__5162__auto__){
return or__5162__auto__;
} else {
return document.addEventListener;
}
})())?(function shadow$dom$dom_listen_good(el,ev,handler){
return el.addEventListener(ev,handler,false);
}):(function shadow$dom$dom_listen_ie(el,ev,handler){
try{return el.attachEvent((""+"on"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ev)),(function (e){
return (handler.cljs$core$IFn$_invoke$arity$2 ? handler.cljs$core$IFn$_invoke$arity$2(e,el) : handler.call(null,e,el));
}));
}catch (e47134){if((e47134 instanceof Object)){
var e = e47134;
return console.log("didnt support attachEvent",el,e);
} else {
throw e47134;

}
}}));
shadow.dom.dom_listen_remove = (cljs.core.truth_((function (){var or__5162__auto__ = (!((typeof document !== 'undefined')));
if(or__5162__auto__){
return or__5162__auto__;
} else {
return document.removeEventListener;
}
})())?(function shadow$dom$dom_listen_remove_good(el,ev,handler){
return el.removeEventListener(ev,handler,false);
}):(function shadow$dom$dom_listen_remove_ie(el,ev,handler){
return el.detachEvent((""+"on"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ev)),handler);
}));
shadow.dom.on_query = (function shadow$dom$on_query(root_el,ev,selector,handler){
var seq__47174 = cljs.core.seq(shadow.dom.query.cljs$core$IFn$_invoke$arity$2(selector,root_el));
var chunk__47175 = null;
var count__47176 = (0);
var i__47177 = (0);
while(true){
if((i__47177 < count__47176)){
var el = chunk__47175.cljs$core$IIndexed$_nth$arity$2(null,i__47177);
var handler_48320__$1 = ((function (seq__47174,chunk__47175,count__47176,i__47177,el){
return (function (e){
return (handler.cljs$core$IFn$_invoke$arity$2 ? handler.cljs$core$IFn$_invoke$arity$2(e,el) : handler.call(null,e,el));
});})(seq__47174,chunk__47175,count__47176,i__47177,el))
;
shadow.dom.dom_listen(el,cljs.core.name(ev),handler_48320__$1);


var G__48321 = seq__47174;
var G__48322 = chunk__47175;
var G__48323 = count__47176;
var G__48324 = (i__47177 + (1));
seq__47174 = G__48321;
chunk__47175 = G__48322;
count__47176 = G__48323;
i__47177 = G__48324;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__47174);
if(temp__5825__auto__){
var seq__47174__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__47174__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__47174__$1);
var G__48328 = cljs.core.chunk_rest(seq__47174__$1);
var G__48329 = c__5694__auto__;
var G__48330 = cljs.core.count(c__5694__auto__);
var G__48331 = (0);
seq__47174 = G__48328;
chunk__47175 = G__48329;
count__47176 = G__48330;
i__47177 = G__48331;
continue;
} else {
var el = cljs.core.first(seq__47174__$1);
var handler_48333__$1 = ((function (seq__47174,chunk__47175,count__47176,i__47177,el,seq__47174__$1,temp__5825__auto__){
return (function (e){
return (handler.cljs$core$IFn$_invoke$arity$2 ? handler.cljs$core$IFn$_invoke$arity$2(e,el) : handler.call(null,e,el));
});})(seq__47174,chunk__47175,count__47176,i__47177,el,seq__47174__$1,temp__5825__auto__))
;
shadow.dom.dom_listen(el,cljs.core.name(ev),handler_48333__$1);


var G__48334 = cljs.core.next(seq__47174__$1);
var G__48335 = null;
var G__48336 = (0);
var G__48337 = (0);
seq__47174 = G__48334;
chunk__47175 = G__48335;
count__47176 = G__48336;
i__47177 = G__48337;
continue;
}
} else {
return null;
}
}
break;
}
});
shadow.dom.on = (function shadow$dom$on(var_args){
var G__47199 = arguments.length;
switch (G__47199) {
case 3:
return shadow.dom.on.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 4:
return shadow.dom.on.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(shadow.dom.on.cljs$core$IFn$_invoke$arity$3 = (function (el,ev,handler){
return shadow.dom.on.cljs$core$IFn$_invoke$arity$4(el,ev,handler,false);
}));

(shadow.dom.on.cljs$core$IFn$_invoke$arity$4 = (function (el,ev,handler,capture){
if(cljs.core.vector_QMARK_(ev)){
return shadow.dom.on_query(el,cljs.core.first(ev),cljs.core.second(ev),handler);
} else {
var handler__$1 = (function (e){
return (handler.cljs$core$IFn$_invoke$arity$2 ? handler.cljs$core$IFn$_invoke$arity$2(e,el) : handler.call(null,e,el));
});
return shadow.dom.dom_listen(shadow.dom.dom_node(el),cljs.core.name(ev),handler__$1);
}
}));

(shadow.dom.on.cljs$lang$maxFixedArity = 4);

shadow.dom.remove_event_handler = (function shadow$dom$remove_event_handler(el,ev,handler){
return shadow.dom.dom_listen_remove(shadow.dom.dom_node(el),cljs.core.name(ev),handler);
});
shadow.dom.add_event_listeners = (function shadow$dom$add_event_listeners(el,events){
var seq__47207 = cljs.core.seq(events);
var chunk__47208 = null;
var count__47209 = (0);
var i__47210 = (0);
while(true){
if((i__47210 < count__47209)){
var vec__47220 = chunk__47208.cljs$core$IIndexed$_nth$arity$2(null,i__47210);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47220,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47220,(1),null);
shadow.dom.on.cljs$core$IFn$_invoke$arity$3(el,k,v);


var G__48343 = seq__47207;
var G__48344 = chunk__47208;
var G__48345 = count__47209;
var G__48346 = (i__47210 + (1));
seq__47207 = G__48343;
chunk__47208 = G__48344;
count__47209 = G__48345;
i__47210 = G__48346;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__47207);
if(temp__5825__auto__){
var seq__47207__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__47207__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__47207__$1);
var G__48348 = cljs.core.chunk_rest(seq__47207__$1);
var G__48349 = c__5694__auto__;
var G__48350 = cljs.core.count(c__5694__auto__);
var G__48351 = (0);
seq__47207 = G__48348;
chunk__47208 = G__48349;
count__47209 = G__48350;
i__47210 = G__48351;
continue;
} else {
var vec__47223 = cljs.core.first(seq__47207__$1);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47223,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47223,(1),null);
shadow.dom.on.cljs$core$IFn$_invoke$arity$3(el,k,v);


var G__48355 = cljs.core.next(seq__47207__$1);
var G__48356 = null;
var G__48357 = (0);
var G__48358 = (0);
seq__47207 = G__48355;
chunk__47208 = G__48356;
count__47209 = G__48357;
i__47210 = G__48358;
continue;
}
} else {
return null;
}
}
break;
}
});
shadow.dom.set_style = (function shadow$dom$set_style(el,styles){
var dom = shadow.dom.dom_node(el);
var seq__47226 = cljs.core.seq(styles);
var chunk__47227 = null;
var count__47228 = (0);
var i__47229 = (0);
while(true){
if((i__47229 < count__47228)){
var vec__47244 = chunk__47227.cljs$core$IIndexed$_nth$arity$2(null,i__47229);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47244,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47244,(1),null);
goog.style.setStyle(dom,cljs.core.name(k),(((v == null))?"":v));


var G__48365 = seq__47226;
var G__48366 = chunk__47227;
var G__48367 = count__47228;
var G__48368 = (i__47229 + (1));
seq__47226 = G__48365;
chunk__47227 = G__48366;
count__47228 = G__48367;
i__47229 = G__48368;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__47226);
if(temp__5825__auto__){
var seq__47226__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__47226__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__47226__$1);
var G__48369 = cljs.core.chunk_rest(seq__47226__$1);
var G__48370 = c__5694__auto__;
var G__48371 = cljs.core.count(c__5694__auto__);
var G__48372 = (0);
seq__47226 = G__48369;
chunk__47227 = G__48370;
count__47228 = G__48371;
i__47229 = G__48372;
continue;
} else {
var vec__47252 = cljs.core.first(seq__47226__$1);
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47252,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47252,(1),null);
goog.style.setStyle(dom,cljs.core.name(k),(((v == null))?"":v));


var G__48373 = cljs.core.next(seq__47226__$1);
var G__48374 = null;
var G__48375 = (0);
var G__48376 = (0);
seq__47226 = G__48373;
chunk__47227 = G__48374;
count__47228 = G__48375;
i__47229 = G__48376;
continue;
}
} else {
return null;
}
}
break;
}
});
shadow.dom.set_attr_STAR_ = (function shadow$dom$set_attr_STAR_(el,key,value){
var G__47258_48377 = key;
var G__47258_48378__$1 = (((G__47258_48377 instanceof cljs.core.Keyword))?G__47258_48377.fqn:null);
switch (G__47258_48378__$1) {
case "id":
(el.id = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(value)));

break;
case "class":
(el.className = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(value)));

break;
case "for":
(el.htmlFor = value);

break;
case "cellpadding":
el.setAttribute("cellPadding",value);

break;
case "cellspacing":
el.setAttribute("cellSpacing",value);

break;
case "colspan":
el.setAttribute("colSpan",value);

break;
case "frameborder":
el.setAttribute("frameBorder",value);

break;
case "height":
el.setAttribute("height",value);

break;
case "maxlength":
el.setAttribute("maxLength",value);

break;
case "role":
el.setAttribute("role",value);

break;
case "rowspan":
el.setAttribute("rowSpan",value);

break;
case "type":
el.setAttribute("type",value);

break;
case "usemap":
el.setAttribute("useMap",value);

break;
case "valign":
el.setAttribute("vAlign",value);

break;
case "width":
el.setAttribute("width",value);

break;
case "on":
shadow.dom.add_event_listeners(el,value);

break;
case "style":
if((value == null)){
} else {
if(typeof value === 'string'){
el.setAttribute("style",value);
} else {
if(cljs.core.map_QMARK_(value)){
shadow.dom.set_style(el,value);
} else {
goog.style.setStyle(el,value);

}
}
}

break;
default:
var ks_48385 = cljs.core.name(key);
if(cljs.core.truth_((function (){var or__5162__auto__ = goog.string.startsWith(ks_48385,"data-");
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return goog.string.startsWith(ks_48385,"aria-");
}
})())){
el.setAttribute(ks_48385,value);
} else {
(el[ks_48385] = value);
}

}

return el;
});
shadow.dom.set_attrs = (function shadow$dom$set_attrs(el,attrs){
return cljs.core.reduce_kv((function (el__$1,key,value){
shadow.dom.set_attr_STAR_(el__$1,key,value);

return el__$1;
}),shadow.dom.dom_node(el),attrs);
});
shadow.dom.set_attr = (function shadow$dom$set_attr(el,key,value){
return shadow.dom.set_attr_STAR_(shadow.dom.dom_node(el),key,value);
});
shadow.dom.has_class_QMARK_ = (function shadow$dom$has_class_QMARK_(el,cls){
return goog.dom.classlist.contains(shadow.dom.dom_node(el),cls);
});
shadow.dom.merge_class_string = (function shadow$dom$merge_class_string(current,extra_class){
if(cljs.core.seq(current)){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(current)+" "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(extra_class));
} else {
return extra_class;
}
});
shadow.dom.parse_tag = (function shadow$dom$parse_tag(spec){
var spec__$1 = cljs.core.name(spec);
var fdot = spec__$1.indexOf(".");
var fhash = spec__$1.indexOf("#");
if(((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((-1),fdot)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((-1),fhash)))){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [spec__$1,null,null], null);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((-1),fhash)){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [spec__$1.substring((0),fdot),null,clojure.string.replace(spec__$1.substring((fdot + (1))),/\./," ")], null);
} else {
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((-1),fdot)){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [spec__$1.substring((0),fhash),spec__$1.substring((fhash + (1))),null], null);
} else {
if((fhash > fdot)){
throw (""+"cant have id after class?"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(spec__$1));
} else {
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [spec__$1.substring((0),fhash),spec__$1.substring((fhash + (1)),fdot),clojure.string.replace(spec__$1.substring((fdot + (1))),/\./," ")], null);

}
}
}
}
});
shadow.dom.create_dom_node = (function shadow$dom$create_dom_node(tag_def,p__47293){
var map__47294 = p__47293;
var map__47294__$1 = cljs.core.__destructure_map(map__47294);
var props = map__47294__$1;
var class$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__47294__$1,new cljs.core.Keyword(null,"class","class",-2030961996));
var tag_props = ({});
var vec__47299 = shadow.dom.parse_tag(tag_def);
var tag_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47299,(0),null);
var tag_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47299,(1),null);
var tag_classes = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47299,(2),null);
if(cljs.core.truth_(tag_id)){
(tag_props["id"] = tag_id);
} else {
}

if(cljs.core.truth_(tag_classes)){
(tag_props["class"] = shadow.dom.merge_class_string(class$,tag_classes));
} else {
}

var G__47303 = goog.dom.createDom(tag_name,tag_props);
shadow.dom.set_attrs(G__47303,cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(props,new cljs.core.Keyword(null,"class","class",-2030961996)));

return G__47303;
});
shadow.dom.append = (function shadow$dom$append(var_args){
var G__47310 = arguments.length;
switch (G__47310) {
case 1:
return shadow.dom.append.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.append.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(shadow.dom.append.cljs$core$IFn$_invoke$arity$1 = (function (node){
if(cljs.core.truth_(node)){
var temp__5825__auto__ = shadow.dom.dom_node(node);
if(cljs.core.truth_(temp__5825__auto__)){
var n = temp__5825__auto__;
document.body.appendChild(n);

return n;
} else {
return null;
}
} else {
return null;
}
}));

(shadow.dom.append.cljs$core$IFn$_invoke$arity$2 = (function (el,node){
if(cljs.core.truth_(node)){
var temp__5825__auto__ = shadow.dom.dom_node(node);
if(cljs.core.truth_(temp__5825__auto__)){
var n = temp__5825__auto__;
shadow.dom.dom_node(el).appendChild(n);

return n;
} else {
return null;
}
} else {
return null;
}
}));

(shadow.dom.append.cljs$lang$maxFixedArity = 2);

shadow.dom.destructure_node = (function shadow$dom$destructure_node(create_fn,p__47311){
var vec__47312 = p__47311;
var seq__47313 = cljs.core.seq(vec__47312);
var first__47314 = cljs.core.first(seq__47313);
var seq__47313__$1 = cljs.core.next(seq__47313);
var nn = first__47314;
var first__47314__$1 = cljs.core.first(seq__47313__$1);
var seq__47313__$2 = cljs.core.next(seq__47313__$1);
var np = first__47314__$1;
var nc = seq__47313__$2;
var node = vec__47312;
if((nn instanceof cljs.core.Keyword)){
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("invalid dom node",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"node","node",581201198),node], null));
}

if((((np == null)) && ((nc == null)))){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(function (){var G__47315 = nn;
var G__47316 = cljs.core.PersistentArrayMap.EMPTY;
return (create_fn.cljs$core$IFn$_invoke$arity$2 ? create_fn.cljs$core$IFn$_invoke$arity$2(G__47315,G__47316) : create_fn.call(null,G__47315,G__47316));
})(),cljs.core.List.EMPTY], null);
} else {
if(cljs.core.map_QMARK_(np)){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(create_fn.cljs$core$IFn$_invoke$arity$2 ? create_fn.cljs$core$IFn$_invoke$arity$2(nn,np) : create_fn.call(null,nn,np)),nc], null);
} else {
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(function (){var G__47330 = nn;
var G__47331 = cljs.core.PersistentArrayMap.EMPTY;
return (create_fn.cljs$core$IFn$_invoke$arity$2 ? create_fn.cljs$core$IFn$_invoke$arity$2(G__47330,G__47331) : create_fn.call(null,G__47330,G__47331));
})(),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(nc,np)], null);

}
}
});
shadow.dom.make_dom_node = (function shadow$dom$make_dom_node(structure){
var vec__47336 = shadow.dom.destructure_node(shadow.dom.create_dom_node,structure);
var node = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47336,(0),null);
var node_children = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47336,(1),null);
var seq__47339_48402 = cljs.core.seq(node_children);
var chunk__47340_48404 = null;
var count__47341_48405 = (0);
var i__47342_48406 = (0);
while(true){
if((i__47342_48406 < count__47341_48405)){
var child_struct_48407 = chunk__47340_48404.cljs$core$IIndexed$_nth$arity$2(null,i__47342_48406);
var children_48408 = shadow.dom.dom_node(child_struct_48407);
if(cljs.core.seq_QMARK_(children_48408)){
var seq__47383_48409 = cljs.core.seq(cljs.core.map.cljs$core$IFn$_invoke$arity$2(shadow.dom.dom_node,children_48408));
var chunk__47385_48410 = null;
var count__47386_48411 = (0);
var i__47387_48412 = (0);
while(true){
if((i__47387_48412 < count__47386_48411)){
var child_48413 = chunk__47385_48410.cljs$core$IIndexed$_nth$arity$2(null,i__47387_48412);
if(cljs.core.truth_(child_48413)){
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,child_48413);


var G__48414 = seq__47383_48409;
var G__48415 = chunk__47385_48410;
var G__48416 = count__47386_48411;
var G__48417 = (i__47387_48412 + (1));
seq__47383_48409 = G__48414;
chunk__47385_48410 = G__48415;
count__47386_48411 = G__48416;
i__47387_48412 = G__48417;
continue;
} else {
var G__48419 = seq__47383_48409;
var G__48420 = chunk__47385_48410;
var G__48421 = count__47386_48411;
var G__48422 = (i__47387_48412 + (1));
seq__47383_48409 = G__48419;
chunk__47385_48410 = G__48420;
count__47386_48411 = G__48421;
i__47387_48412 = G__48422;
continue;
}
} else {
var temp__5825__auto___48423 = cljs.core.seq(seq__47383_48409);
if(temp__5825__auto___48423){
var seq__47383_48424__$1 = temp__5825__auto___48423;
if(cljs.core.chunked_seq_QMARK_(seq__47383_48424__$1)){
var c__5694__auto___48426 = cljs.core.chunk_first(seq__47383_48424__$1);
var G__48427 = cljs.core.chunk_rest(seq__47383_48424__$1);
var G__48428 = c__5694__auto___48426;
var G__48429 = cljs.core.count(c__5694__auto___48426);
var G__48430 = (0);
seq__47383_48409 = G__48427;
chunk__47385_48410 = G__48428;
count__47386_48411 = G__48429;
i__47387_48412 = G__48430;
continue;
} else {
var child_48431 = cljs.core.first(seq__47383_48424__$1);
if(cljs.core.truth_(child_48431)){
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,child_48431);


var G__48432 = cljs.core.next(seq__47383_48424__$1);
var G__48433 = null;
var G__48434 = (0);
var G__48435 = (0);
seq__47383_48409 = G__48432;
chunk__47385_48410 = G__48433;
count__47386_48411 = G__48434;
i__47387_48412 = G__48435;
continue;
} else {
var G__48436 = cljs.core.next(seq__47383_48424__$1);
var G__48437 = null;
var G__48438 = (0);
var G__48439 = (0);
seq__47383_48409 = G__48436;
chunk__47385_48410 = G__48437;
count__47386_48411 = G__48438;
i__47387_48412 = G__48439;
continue;
}
}
} else {
}
}
break;
}
} else {
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,children_48408);
}


var G__48440 = seq__47339_48402;
var G__48441 = chunk__47340_48404;
var G__48442 = count__47341_48405;
var G__48443 = (i__47342_48406 + (1));
seq__47339_48402 = G__48440;
chunk__47340_48404 = G__48441;
count__47341_48405 = G__48442;
i__47342_48406 = G__48443;
continue;
} else {
var temp__5825__auto___48444 = cljs.core.seq(seq__47339_48402);
if(temp__5825__auto___48444){
var seq__47339_48445__$1 = temp__5825__auto___48444;
if(cljs.core.chunked_seq_QMARK_(seq__47339_48445__$1)){
var c__5694__auto___48446 = cljs.core.chunk_first(seq__47339_48445__$1);
var G__48447 = cljs.core.chunk_rest(seq__47339_48445__$1);
var G__48448 = c__5694__auto___48446;
var G__48449 = cljs.core.count(c__5694__auto___48446);
var G__48450 = (0);
seq__47339_48402 = G__48447;
chunk__47340_48404 = G__48448;
count__47341_48405 = G__48449;
i__47342_48406 = G__48450;
continue;
} else {
var child_struct_48451 = cljs.core.first(seq__47339_48445__$1);
var children_48452 = shadow.dom.dom_node(child_struct_48451);
if(cljs.core.seq_QMARK_(children_48452)){
var seq__47410_48453 = cljs.core.seq(cljs.core.map.cljs$core$IFn$_invoke$arity$2(shadow.dom.dom_node,children_48452));
var chunk__47413_48454 = null;
var count__47414_48455 = (0);
var i__47415_48456 = (0);
while(true){
if((i__47415_48456 < count__47414_48455)){
var child_48458 = chunk__47413_48454.cljs$core$IIndexed$_nth$arity$2(null,i__47415_48456);
if(cljs.core.truth_(child_48458)){
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,child_48458);


var G__48459 = seq__47410_48453;
var G__48460 = chunk__47413_48454;
var G__48461 = count__47414_48455;
var G__48462 = (i__47415_48456 + (1));
seq__47410_48453 = G__48459;
chunk__47413_48454 = G__48460;
count__47414_48455 = G__48461;
i__47415_48456 = G__48462;
continue;
} else {
var G__48463 = seq__47410_48453;
var G__48464 = chunk__47413_48454;
var G__48465 = count__47414_48455;
var G__48466 = (i__47415_48456 + (1));
seq__47410_48453 = G__48463;
chunk__47413_48454 = G__48464;
count__47414_48455 = G__48465;
i__47415_48456 = G__48466;
continue;
}
} else {
var temp__5825__auto___48468__$1 = cljs.core.seq(seq__47410_48453);
if(temp__5825__auto___48468__$1){
var seq__47410_48470__$1 = temp__5825__auto___48468__$1;
if(cljs.core.chunked_seq_QMARK_(seq__47410_48470__$1)){
var c__5694__auto___48471 = cljs.core.chunk_first(seq__47410_48470__$1);
var G__48472 = cljs.core.chunk_rest(seq__47410_48470__$1);
var G__48473 = c__5694__auto___48471;
var G__48474 = cljs.core.count(c__5694__auto___48471);
var G__48475 = (0);
seq__47410_48453 = G__48472;
chunk__47413_48454 = G__48473;
count__47414_48455 = G__48474;
i__47415_48456 = G__48475;
continue;
} else {
var child_48476 = cljs.core.first(seq__47410_48470__$1);
if(cljs.core.truth_(child_48476)){
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,child_48476);


var G__48477 = cljs.core.next(seq__47410_48470__$1);
var G__48478 = null;
var G__48479 = (0);
var G__48480 = (0);
seq__47410_48453 = G__48477;
chunk__47413_48454 = G__48478;
count__47414_48455 = G__48479;
i__47415_48456 = G__48480;
continue;
} else {
var G__48481 = cljs.core.next(seq__47410_48470__$1);
var G__48482 = null;
var G__48483 = (0);
var G__48484 = (0);
seq__47410_48453 = G__48481;
chunk__47413_48454 = G__48482;
count__47414_48455 = G__48483;
i__47415_48456 = G__48484;
continue;
}
}
} else {
}
}
break;
}
} else {
shadow.dom.append.cljs$core$IFn$_invoke$arity$2(node,children_48452);
}


var G__48486 = cljs.core.next(seq__47339_48445__$1);
var G__48487 = null;
var G__48488 = (0);
var G__48489 = (0);
seq__47339_48402 = G__48486;
chunk__47340_48404 = G__48487;
count__47341_48405 = G__48488;
i__47342_48406 = G__48489;
continue;
}
} else {
}
}
break;
}

return node;
});
(cljs.core.Keyword.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.Keyword.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var this$__$1 = this;
return shadow.dom.make_dom_node(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [this$__$1], null));
}));

(cljs.core.PersistentVector.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.PersistentVector.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var this$__$1 = this;
return shadow.dom.make_dom_node(this$__$1);
}));

(cljs.core.LazySeq.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.LazySeq.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var this$__$1 = this;
return cljs.core.map.cljs$core$IFn$_invoke$arity$2(shadow.dom._to_dom,this$__$1);
}));
if(cljs.core.truth_(((typeof HTMLElement) != 'undefined'))){
(HTMLElement.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(HTMLElement.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var this$__$1 = this;
return this$__$1;
}));
} else {
}
if(cljs.core.truth_(((typeof DocumentFragment) != 'undefined'))){
(DocumentFragment.prototype.shadow$dom$IElement$ = cljs.core.PROTOCOL_SENTINEL);

(DocumentFragment.prototype.shadow$dom$IElement$_to_dom$arity$1 = (function (this$){
var this$__$1 = this;
return this$__$1;
}));
} else {
}
/**
 * clear node children
 */
shadow.dom.reset = (function shadow$dom$reset(node){
return goog.dom.removeChildren(shadow.dom.dom_node(node));
});
shadow.dom.remove = (function shadow$dom$remove(node){
if((((!((node == null))))?(((((node.cljs$lang$protocol_mask$partition0$ & (8388608))) || ((cljs.core.PROTOCOL_SENTINEL === node.cljs$core$ISeqable$))))?true:false):false)){
var seq__47454 = cljs.core.seq(node);
var chunk__47455 = null;
var count__47456 = (0);
var i__47457 = (0);
while(true){
if((i__47457 < count__47456)){
var n = chunk__47455.cljs$core$IIndexed$_nth$arity$2(null,i__47457);
(shadow.dom.remove.cljs$core$IFn$_invoke$arity$1 ? shadow.dom.remove.cljs$core$IFn$_invoke$arity$1(n) : shadow.dom.remove.call(null,n));


var G__48490 = seq__47454;
var G__48491 = chunk__47455;
var G__48492 = count__47456;
var G__48493 = (i__47457 + (1));
seq__47454 = G__48490;
chunk__47455 = G__48491;
count__47456 = G__48492;
i__47457 = G__48493;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__47454);
if(temp__5825__auto__){
var seq__47454__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__47454__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__47454__$1);
var G__48494 = cljs.core.chunk_rest(seq__47454__$1);
var G__48495 = c__5694__auto__;
var G__48496 = cljs.core.count(c__5694__auto__);
var G__48497 = (0);
seq__47454 = G__48494;
chunk__47455 = G__48495;
count__47456 = G__48496;
i__47457 = G__48497;
continue;
} else {
var n = cljs.core.first(seq__47454__$1);
(shadow.dom.remove.cljs$core$IFn$_invoke$arity$1 ? shadow.dom.remove.cljs$core$IFn$_invoke$arity$1(n) : shadow.dom.remove.call(null,n));


var G__48498 = cljs.core.next(seq__47454__$1);
var G__48499 = null;
var G__48500 = (0);
var G__48501 = (0);
seq__47454 = G__48498;
chunk__47455 = G__48499;
count__47456 = G__48500;
i__47457 = G__48501;
continue;
}
} else {
return null;
}
}
break;
}
} else {
return goog.dom.removeNode(node);
}
});
shadow.dom.replace_node = (function shadow$dom$replace_node(old,new$){
return goog.dom.replaceNode(shadow.dom.dom_node(new$),shadow.dom.dom_node(old));
});
shadow.dom.text = (function shadow$dom$text(var_args){
var G__47473 = arguments.length;
switch (G__47473) {
case 2:
return shadow.dom.text.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 1:
return shadow.dom.text.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(shadow.dom.text.cljs$core$IFn$_invoke$arity$2 = (function (el,new_text){
return (shadow.dom.dom_node(el).innerText = new_text);
}));

(shadow.dom.text.cljs$core$IFn$_invoke$arity$1 = (function (el){
return shadow.dom.dom_node(el).innerText;
}));

(shadow.dom.text.cljs$lang$maxFixedArity = 2);

shadow.dom.check = (function shadow$dom$check(var_args){
var G__47489 = arguments.length;
switch (G__47489) {
case 1:
return shadow.dom.check.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.check.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(shadow.dom.check.cljs$core$IFn$_invoke$arity$1 = (function (el){
return shadow.dom.check.cljs$core$IFn$_invoke$arity$2(el,true);
}));

(shadow.dom.check.cljs$core$IFn$_invoke$arity$2 = (function (el,checked){
return (shadow.dom.dom_node(el).checked = checked);
}));

(shadow.dom.check.cljs$lang$maxFixedArity = 2);

shadow.dom.checked_QMARK_ = (function shadow$dom$checked_QMARK_(el){
return shadow.dom.dom_node(el).checked;
});
shadow.dom.form_elements = (function shadow$dom$form_elements(el){
return (new shadow.dom.NativeColl(shadow.dom.dom_node(el).elements));
});
shadow.dom.children = (function shadow$dom$children(el){
return (new shadow.dom.NativeColl(shadow.dom.dom_node(el).children));
});
shadow.dom.child_nodes = (function shadow$dom$child_nodes(el){
return (new shadow.dom.NativeColl(shadow.dom.dom_node(el).childNodes));
});
shadow.dom.attr = (function shadow$dom$attr(var_args){
var G__47491 = arguments.length;
switch (G__47491) {
case 2:
return shadow.dom.attr.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return shadow.dom.attr.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(shadow.dom.attr.cljs$core$IFn$_invoke$arity$2 = (function (el,key){
return shadow.dom.dom_node(el).getAttribute(cljs.core.name(key));
}));

(shadow.dom.attr.cljs$core$IFn$_invoke$arity$3 = (function (el,key,default$){
var or__5162__auto__ = shadow.dom.dom_node(el).getAttribute(cljs.core.name(key));
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return default$;
}
}));

(shadow.dom.attr.cljs$lang$maxFixedArity = 3);

shadow.dom.del_attr = (function shadow$dom$del_attr(el,key){
return shadow.dom.dom_node(el).removeAttribute(cljs.core.name(key));
});
shadow.dom.data = (function shadow$dom$data(el,key){
return shadow.dom.dom_node(el).getAttribute((""+"data-"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.name(key))));
});
shadow.dom.set_data = (function shadow$dom$set_data(el,key,value){
return shadow.dom.dom_node(el).setAttribute((""+"data-"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.name(key))),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(value)));
});
shadow.dom.set_html = (function shadow$dom$set_html(node,text){
return (shadow.dom.dom_node(node).innerHTML = text);
});
shadow.dom.get_html = (function shadow$dom$get_html(node){
return shadow.dom.dom_node(node).innerHTML;
});
shadow.dom.fragment = (function shadow$dom$fragment(var_args){
var args__5903__auto__ = [];
var len__5897__auto___48512 = arguments.length;
var i__5898__auto___48513 = (0);
while(true){
if((i__5898__auto___48513 < len__5897__auto___48512)){
args__5903__auto__.push((arguments[i__5898__auto___48513]));

var G__48515 = (i__5898__auto___48513 + (1));
i__5898__auto___48513 = G__48515;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((0) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((0)),(0),null)):null);
return shadow.dom.fragment.cljs$core$IFn$_invoke$arity$variadic(argseq__5904__auto__);
});

(shadow.dom.fragment.cljs$core$IFn$_invoke$arity$variadic = (function (nodes){
var fragment = document.createDocumentFragment();
var seq__47511_48516 = cljs.core.seq(nodes);
var chunk__47512_48517 = null;
var count__47513_48518 = (0);
var i__47514_48519 = (0);
while(true){
if((i__47514_48519 < count__47513_48518)){
var node_48520 = chunk__47512_48517.cljs$core$IIndexed$_nth$arity$2(null,i__47514_48519);
fragment.appendChild(shadow.dom._to_dom(node_48520));


var G__48521 = seq__47511_48516;
var G__48522 = chunk__47512_48517;
var G__48523 = count__47513_48518;
var G__48524 = (i__47514_48519 + (1));
seq__47511_48516 = G__48521;
chunk__47512_48517 = G__48522;
count__47513_48518 = G__48523;
i__47514_48519 = G__48524;
continue;
} else {
var temp__5825__auto___48525 = cljs.core.seq(seq__47511_48516);
if(temp__5825__auto___48525){
var seq__47511_48526__$1 = temp__5825__auto___48525;
if(cljs.core.chunked_seq_QMARK_(seq__47511_48526__$1)){
var c__5694__auto___48527 = cljs.core.chunk_first(seq__47511_48526__$1);
var G__48528 = cljs.core.chunk_rest(seq__47511_48526__$1);
var G__48529 = c__5694__auto___48527;
var G__48530 = cljs.core.count(c__5694__auto___48527);
var G__48531 = (0);
seq__47511_48516 = G__48528;
chunk__47512_48517 = G__48529;
count__47513_48518 = G__48530;
i__47514_48519 = G__48531;
continue;
} else {
var node_48532 = cljs.core.first(seq__47511_48526__$1);
fragment.appendChild(shadow.dom._to_dom(node_48532));


var G__48533 = cljs.core.next(seq__47511_48526__$1);
var G__48534 = null;
var G__48535 = (0);
var G__48536 = (0);
seq__47511_48516 = G__48533;
chunk__47512_48517 = G__48534;
count__47513_48518 = G__48535;
i__47514_48519 = G__48536;
continue;
}
} else {
}
}
break;
}

return (new shadow.dom.NativeColl(fragment));
}));

(shadow.dom.fragment.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(shadow.dom.fragment.cljs$lang$applyTo = (function (seq47506){
var self__5883__auto__ = this;
return self__5883__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq47506));
}));

/**
 * given a html string, eval all <script> tags and return the html without the scripts
 * don't do this for everything, only content you trust.
 */
shadow.dom.eval_scripts = (function shadow$dom$eval_scripts(s){
var scripts = cljs.core.re_seq(/<script[^>]*?>(.+?)<\/script>/,s);
var seq__47531_48537 = cljs.core.seq(scripts);
var chunk__47532_48538 = null;
var count__47533_48539 = (0);
var i__47534_48540 = (0);
while(true){
if((i__47534_48540 < count__47533_48539)){
var vec__47545_48541 = chunk__47532_48538.cljs$core$IIndexed$_nth$arity$2(null,i__47534_48540);
var script_tag_48542 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47545_48541,(0),null);
var script_body_48543 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47545_48541,(1),null);
eval(script_body_48543);


var G__48554 = seq__47531_48537;
var G__48555 = chunk__47532_48538;
var G__48556 = count__47533_48539;
var G__48557 = (i__47534_48540 + (1));
seq__47531_48537 = G__48554;
chunk__47532_48538 = G__48555;
count__47533_48539 = G__48556;
i__47534_48540 = G__48557;
continue;
} else {
var temp__5825__auto___48559 = cljs.core.seq(seq__47531_48537);
if(temp__5825__auto___48559){
var seq__47531_48560__$1 = temp__5825__auto___48559;
if(cljs.core.chunked_seq_QMARK_(seq__47531_48560__$1)){
var c__5694__auto___48563 = cljs.core.chunk_first(seq__47531_48560__$1);
var G__48564 = cljs.core.chunk_rest(seq__47531_48560__$1);
var G__48565 = c__5694__auto___48563;
var G__48566 = cljs.core.count(c__5694__auto___48563);
var G__48567 = (0);
seq__47531_48537 = G__48564;
chunk__47532_48538 = G__48565;
count__47533_48539 = G__48566;
i__47534_48540 = G__48567;
continue;
} else {
var vec__47549_48568 = cljs.core.first(seq__47531_48560__$1);
var script_tag_48569 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47549_48568,(0),null);
var script_body_48570 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47549_48568,(1),null);
eval(script_body_48570);


var G__48573 = cljs.core.next(seq__47531_48560__$1);
var G__48574 = null;
var G__48575 = (0);
var G__48576 = (0);
seq__47531_48537 = G__48573;
chunk__47532_48538 = G__48574;
count__47533_48539 = G__48575;
i__47534_48540 = G__48576;
continue;
}
} else {
}
}
break;
}

return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (s__$1,p__47557){
var vec__47558 = p__47557;
var script_tag = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47558,(0),null);
var script_body = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47558,(1),null);
return clojure.string.replace(s__$1,script_tag,"");
}),s,scripts);
});
shadow.dom.str__GT_fragment = (function shadow$dom$str__GT_fragment(s){
var el = document.createElement("div");
(el.innerHTML = s);

return (new shadow.dom.NativeColl(goog.dom.childrenToNode_(document,el)));
});
shadow.dom.node_name = (function shadow$dom$node_name(el){
return shadow.dom.dom_node(el).nodeName;
});
shadow.dom.ancestor_by_class = (function shadow$dom$ancestor_by_class(el,cls){
return goog.dom.getAncestorByClass(shadow.dom.dom_node(el),cls);
});
shadow.dom.ancestor_by_tag = (function shadow$dom$ancestor_by_tag(var_args){
var G__47573 = arguments.length;
switch (G__47573) {
case 2:
return shadow.dom.ancestor_by_tag.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return shadow.dom.ancestor_by_tag.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(shadow.dom.ancestor_by_tag.cljs$core$IFn$_invoke$arity$2 = (function (el,tag){
return goog.dom.getAncestorByTagNameAndClass(shadow.dom.dom_node(el),cljs.core.name(tag));
}));

(shadow.dom.ancestor_by_tag.cljs$core$IFn$_invoke$arity$3 = (function (el,tag,cls){
return goog.dom.getAncestorByTagNameAndClass(shadow.dom.dom_node(el),cljs.core.name(tag),cljs.core.name(cls));
}));

(shadow.dom.ancestor_by_tag.cljs$lang$maxFixedArity = 3);

shadow.dom.get_value = (function shadow$dom$get_value(dom){
return goog.dom.forms.getValue(shadow.dom.dom_node(dom));
});
shadow.dom.set_value = (function shadow$dom$set_value(dom,value){
return goog.dom.forms.setValue(shadow.dom.dom_node(dom),value);
});
shadow.dom.px = (function shadow$dom$px(value){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1((value | 0))+"px");
});
shadow.dom.pct = (function shadow$dom$pct(value){
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(value)+"%");
});
shadow.dom.remove_style_STAR_ = (function shadow$dom$remove_style_STAR_(el,style){
return el.style.removeProperty(cljs.core.name(style));
});
shadow.dom.remove_style = (function shadow$dom$remove_style(el,style){
var el__$1 = shadow.dom.dom_node(el);
return shadow.dom.remove_style_STAR_(el__$1,style);
});
shadow.dom.remove_styles = (function shadow$dom$remove_styles(el,style_keys){
var el__$1 = shadow.dom.dom_node(el);
var seq__47583 = cljs.core.seq(style_keys);
var chunk__47584 = null;
var count__47585 = (0);
var i__47586 = (0);
while(true){
if((i__47586 < count__47585)){
var it = chunk__47584.cljs$core$IIndexed$_nth$arity$2(null,i__47586);
shadow.dom.remove_style_STAR_(el__$1,it);


var G__48591 = seq__47583;
var G__48592 = chunk__47584;
var G__48593 = count__47585;
var G__48594 = (i__47586 + (1));
seq__47583 = G__48591;
chunk__47584 = G__48592;
count__47585 = G__48593;
i__47586 = G__48594;
continue;
} else {
var temp__5825__auto__ = cljs.core.seq(seq__47583);
if(temp__5825__auto__){
var seq__47583__$1 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(seq__47583__$1)){
var c__5694__auto__ = cljs.core.chunk_first(seq__47583__$1);
var G__48596 = cljs.core.chunk_rest(seq__47583__$1);
var G__48597 = c__5694__auto__;
var G__48598 = cljs.core.count(c__5694__auto__);
var G__48599 = (0);
seq__47583 = G__48596;
chunk__47584 = G__48597;
count__47585 = G__48598;
i__47586 = G__48599;
continue;
} else {
var it = cljs.core.first(seq__47583__$1);
shadow.dom.remove_style_STAR_(el__$1,it);


var G__48600 = cljs.core.next(seq__47583__$1);
var G__48601 = null;
var G__48602 = (0);
var G__48603 = (0);
seq__47583 = G__48600;
chunk__47584 = G__48601;
count__47585 = G__48602;
i__47586 = G__48603;
continue;
}
} else {
return null;
}
}
break;
}
});

/**
* @constructor
 * @implements {cljs.core.IRecord}
 * @implements {cljs.core.IKVReduce}
 * @implements {cljs.core.IEquiv}
 * @implements {cljs.core.IHash}
 * @implements {cljs.core.ICollection}
 * @implements {cljs.core.ICounted}
 * @implements {cljs.core.ISeqable}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.ICloneable}
 * @implements {cljs.core.IPrintWithWriter}
 * @implements {cljs.core.IIterable}
 * @implements {cljs.core.IWithMeta}
 * @implements {cljs.core.IAssociative}
 * @implements {cljs.core.IMap}
 * @implements {cljs.core.ILookup}
*/
shadow.dom.Coordinate = (function (x,y,__meta,__extmap,__hash){
this.x = x;
this.y = y;
this.__meta = __meta;
this.__extmap = __extmap;
this.__hash = __hash;
this.cljs$lang$protocol_mask$partition0$ = 2230716170;
this.cljs$lang$protocol_mask$partition1$ = 139264;
});
(shadow.dom.Coordinate.prototype.cljs$core$ILookup$_lookup$arity$2 = (function (this__5469__auto__,k__5470__auto__){
var self__ = this;
var this__5469__auto____$1 = this;
return this__5469__auto____$1.cljs$core$ILookup$_lookup$arity$3(null,k__5470__auto__,null);
}));

(shadow.dom.Coordinate.prototype.cljs$core$ILookup$_lookup$arity$3 = (function (this__5471__auto__,k47612,else__5472__auto__){
var self__ = this;
var this__5471__auto____$1 = this;
var G__47616 = k47612;
var G__47616__$1 = (((G__47616 instanceof cljs.core.Keyword))?G__47616.fqn:null);
switch (G__47616__$1) {
case "x":
return self__.x;

break;
case "y":
return self__.y;

break;
default:
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k47612,else__5472__auto__);

}
}));

(shadow.dom.Coordinate.prototype.cljs$core$IKVReduce$_kv_reduce$arity$3 = (function (this__5489__auto__,f__5490__auto__,init__5491__auto__){
var self__ = this;
var this__5489__auto____$1 = this;
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (ret__5492__auto__,p__47620){
var vec__47621 = p__47620;
var k__5493__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47621,(0),null);
var v__5494__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47621,(1),null);
return (f__5490__auto__.cljs$core$IFn$_invoke$arity$3 ? f__5490__auto__.cljs$core$IFn$_invoke$arity$3(ret__5492__auto__,k__5493__auto__,v__5494__auto__) : f__5490__auto__.call(null,ret__5492__auto__,k__5493__auto__,v__5494__auto__));
}),init__5491__auto__,this__5489__auto____$1);
}));

(shadow.dom.Coordinate.prototype.cljs$core$IPrintWithWriter$_pr_writer$arity$3 = (function (this__5484__auto__,writer__5485__auto__,opts__5486__auto__){
var self__ = this;
var this__5484__auto____$1 = this;
var pr_pair__5487__auto__ = (function (keyval__5488__auto__){
return cljs.core.pr_sequential_writer(writer__5485__auto__,cljs.core.pr_writer,""," ","",opts__5486__auto__,keyval__5488__auto__);
});
return cljs.core.pr_sequential_writer(writer__5485__auto__,pr_pair__5487__auto__,"#shadow.dom.Coordinate{",", ","}",opts__5486__auto__,cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"x","x",2099068185),self__.x],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"y","y",-1757859776),self__.y],null))], null),self__.__extmap));
}));

(shadow.dom.Coordinate.prototype.cljs$core$IIterable$_iterator$arity$1 = (function (G__47611){
var self__ = this;
var G__47611__$1 = this;
return (new cljs.core.RecordIter((0),G__47611__$1,2,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"x","x",2099068185),new cljs.core.Keyword(null,"y","y",-1757859776)], null),(cljs.core.truth_(self__.__extmap)?cljs.core._iterator(self__.__extmap):cljs.core.nil_iter())));
}));

(shadow.dom.Coordinate.prototype.cljs$core$IMeta$_meta$arity$1 = (function (this__5467__auto__){
var self__ = this;
var this__5467__auto____$1 = this;
return self__.__meta;
}));

(shadow.dom.Coordinate.prototype.cljs$core$ICloneable$_clone$arity$1 = (function (this__5464__auto__){
var self__ = this;
var this__5464__auto____$1 = this;
return (new shadow.dom.Coordinate(self__.x,self__.y,self__.__meta,self__.__extmap,self__.__hash));
}));

(shadow.dom.Coordinate.prototype.cljs$core$ICounted$_count$arity$1 = (function (this__5473__auto__){
var self__ = this;
var this__5473__auto____$1 = this;
return (2 + cljs.core.count(self__.__extmap));
}));

(shadow.dom.Coordinate.prototype.cljs$core$IHash$_hash$arity$1 = (function (this__5465__auto__){
var self__ = this;
var this__5465__auto____$1 = this;
var h__5272__auto__ = self__.__hash;
if((!((h__5272__auto__ == null)))){
return h__5272__auto__;
} else {
var h__5272__auto____$1 = (function (coll__5466__auto__){
return (145542109 ^ cljs.core.hash_unordered_coll(coll__5466__auto__));
})(this__5465__auto____$1);
(self__.__hash = h__5272__auto____$1);

return h__5272__auto____$1;
}
}));

(shadow.dom.Coordinate.prototype.cljs$core$IEquiv$_equiv$arity$2 = (function (this47613,other47614){
var self__ = this;
var this47613__$1 = this;
return (((!((other47614 == null)))) && ((((this47613__$1.constructor === other47614.constructor)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this47613__$1.x,other47614.x)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this47613__$1.y,other47614.y)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this47613__$1.__extmap,other47614.__extmap)))))))));
}));

(shadow.dom.Coordinate.prototype.cljs$core$IMap$_dissoc$arity$2 = (function (this__5479__auto__,k__5480__auto__){
var self__ = this;
var this__5479__auto____$1 = this;
if(cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"y","y",-1757859776),null,new cljs.core.Keyword(null,"x","x",2099068185),null], null), null),k__5480__auto__)){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core._with_meta(cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,this__5479__auto____$1),self__.__meta),k__5480__auto__);
} else {
return (new shadow.dom.Coordinate(self__.x,self__.y,self__.__meta,cljs.core.not_empty(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(self__.__extmap,k__5480__auto__)),null));
}
}));

(shadow.dom.Coordinate.prototype.cljs$core$IAssociative$_contains_key_QMARK_$arity$2 = (function (this__5476__auto__,k47612){
var self__ = this;
var this__5476__auto____$1 = this;
var G__47643 = k47612;
var G__47643__$1 = (((G__47643 instanceof cljs.core.Keyword))?G__47643.fqn:null);
switch (G__47643__$1) {
case "x":
case "y":
return true;

break;
default:
return cljs.core.contains_QMARK_(self__.__extmap,k47612);

}
}));

(shadow.dom.Coordinate.prototype.cljs$core$IAssociative$_assoc$arity$3 = (function (this__5477__auto__,k__5478__auto__,G__47611){
var self__ = this;
var this__5477__auto____$1 = this;
var pred__47644 = cljs.core.keyword_identical_QMARK_;
var expr__47645 = k__5478__auto__;
if(cljs.core.truth_((pred__47644.cljs$core$IFn$_invoke$arity$2 ? pred__47644.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"x","x",2099068185),expr__47645) : pred__47644.call(null,new cljs.core.Keyword(null,"x","x",2099068185),expr__47645)))){
return (new shadow.dom.Coordinate(G__47611,self__.y,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__47644.cljs$core$IFn$_invoke$arity$2 ? pred__47644.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"y","y",-1757859776),expr__47645) : pred__47644.call(null,new cljs.core.Keyword(null,"y","y",-1757859776),expr__47645)))){
return (new shadow.dom.Coordinate(self__.x,G__47611,self__.__meta,self__.__extmap,null));
} else {
return (new shadow.dom.Coordinate(self__.x,self__.y,self__.__meta,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k__5478__auto__,G__47611),null));
}
}
}));

(shadow.dom.Coordinate.prototype.cljs$core$ISeqable$_seq$arity$1 = (function (this__5482__auto__){
var self__ = this;
var this__5482__auto____$1 = this;
return cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.MapEntry(new cljs.core.Keyword(null,"x","x",2099068185),self__.x,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"y","y",-1757859776),self__.y,null))], null),self__.__extmap));
}));

(shadow.dom.Coordinate.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (this__5468__auto__,G__47611){
var self__ = this;
var this__5468__auto____$1 = this;
return (new shadow.dom.Coordinate(self__.x,self__.y,G__47611,self__.__extmap,self__.__hash));
}));

(shadow.dom.Coordinate.prototype.cljs$core$ICollection$_conj$arity$2 = (function (this__5474__auto__,entry__5475__auto__){
var self__ = this;
var this__5474__auto____$1 = this;
if(cljs.core.vector_QMARK_(entry__5475__auto__)){
return this__5474__auto____$1.cljs$core$IAssociative$_assoc$arity$3(null,cljs.core._nth(entry__5475__auto__,(0)),cljs.core._nth(entry__5475__auto__,(1)));
} else {
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(cljs.core._conj,this__5474__auto____$1,entry__5475__auto__);
}
}));

(shadow.dom.Coordinate.getBasis = (function (){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"x","x",-555367584,null),new cljs.core.Symbol(null,"y","y",-117328249,null)], null);
}));

(shadow.dom.Coordinate.cljs$lang$type = true);

(shadow.dom.Coordinate.cljs$lang$ctorPrSeq = (function (this__5515__auto__){
return (new cljs.core.List(null,"shadow.dom/Coordinate",null,(1),null));
}));

(shadow.dom.Coordinate.cljs$lang$ctorPrWriter = (function (this__5515__auto__,writer__5516__auto__){
return cljs.core._write(writer__5516__auto__,"shadow.dom/Coordinate");
}));

/**
 * Positional factory function for shadow.dom/Coordinate.
 */
shadow.dom.__GT_Coordinate = (function shadow$dom$__GT_Coordinate(x,y){
return (new shadow.dom.Coordinate(x,y,null,null,null));
});

/**
 * Factory function for shadow.dom/Coordinate, taking a map of keywords to field values.
 */
shadow.dom.map__GT_Coordinate = (function shadow$dom$map__GT_Coordinate(G__47615){
var extmap__5511__auto__ = (function (){var G__47670 = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$variadic(G__47615,new cljs.core.Keyword(null,"x","x",2099068185),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"y","y",-1757859776)], 0));
if(cljs.core.record_QMARK_(G__47615)){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,G__47670);
} else {
return G__47670;
}
})();
return (new shadow.dom.Coordinate(new cljs.core.Keyword(null,"x","x",2099068185).cljs$core$IFn$_invoke$arity$1(G__47615),new cljs.core.Keyword(null,"y","y",-1757859776).cljs$core$IFn$_invoke$arity$1(G__47615),null,cljs.core.not_empty(extmap__5511__auto__),null));
});

shadow.dom.get_position = (function shadow$dom$get_position(el){
var pos = goog.style.getPosition(shadow.dom.dom_node(el));
return shadow.dom.__GT_Coordinate(pos.x,pos.y);
});
shadow.dom.get_client_position = (function shadow$dom$get_client_position(el){
var pos = goog.style.getClientPosition(shadow.dom.dom_node(el));
return shadow.dom.__GT_Coordinate(pos.x,pos.y);
});
shadow.dom.get_page_offset = (function shadow$dom$get_page_offset(el){
var pos = goog.style.getPageOffset(shadow.dom.dom_node(el));
return shadow.dom.__GT_Coordinate(pos.x,pos.y);
});

/**
* @constructor
 * @implements {cljs.core.IRecord}
 * @implements {cljs.core.IKVReduce}
 * @implements {cljs.core.IEquiv}
 * @implements {cljs.core.IHash}
 * @implements {cljs.core.ICollection}
 * @implements {cljs.core.ICounted}
 * @implements {cljs.core.ISeqable}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.ICloneable}
 * @implements {cljs.core.IPrintWithWriter}
 * @implements {cljs.core.IIterable}
 * @implements {cljs.core.IWithMeta}
 * @implements {cljs.core.IAssociative}
 * @implements {cljs.core.IMap}
 * @implements {cljs.core.ILookup}
*/
shadow.dom.Size = (function (w,h,__meta,__extmap,__hash){
this.w = w;
this.h = h;
this.__meta = __meta;
this.__extmap = __extmap;
this.__hash = __hash;
this.cljs$lang$protocol_mask$partition0$ = 2230716170;
this.cljs$lang$protocol_mask$partition1$ = 139264;
});
(shadow.dom.Size.prototype.cljs$core$ILookup$_lookup$arity$2 = (function (this__5469__auto__,k__5470__auto__){
var self__ = this;
var this__5469__auto____$1 = this;
return this__5469__auto____$1.cljs$core$ILookup$_lookup$arity$3(null,k__5470__auto__,null);
}));

(shadow.dom.Size.prototype.cljs$core$ILookup$_lookup$arity$3 = (function (this__5471__auto__,k47679,else__5472__auto__){
var self__ = this;
var this__5471__auto____$1 = this;
var G__47686 = k47679;
var G__47686__$1 = (((G__47686 instanceof cljs.core.Keyword))?G__47686.fqn:null);
switch (G__47686__$1) {
case "w":
return self__.w;

break;
case "h":
return self__.h;

break;
default:
return cljs.core.get.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k47679,else__5472__auto__);

}
}));

(shadow.dom.Size.prototype.cljs$core$IKVReduce$_kv_reduce$arity$3 = (function (this__5489__auto__,f__5490__auto__,init__5491__auto__){
var self__ = this;
var this__5489__auto____$1 = this;
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (ret__5492__auto__,p__47696){
var vec__47697 = p__47696;
var k__5493__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47697,(0),null);
var v__5494__auto__ = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47697,(1),null);
return (f__5490__auto__.cljs$core$IFn$_invoke$arity$3 ? f__5490__auto__.cljs$core$IFn$_invoke$arity$3(ret__5492__auto__,k__5493__auto__,v__5494__auto__) : f__5490__auto__.call(null,ret__5492__auto__,k__5493__auto__,v__5494__auto__));
}),init__5491__auto__,this__5489__auto____$1);
}));

(shadow.dom.Size.prototype.cljs$core$IPrintWithWriter$_pr_writer$arity$3 = (function (this__5484__auto__,writer__5485__auto__,opts__5486__auto__){
var self__ = this;
var this__5484__auto____$1 = this;
var pr_pair__5487__auto__ = (function (keyval__5488__auto__){
return cljs.core.pr_sequential_writer(writer__5485__auto__,cljs.core.pr_writer,""," ","",opts__5486__auto__,keyval__5488__auto__);
});
return cljs.core.pr_sequential_writer(writer__5485__auto__,pr_pair__5487__auto__,"#shadow.dom.Size{",", ","}",opts__5486__auto__,cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"w","w",354169001),self__.w],null)),(new cljs.core.PersistentVector(null,2,(5),cljs.core.PersistentVector.EMPTY_NODE,[new cljs.core.Keyword(null,"h","h",1109658740),self__.h],null))], null),self__.__extmap));
}));

(shadow.dom.Size.prototype.cljs$core$IIterable$_iterator$arity$1 = (function (G__47678){
var self__ = this;
var G__47678__$1 = this;
return (new cljs.core.RecordIter((0),G__47678__$1,2,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"w","w",354169001),new cljs.core.Keyword(null,"h","h",1109658740)], null),(cljs.core.truth_(self__.__extmap)?cljs.core._iterator(self__.__extmap):cljs.core.nil_iter())));
}));

(shadow.dom.Size.prototype.cljs$core$IMeta$_meta$arity$1 = (function (this__5467__auto__){
var self__ = this;
var this__5467__auto____$1 = this;
return self__.__meta;
}));

(shadow.dom.Size.prototype.cljs$core$ICloneable$_clone$arity$1 = (function (this__5464__auto__){
var self__ = this;
var this__5464__auto____$1 = this;
return (new shadow.dom.Size(self__.w,self__.h,self__.__meta,self__.__extmap,self__.__hash));
}));

(shadow.dom.Size.prototype.cljs$core$ICounted$_count$arity$1 = (function (this__5473__auto__){
var self__ = this;
var this__5473__auto____$1 = this;
return (2 + cljs.core.count(self__.__extmap));
}));

(shadow.dom.Size.prototype.cljs$core$IHash$_hash$arity$1 = (function (this__5465__auto__){
var self__ = this;
var this__5465__auto____$1 = this;
var h__5272__auto__ = self__.__hash;
if((!((h__5272__auto__ == null)))){
return h__5272__auto__;
} else {
var h__5272__auto____$1 = (function (coll__5466__auto__){
return (-1228019642 ^ cljs.core.hash_unordered_coll(coll__5466__auto__));
})(this__5465__auto____$1);
(self__.__hash = h__5272__auto____$1);

return h__5272__auto____$1;
}
}));

(shadow.dom.Size.prototype.cljs$core$IEquiv$_equiv$arity$2 = (function (this47680,other47681){
var self__ = this;
var this47680__$1 = this;
return (((!((other47681 == null)))) && ((((this47680__$1.constructor === other47681.constructor)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this47680__$1.w,other47681.w)) && (((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this47680__$1.h,other47681.h)) && (cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(this47680__$1.__extmap,other47681.__extmap)))))))));
}));

(shadow.dom.Size.prototype.cljs$core$IMap$_dissoc$arity$2 = (function (this__5479__auto__,k__5480__auto__){
var self__ = this;
var this__5479__auto____$1 = this;
if(cljs.core.contains_QMARK_(new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"w","w",354169001),null,new cljs.core.Keyword(null,"h","h",1109658740),null], null), null),k__5480__auto__)){
return cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(cljs.core._with_meta(cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,this__5479__auto____$1),self__.__meta),k__5480__auto__);
} else {
return (new shadow.dom.Size(self__.w,self__.h,self__.__meta,cljs.core.not_empty(cljs.core.dissoc.cljs$core$IFn$_invoke$arity$2(self__.__extmap,k__5480__auto__)),null));
}
}));

(shadow.dom.Size.prototype.cljs$core$IAssociative$_contains_key_QMARK_$arity$2 = (function (this__5476__auto__,k47679){
var self__ = this;
var this__5476__auto____$1 = this;
var G__47712 = k47679;
var G__47712__$1 = (((G__47712 instanceof cljs.core.Keyword))?G__47712.fqn:null);
switch (G__47712__$1) {
case "w":
case "h":
return true;

break;
default:
return cljs.core.contains_QMARK_(self__.__extmap,k47679);

}
}));

(shadow.dom.Size.prototype.cljs$core$IAssociative$_assoc$arity$3 = (function (this__5477__auto__,k__5478__auto__,G__47678){
var self__ = this;
var this__5477__auto____$1 = this;
var pred__47713 = cljs.core.keyword_identical_QMARK_;
var expr__47714 = k__5478__auto__;
if(cljs.core.truth_((pred__47713.cljs$core$IFn$_invoke$arity$2 ? pred__47713.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"w","w",354169001),expr__47714) : pred__47713.call(null,new cljs.core.Keyword(null,"w","w",354169001),expr__47714)))){
return (new shadow.dom.Size(G__47678,self__.h,self__.__meta,self__.__extmap,null));
} else {
if(cljs.core.truth_((pred__47713.cljs$core$IFn$_invoke$arity$2 ? pred__47713.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"h","h",1109658740),expr__47714) : pred__47713.call(null,new cljs.core.Keyword(null,"h","h",1109658740),expr__47714)))){
return (new shadow.dom.Size(self__.w,G__47678,self__.__meta,self__.__extmap,null));
} else {
return (new shadow.dom.Size(self__.w,self__.h,self__.__meta,cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(self__.__extmap,k__5478__auto__,G__47678),null));
}
}
}));

(shadow.dom.Size.prototype.cljs$core$ISeqable$_seq$arity$1 = (function (this__5482__auto__){
var self__ = this;
var this__5482__auto____$1 = this;
return cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [(new cljs.core.MapEntry(new cljs.core.Keyword(null,"w","w",354169001),self__.w,null)),(new cljs.core.MapEntry(new cljs.core.Keyword(null,"h","h",1109658740),self__.h,null))], null),self__.__extmap));
}));

(shadow.dom.Size.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (this__5468__auto__,G__47678){
var self__ = this;
var this__5468__auto____$1 = this;
return (new shadow.dom.Size(self__.w,self__.h,G__47678,self__.__extmap,self__.__hash));
}));

(shadow.dom.Size.prototype.cljs$core$ICollection$_conj$arity$2 = (function (this__5474__auto__,entry__5475__auto__){
var self__ = this;
var this__5474__auto____$1 = this;
if(cljs.core.vector_QMARK_(entry__5475__auto__)){
return this__5474__auto____$1.cljs$core$IAssociative$_assoc$arity$3(null,cljs.core._nth(entry__5475__auto__,(0)),cljs.core._nth(entry__5475__auto__,(1)));
} else {
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$3(cljs.core._conj,this__5474__auto____$1,entry__5475__auto__);
}
}));

(shadow.dom.Size.getBasis = (function (){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"w","w",1994700528,null),new cljs.core.Symbol(null,"h","h",-1544777029,null)], null);
}));

(shadow.dom.Size.cljs$lang$type = true);

(shadow.dom.Size.cljs$lang$ctorPrSeq = (function (this__5515__auto__){
return (new cljs.core.List(null,"shadow.dom/Size",null,(1),null));
}));

(shadow.dom.Size.cljs$lang$ctorPrWriter = (function (this__5515__auto__,writer__5516__auto__){
return cljs.core._write(writer__5516__auto__,"shadow.dom/Size");
}));

/**
 * Positional factory function for shadow.dom/Size.
 */
shadow.dom.__GT_Size = (function shadow$dom$__GT_Size(w,h){
return (new shadow.dom.Size(w,h,null,null,null));
});

/**
 * Factory function for shadow.dom/Size, taking a map of keywords to field values.
 */
shadow.dom.map__GT_Size = (function shadow$dom$map__GT_Size(G__47683){
var extmap__5511__auto__ = (function (){var G__47726 = cljs.core.dissoc.cljs$core$IFn$_invoke$arity$variadic(G__47683,new cljs.core.Keyword(null,"w","w",354169001),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.Keyword(null,"h","h",1109658740)], 0));
if(cljs.core.record_QMARK_(G__47683)){
return cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,G__47726);
} else {
return G__47726;
}
})();
return (new shadow.dom.Size(new cljs.core.Keyword(null,"w","w",354169001).cljs$core$IFn$_invoke$arity$1(G__47683),new cljs.core.Keyword(null,"h","h",1109658740).cljs$core$IFn$_invoke$arity$1(G__47683),null,cljs.core.not_empty(extmap__5511__auto__),null));
});

shadow.dom.size__GT_clj = (function shadow$dom$size__GT_clj(size){
return (new shadow.dom.Size(size.width,size.height,null,null,null));
});
shadow.dom.get_size = (function shadow$dom$get_size(el){
return shadow.dom.size__GT_clj(goog.style.getSize(shadow.dom.dom_node(el)));
});
shadow.dom.get_height = (function shadow$dom$get_height(el){
return shadow.dom.get_size(el).h;
});
shadow.dom.get_viewport_size = (function shadow$dom$get_viewport_size(){
return shadow.dom.size__GT_clj(goog.dom.getViewportSize());
});
shadow.dom.first_child = (function shadow$dom$first_child(el){
return (shadow.dom.dom_node(el).children[(0)]);
});
shadow.dom.select_option_values = (function shadow$dom$select_option_values(el){
var native$ = shadow.dom.dom_node(el);
var opts = (native$["options"]);
var a__5759__auto__ = opts;
var l__5760__auto__ = a__5759__auto__.length;
var i = (0);
var ret = cljs.core.PersistentVector.EMPTY;
while(true){
if((i < l__5760__auto__)){
var G__48690 = (i + (1));
var G__48691 = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(ret,(opts[i]["value"]));
i = G__48690;
ret = G__48691;
continue;
} else {
return ret;
}
break;
}
});
shadow.dom.build_url = (function shadow$dom$build_url(path,query_params){
if(cljs.core.empty_QMARK_(query_params)){
return path;
} else {
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(path)+"?"+cljs.core.str.cljs$core$IFn$_invoke$arity$1(clojure.string.join.cljs$core$IFn$_invoke$arity$2("&",cljs.core.map.cljs$core$IFn$_invoke$arity$2((function (p__47751){
var vec__47752 = p__47751;
var k = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47752,(0),null);
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47752,(1),null);
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(cljs.core.name(k))+"="+cljs.core.str.cljs$core$IFn$_invoke$arity$1(encodeURIComponent((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(v)))));
}),query_params))));
}
});
shadow.dom.redirect = (function shadow$dom$redirect(var_args){
var G__47761 = arguments.length;
switch (G__47761) {
case 1:
return shadow.dom.redirect.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return shadow.dom.redirect.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(shadow.dom.redirect.cljs$core$IFn$_invoke$arity$1 = (function (path){
return shadow.dom.redirect.cljs$core$IFn$_invoke$arity$2(path,cljs.core.PersistentArrayMap.EMPTY);
}));

(shadow.dom.redirect.cljs$core$IFn$_invoke$arity$2 = (function (path,query_params){
return (document["location"]["href"] = shadow.dom.build_url(path,query_params));
}));

(shadow.dom.redirect.cljs$lang$maxFixedArity = 2);

shadow.dom.reload_BANG_ = (function shadow$dom$reload_BANG_(){
return (document.location.href = document.location.href);
});
shadow.dom.tag_name = (function shadow$dom$tag_name(el){
var dom = shadow.dom.dom_node(el);
return dom.tagName;
});
shadow.dom.insert_after = (function shadow$dom$insert_after(ref,new$){
var new_node = shadow.dom.dom_node(new$);
goog.dom.insertSiblingAfter(new_node,shadow.dom.dom_node(ref));

return new_node;
});
shadow.dom.insert_before = (function shadow$dom$insert_before(ref,new$){
var new_node = shadow.dom.dom_node(new$);
goog.dom.insertSiblingBefore(new_node,shadow.dom.dom_node(ref));

return new_node;
});
shadow.dom.insert_first = (function shadow$dom$insert_first(ref,new$){
var temp__5823__auto__ = shadow.dom.dom_node(ref).firstChild;
if(cljs.core.truth_(temp__5823__auto__)){
var child = temp__5823__auto__;
return shadow.dom.insert_before(child,new$);
} else {
return shadow.dom.append.cljs$core$IFn$_invoke$arity$2(ref,new$);
}
});
shadow.dom.index_of = (function shadow$dom$index_of(el){
var el__$1 = shadow.dom.dom_node(el);
var i = (0);
while(true){
var ps = el__$1.previousSibling;
if((ps == null)){
return i;
} else {
var G__48698 = ps;
var G__48699 = (i + (1));
el__$1 = G__48698;
i = G__48699;
continue;
}
break;
}
});
shadow.dom.get_parent = (function shadow$dom$get_parent(el){
return goog.dom.getParentElement(shadow.dom.dom_node(el));
});
shadow.dom.parents = (function shadow$dom$parents(el){
var parent = shadow.dom.get_parent(el);
if(cljs.core.truth_(parent)){
return cljs.core.cons(parent,(new cljs.core.LazySeq(null,(function (){
return (shadow.dom.parents.cljs$core$IFn$_invoke$arity$1 ? shadow.dom.parents.cljs$core$IFn$_invoke$arity$1(parent) : shadow.dom.parents.call(null,parent));
}),null,null)));
} else {
return null;
}
});
shadow.dom.matches = (function shadow$dom$matches(el,sel){
return shadow.dom.dom_node(el).matches(sel);
});
shadow.dom.get_next_sibling = (function shadow$dom$get_next_sibling(el){
return goog.dom.getNextElementSibling(shadow.dom.dom_node(el));
});
shadow.dom.get_previous_sibling = (function shadow$dom$get_previous_sibling(el){
return goog.dom.getPreviousElementSibling(shadow.dom.dom_node(el));
});
shadow.dom.xmlns = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.PersistentArrayMap(null, 2, ["svg","http://www.w3.org/2000/svg","xlink","http://www.w3.org/1999/xlink"], null));
shadow.dom.create_svg_node = (function shadow$dom$create_svg_node(tag_def,props){
var vec__47797 = shadow.dom.parse_tag(tag_def);
var tag_name = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47797,(0),null);
var tag_id = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47797,(1),null);
var tag_classes = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47797,(2),null);
var el = document.createElementNS("http://www.w3.org/2000/svg",tag_name);
if(cljs.core.truth_(tag_id)){
el.setAttribute("id",tag_id);
} else {
}

if(cljs.core.truth_(tag_classes)){
el.setAttribute("class",shadow.dom.merge_class_string(new cljs.core.Keyword(null,"class","class",-2030961996).cljs$core$IFn$_invoke$arity$1(props),tag_classes));
} else {
}

var seq__47806_48704 = cljs.core.seq(props);
var chunk__47807_48705 = null;
var count__47808_48706 = (0);
var i__47809_48707 = (0);
while(true){
if((i__47809_48707 < count__47808_48706)){
var vec__47818_48708 = chunk__47807_48705.cljs$core$IIndexed$_nth$arity$2(null,i__47809_48707);
var k_48709 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47818_48708,(0),null);
var v_48710 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47818_48708,(1),null);
el.setAttributeNS((function (){var temp__5825__auto__ = cljs.core.namespace(k_48709);
if(cljs.core.truth_(temp__5825__auto__)){
var ns = temp__5825__auto__;
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(shadow.dom.xmlns),ns);
} else {
return null;
}
})(),cljs.core.name(k_48709),v_48710);


var G__48713 = seq__47806_48704;
var G__48714 = chunk__47807_48705;
var G__48715 = count__47808_48706;
var G__48716 = (i__47809_48707 + (1));
seq__47806_48704 = G__48713;
chunk__47807_48705 = G__48714;
count__47808_48706 = G__48715;
i__47809_48707 = G__48716;
continue;
} else {
var temp__5825__auto___48717 = cljs.core.seq(seq__47806_48704);
if(temp__5825__auto___48717){
var seq__47806_48718__$1 = temp__5825__auto___48717;
if(cljs.core.chunked_seq_QMARK_(seq__47806_48718__$1)){
var c__5694__auto___48719 = cljs.core.chunk_first(seq__47806_48718__$1);
var G__48720 = cljs.core.chunk_rest(seq__47806_48718__$1);
var G__48721 = c__5694__auto___48719;
var G__48722 = cljs.core.count(c__5694__auto___48719);
var G__48723 = (0);
seq__47806_48704 = G__48720;
chunk__47807_48705 = G__48721;
count__47808_48706 = G__48722;
i__47809_48707 = G__48723;
continue;
} else {
var vec__47836_48724 = cljs.core.first(seq__47806_48718__$1);
var k_48725 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47836_48724,(0),null);
var v_48726 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47836_48724,(1),null);
el.setAttributeNS((function (){var temp__5825__auto____$1 = cljs.core.namespace(k_48725);
if(cljs.core.truth_(temp__5825__auto____$1)){
var ns = temp__5825__auto____$1;
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(shadow.dom.xmlns),ns);
} else {
return null;
}
})(),cljs.core.name(k_48725),v_48726);


var G__48727 = cljs.core.next(seq__47806_48718__$1);
var G__48728 = null;
var G__48729 = (0);
var G__48730 = (0);
seq__47806_48704 = G__48727;
chunk__47807_48705 = G__48728;
count__47808_48706 = G__48729;
i__47809_48707 = G__48730;
continue;
}
} else {
}
}
break;
}

return el;
});
shadow.dom.svg_node = (function shadow$dom$svg_node(el){
if((el == null)){
return null;
} else {
if((((!((el == null))))?((((false) || ((cljs.core.PROTOCOL_SENTINEL === el.shadow$dom$SVGElement$))))?true:false):false)){
return el.shadow$dom$SVGElement$_to_svg$arity$1(null);
} else {
return el;

}
}
});
shadow.dom.make_svg_node = (function shadow$dom$make_svg_node(structure){
var vec__47850 = shadow.dom.destructure_node(shadow.dom.create_svg_node,structure);
var node = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47850,(0),null);
var node_children = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__47850,(1),null);
var seq__47854_48732 = cljs.core.seq(node_children);
var chunk__47856_48733 = null;
var count__47857_48734 = (0);
var i__47858_48735 = (0);
while(true){
if((i__47858_48735 < count__47857_48734)){
var child_struct_48736 = chunk__47856_48733.cljs$core$IIndexed$_nth$arity$2(null,i__47858_48735);
if((!((child_struct_48736 == null)))){
if(typeof child_struct_48736 === 'string'){
var text_48737 = (node["textContent"]);
(node["textContent"] = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(text_48737)+cljs.core.str.cljs$core$IFn$_invoke$arity$1(child_struct_48736)));
} else {
var children_48738 = shadow.dom.svg_node(child_struct_48736);
if(cljs.core.seq_QMARK_(children_48738)){
var seq__47894_48739 = cljs.core.seq(children_48738);
var chunk__47896_48740 = null;
var count__47897_48741 = (0);
var i__47898_48742 = (0);
while(true){
if((i__47898_48742 < count__47897_48741)){
var child_48743 = chunk__47896_48740.cljs$core$IIndexed$_nth$arity$2(null,i__47898_48742);
if(cljs.core.truth_(child_48743)){
node.appendChild(child_48743);


var G__48744 = seq__47894_48739;
var G__48745 = chunk__47896_48740;
var G__48746 = count__47897_48741;
var G__48747 = (i__47898_48742 + (1));
seq__47894_48739 = G__48744;
chunk__47896_48740 = G__48745;
count__47897_48741 = G__48746;
i__47898_48742 = G__48747;
continue;
} else {
var G__48748 = seq__47894_48739;
var G__48749 = chunk__47896_48740;
var G__48750 = count__47897_48741;
var G__48751 = (i__47898_48742 + (1));
seq__47894_48739 = G__48748;
chunk__47896_48740 = G__48749;
count__47897_48741 = G__48750;
i__47898_48742 = G__48751;
continue;
}
} else {
var temp__5825__auto___48752 = cljs.core.seq(seq__47894_48739);
if(temp__5825__auto___48752){
var seq__47894_48754__$1 = temp__5825__auto___48752;
if(cljs.core.chunked_seq_QMARK_(seq__47894_48754__$1)){
var c__5694__auto___48757 = cljs.core.chunk_first(seq__47894_48754__$1);
var G__48758 = cljs.core.chunk_rest(seq__47894_48754__$1);
var G__48759 = c__5694__auto___48757;
var G__48760 = cljs.core.count(c__5694__auto___48757);
var G__48761 = (0);
seq__47894_48739 = G__48758;
chunk__47896_48740 = G__48759;
count__47897_48741 = G__48760;
i__47898_48742 = G__48761;
continue;
} else {
var child_48762 = cljs.core.first(seq__47894_48754__$1);
if(cljs.core.truth_(child_48762)){
node.appendChild(child_48762);


var G__48763 = cljs.core.next(seq__47894_48754__$1);
var G__48764 = null;
var G__48765 = (0);
var G__48766 = (0);
seq__47894_48739 = G__48763;
chunk__47896_48740 = G__48764;
count__47897_48741 = G__48765;
i__47898_48742 = G__48766;
continue;
} else {
var G__48767 = cljs.core.next(seq__47894_48754__$1);
var G__48768 = null;
var G__48769 = (0);
var G__48770 = (0);
seq__47894_48739 = G__48767;
chunk__47896_48740 = G__48768;
count__47897_48741 = G__48769;
i__47898_48742 = G__48770;
continue;
}
}
} else {
}
}
break;
}
} else {
node.appendChild(children_48738);
}
}


var G__48771 = seq__47854_48732;
var G__48772 = chunk__47856_48733;
var G__48773 = count__47857_48734;
var G__48774 = (i__47858_48735 + (1));
seq__47854_48732 = G__48771;
chunk__47856_48733 = G__48772;
count__47857_48734 = G__48773;
i__47858_48735 = G__48774;
continue;
} else {
var G__48775 = seq__47854_48732;
var G__48776 = chunk__47856_48733;
var G__48777 = count__47857_48734;
var G__48778 = (i__47858_48735 + (1));
seq__47854_48732 = G__48775;
chunk__47856_48733 = G__48776;
count__47857_48734 = G__48777;
i__47858_48735 = G__48778;
continue;
}
} else {
var temp__5825__auto___48780 = cljs.core.seq(seq__47854_48732);
if(temp__5825__auto___48780){
var seq__47854_48781__$1 = temp__5825__auto___48780;
if(cljs.core.chunked_seq_QMARK_(seq__47854_48781__$1)){
var c__5694__auto___48782 = cljs.core.chunk_first(seq__47854_48781__$1);
var G__48783 = cljs.core.chunk_rest(seq__47854_48781__$1);
var G__48784 = c__5694__auto___48782;
var G__48785 = cljs.core.count(c__5694__auto___48782);
var G__48786 = (0);
seq__47854_48732 = G__48783;
chunk__47856_48733 = G__48784;
count__47857_48734 = G__48785;
i__47858_48735 = G__48786;
continue;
} else {
var child_struct_48787 = cljs.core.first(seq__47854_48781__$1);
if((!((child_struct_48787 == null)))){
if(typeof child_struct_48787 === 'string'){
var text_48788 = (node["textContent"]);
(node["textContent"] = (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(text_48788)+cljs.core.str.cljs$core$IFn$_invoke$arity$1(child_struct_48787)));
} else {
var children_48789 = shadow.dom.svg_node(child_struct_48787);
if(cljs.core.seq_QMARK_(children_48789)){
var seq__47919_48790 = cljs.core.seq(children_48789);
var chunk__47921_48791 = null;
var count__47922_48792 = (0);
var i__47923_48793 = (0);
while(true){
if((i__47923_48793 < count__47922_48792)){
var child_48794 = chunk__47921_48791.cljs$core$IIndexed$_nth$arity$2(null,i__47923_48793);
if(cljs.core.truth_(child_48794)){
node.appendChild(child_48794);


var G__48795 = seq__47919_48790;
var G__48796 = chunk__47921_48791;
var G__48798 = count__47922_48792;
var G__48799 = (i__47923_48793 + (1));
seq__47919_48790 = G__48795;
chunk__47921_48791 = G__48796;
count__47922_48792 = G__48798;
i__47923_48793 = G__48799;
continue;
} else {
var G__48801 = seq__47919_48790;
var G__48802 = chunk__47921_48791;
var G__48803 = count__47922_48792;
var G__48804 = (i__47923_48793 + (1));
seq__47919_48790 = G__48801;
chunk__47921_48791 = G__48802;
count__47922_48792 = G__48803;
i__47923_48793 = G__48804;
continue;
}
} else {
var temp__5825__auto___48805__$1 = cljs.core.seq(seq__47919_48790);
if(temp__5825__auto___48805__$1){
var seq__47919_48806__$1 = temp__5825__auto___48805__$1;
if(cljs.core.chunked_seq_QMARK_(seq__47919_48806__$1)){
var c__5694__auto___48807 = cljs.core.chunk_first(seq__47919_48806__$1);
var G__48808 = cljs.core.chunk_rest(seq__47919_48806__$1);
var G__48809 = c__5694__auto___48807;
var G__48810 = cljs.core.count(c__5694__auto___48807);
var G__48811 = (0);
seq__47919_48790 = G__48808;
chunk__47921_48791 = G__48809;
count__47922_48792 = G__48810;
i__47923_48793 = G__48811;
continue;
} else {
var child_48812 = cljs.core.first(seq__47919_48806__$1);
if(cljs.core.truth_(child_48812)){
node.appendChild(child_48812);


var G__48814 = cljs.core.next(seq__47919_48806__$1);
var G__48815 = null;
var G__48816 = (0);
var G__48817 = (0);
seq__47919_48790 = G__48814;
chunk__47921_48791 = G__48815;
count__47922_48792 = G__48816;
i__47923_48793 = G__48817;
continue;
} else {
var G__48818 = cljs.core.next(seq__47919_48806__$1);
var G__48819 = null;
var G__48820 = (0);
var G__48821 = (0);
seq__47919_48790 = G__48818;
chunk__47921_48791 = G__48819;
count__47922_48792 = G__48820;
i__47923_48793 = G__48821;
continue;
}
}
} else {
}
}
break;
}
} else {
node.appendChild(children_48789);
}
}


var G__48822 = cljs.core.next(seq__47854_48781__$1);
var G__48823 = null;
var G__48824 = (0);
var G__48825 = (0);
seq__47854_48732 = G__48822;
chunk__47856_48733 = G__48823;
count__47857_48734 = G__48824;
i__47858_48735 = G__48825;
continue;
} else {
var G__48826 = cljs.core.next(seq__47854_48781__$1);
var G__48827 = null;
var G__48828 = (0);
var G__48829 = (0);
seq__47854_48732 = G__48826;
chunk__47856_48733 = G__48827;
count__47857_48734 = G__48828;
i__47858_48735 = G__48829;
continue;
}
}
} else {
}
}
break;
}

return node;
});
(shadow.dom.SVGElement["string"] = true);

(shadow.dom._to_svg["string"] = (function (this$){
if((this$ instanceof cljs.core.Keyword)){
return shadow.dom.make_svg_node(new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [this$], null));
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("strings cannot be in svgs",new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"this","this",-611633625),this$], null));
}
}));

(cljs.core.PersistentVector.prototype.shadow$dom$SVGElement$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.PersistentVector.prototype.shadow$dom$SVGElement$_to_svg$arity$1 = (function (this$){
var this$__$1 = this;
return shadow.dom.make_svg_node(this$__$1);
}));

(cljs.core.LazySeq.prototype.shadow$dom$SVGElement$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.LazySeq.prototype.shadow$dom$SVGElement$_to_svg$arity$1 = (function (this$){
var this$__$1 = this;
return cljs.core.map.cljs$core$IFn$_invoke$arity$2(shadow.dom._to_svg,this$__$1);
}));

(shadow.dom.SVGElement["null"] = true);

(shadow.dom._to_svg["null"] = (function (_){
return null;
}));
shadow.dom.svg = (function shadow$dom$svg(var_args){
var args__5903__auto__ = [];
var len__5897__auto___48835 = arguments.length;
var i__5898__auto___48836 = (0);
while(true){
if((i__5898__auto___48836 < len__5897__auto___48835)){
args__5903__auto__.push((arguments[i__5898__auto___48836]));

var G__48838 = (i__5898__auto___48836 + (1));
i__5898__auto___48836 = G__48838;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return shadow.dom.svg.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(shadow.dom.svg.cljs$core$IFn$_invoke$arity$variadic = (function (attrs,children){
return shadow.dom._to_svg(cljs.core.vec(cljs.core.concat.cljs$core$IFn$_invoke$arity$2(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"svg","svg",856789142),attrs], null),children)));
}));

(shadow.dom.svg.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(shadow.dom.svg.cljs$lang$applyTo = (function (seq48089){
var G__48090 = cljs.core.first(seq48089);
var seq48089__$1 = cljs.core.next(seq48089);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__48090,seq48089__$1);
}));


//# sourceMappingURL=shadow.dom.js.map
