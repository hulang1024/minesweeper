goog.provide('cljs.core.async');
goog.scope(function(){
  cljs.core.async.goog$module$goog$array = goog.module.get('goog.array');
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Handler}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async50863 = (function (f,blockable,meta50864){
this.f = f;
this.blockable = blockable;
this.meta50864 = meta50864;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async50863.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_50865,meta50864__$1){
var self__ = this;
var _50865__$1 = this;
return (new cljs.core.async.t_cljs$core$async50863(self__.f,self__.blockable,meta50864__$1));
}));

(cljs.core.async.t_cljs$core$async50863.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_50865){
var self__ = this;
var _50865__$1 = this;
return self__.meta50864;
}));

(cljs.core.async.t_cljs$core$async50863.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async50863.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async50863.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.blockable;
}));

(cljs.core.async.t_cljs$core$async50863.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.f;
}));

(cljs.core.async.t_cljs$core$async50863.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"blockable","blockable",-28395259,null),new cljs.core.Symbol(null,"meta50864","meta50864",1732241953,null)], null);
}));

(cljs.core.async.t_cljs$core$async50863.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async50863.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async50863");

(cljs.core.async.t_cljs$core$async50863.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"cljs.core.async/t_cljs$core$async50863");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async50863.
 */
cljs.core.async.__GT_t_cljs$core$async50863 = (function cljs$core$async$__GT_t_cljs$core$async50863(f,blockable,meta50864){
return (new cljs.core.async.t_cljs$core$async50863(f,blockable,meta50864));
});


cljs.core.async.fn_handler = (function cljs$core$async$fn_handler(var_args){
var G__50862 = arguments.length;
switch (G__50862) {
case 1:
return cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1 = (function (f){
return cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2(f,true);
}));

(cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2 = (function (f,blockable){
return (new cljs.core.async.t_cljs$core$async50863(f,blockable,cljs.core.PersistentArrayMap.EMPTY));
}));

(cljs.core.async.fn_handler.cljs$lang$maxFixedArity = 2);

/**
 * Returns a fixed buffer of size n. When full, puts will block/park.
 */
cljs.core.async.buffer = (function cljs$core$async$buffer(n){
return cljs.core.async.impl.buffers.fixed_buffer(n);
});
/**
 * Returns a buffer of size n. When full, puts will complete but
 *   val will be dropped (no transfer).
 */
cljs.core.async.dropping_buffer = (function cljs$core$async$dropping_buffer(n){
return cljs.core.async.impl.buffers.dropping_buffer(n);
});
/**
 * Returns a buffer of size n. When full, puts will complete, and be
 *   buffered, but oldest elements in buffer will be dropped (not
 *   transferred).
 */
cljs.core.async.sliding_buffer = (function cljs$core$async$sliding_buffer(n){
return cljs.core.async.impl.buffers.sliding_buffer(n);
});
/**
 * Returns true if a channel created with buff will never block. That is to say,
 * puts into this buffer will never cause the buffer to be full. 
 */
cljs.core.async.unblocking_buffer_QMARK_ = (function cljs$core$async$unblocking_buffer_QMARK_(buff){
if((!((buff == null)))){
if(((false) || ((cljs.core.PROTOCOL_SENTINEL === buff.cljs$core$async$impl$protocols$UnblockingBuffer$)))){
return true;
} else {
if((!buff.cljs$lang$protocol_mask$partition$)){
return cljs.core.native_satisfies_QMARK_(cljs.core.async.impl.protocols.UnblockingBuffer,buff);
} else {
return false;
}
}
} else {
return cljs.core.native_satisfies_QMARK_(cljs.core.async.impl.protocols.UnblockingBuffer,buff);
}
});
/**
 * Creates a channel with an optional buffer, an optional transducer (like (map f),
 *   (filter p) etc or a composition thereof), and an optional exception handler.
 *   If buf-or-n is a number, will create and use a fixed buffer of that size. If a
 *   transducer is supplied a buffer must be specified. ex-handler must be a
 *   fn of one argument - if an exception occurs during transformation it will be called
 *   with the thrown value as an argument, and any non-nil return value will be placed
 *   in the channel.
 */
cljs.core.async.chan = (function cljs$core$async$chan(var_args){
var G__50872 = arguments.length;
switch (G__50872) {
case 0:
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$0();

break;
case 1:
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$0 = (function (){
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(null);
}));

(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1 = (function (buf_or_n){
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3(buf_or_n,null,null);
}));

(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$2 = (function (buf_or_n,xform){
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3(buf_or_n,xform,null);
}));

(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3 = (function (buf_or_n,xform,ex_handler){
var buf_or_n__$1 = ((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(buf_or_n,(0)))?null:buf_or_n);
if(cljs.core.truth_(xform)){
if(cljs.core.truth_(buf_or_n__$1)){
} else {
throw (new Error((""+"Assert failed: "+"buffer must be supplied when transducer is"+"\n"+"buf-or-n")));
}
} else {
}

return cljs.core.async.impl.channels.chan.cljs$core$IFn$_invoke$arity$3(((typeof buf_or_n__$1 === 'number')?cljs.core.async.buffer(buf_or_n__$1):buf_or_n__$1),xform,ex_handler);
}));

(cljs.core.async.chan.cljs$lang$maxFixedArity = 3);

/**
 * Creates a promise channel with an optional transducer, and an optional
 *   exception-handler. A promise channel can take exactly one value that consumers
 *   will receive. Once full, puts complete but val is dropped (no transfer).
 *   Consumers will block until either a value is placed in the channel or the
 *   channel is closed, then return the value (or nil) forever. See chan for the
 *   semantics of xform and ex-handler.
 */
cljs.core.async.promise_chan = (function cljs$core$async$promise_chan(var_args){
var G__50874 = arguments.length;
switch (G__50874) {
case 0:
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$0();

break;
case 1:
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$0 = (function (){
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$1(null);
}));

(cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$1 = (function (xform){
return cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$2(xform,null);
}));

(cljs.core.async.promise_chan.cljs$core$IFn$_invoke$arity$2 = (function (xform,ex_handler){
return cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3(cljs.core.async.impl.buffers.promise_buffer(),xform,ex_handler);
}));

(cljs.core.async.promise_chan.cljs$lang$maxFixedArity = 2);

/**
 * Returns a channel that will close after msecs
 */
cljs.core.async.timeout = (function cljs$core$async$timeout(msecs){
return cljs.core.async.impl.timers.timeout(msecs);
});
/**
 * takes a val from port. Must be called inside a (go ...) block. Will
 *   return nil if closed. Will park if nothing is available.
 *   Returns true unless port is already closed
 */
cljs.core.async._LT__BANG_ = (function cljs$core$async$_LT__BANG_(port){
throw (new Error("<! used not in (go ...) block"));
});
/**
 * Asynchronously takes a val from port, passing to fn1. Will pass nil
 * if closed. If on-caller? (default true) is true, and value is
 * immediately available, will call fn1 on calling thread.
 * Returns nil.
 */
cljs.core.async.take_BANG_ = (function cljs$core$async$take_BANG_(var_args){
var G__50876 = arguments.length;
switch (G__50876) {
case 2:
return cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$2 = (function (port,fn1){
return cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$3(port,fn1,true);
}));

(cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$3 = (function (port,fn1,on_caller_QMARK_){
var ret = cljs.core.async.impl.protocols.take_BANG_(port,cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1(fn1));
if(cljs.core.truth_(ret)){
var val_52428 = cljs.core.deref(ret);
if(cljs.core.truth_(on_caller_QMARK_)){
(fn1.cljs$core$IFn$_invoke$arity$1 ? fn1.cljs$core$IFn$_invoke$arity$1(val_52428) : fn1.call(null,val_52428));
} else {
cljs.core.async.impl.dispatch.run((function (){
return (fn1.cljs$core$IFn$_invoke$arity$1 ? fn1.cljs$core$IFn$_invoke$arity$1(val_52428) : fn1.call(null,val_52428));
}));
}
} else {
}

return null;
}));

(cljs.core.async.take_BANG_.cljs$lang$maxFixedArity = 3);

cljs.core.async.nop = (function cljs$core$async$nop(_){
return null;
});
cljs.core.async.fhnop = cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1(cljs.core.async.nop);
/**
 * puts a val into port. nil values are not allowed. Must be called
 *   inside a (go ...) block. Will park if no buffer space is available.
 *   Returns true unless port is already closed.
 */
cljs.core.async._GT__BANG_ = (function cljs$core$async$_GT__BANG_(port,val){
throw (new Error(">! used not in (go ...) block"));
});
/**
 * Asynchronously puts a val into port, calling fn1 (if supplied) when
 * complete. nil values are not allowed. Will throw if closed. If
 * on-caller? (default true) is true, and the put is immediately
 * accepted, will call fn1 on calling thread.  Returns nil.
 */
cljs.core.async.put_BANG_ = (function cljs$core$async$put_BANG_(var_args){
var G__50883 = arguments.length;
switch (G__50883) {
case 2:
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 4:
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2 = (function (port,val){
var temp__5823__auto__ = cljs.core.async.impl.protocols.put_BANG_(port,val,cljs.core.async.fhnop);
if(cljs.core.truth_(temp__5823__auto__)){
var ret = temp__5823__auto__;
return cljs.core.deref(ret);
} else {
return true;
}
}));

(cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3 = (function (port,val,fn1){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$4(port,val,fn1,true);
}));

(cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$4 = (function (port,val,fn1,on_caller_QMARK_){
var temp__5823__auto__ = cljs.core.async.impl.protocols.put_BANG_(port,val,cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$1(fn1));
if(cljs.core.truth_(temp__5823__auto__)){
var retb = temp__5823__auto__;
var ret = cljs.core.deref(retb);
if(cljs.core.truth_(on_caller_QMARK_)){
(fn1.cljs$core$IFn$_invoke$arity$1 ? fn1.cljs$core$IFn$_invoke$arity$1(ret) : fn1.call(null,ret));
} else {
cljs.core.async.impl.dispatch.run((function (){
return (fn1.cljs$core$IFn$_invoke$arity$1 ? fn1.cljs$core$IFn$_invoke$arity$1(ret) : fn1.call(null,ret));
}));
}

return ret;
} else {
return true;
}
}));

(cljs.core.async.put_BANG_.cljs$lang$maxFixedArity = 4);

cljs.core.async.close_BANG_ = (function cljs$core$async$close_BANG_(port){
return cljs.core.async.impl.protocols.close_BANG_(port);
});
cljs.core.async.random_array = (function cljs$core$async$random_array(n){
var a = (new Array(n));
var n__5762__auto___52430 = n;
var x_52431 = (0);
while(true){
if((x_52431 < n__5762__auto___52430)){
(a[x_52431] = x_52431);

var G__52432 = (x_52431 + (1));
x_52431 = G__52432;
continue;
} else {
}
break;
}

cljs.core.async.goog$module$goog$array.shuffle(a);

return a;
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Handler}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async50886 = (function (flag,meta50887){
this.flag = flag;
this.meta50887 = meta50887;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async50886.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_50888,meta50887__$1){
var self__ = this;
var _50888__$1 = this;
return (new cljs.core.async.t_cljs$core$async50886(self__.flag,meta50887__$1));
}));

(cljs.core.async.t_cljs$core$async50886.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_50888){
var self__ = this;
var _50888__$1 = this;
return self__.meta50887;
}));

(cljs.core.async.t_cljs$core$async50886.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async50886.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.deref(self__.flag);
}));

(cljs.core.async.t_cljs$core$async50886.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async50886.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.reset_BANG_(self__.flag,null);

return true;
}));

(cljs.core.async.t_cljs$core$async50886.getBasis = (function (){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"flag","flag",-1565787888,null),new cljs.core.Symbol(null,"meta50887","meta50887",-391316792,null)], null);
}));

(cljs.core.async.t_cljs$core$async50886.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async50886.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async50886");

(cljs.core.async.t_cljs$core$async50886.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"cljs.core.async/t_cljs$core$async50886");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async50886.
 */
cljs.core.async.__GT_t_cljs$core$async50886 = (function cljs$core$async$__GT_t_cljs$core$async50886(flag,meta50887){
return (new cljs.core.async.t_cljs$core$async50886(flag,meta50887));
});


cljs.core.async.alt_flag = (function cljs$core$async$alt_flag(){
var flag = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(true);
return (new cljs.core.async.t_cljs$core$async50886(flag,cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Handler}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async50895 = (function (flag,cb,meta50896){
this.flag = flag;
this.cb = cb;
this.meta50896 = meta50896;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async50895.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_50897,meta50896__$1){
var self__ = this;
var _50897__$1 = this;
return (new cljs.core.async.t_cljs$core$async50895(self__.flag,self__.cb,meta50896__$1));
}));

(cljs.core.async.t_cljs$core$async50895.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_50897){
var self__ = this;
var _50897__$1 = this;
return self__.meta50896;
}));

(cljs.core.async.t_cljs$core$async50895.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async50895.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.active_QMARK_(self__.flag);
}));

(cljs.core.async.t_cljs$core$async50895.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async50895.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.async.impl.protocols.commit(self__.flag);

return self__.cb;
}));

(cljs.core.async.t_cljs$core$async50895.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"flag","flag",-1565787888,null),new cljs.core.Symbol(null,"cb","cb",-2064487928,null),new cljs.core.Symbol(null,"meta50896","meta50896",29629887,null)], null);
}));

(cljs.core.async.t_cljs$core$async50895.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async50895.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async50895");

(cljs.core.async.t_cljs$core$async50895.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"cljs.core.async/t_cljs$core$async50895");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async50895.
 */
cljs.core.async.__GT_t_cljs$core$async50895 = (function cljs$core$async$__GT_t_cljs$core$async50895(flag,cb,meta50896){
return (new cljs.core.async.t_cljs$core$async50895(flag,cb,meta50896));
});


cljs.core.async.alt_handler = (function cljs$core$async$alt_handler(flag,cb){
return (new cljs.core.async.t_cljs$core$async50895(flag,cb,cljs.core.PersistentArrayMap.EMPTY));
});
/**
 * returns derefable [val port] if immediate, nil if enqueued
 */
cljs.core.async.do_alts = (function cljs$core$async$do_alts(fret,ports,opts){
if((cljs.core.count(ports) > (0))){
} else {
throw (new Error((""+"Assert failed: "+"alts must have at least one channel operation"+"\n"+"(pos? (count ports))")));
}

var flag = cljs.core.async.alt_flag();
var ports__$1 = cljs.core.vec(ports);
var n = cljs.core.count(ports__$1);
var _ = (function (){var i = (0);
while(true){
if((i < n)){
var port_52435 = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(ports__$1,i);
if(cljs.core.vector_QMARK_(port_52435)){
if((!(((port_52435.cljs$core$IFn$_invoke$arity$1 ? port_52435.cljs$core$IFn$_invoke$arity$1((1)) : port_52435.call(null,(1))) == null)))){
} else {
throw (new Error((""+"Assert failed: "+"can't put nil on channel"+"\n"+"(some? (port 1))")));
}
} else {
}

var G__52436 = (i + (1));
i = G__52436;
continue;
} else {
return null;
}
break;
}
})();
var idxs = cljs.core.async.random_array(n);
var priority = new cljs.core.Keyword(null,"priority","priority",1431093715).cljs$core$IFn$_invoke$arity$1(opts);
var ret = (function (){var i = (0);
while(true){
if((i < n)){
var idx = (cljs.core.truth_(priority)?i:(idxs[i]));
var port = cljs.core.nth.cljs$core$IFn$_invoke$arity$2(ports__$1,idx);
var wport = ((cljs.core.vector_QMARK_(port))?(port.cljs$core$IFn$_invoke$arity$1 ? port.cljs$core$IFn$_invoke$arity$1((0)) : port.call(null,(0))):null);
var vbox = (cljs.core.truth_(wport)?(function (){var val = (port.cljs$core$IFn$_invoke$arity$1 ? port.cljs$core$IFn$_invoke$arity$1((1)) : port.call(null,(1)));
return cljs.core.async.impl.protocols.put_BANG_(wport,val,cljs.core.async.alt_handler(flag,((function (i,val,idx,port,wport,flag,ports__$1,n,_,idxs,priority){
return (function (p1__50902_SHARP_){
var G__50907 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [p1__50902_SHARP_,wport], null);
return (fret.cljs$core$IFn$_invoke$arity$1 ? fret.cljs$core$IFn$_invoke$arity$1(G__50907) : fret.call(null,G__50907));
});})(i,val,idx,port,wport,flag,ports__$1,n,_,idxs,priority))
));
})():cljs.core.async.impl.protocols.take_BANG_(port,cljs.core.async.alt_handler(flag,((function (i,idx,port,wport,flag,ports__$1,n,_,idxs,priority){
return (function (p1__50903_SHARP_){
var G__50910 = new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [p1__50903_SHARP_,port], null);
return (fret.cljs$core$IFn$_invoke$arity$1 ? fret.cljs$core$IFn$_invoke$arity$1(G__50910) : fret.call(null,G__50910));
});})(i,idx,port,wport,flag,ports__$1,n,_,idxs,priority))
)));
if(cljs.core.truth_(vbox)){
return cljs.core.async.impl.channels.box(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [cljs.core.deref(vbox),(function (){var or__5162__auto__ = wport;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return port;
}
})()], null));
} else {
var G__52437 = (i + (1));
i = G__52437;
continue;
}
} else {
return null;
}
break;
}
})();
var or__5162__auto__ = ret;
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
if(cljs.core.contains_QMARK_(opts,new cljs.core.Keyword(null,"default","default",-1987822328))){
var temp__5825__auto__ = (function (){var and__5160__auto__ = flag.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1(null);
if(cljs.core.truth_(and__5160__auto__)){
return flag.cljs$core$async$impl$protocols$Handler$commit$arity$1(null);
} else {
return and__5160__auto__;
}
})();
if(cljs.core.truth_(temp__5825__auto__)){
var got = temp__5825__auto__;
return cljs.core.async.impl.channels.box(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"default","default",-1987822328).cljs$core$IFn$_invoke$arity$1(opts),new cljs.core.Keyword(null,"default","default",-1987822328)], null));
} else {
return null;
}
} else {
return null;
}
}
});
/**
 * Completes at most one of several channel operations. Must be called
 * inside a (go ...) block. ports is a vector of channel endpoints,
 * which can be either a channel to take from or a vector of
 *   [channel-to-put-to val-to-put], in any combination. Takes will be
 *   made as if by <!, and puts will be made as if by >!. Unless
 *   the :priority option is true, if more than one port operation is
 *   ready a non-deterministic choice will be made. If no operation is
 *   ready and a :default value is supplied, [default-val :default] will
 *   be returned, otherwise alts! will park until the first operation to
 *   become ready completes. Returns [val port] of the completed
 *   operation, where val is the value taken for takes, and a
 *   boolean (true unless already closed, as per put!) for puts.
 * 
 *   opts are passed as :key val ... Supported options:
 * 
 *   :default val - the value to use if none of the operations are immediately ready
 *   :priority true - (default nil) when true, the operations will be tried in order.
 * 
 *   Note: there is no guarantee that the port exps or val exprs will be
 *   used, nor in what order should they be, so they should not be
 *   depended upon for side effects.
 */
cljs.core.async.alts_BANG_ = (function cljs$core$async$alts_BANG_(var_args){
var args__5903__auto__ = [];
var len__5897__auto___52439 = arguments.length;
var i__5898__auto___52440 = (0);
while(true){
if((i__5898__auto___52440 < len__5897__auto___52439)){
args__5903__auto__.push((arguments[i__5898__auto___52440]));

var G__52441 = (i__5898__auto___52440 + (1));
i__5898__auto___52440 = G__52441;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((1) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((1)),(0),null)):null);
return cljs.core.async.alts_BANG_.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),argseq__5904__auto__);
});

(cljs.core.async.alts_BANG_.cljs$core$IFn$_invoke$arity$variadic = (function (ports,p__50918){
var map__50919 = p__50918;
var map__50919__$1 = cljs.core.__destructure_map(map__50919);
var opts = map__50919__$1;
throw (new Error("alts! used not in (go ...) block"));
}));

(cljs.core.async.alts_BANG_.cljs$lang$maxFixedArity = (1));

/** @this {Function} */
(cljs.core.async.alts_BANG_.cljs$lang$applyTo = (function (seq50914){
var G__50915 = cljs.core.first(seq50914);
var seq50914__$1 = cljs.core.next(seq50914);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__50915,seq50914__$1);
}));

/**
 * Puts a val into port if it's possible to do so immediately.
 *   nil values are not allowed. Never blocks. Returns true if offer succeeds.
 */
cljs.core.async.offer_BANG_ = (function cljs$core$async$offer_BANG_(port,val){
var ret = cljs.core.async.impl.protocols.put_BANG_(port,val,cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2(cljs.core.async.nop,false));
if(cljs.core.truth_(ret)){
return cljs.core.deref(ret);
} else {
return null;
}
});
/**
 * Takes a val from port if it's possible to do so immediately.
 *   Never blocks. Returns value if successful, nil otherwise.
 */
cljs.core.async.poll_BANG_ = (function cljs$core$async$poll_BANG_(port){
var ret = cljs.core.async.impl.protocols.take_BANG_(port,cljs.core.async.fn_handler.cljs$core$IFn$_invoke$arity$2(cljs.core.async.nop,false));
if(cljs.core.truth_(ret)){
return cljs.core.deref(ret);
} else {
return null;
}
});
/**
 * Takes elements from the from channel and supplies them to the to
 * channel. By default, the to channel will be closed when the from
 * channel closes, but can be determined by the close?  parameter. Will
 * stop consuming the from channel if the to channel closes
 */
cljs.core.async.pipe = (function cljs$core$async$pipe(var_args){
var G__50928 = arguments.length;
switch (G__50928) {
case 2:
return cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$2 = (function (from,to){
return cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$3(from,to,true);
}));

(cljs.core.async.pipe.cljs$core$IFn$_invoke$arity$3 = (function (from,to,close_QMARK_){
var c__50787__auto___52444 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__50788__auto__ = (function (){var switch__50617__auto__ = (function (state_50963){
var state_val_50964 = (state_50963[(1)]);
if((state_val_50964 === (7))){
var inst_50959 = (state_50963[(2)]);
var state_50963__$1 = state_50963;
var statearr_50970_52445 = state_50963__$1;
(statearr_50970_52445[(2)] = inst_50959);

(statearr_50970_52445[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_50964 === (1))){
var state_50963__$1 = state_50963;
var statearr_50971_52446 = state_50963__$1;
(statearr_50971_52446[(2)] = null);

(statearr_50971_52446[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_50964 === (4))){
var inst_50941 = (state_50963[(7)]);
var inst_50941__$1 = (state_50963[(2)]);
var inst_50942 = (inst_50941__$1 == null);
var state_50963__$1 = (function (){var statearr_50972 = state_50963;
(statearr_50972[(7)] = inst_50941__$1);

return statearr_50972;
})();
if(cljs.core.truth_(inst_50942)){
var statearr_50973_52448 = state_50963__$1;
(statearr_50973_52448[(1)] = (5));

} else {
var statearr_50974_52449 = state_50963__$1;
(statearr_50974_52449[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_50964 === (13))){
var state_50963__$1 = state_50963;
var statearr_50978_52450 = state_50963__$1;
(statearr_50978_52450[(2)] = null);

(statearr_50978_52450[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_50964 === (6))){
var inst_50941 = (state_50963[(7)]);
var state_50963__$1 = state_50963;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_50963__$1,(11),to,inst_50941);
} else {
if((state_val_50964 === (3))){
var inst_50961 = (state_50963[(2)]);
var state_50963__$1 = state_50963;
return cljs.core.async.impl.ioc_helpers.return_chan(state_50963__$1,inst_50961);
} else {
if((state_val_50964 === (12))){
var state_50963__$1 = state_50963;
var statearr_50980_52451 = state_50963__$1;
(statearr_50980_52451[(2)] = null);

(statearr_50980_52451[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_50964 === (2))){
var state_50963__$1 = state_50963;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_50963__$1,(4),from);
} else {
if((state_val_50964 === (11))){
var inst_50952 = (state_50963[(2)]);
var state_50963__$1 = state_50963;
if(cljs.core.truth_(inst_50952)){
var statearr_50981_52452 = state_50963__$1;
(statearr_50981_52452[(1)] = (12));

} else {
var statearr_50982_52453 = state_50963__$1;
(statearr_50982_52453[(1)] = (13));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_50964 === (9))){
var state_50963__$1 = state_50963;
var statearr_50983_52454 = state_50963__$1;
(statearr_50983_52454[(2)] = null);

(statearr_50983_52454[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_50964 === (5))){
var state_50963__$1 = state_50963;
if(cljs.core.truth_(close_QMARK_)){
var statearr_50984_52455 = state_50963__$1;
(statearr_50984_52455[(1)] = (8));

} else {
var statearr_50985_52456 = state_50963__$1;
(statearr_50985_52456[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_50964 === (14))){
var inst_50957 = (state_50963[(2)]);
var state_50963__$1 = state_50963;
var statearr_50987_52457 = state_50963__$1;
(statearr_50987_52457[(2)] = inst_50957);

(statearr_50987_52457[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_50964 === (10))){
var inst_50949 = (state_50963[(2)]);
var state_50963__$1 = state_50963;
var statearr_50988_52458 = state_50963__$1;
(statearr_50988_52458[(2)] = inst_50949);

(statearr_50988_52458[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_50964 === (8))){
var inst_50945 = cljs.core.async.close_BANG_(to);
var state_50963__$1 = state_50963;
var statearr_50990_52459 = state_50963__$1;
(statearr_50990_52459[(2)] = inst_50945);

(statearr_50990_52459[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__50618__auto__ = null;
var cljs$core$async$state_machine__50618__auto____0 = (function (){
var statearr_50991 = [null,null,null,null,null,null,null,null];
(statearr_50991[(0)] = cljs$core$async$state_machine__50618__auto__);

(statearr_50991[(1)] = (1));

return statearr_50991;
});
var cljs$core$async$state_machine__50618__auto____1 = (function (state_50963){
while(true){
var ret_value__50619__auto__ = (function (){try{while(true){
var result__50620__auto__ = switch__50617__auto__(state_50963);
if(cljs.core.keyword_identical_QMARK_(result__50620__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__50620__auto__;
}
break;
}
}catch (e50992){var ex__50621__auto__ = e50992;
var statearr_50993_52460 = state_50963;
(statearr_50993_52460[(2)] = ex__50621__auto__);


if(cljs.core.seq((state_50963[(4)]))){
var statearr_50994_52461 = state_50963;
(statearr_50994_52461[(1)] = cljs.core.first((state_50963[(4)])));

} else {
throw ex__50621__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__50619__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__52462 = state_50963;
state_50963 = G__52462;
continue;
} else {
return ret_value__50619__auto__;
}
break;
}
});
cljs$core$async$state_machine__50618__auto__ = function(state_50963){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__50618__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__50618__auto____1.call(this,state_50963);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__50618__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__50618__auto____0;
cljs$core$async$state_machine__50618__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__50618__auto____1;
return cljs$core$async$state_machine__50618__auto__;
})()
})();
var state__50789__auto__ = (function (){var statearr_50996 = f__50788__auto__();
(statearr_50996[(6)] = c__50787__auto___52444);

return statearr_50996;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__50789__auto__);
}));


return to;
}));

(cljs.core.async.pipe.cljs$lang$maxFixedArity = 3);

cljs.core.async.pipeline_STAR_ = (function cljs$core$async$pipeline_STAR_(n,to,xf,from,close_QMARK_,ex_handler,type){
if((n > (0))){
} else {
throw (new Error("Assert failed: (pos? n)"));
}

var jobs = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(n);
var results = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(n);
var process__$1 = (function (p__51000){
var vec__51001 = p__51000;
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__51001,(0),null);
var p = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__51001,(1),null);
var job = vec__51001;
if((job == null)){
cljs.core.async.close_BANG_(results);

return null;
} else {
var res = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$3((1),xf,ex_handler);
var c__50787__auto___52463 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__50788__auto__ = (function (){var switch__50617__auto__ = (function (state_51008){
var state_val_51009 = (state_51008[(1)]);
if((state_val_51009 === (1))){
var state_51008__$1 = state_51008;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_51008__$1,(2),res,v);
} else {
if((state_val_51009 === (2))){
var inst_51005 = (state_51008[(2)]);
var inst_51006 = cljs.core.async.close_BANG_(res);
var state_51008__$1 = (function (){var statearr_51011 = state_51008;
(statearr_51011[(7)] = inst_51005);

return statearr_51011;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_51008__$1,inst_51006);
} else {
return null;
}
}
});
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__50618__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__50618__auto____0 = (function (){
var statearr_51012 = [null,null,null,null,null,null,null,null];
(statearr_51012[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__50618__auto__);

(statearr_51012[(1)] = (1));

return statearr_51012;
});
var cljs$core$async$pipeline_STAR__$_state_machine__50618__auto____1 = (function (state_51008){
while(true){
var ret_value__50619__auto__ = (function (){try{while(true){
var result__50620__auto__ = switch__50617__auto__(state_51008);
if(cljs.core.keyword_identical_QMARK_(result__50620__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__50620__auto__;
}
break;
}
}catch (e51013){var ex__50621__auto__ = e51013;
var statearr_51014_52465 = state_51008;
(statearr_51014_52465[(2)] = ex__50621__auto__);


if(cljs.core.seq((state_51008[(4)]))){
var statearr_51015_52466 = state_51008;
(statearr_51015_52466[(1)] = cljs.core.first((state_51008[(4)])));

} else {
throw ex__50621__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__50619__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__52467 = state_51008;
state_51008 = G__52467;
continue;
} else {
return ret_value__50619__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__50618__auto__ = function(state_51008){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__50618__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__50618__auto____1.call(this,state_51008);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__50618__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__50618__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__50618__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__50618__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__50618__auto__;
})()
})();
var state__50789__auto__ = (function (){var statearr_51019 = f__50788__auto__();
(statearr_51019[(6)] = c__50787__auto___52463);

return statearr_51019;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__50789__auto__);
}));


cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(p,res);

return true;
}
});
var async = (function (p__51020){
var vec__51022 = p__51020;
var v = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__51022,(0),null);
var p = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(vec__51022,(1),null);
var job = vec__51022;
if((job == null)){
cljs.core.async.close_BANG_(results);

return null;
} else {
var res = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
(xf.cljs$core$IFn$_invoke$arity$2 ? xf.cljs$core$IFn$_invoke$arity$2(v,res) : xf.call(null,v,res));

cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(p,res);

return true;
}
});
var n__5762__auto___52470 = n;
var __52471 = (0);
while(true){
if((__52471 < n__5762__auto___52470)){
var G__51025_52472 = type;
var G__51025_52473__$1 = (((G__51025_52472 instanceof cljs.core.Keyword))?G__51025_52472.fqn:null);
switch (G__51025_52473__$1) {
case "compute":
var c__50787__auto___52475 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run(((function (__52471,c__50787__auto___52475,G__51025_52472,G__51025_52473__$1,n__5762__auto___52470,jobs,results,process__$1,async){
return (function (){
var f__50788__auto__ = (function (){var switch__50617__auto__ = ((function (__52471,c__50787__auto___52475,G__51025_52472,G__51025_52473__$1,n__5762__auto___52470,jobs,results,process__$1,async){
return (function (state_51039){
var state_val_51040 = (state_51039[(1)]);
if((state_val_51040 === (1))){
var state_51039__$1 = state_51039;
var statearr_51041_52476 = state_51039__$1;
(statearr_51041_52476[(2)] = null);

(statearr_51041_52476[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51040 === (2))){
var state_51039__$1 = state_51039;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_51039__$1,(4),jobs);
} else {
if((state_val_51040 === (3))){
var inst_51037 = (state_51039[(2)]);
var state_51039__$1 = state_51039;
return cljs.core.async.impl.ioc_helpers.return_chan(state_51039__$1,inst_51037);
} else {
if((state_val_51040 === (4))){
var inst_51029 = (state_51039[(2)]);
var inst_51030 = process__$1(inst_51029);
var state_51039__$1 = state_51039;
if(cljs.core.truth_(inst_51030)){
var statearr_51042_52477 = state_51039__$1;
(statearr_51042_52477[(1)] = (5));

} else {
var statearr_51043_52478 = state_51039__$1;
(statearr_51043_52478[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51040 === (5))){
var state_51039__$1 = state_51039;
var statearr_51044_52480 = state_51039__$1;
(statearr_51044_52480[(2)] = null);

(statearr_51044_52480[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51040 === (6))){
var state_51039__$1 = state_51039;
var statearr_51046_52481 = state_51039__$1;
(statearr_51046_52481[(2)] = null);

(statearr_51046_52481[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51040 === (7))){
var inst_51035 = (state_51039[(2)]);
var state_51039__$1 = state_51039;
var statearr_51048_52482 = state_51039__$1;
(statearr_51048_52482[(2)] = inst_51035);

(statearr_51048_52482[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
});})(__52471,c__50787__auto___52475,G__51025_52472,G__51025_52473__$1,n__5762__auto___52470,jobs,results,process__$1,async))
;
return ((function (__52471,switch__50617__auto__,c__50787__auto___52475,G__51025_52472,G__51025_52473__$1,n__5762__auto___52470,jobs,results,process__$1,async){
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__50618__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__50618__auto____0 = (function (){
var statearr_51051 = [null,null,null,null,null,null,null];
(statearr_51051[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__50618__auto__);

(statearr_51051[(1)] = (1));

return statearr_51051;
});
var cljs$core$async$pipeline_STAR__$_state_machine__50618__auto____1 = (function (state_51039){
while(true){
var ret_value__50619__auto__ = (function (){try{while(true){
var result__50620__auto__ = switch__50617__auto__(state_51039);
if(cljs.core.keyword_identical_QMARK_(result__50620__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__50620__auto__;
}
break;
}
}catch (e51052){var ex__50621__auto__ = e51052;
var statearr_51053_52483 = state_51039;
(statearr_51053_52483[(2)] = ex__50621__auto__);


if(cljs.core.seq((state_51039[(4)]))){
var statearr_51054_52484 = state_51039;
(statearr_51054_52484[(1)] = cljs.core.first((state_51039[(4)])));

} else {
throw ex__50621__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__50619__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__52485 = state_51039;
state_51039 = G__52485;
continue;
} else {
return ret_value__50619__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__50618__auto__ = function(state_51039){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__50618__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__50618__auto____1.call(this,state_51039);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__50618__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__50618__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__50618__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__50618__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__50618__auto__;
})()
;})(__52471,switch__50617__auto__,c__50787__auto___52475,G__51025_52472,G__51025_52473__$1,n__5762__auto___52470,jobs,results,process__$1,async))
})();
var state__50789__auto__ = (function (){var statearr_51057 = f__50788__auto__();
(statearr_51057[(6)] = c__50787__auto___52475);

return statearr_51057;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__50789__auto__);
});})(__52471,c__50787__auto___52475,G__51025_52472,G__51025_52473__$1,n__5762__auto___52470,jobs,results,process__$1,async))
);


break;
case "async":
var c__50787__auto___52486 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run(((function (__52471,c__50787__auto___52486,G__51025_52472,G__51025_52473__$1,n__5762__auto___52470,jobs,results,process__$1,async){
return (function (){
var f__50788__auto__ = (function (){var switch__50617__auto__ = ((function (__52471,c__50787__auto___52486,G__51025_52472,G__51025_52473__$1,n__5762__auto___52470,jobs,results,process__$1,async){
return (function (state_51070){
var state_val_51071 = (state_51070[(1)]);
if((state_val_51071 === (1))){
var state_51070__$1 = state_51070;
var statearr_51072_52487 = state_51070__$1;
(statearr_51072_52487[(2)] = null);

(statearr_51072_52487[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51071 === (2))){
var state_51070__$1 = state_51070;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_51070__$1,(4),jobs);
} else {
if((state_val_51071 === (3))){
var inst_51068 = (state_51070[(2)]);
var state_51070__$1 = state_51070;
return cljs.core.async.impl.ioc_helpers.return_chan(state_51070__$1,inst_51068);
} else {
if((state_val_51071 === (4))){
var inst_51060 = (state_51070[(2)]);
var inst_51061 = async(inst_51060);
var state_51070__$1 = state_51070;
if(cljs.core.truth_(inst_51061)){
var statearr_51076_52488 = state_51070__$1;
(statearr_51076_52488[(1)] = (5));

} else {
var statearr_51079_52489 = state_51070__$1;
(statearr_51079_52489[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51071 === (5))){
var state_51070__$1 = state_51070;
var statearr_51080_52490 = state_51070__$1;
(statearr_51080_52490[(2)] = null);

(statearr_51080_52490[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51071 === (6))){
var state_51070__$1 = state_51070;
var statearr_51083_52492 = state_51070__$1;
(statearr_51083_52492[(2)] = null);

(statearr_51083_52492[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51071 === (7))){
var inst_51066 = (state_51070[(2)]);
var state_51070__$1 = state_51070;
var statearr_51086_52494 = state_51070__$1;
(statearr_51086_52494[(2)] = inst_51066);

(statearr_51086_52494[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
});})(__52471,c__50787__auto___52486,G__51025_52472,G__51025_52473__$1,n__5762__auto___52470,jobs,results,process__$1,async))
;
return ((function (__52471,switch__50617__auto__,c__50787__auto___52486,G__51025_52472,G__51025_52473__$1,n__5762__auto___52470,jobs,results,process__$1,async){
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__50618__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__50618__auto____0 = (function (){
var statearr_51089 = [null,null,null,null,null,null,null];
(statearr_51089[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__50618__auto__);

(statearr_51089[(1)] = (1));

return statearr_51089;
});
var cljs$core$async$pipeline_STAR__$_state_machine__50618__auto____1 = (function (state_51070){
while(true){
var ret_value__50619__auto__ = (function (){try{while(true){
var result__50620__auto__ = switch__50617__auto__(state_51070);
if(cljs.core.keyword_identical_QMARK_(result__50620__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__50620__auto__;
}
break;
}
}catch (e51090){var ex__50621__auto__ = e51090;
var statearr_51091_52495 = state_51070;
(statearr_51091_52495[(2)] = ex__50621__auto__);


if(cljs.core.seq((state_51070[(4)]))){
var statearr_51094_52496 = state_51070;
(statearr_51094_52496[(1)] = cljs.core.first((state_51070[(4)])));

} else {
throw ex__50621__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__50619__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__52497 = state_51070;
state_51070 = G__52497;
continue;
} else {
return ret_value__50619__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__50618__auto__ = function(state_51070){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__50618__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__50618__auto____1.call(this,state_51070);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__50618__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__50618__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__50618__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__50618__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__50618__auto__;
})()
;})(__52471,switch__50617__auto__,c__50787__auto___52486,G__51025_52472,G__51025_52473__$1,n__5762__auto___52470,jobs,results,process__$1,async))
})();
var state__50789__auto__ = (function (){var statearr_51096 = f__50788__auto__();
(statearr_51096[(6)] = c__50787__auto___52486);

return statearr_51096;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__50789__auto__);
});})(__52471,c__50787__auto___52486,G__51025_52472,G__51025_52473__$1,n__5762__auto___52470,jobs,results,process__$1,async))
);


break;
default:
throw (new Error((""+"No matching clause: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(G__51025_52473__$1))));

}

var G__52499 = (__52471 + (1));
__52471 = G__52499;
continue;
} else {
}
break;
}

var c__50787__auto___52500 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__50788__auto__ = (function (){var switch__50617__auto__ = (function (state_51121){
var state_val_51122 = (state_51121[(1)]);
if((state_val_51122 === (7))){
var inst_51115 = (state_51121[(2)]);
var state_51121__$1 = state_51121;
var statearr_51126_52501 = state_51121__$1;
(statearr_51126_52501[(2)] = inst_51115);

(statearr_51126_52501[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51122 === (1))){
var state_51121__$1 = state_51121;
var statearr_51128_52503 = state_51121__$1;
(statearr_51128_52503[(2)] = null);

(statearr_51128_52503[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51122 === (4))){
var inst_51099 = (state_51121[(7)]);
var inst_51099__$1 = (state_51121[(2)]);
var inst_51100 = (inst_51099__$1 == null);
var state_51121__$1 = (function (){var statearr_51130 = state_51121;
(statearr_51130[(7)] = inst_51099__$1);

return statearr_51130;
})();
if(cljs.core.truth_(inst_51100)){
var statearr_51131_52504 = state_51121__$1;
(statearr_51131_52504[(1)] = (5));

} else {
var statearr_51132_52505 = state_51121__$1;
(statearr_51132_52505[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51122 === (6))){
var inst_51099 = (state_51121[(7)]);
var inst_51104 = (state_51121[(8)]);
var inst_51104__$1 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
var inst_51105 = cljs.core.PersistentVector.EMPTY_NODE;
var inst_51106 = [inst_51099,inst_51104__$1];
var inst_51107 = (new cljs.core.PersistentVector(null,2,(5),inst_51105,inst_51106,null));
var state_51121__$1 = (function (){var statearr_51134 = state_51121;
(statearr_51134[(8)] = inst_51104__$1);

return statearr_51134;
})();
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_51121__$1,(8),jobs,inst_51107);
} else {
if((state_val_51122 === (3))){
var inst_51117 = (state_51121[(2)]);
var state_51121__$1 = state_51121;
return cljs.core.async.impl.ioc_helpers.return_chan(state_51121__$1,inst_51117);
} else {
if((state_val_51122 === (2))){
var state_51121__$1 = state_51121;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_51121__$1,(4),from);
} else {
if((state_val_51122 === (9))){
var inst_51112 = (state_51121[(2)]);
var state_51121__$1 = (function (){var statearr_51139 = state_51121;
(statearr_51139[(9)] = inst_51112);

return statearr_51139;
})();
var statearr_51141_52507 = state_51121__$1;
(statearr_51141_52507[(2)] = null);

(statearr_51141_52507[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51122 === (5))){
var inst_51102 = cljs.core.async.close_BANG_(jobs);
var state_51121__$1 = state_51121;
var statearr_51142_52508 = state_51121__$1;
(statearr_51142_52508[(2)] = inst_51102);

(statearr_51142_52508[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51122 === (8))){
var inst_51104 = (state_51121[(8)]);
var inst_51109 = (state_51121[(2)]);
var state_51121__$1 = (function (){var statearr_51145 = state_51121;
(statearr_51145[(10)] = inst_51109);

return statearr_51145;
})();
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_51121__$1,(9),results,inst_51104);
} else {
return null;
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__50618__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__50618__auto____0 = (function (){
var statearr_51157 = [null,null,null,null,null,null,null,null,null,null,null];
(statearr_51157[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__50618__auto__);

(statearr_51157[(1)] = (1));

return statearr_51157;
});
var cljs$core$async$pipeline_STAR__$_state_machine__50618__auto____1 = (function (state_51121){
while(true){
var ret_value__50619__auto__ = (function (){try{while(true){
var result__50620__auto__ = switch__50617__auto__(state_51121);
if(cljs.core.keyword_identical_QMARK_(result__50620__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__50620__auto__;
}
break;
}
}catch (e51158){var ex__50621__auto__ = e51158;
var statearr_51159_52509 = state_51121;
(statearr_51159_52509[(2)] = ex__50621__auto__);


if(cljs.core.seq((state_51121[(4)]))){
var statearr_51160_52510 = state_51121;
(statearr_51160_52510[(1)] = cljs.core.first((state_51121[(4)])));

} else {
throw ex__50621__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__50619__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__52511 = state_51121;
state_51121 = G__52511;
continue;
} else {
return ret_value__50619__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__50618__auto__ = function(state_51121){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__50618__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__50618__auto____1.call(this,state_51121);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__50618__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__50618__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__50618__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__50618__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__50618__auto__;
})()
})();
var state__50789__auto__ = (function (){var statearr_51162 = f__50788__auto__();
(statearr_51162[(6)] = c__50787__auto___52500);

return statearr_51162;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__50789__auto__);
}));


var c__50787__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__50788__auto__ = (function (){var switch__50617__auto__ = (function (state_51208){
var state_val_51209 = (state_51208[(1)]);
if((state_val_51209 === (7))){
var inst_51204 = (state_51208[(2)]);
var state_51208__$1 = state_51208;
var statearr_51217_52512 = state_51208__$1;
(statearr_51217_52512[(2)] = inst_51204);

(statearr_51217_52512[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51209 === (20))){
var state_51208__$1 = state_51208;
var statearr_51218_52513 = state_51208__$1;
(statearr_51218_52513[(2)] = null);

(statearr_51218_52513[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51209 === (1))){
var state_51208__$1 = state_51208;
var statearr_51219_52514 = state_51208__$1;
(statearr_51219_52514[(2)] = null);

(statearr_51219_52514[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51209 === (4))){
var inst_51168 = (state_51208[(7)]);
var inst_51168__$1 = (state_51208[(2)]);
var inst_51169 = (inst_51168__$1 == null);
var state_51208__$1 = (function (){var statearr_51220 = state_51208;
(statearr_51220[(7)] = inst_51168__$1);

return statearr_51220;
})();
if(cljs.core.truth_(inst_51169)){
var statearr_51221_52515 = state_51208__$1;
(statearr_51221_52515[(1)] = (5));

} else {
var statearr_51222_52516 = state_51208__$1;
(statearr_51222_52516[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51209 === (15))){
var inst_51182 = (state_51208[(8)]);
var state_51208__$1 = state_51208;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_51208__$1,(18),to,inst_51182);
} else {
if((state_val_51209 === (21))){
var inst_51199 = (state_51208[(2)]);
var state_51208__$1 = state_51208;
var statearr_51223_52517 = state_51208__$1;
(statearr_51223_52517[(2)] = inst_51199);

(statearr_51223_52517[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51209 === (13))){
var inst_51201 = (state_51208[(2)]);
var state_51208__$1 = (function (){var statearr_51224 = state_51208;
(statearr_51224[(9)] = inst_51201);

return statearr_51224;
})();
var statearr_51225_52518 = state_51208__$1;
(statearr_51225_52518[(2)] = null);

(statearr_51225_52518[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51209 === (6))){
var inst_51168 = (state_51208[(7)]);
var state_51208__$1 = state_51208;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_51208__$1,(11),inst_51168);
} else {
if((state_val_51209 === (17))){
var inst_51193 = (state_51208[(2)]);
var state_51208__$1 = state_51208;
if(cljs.core.truth_(inst_51193)){
var statearr_51226_52519 = state_51208__$1;
(statearr_51226_52519[(1)] = (19));

} else {
var statearr_51227_52520 = state_51208__$1;
(statearr_51227_52520[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51209 === (3))){
var inst_51206 = (state_51208[(2)]);
var state_51208__$1 = state_51208;
return cljs.core.async.impl.ioc_helpers.return_chan(state_51208__$1,inst_51206);
} else {
if((state_val_51209 === (12))){
var inst_51178 = (state_51208[(10)]);
var state_51208__$1 = state_51208;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_51208__$1,(14),inst_51178);
} else {
if((state_val_51209 === (2))){
var state_51208__$1 = state_51208;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_51208__$1,(4),results);
} else {
if((state_val_51209 === (19))){
var state_51208__$1 = state_51208;
var statearr_51231_52521 = state_51208__$1;
(statearr_51231_52521[(2)] = null);

(statearr_51231_52521[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51209 === (11))){
var inst_51178 = (state_51208[(2)]);
var state_51208__$1 = (function (){var statearr_51232 = state_51208;
(statearr_51232[(10)] = inst_51178);

return statearr_51232;
})();
var statearr_51233_52522 = state_51208__$1;
(statearr_51233_52522[(2)] = null);

(statearr_51233_52522[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51209 === (9))){
var state_51208__$1 = state_51208;
var statearr_51234_52523 = state_51208__$1;
(statearr_51234_52523[(2)] = null);

(statearr_51234_52523[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51209 === (5))){
var state_51208__$1 = state_51208;
if(cljs.core.truth_(close_QMARK_)){
var statearr_51235_52524 = state_51208__$1;
(statearr_51235_52524[(1)] = (8));

} else {
var statearr_51236_52525 = state_51208__$1;
(statearr_51236_52525[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51209 === (14))){
var inst_51182 = (state_51208[(8)]);
var inst_51186 = (state_51208[(11)]);
var inst_51182__$1 = (state_51208[(2)]);
var inst_51185 = (inst_51182__$1 == null);
var inst_51186__$1 = cljs.core.not(inst_51185);
var state_51208__$1 = (function (){var statearr_51237 = state_51208;
(statearr_51237[(8)] = inst_51182__$1);

(statearr_51237[(11)] = inst_51186__$1);

return statearr_51237;
})();
if(inst_51186__$1){
var statearr_51239_52526 = state_51208__$1;
(statearr_51239_52526[(1)] = (15));

} else {
var statearr_51241_52527 = state_51208__$1;
(statearr_51241_52527[(1)] = (16));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51209 === (16))){
var inst_51186 = (state_51208[(11)]);
var state_51208__$1 = state_51208;
var statearr_51242_52528 = state_51208__$1;
(statearr_51242_52528[(2)] = inst_51186);

(statearr_51242_52528[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51209 === (10))){
var inst_51175 = (state_51208[(2)]);
var state_51208__$1 = state_51208;
var statearr_51243_52529 = state_51208__$1;
(statearr_51243_52529[(2)] = inst_51175);

(statearr_51243_52529[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51209 === (18))){
var inst_51190 = (state_51208[(2)]);
var state_51208__$1 = state_51208;
var statearr_51244_52530 = state_51208__$1;
(statearr_51244_52530[(2)] = inst_51190);

(statearr_51244_52530[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51209 === (8))){
var inst_51172 = cljs.core.async.close_BANG_(to);
var state_51208__$1 = state_51208;
var statearr_51245_52531 = state_51208__$1;
(statearr_51245_52531[(2)] = inst_51172);

(statearr_51245_52531[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$pipeline_STAR__$_state_machine__50618__auto__ = null;
var cljs$core$async$pipeline_STAR__$_state_machine__50618__auto____0 = (function (){
var statearr_51246 = [null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_51246[(0)] = cljs$core$async$pipeline_STAR__$_state_machine__50618__auto__);

(statearr_51246[(1)] = (1));

return statearr_51246;
});
var cljs$core$async$pipeline_STAR__$_state_machine__50618__auto____1 = (function (state_51208){
while(true){
var ret_value__50619__auto__ = (function (){try{while(true){
var result__50620__auto__ = switch__50617__auto__(state_51208);
if(cljs.core.keyword_identical_QMARK_(result__50620__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__50620__auto__;
}
break;
}
}catch (e51247){var ex__50621__auto__ = e51247;
var statearr_51248_52532 = state_51208;
(statearr_51248_52532[(2)] = ex__50621__auto__);


if(cljs.core.seq((state_51208[(4)]))){
var statearr_51249_52533 = state_51208;
(statearr_51249_52533[(1)] = cljs.core.first((state_51208[(4)])));

} else {
throw ex__50621__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__50619__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__52535 = state_51208;
state_51208 = G__52535;
continue;
} else {
return ret_value__50619__auto__;
}
break;
}
});
cljs$core$async$pipeline_STAR__$_state_machine__50618__auto__ = function(state_51208){
switch(arguments.length){
case 0:
return cljs$core$async$pipeline_STAR__$_state_machine__50618__auto____0.call(this);
case 1:
return cljs$core$async$pipeline_STAR__$_state_machine__50618__auto____1.call(this,state_51208);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$pipeline_STAR__$_state_machine__50618__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$pipeline_STAR__$_state_machine__50618__auto____0;
cljs$core$async$pipeline_STAR__$_state_machine__50618__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$pipeline_STAR__$_state_machine__50618__auto____1;
return cljs$core$async$pipeline_STAR__$_state_machine__50618__auto__;
})()
})();
var state__50789__auto__ = (function (){var statearr_51250 = f__50788__auto__();
(statearr_51250[(6)] = c__50787__auto__);

return statearr_51250;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__50789__auto__);
}));

return c__50787__auto__;
});
/**
 * Takes elements from the from channel and supplies them to the to
 *   channel, subject to the async function af, with parallelism n. af
 *   must be a function of two arguments, the first an input value and
 *   the second a channel on which to place the result(s). The
 *   presumption is that af will return immediately, having launched some
 *   asynchronous operation whose completion/callback will put results on
 *   the channel, then close! it. Outputs will be returned in order
 *   relative to the inputs. By default, the to channel will be closed
 *   when the from channel closes, but can be determined by the close?
 *   parameter. Will stop consuming the from channel if the to channel
 *   closes. See also pipeline, pipeline-blocking.
 */
cljs.core.async.pipeline_async = (function cljs$core$async$pipeline_async(var_args){
var G__51253 = arguments.length;
switch (G__51253) {
case 4:
return cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
case 5:
return cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$5((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$4 = (function (n,to,af,from){
return cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$5(n,to,af,from,true);
}));

(cljs.core.async.pipeline_async.cljs$core$IFn$_invoke$arity$5 = (function (n,to,af,from,close_QMARK_){
return cljs.core.async.pipeline_STAR_(n,to,af,from,close_QMARK_,null,new cljs.core.Keyword(null,"async","async",1050769601));
}));

(cljs.core.async.pipeline_async.cljs$lang$maxFixedArity = 5);

/**
 * Takes elements from the from channel and supplies them to the to
 *   channel, subject to the transducer xf, with parallelism n. Because
 *   it is parallel, the transducer will be applied independently to each
 *   element, not across elements, and may produce zero or more outputs
 *   per input.  Outputs will be returned in order relative to the
 *   inputs. By default, the to channel will be closed when the from
 *   channel closes, but can be determined by the close?  parameter. Will
 *   stop consuming the from channel if the to channel closes.
 * 
 *   Note this is supplied for API compatibility with the Clojure version.
 *   Values of N > 1 will not result in actual concurrency in a
 *   single-threaded runtime.
 */
cljs.core.async.pipeline = (function cljs$core$async$pipeline(var_args){
var G__51257 = arguments.length;
switch (G__51257) {
case 4:
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
case 5:
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$5((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]));

break;
case 6:
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$6((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]),(arguments[(4)]),(arguments[(5)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$4 = (function (n,to,xf,from){
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$5(n,to,xf,from,true);
}));

(cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$5 = (function (n,to,xf,from,close_QMARK_){
return cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$6(n,to,xf,from,close_QMARK_,null);
}));

(cljs.core.async.pipeline.cljs$core$IFn$_invoke$arity$6 = (function (n,to,xf,from,close_QMARK_,ex_handler){
return cljs.core.async.pipeline_STAR_(n,to,xf,from,close_QMARK_,ex_handler,new cljs.core.Keyword(null,"compute","compute",1555393130));
}));

(cljs.core.async.pipeline.cljs$lang$maxFixedArity = 6);

/**
 * Takes a predicate and a source channel and returns a vector of two
 *   channels, the first of which will contain the values for which the
 *   predicate returned true, the second those for which it returned
 *   false.
 * 
 *   The out channels will be unbuffered by default, or two buf-or-ns can
 *   be supplied. The channels will close after the source channel has
 *   closed.
 */
cljs.core.async.split = (function cljs$core$async$split(var_args){
var G__51259 = arguments.length;
switch (G__51259) {
case 2:
return cljs.core.async.split.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 4:
return cljs.core.async.split.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.split.cljs$core$IFn$_invoke$arity$2 = (function (p,ch){
return cljs.core.async.split.cljs$core$IFn$_invoke$arity$4(p,ch,null,null);
}));

(cljs.core.async.split.cljs$core$IFn$_invoke$arity$4 = (function (p,ch,t_buf_or_n,f_buf_or_n){
var tc = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(t_buf_or_n);
var fc = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(f_buf_or_n);
var c__50787__auto___52541 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__50788__auto__ = (function (){var switch__50617__auto__ = (function (state_51285){
var state_val_51286 = (state_51285[(1)]);
if((state_val_51286 === (7))){
var inst_51281 = (state_51285[(2)]);
var state_51285__$1 = state_51285;
var statearr_51287_52542 = state_51285__$1;
(statearr_51287_52542[(2)] = inst_51281);

(statearr_51287_52542[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51286 === (1))){
var state_51285__$1 = state_51285;
var statearr_51288_52547 = state_51285__$1;
(statearr_51288_52547[(2)] = null);

(statearr_51288_52547[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51286 === (4))){
var inst_51262 = (state_51285[(7)]);
var inst_51262__$1 = (state_51285[(2)]);
var inst_51263 = (inst_51262__$1 == null);
var state_51285__$1 = (function (){var statearr_51289 = state_51285;
(statearr_51289[(7)] = inst_51262__$1);

return statearr_51289;
})();
if(cljs.core.truth_(inst_51263)){
var statearr_51290_52548 = state_51285__$1;
(statearr_51290_52548[(1)] = (5));

} else {
var statearr_51291_52549 = state_51285__$1;
(statearr_51291_52549[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51286 === (13))){
var state_51285__$1 = state_51285;
var statearr_51292_52550 = state_51285__$1;
(statearr_51292_52550[(2)] = null);

(statearr_51292_52550[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51286 === (6))){
var inst_51262 = (state_51285[(7)]);
var inst_51268 = (p.cljs$core$IFn$_invoke$arity$1 ? p.cljs$core$IFn$_invoke$arity$1(inst_51262) : p.call(null,inst_51262));
var state_51285__$1 = state_51285;
if(cljs.core.truth_(inst_51268)){
var statearr_51293_52551 = state_51285__$1;
(statearr_51293_52551[(1)] = (9));

} else {
var statearr_51294_52552 = state_51285__$1;
(statearr_51294_52552[(1)] = (10));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51286 === (3))){
var inst_51283 = (state_51285[(2)]);
var state_51285__$1 = state_51285;
return cljs.core.async.impl.ioc_helpers.return_chan(state_51285__$1,inst_51283);
} else {
if((state_val_51286 === (12))){
var state_51285__$1 = state_51285;
var statearr_51295_52553 = state_51285__$1;
(statearr_51295_52553[(2)] = null);

(statearr_51295_52553[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51286 === (2))){
var state_51285__$1 = state_51285;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_51285__$1,(4),ch);
} else {
if((state_val_51286 === (11))){
var inst_51262 = (state_51285[(7)]);
var inst_51272 = (state_51285[(2)]);
var state_51285__$1 = state_51285;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_51285__$1,(8),inst_51272,inst_51262);
} else {
if((state_val_51286 === (9))){
var state_51285__$1 = state_51285;
var statearr_51296_52554 = state_51285__$1;
(statearr_51296_52554[(2)] = tc);

(statearr_51296_52554[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51286 === (5))){
var inst_51265 = cljs.core.async.close_BANG_(tc);
var inst_51266 = cljs.core.async.close_BANG_(fc);
var state_51285__$1 = (function (){var statearr_51297 = state_51285;
(statearr_51297[(8)] = inst_51265);

return statearr_51297;
})();
var statearr_51298_52555 = state_51285__$1;
(statearr_51298_52555[(2)] = inst_51266);

(statearr_51298_52555[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51286 === (14))){
var inst_51279 = (state_51285[(2)]);
var state_51285__$1 = state_51285;
var statearr_51299_52556 = state_51285__$1;
(statearr_51299_52556[(2)] = inst_51279);

(statearr_51299_52556[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51286 === (10))){
var state_51285__$1 = state_51285;
var statearr_51300_52557 = state_51285__$1;
(statearr_51300_52557[(2)] = fc);

(statearr_51300_52557[(1)] = (11));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51286 === (8))){
var inst_51274 = (state_51285[(2)]);
var state_51285__$1 = state_51285;
if(cljs.core.truth_(inst_51274)){
var statearr_51301_52558 = state_51285__$1;
(statearr_51301_52558[(1)] = (12));

} else {
var statearr_51302_52559 = state_51285__$1;
(statearr_51302_52559[(1)] = (13));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__50618__auto__ = null;
var cljs$core$async$state_machine__50618__auto____0 = (function (){
var statearr_51303 = [null,null,null,null,null,null,null,null,null];
(statearr_51303[(0)] = cljs$core$async$state_machine__50618__auto__);

(statearr_51303[(1)] = (1));

return statearr_51303;
});
var cljs$core$async$state_machine__50618__auto____1 = (function (state_51285){
while(true){
var ret_value__50619__auto__ = (function (){try{while(true){
var result__50620__auto__ = switch__50617__auto__(state_51285);
if(cljs.core.keyword_identical_QMARK_(result__50620__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__50620__auto__;
}
break;
}
}catch (e51304){var ex__50621__auto__ = e51304;
var statearr_51305_52560 = state_51285;
(statearr_51305_52560[(2)] = ex__50621__auto__);


if(cljs.core.seq((state_51285[(4)]))){
var statearr_51306_52561 = state_51285;
(statearr_51306_52561[(1)] = cljs.core.first((state_51285[(4)])));

} else {
throw ex__50621__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__50619__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__52562 = state_51285;
state_51285 = G__52562;
continue;
} else {
return ret_value__50619__auto__;
}
break;
}
});
cljs$core$async$state_machine__50618__auto__ = function(state_51285){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__50618__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__50618__auto____1.call(this,state_51285);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__50618__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__50618__auto____0;
cljs$core$async$state_machine__50618__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__50618__auto____1;
return cljs$core$async$state_machine__50618__auto__;
})()
})();
var state__50789__auto__ = (function (){var statearr_51307 = f__50788__auto__();
(statearr_51307[(6)] = c__50787__auto___52541);

return statearr_51307;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__50789__auto__);
}));


return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [tc,fc], null);
}));

(cljs.core.async.split.cljs$lang$maxFixedArity = 4);

/**
 * f should be a function of 2 arguments. Returns a channel containing
 *   the single result of applying f to init and the first item from the
 *   channel, then applying f to that result and the 2nd item, etc. If
 *   the channel closes without yielding items, returns init and f is not
 *   called. ch must close before reduce produces a result.
 */
cljs.core.async.reduce = (function cljs$core$async$reduce(f,init,ch){
var c__50787__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__50788__auto__ = (function (){var switch__50617__auto__ = (function (state_51329){
var state_val_51330 = (state_51329[(1)]);
if((state_val_51330 === (7))){
var inst_51325 = (state_51329[(2)]);
var state_51329__$1 = state_51329;
var statearr_51331_52563 = state_51329__$1;
(statearr_51331_52563[(2)] = inst_51325);

(statearr_51331_52563[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51330 === (1))){
var inst_51308 = init;
var inst_51309 = inst_51308;
var state_51329__$1 = (function (){var statearr_51332 = state_51329;
(statearr_51332[(7)] = inst_51309);

return statearr_51332;
})();
var statearr_51333_52564 = state_51329__$1;
(statearr_51333_52564[(2)] = null);

(statearr_51333_52564[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51330 === (4))){
var inst_51312 = (state_51329[(8)]);
var inst_51312__$1 = (state_51329[(2)]);
var inst_51313 = (inst_51312__$1 == null);
var state_51329__$1 = (function (){var statearr_51334 = state_51329;
(statearr_51334[(8)] = inst_51312__$1);

return statearr_51334;
})();
if(cljs.core.truth_(inst_51313)){
var statearr_51335_52565 = state_51329__$1;
(statearr_51335_52565[(1)] = (5));

} else {
var statearr_51336_52566 = state_51329__$1;
(statearr_51336_52566[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51330 === (6))){
var inst_51309 = (state_51329[(7)]);
var inst_51312 = (state_51329[(8)]);
var inst_51316 = (state_51329[(9)]);
var inst_51316__$1 = (f.cljs$core$IFn$_invoke$arity$2 ? f.cljs$core$IFn$_invoke$arity$2(inst_51309,inst_51312) : f.call(null,inst_51309,inst_51312));
var inst_51317 = cljs.core.reduced_QMARK_(inst_51316__$1);
var state_51329__$1 = (function (){var statearr_51337 = state_51329;
(statearr_51337[(9)] = inst_51316__$1);

return statearr_51337;
})();
if(inst_51317){
var statearr_51338_52567 = state_51329__$1;
(statearr_51338_52567[(1)] = (8));

} else {
var statearr_51339_52568 = state_51329__$1;
(statearr_51339_52568[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51330 === (3))){
var inst_51327 = (state_51329[(2)]);
var state_51329__$1 = state_51329;
return cljs.core.async.impl.ioc_helpers.return_chan(state_51329__$1,inst_51327);
} else {
if((state_val_51330 === (2))){
var state_51329__$1 = state_51329;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_51329__$1,(4),ch);
} else {
if((state_val_51330 === (9))){
var inst_51316 = (state_51329[(9)]);
var inst_51309 = inst_51316;
var state_51329__$1 = (function (){var statearr_51340 = state_51329;
(statearr_51340[(7)] = inst_51309);

return statearr_51340;
})();
var statearr_51341_52569 = state_51329__$1;
(statearr_51341_52569[(2)] = null);

(statearr_51341_52569[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51330 === (5))){
var inst_51309 = (state_51329[(7)]);
var state_51329__$1 = state_51329;
var statearr_51342_52570 = state_51329__$1;
(statearr_51342_52570[(2)] = inst_51309);

(statearr_51342_52570[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51330 === (10))){
var inst_51323 = (state_51329[(2)]);
var state_51329__$1 = state_51329;
var statearr_51343_52571 = state_51329__$1;
(statearr_51343_52571[(2)] = inst_51323);

(statearr_51343_52571[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51330 === (8))){
var inst_51316 = (state_51329[(9)]);
var inst_51319 = cljs.core.deref(inst_51316);
var state_51329__$1 = state_51329;
var statearr_51344_52572 = state_51329__$1;
(statearr_51344_52572[(2)] = inst_51319);

(statearr_51344_52572[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$reduce_$_state_machine__50618__auto__ = null;
var cljs$core$async$reduce_$_state_machine__50618__auto____0 = (function (){
var statearr_51345 = [null,null,null,null,null,null,null,null,null,null];
(statearr_51345[(0)] = cljs$core$async$reduce_$_state_machine__50618__auto__);

(statearr_51345[(1)] = (1));

return statearr_51345;
});
var cljs$core$async$reduce_$_state_machine__50618__auto____1 = (function (state_51329){
while(true){
var ret_value__50619__auto__ = (function (){try{while(true){
var result__50620__auto__ = switch__50617__auto__(state_51329);
if(cljs.core.keyword_identical_QMARK_(result__50620__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__50620__auto__;
}
break;
}
}catch (e51346){var ex__50621__auto__ = e51346;
var statearr_51347_52577 = state_51329;
(statearr_51347_52577[(2)] = ex__50621__auto__);


if(cljs.core.seq((state_51329[(4)]))){
var statearr_51348_52578 = state_51329;
(statearr_51348_52578[(1)] = cljs.core.first((state_51329[(4)])));

} else {
throw ex__50621__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__50619__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__52579 = state_51329;
state_51329 = G__52579;
continue;
} else {
return ret_value__50619__auto__;
}
break;
}
});
cljs$core$async$reduce_$_state_machine__50618__auto__ = function(state_51329){
switch(arguments.length){
case 0:
return cljs$core$async$reduce_$_state_machine__50618__auto____0.call(this);
case 1:
return cljs$core$async$reduce_$_state_machine__50618__auto____1.call(this,state_51329);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$reduce_$_state_machine__50618__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$reduce_$_state_machine__50618__auto____0;
cljs$core$async$reduce_$_state_machine__50618__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$reduce_$_state_machine__50618__auto____1;
return cljs$core$async$reduce_$_state_machine__50618__auto__;
})()
})();
var state__50789__auto__ = (function (){var statearr_51349 = f__50788__auto__();
(statearr_51349[(6)] = c__50787__auto__);

return statearr_51349;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__50789__auto__);
}));

return c__50787__auto__;
});
/**
 * async/reduces a channel with a transformation (xform f).
 *   Returns a channel containing the result.  ch must close before
 *   transduce produces a result.
 */
cljs.core.async.transduce = (function cljs$core$async$transduce(xform,f,init,ch){
var f__$1 = (xform.cljs$core$IFn$_invoke$arity$1 ? xform.cljs$core$IFn$_invoke$arity$1(f) : xform.call(null,f));
var c__50787__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__50788__auto__ = (function (){var switch__50617__auto__ = (function (state_51355){
var state_val_51356 = (state_51355[(1)]);
if((state_val_51356 === (1))){
var inst_51350 = cljs.core.async.reduce(f__$1,init,ch);
var state_51355__$1 = state_51355;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_51355__$1,(2),inst_51350);
} else {
if((state_val_51356 === (2))){
var inst_51352 = (state_51355[(2)]);
var inst_51353 = (f__$1.cljs$core$IFn$_invoke$arity$1 ? f__$1.cljs$core$IFn$_invoke$arity$1(inst_51352) : f__$1.call(null,inst_51352));
var state_51355__$1 = state_51355;
return cljs.core.async.impl.ioc_helpers.return_chan(state_51355__$1,inst_51353);
} else {
return null;
}
}
});
return (function() {
var cljs$core$async$transduce_$_state_machine__50618__auto__ = null;
var cljs$core$async$transduce_$_state_machine__50618__auto____0 = (function (){
var statearr_51357 = [null,null,null,null,null,null,null];
(statearr_51357[(0)] = cljs$core$async$transduce_$_state_machine__50618__auto__);

(statearr_51357[(1)] = (1));

return statearr_51357;
});
var cljs$core$async$transduce_$_state_machine__50618__auto____1 = (function (state_51355){
while(true){
var ret_value__50619__auto__ = (function (){try{while(true){
var result__50620__auto__ = switch__50617__auto__(state_51355);
if(cljs.core.keyword_identical_QMARK_(result__50620__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__50620__auto__;
}
break;
}
}catch (e51358){var ex__50621__auto__ = e51358;
var statearr_51359_52580 = state_51355;
(statearr_51359_52580[(2)] = ex__50621__auto__);


if(cljs.core.seq((state_51355[(4)]))){
var statearr_51360_52581 = state_51355;
(statearr_51360_52581[(1)] = cljs.core.first((state_51355[(4)])));

} else {
throw ex__50621__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__50619__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__52582 = state_51355;
state_51355 = G__52582;
continue;
} else {
return ret_value__50619__auto__;
}
break;
}
});
cljs$core$async$transduce_$_state_machine__50618__auto__ = function(state_51355){
switch(arguments.length){
case 0:
return cljs$core$async$transduce_$_state_machine__50618__auto____0.call(this);
case 1:
return cljs$core$async$transduce_$_state_machine__50618__auto____1.call(this,state_51355);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$transduce_$_state_machine__50618__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$transduce_$_state_machine__50618__auto____0;
cljs$core$async$transduce_$_state_machine__50618__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$transduce_$_state_machine__50618__auto____1;
return cljs$core$async$transduce_$_state_machine__50618__auto__;
})()
})();
var state__50789__auto__ = (function (){var statearr_51361 = f__50788__auto__();
(statearr_51361[(6)] = c__50787__auto__);

return statearr_51361;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__50789__auto__);
}));

return c__50787__auto__;
});
/**
 * Puts the contents of coll into the supplied channel.
 * 
 *   By default the channel will be closed after the items are copied,
 *   but can be determined by the close? parameter.
 * 
 *   Returns a channel which will close after the items are copied.
 */
cljs.core.async.onto_chan_BANG_ = (function cljs$core$async$onto_chan_BANG_(var_args){
var G__51363 = arguments.length;
switch (G__51363) {
case 2:
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$2 = (function (ch,coll){
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3(ch,coll,true);
}));

(cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3 = (function (ch,coll,close_QMARK_){
var c__50787__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__50788__auto__ = (function (){var switch__50617__auto__ = (function (state_51388){
var state_val_51389 = (state_51388[(1)]);
if((state_val_51389 === (7))){
var inst_51370 = (state_51388[(2)]);
var state_51388__$1 = state_51388;
var statearr_51390_52587 = state_51388__$1;
(statearr_51390_52587[(2)] = inst_51370);

(statearr_51390_52587[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51389 === (1))){
var inst_51364 = cljs.core.seq(coll);
var inst_51365 = inst_51364;
var state_51388__$1 = (function (){var statearr_51391 = state_51388;
(statearr_51391[(7)] = inst_51365);

return statearr_51391;
})();
var statearr_51392_52588 = state_51388__$1;
(statearr_51392_52588[(2)] = null);

(statearr_51392_52588[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51389 === (4))){
var inst_51365 = (state_51388[(7)]);
var inst_51368 = cljs.core.first(inst_51365);
var state_51388__$1 = state_51388;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_51388__$1,(7),ch,inst_51368);
} else {
if((state_val_51389 === (13))){
var inst_51382 = (state_51388[(2)]);
var state_51388__$1 = state_51388;
var statearr_51393_52589 = state_51388__$1;
(statearr_51393_52589[(2)] = inst_51382);

(statearr_51393_52589[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51389 === (6))){
var inst_51373 = (state_51388[(2)]);
var state_51388__$1 = state_51388;
if(cljs.core.truth_(inst_51373)){
var statearr_51394_52590 = state_51388__$1;
(statearr_51394_52590[(1)] = (8));

} else {
var statearr_51395_52591 = state_51388__$1;
(statearr_51395_52591[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51389 === (3))){
var inst_51386 = (state_51388[(2)]);
var state_51388__$1 = state_51388;
return cljs.core.async.impl.ioc_helpers.return_chan(state_51388__$1,inst_51386);
} else {
if((state_val_51389 === (12))){
var state_51388__$1 = state_51388;
var statearr_51396_52592 = state_51388__$1;
(statearr_51396_52592[(2)] = null);

(statearr_51396_52592[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51389 === (2))){
var inst_51365 = (state_51388[(7)]);
var state_51388__$1 = state_51388;
if(cljs.core.truth_(inst_51365)){
var statearr_51397_52593 = state_51388__$1;
(statearr_51397_52593[(1)] = (4));

} else {
var statearr_51398_52594 = state_51388__$1;
(statearr_51398_52594[(1)] = (5));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51389 === (11))){
var inst_51379 = cljs.core.async.close_BANG_(ch);
var state_51388__$1 = state_51388;
var statearr_51399_52595 = state_51388__$1;
(statearr_51399_52595[(2)] = inst_51379);

(statearr_51399_52595[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51389 === (9))){
var state_51388__$1 = state_51388;
if(cljs.core.truth_(close_QMARK_)){
var statearr_51400_52596 = state_51388__$1;
(statearr_51400_52596[(1)] = (11));

} else {
var statearr_51401_52597 = state_51388__$1;
(statearr_51401_52597[(1)] = (12));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51389 === (5))){
var inst_51365 = (state_51388[(7)]);
var state_51388__$1 = state_51388;
var statearr_51402_52598 = state_51388__$1;
(statearr_51402_52598[(2)] = inst_51365);

(statearr_51402_52598[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51389 === (10))){
var inst_51384 = (state_51388[(2)]);
var state_51388__$1 = state_51388;
var statearr_51403_52599 = state_51388__$1;
(statearr_51403_52599[(2)] = inst_51384);

(statearr_51403_52599[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51389 === (8))){
var inst_51365 = (state_51388[(7)]);
var inst_51375 = cljs.core.next(inst_51365);
var inst_51365__$1 = inst_51375;
var state_51388__$1 = (function (){var statearr_51404 = state_51388;
(statearr_51404[(7)] = inst_51365__$1);

return statearr_51404;
})();
var statearr_51405_52600 = state_51388__$1;
(statearr_51405_52600[(2)] = null);

(statearr_51405_52600[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__50618__auto__ = null;
var cljs$core$async$state_machine__50618__auto____0 = (function (){
var statearr_51406 = [null,null,null,null,null,null,null,null];
(statearr_51406[(0)] = cljs$core$async$state_machine__50618__auto__);

(statearr_51406[(1)] = (1));

return statearr_51406;
});
var cljs$core$async$state_machine__50618__auto____1 = (function (state_51388){
while(true){
var ret_value__50619__auto__ = (function (){try{while(true){
var result__50620__auto__ = switch__50617__auto__(state_51388);
if(cljs.core.keyword_identical_QMARK_(result__50620__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__50620__auto__;
}
break;
}
}catch (e51407){var ex__50621__auto__ = e51407;
var statearr_51408_52602 = state_51388;
(statearr_51408_52602[(2)] = ex__50621__auto__);


if(cljs.core.seq((state_51388[(4)]))){
var statearr_51409_52605 = state_51388;
(statearr_51409_52605[(1)] = cljs.core.first((state_51388[(4)])));

} else {
throw ex__50621__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__50619__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__52606 = state_51388;
state_51388 = G__52606;
continue;
} else {
return ret_value__50619__auto__;
}
break;
}
});
cljs$core$async$state_machine__50618__auto__ = function(state_51388){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__50618__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__50618__auto____1.call(this,state_51388);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__50618__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__50618__auto____0;
cljs$core$async$state_machine__50618__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__50618__auto____1;
return cljs$core$async$state_machine__50618__auto__;
})()
})();
var state__50789__auto__ = (function (){var statearr_51410 = f__50788__auto__();
(statearr_51410[(6)] = c__50787__auto__);

return statearr_51410;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__50789__auto__);
}));

return c__50787__auto__;
}));

(cljs.core.async.onto_chan_BANG_.cljs$lang$maxFixedArity = 3);

/**
 * Creates and returns a channel which contains the contents of coll,
 *   closing when exhausted.
 */
cljs.core.async.to_chan_BANG_ = (function cljs$core$async$to_chan_BANG_(coll){
var ch = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(cljs.core.bounded_count((100),coll));
cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$2(ch,coll);

return ch;
});
/**
 * Deprecated - use onto-chan!
 */
cljs.core.async.onto_chan = (function cljs$core$async$onto_chan(var_args){
var G__51412 = arguments.length;
switch (G__51412) {
case 2:
return cljs.core.async.onto_chan.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.onto_chan.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.onto_chan.cljs$core$IFn$_invoke$arity$2 = (function (ch,coll){
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3(ch,coll,true);
}));

(cljs.core.async.onto_chan.cljs$core$IFn$_invoke$arity$3 = (function (ch,coll,close_QMARK_){
return cljs.core.async.onto_chan_BANG_.cljs$core$IFn$_invoke$arity$3(ch,coll,close_QMARK_);
}));

(cljs.core.async.onto_chan.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - use to-chan!
 */
cljs.core.async.to_chan = (function cljs$core$async$to_chan(coll){
return cljs.core.async.to_chan_BANG_(coll);
});

/**
 * @interface
 */
cljs.core.async.Mux = function(){};

var cljs$core$async$Mux$muxch_STAR_$dyn_52608 = (function (_){
var x__5519__auto__ = (((_ == null))?null:_);
var m__5520__auto__ = (cljs.core.async.muxch_STAR_[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$1(_) : m__5520__auto__.call(null,_));
} else {
var m__5518__auto__ = (cljs.core.async.muxch_STAR_["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$1(_) : m__5518__auto__.call(null,_));
} else {
throw cljs.core.missing_protocol("Mux.muxch*",_);
}
}
});
cljs.core.async.muxch_STAR_ = (function cljs$core$async$muxch_STAR_(_){
if((((!((_ == null)))) && ((!((_.cljs$core$async$Mux$muxch_STAR_$arity$1 == null)))))){
return _.cljs$core$async$Mux$muxch_STAR_$arity$1(_);
} else {
return cljs$core$async$Mux$muxch_STAR_$dyn_52608(_);
}
});


/**
 * @interface
 */
cljs.core.async.Mult = function(){};

var cljs$core$async$Mult$tap_STAR_$dyn_52609 = (function (m,ch,close_QMARK_){
var x__5519__auto__ = (((m == null))?null:m);
var m__5520__auto__ = (cljs.core.async.tap_STAR_[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$3(m,ch,close_QMARK_) : m__5520__auto__.call(null,m,ch,close_QMARK_));
} else {
var m__5518__auto__ = (cljs.core.async.tap_STAR_["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$3(m,ch,close_QMARK_) : m__5518__auto__.call(null,m,ch,close_QMARK_));
} else {
throw cljs.core.missing_protocol("Mult.tap*",m);
}
}
});
cljs.core.async.tap_STAR_ = (function cljs$core$async$tap_STAR_(m,ch,close_QMARK_){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mult$tap_STAR_$arity$3 == null)))))){
return m.cljs$core$async$Mult$tap_STAR_$arity$3(m,ch,close_QMARK_);
} else {
return cljs$core$async$Mult$tap_STAR_$dyn_52609(m,ch,close_QMARK_);
}
});

var cljs$core$async$Mult$untap_STAR_$dyn_52610 = (function (m,ch){
var x__5519__auto__ = (((m == null))?null:m);
var m__5520__auto__ = (cljs.core.async.untap_STAR_[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5520__auto__.call(null,m,ch));
} else {
var m__5518__auto__ = (cljs.core.async.untap_STAR_["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5518__auto__.call(null,m,ch));
} else {
throw cljs.core.missing_protocol("Mult.untap*",m);
}
}
});
cljs.core.async.untap_STAR_ = (function cljs$core$async$untap_STAR_(m,ch){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mult$untap_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mult$untap_STAR_$arity$2(m,ch);
} else {
return cljs$core$async$Mult$untap_STAR_$dyn_52610(m,ch);
}
});

var cljs$core$async$Mult$untap_all_STAR_$dyn_52611 = (function (m){
var x__5519__auto__ = (((m == null))?null:m);
var m__5520__auto__ = (cljs.core.async.untap_all_STAR_[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$1(m) : m__5520__auto__.call(null,m));
} else {
var m__5518__auto__ = (cljs.core.async.untap_all_STAR_["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$1(m) : m__5518__auto__.call(null,m));
} else {
throw cljs.core.missing_protocol("Mult.untap-all*",m);
}
}
});
cljs.core.async.untap_all_STAR_ = (function cljs$core$async$untap_all_STAR_(m){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mult$untap_all_STAR_$arity$1 == null)))))){
return m.cljs$core$async$Mult$untap_all_STAR_$arity$1(m);
} else {
return cljs$core$async$Mult$untap_all_STAR_$dyn_52611(m);
}
});


/**
* @constructor
 * @implements {cljs.core.async.Mult}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.async.Mux}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async51413 = (function (ch,cs,meta51414){
this.ch = ch;
this.cs = cs;
this.meta51414 = meta51414;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async51413.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_51415,meta51414__$1){
var self__ = this;
var _51415__$1 = this;
return (new cljs.core.async.t_cljs$core$async51413(self__.ch,self__.cs,meta51414__$1));
}));

(cljs.core.async.t_cljs$core$async51413.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_51415){
var self__ = this;
var _51415__$1 = this;
return self__.meta51414;
}));

(cljs.core.async.t_cljs$core$async51413.prototype.cljs$core$async$Mux$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async51413.prototype.cljs$core$async$Mux$muxch_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.ch;
}));

(cljs.core.async.t_cljs$core$async51413.prototype.cljs$core$async$Mult$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async51413.prototype.cljs$core$async$Mult$tap_STAR_$arity$3 = (function (_,ch__$1,close_QMARK_){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(self__.cs,cljs.core.assoc,ch__$1,close_QMARK_);

return null;
}));

(cljs.core.async.t_cljs$core$async51413.prototype.cljs$core$async$Mult$untap_STAR_$arity$2 = (function (_,ch__$1){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.cs,cljs.core.dissoc,ch__$1);

return null;
}));

(cljs.core.async.t_cljs$core$async51413.prototype.cljs$core$async$Mult$untap_all_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.reset_BANG_(self__.cs,cljs.core.PersistentArrayMap.EMPTY);

return null;
}));

(cljs.core.async.t_cljs$core$async51413.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"cs","cs",-117024463,null),new cljs.core.Symbol(null,"meta51414","meta51414",1382600329,null)], null);
}));

(cljs.core.async.t_cljs$core$async51413.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async51413.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async51413");

(cljs.core.async.t_cljs$core$async51413.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"cljs.core.async/t_cljs$core$async51413");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async51413.
 */
cljs.core.async.__GT_t_cljs$core$async51413 = (function cljs$core$async$__GT_t_cljs$core$async51413(ch,cs,meta51414){
return (new cljs.core.async.t_cljs$core$async51413(ch,cs,meta51414));
});


/**
 * Creates and returns a mult(iple) of the supplied channel. Channels
 *   containing copies of the channel can be created with 'tap', and
 *   detached with 'untap'.
 * 
 *   Each item is distributed to all taps in parallel and synchronously,
 *   i.e. each tap must accept before the next item is distributed. Use
 *   buffering/windowing to prevent slow taps from holding up the mult.
 * 
 *   Items received when there are no taps get dropped.
 * 
 *   If a tap puts to a closed channel, it will be removed from the mult.
 */
cljs.core.async.mult = (function cljs$core$async$mult(ch){
var cs = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var m = (new cljs.core.async.t_cljs$core$async51413(ch,cs,cljs.core.PersistentArrayMap.EMPTY));
var dchan = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
var dctr = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var done = (function (_){
if((cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(dctr,cljs.core.dec) === (0))){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(dchan,true);
} else {
return null;
}
});
var c__50787__auto___52615 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__50788__auto__ = (function (){var switch__50617__auto__ = (function (state_51548){
var state_val_51549 = (state_51548[(1)]);
if((state_val_51549 === (7))){
var inst_51544 = (state_51548[(2)]);
var state_51548__$1 = state_51548;
var statearr_51550_52616 = state_51548__$1;
(statearr_51550_52616[(2)] = inst_51544);

(statearr_51550_52616[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51549 === (20))){
var inst_51449 = (state_51548[(7)]);
var inst_51461 = cljs.core.first(inst_51449);
var inst_51462 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_51461,(0),null);
var inst_51463 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_51461,(1),null);
var state_51548__$1 = (function (){var statearr_51551 = state_51548;
(statearr_51551[(8)] = inst_51462);

return statearr_51551;
})();
if(cljs.core.truth_(inst_51463)){
var statearr_51552_52617 = state_51548__$1;
(statearr_51552_52617[(1)] = (22));

} else {
var statearr_51553_52618 = state_51548__$1;
(statearr_51553_52618[(1)] = (23));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51549 === (27))){
var inst_51491 = (state_51548[(9)]);
var inst_51493 = (state_51548[(10)]);
var inst_51498 = (state_51548[(11)]);
var inst_51418 = (state_51548[(12)]);
var inst_51498__$1 = cljs.core._nth(inst_51491,inst_51493);
var inst_51499 = cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3(inst_51498__$1,inst_51418,done);
var state_51548__$1 = (function (){var statearr_51554 = state_51548;
(statearr_51554[(11)] = inst_51498__$1);

return statearr_51554;
})();
if(cljs.core.truth_(inst_51499)){
var statearr_51555_52619 = state_51548__$1;
(statearr_51555_52619[(1)] = (30));

} else {
var statearr_51556_52620 = state_51548__$1;
(statearr_51556_52620[(1)] = (31));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51549 === (1))){
var state_51548__$1 = state_51548;
var statearr_51557_52621 = state_51548__$1;
(statearr_51557_52621[(2)] = null);

(statearr_51557_52621[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51549 === (24))){
var inst_51449 = (state_51548[(7)]);
var inst_51468 = (state_51548[(2)]);
var inst_51469 = cljs.core.next(inst_51449);
var inst_51427 = inst_51469;
var inst_51428 = null;
var inst_51429 = (0);
var inst_51430 = (0);
var state_51548__$1 = (function (){var statearr_51558 = state_51548;
(statearr_51558[(13)] = inst_51468);

(statearr_51558[(14)] = inst_51427);

(statearr_51558[(15)] = inst_51428);

(statearr_51558[(16)] = inst_51429);

(statearr_51558[(17)] = inst_51430);

return statearr_51558;
})();
var statearr_51559_52622 = state_51548__$1;
(statearr_51559_52622[(2)] = null);

(statearr_51559_52622[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51549 === (39))){
var state_51548__$1 = state_51548;
var statearr_51563_52623 = state_51548__$1;
(statearr_51563_52623[(2)] = null);

(statearr_51563_52623[(1)] = (41));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51549 === (4))){
var inst_51418 = (state_51548[(12)]);
var inst_51418__$1 = (state_51548[(2)]);
var inst_51419 = (inst_51418__$1 == null);
var state_51548__$1 = (function (){var statearr_51564 = state_51548;
(statearr_51564[(12)] = inst_51418__$1);

return statearr_51564;
})();
if(cljs.core.truth_(inst_51419)){
var statearr_51565_52624 = state_51548__$1;
(statearr_51565_52624[(1)] = (5));

} else {
var statearr_51566_52625 = state_51548__$1;
(statearr_51566_52625[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51549 === (15))){
var inst_51430 = (state_51548[(17)]);
var inst_51427 = (state_51548[(14)]);
var inst_51428 = (state_51548[(15)]);
var inst_51429 = (state_51548[(16)]);
var inst_51445 = (state_51548[(2)]);
var inst_51446 = (inst_51430 + (1));
var tmp51560 = inst_51428;
var tmp51561 = inst_51427;
var tmp51562 = inst_51429;
var inst_51427__$1 = tmp51561;
var inst_51428__$1 = tmp51560;
var inst_51429__$1 = tmp51562;
var inst_51430__$1 = inst_51446;
var state_51548__$1 = (function (){var statearr_51567 = state_51548;
(statearr_51567[(18)] = inst_51445);

(statearr_51567[(14)] = inst_51427__$1);

(statearr_51567[(15)] = inst_51428__$1);

(statearr_51567[(16)] = inst_51429__$1);

(statearr_51567[(17)] = inst_51430__$1);

return statearr_51567;
})();
var statearr_51568_52626 = state_51548__$1;
(statearr_51568_52626[(2)] = null);

(statearr_51568_52626[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51549 === (21))){
var inst_51472 = (state_51548[(2)]);
var state_51548__$1 = state_51548;
var statearr_51572_52627 = state_51548__$1;
(statearr_51572_52627[(2)] = inst_51472);

(statearr_51572_52627[(1)] = (18));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51549 === (31))){
var inst_51498 = (state_51548[(11)]);
var inst_51502 = m.cljs$core$async$Mult$untap_STAR_$arity$2(null,inst_51498);
var state_51548__$1 = state_51548;
var statearr_51573_52628 = state_51548__$1;
(statearr_51573_52628[(2)] = inst_51502);

(statearr_51573_52628[(1)] = (32));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51549 === (32))){
var inst_51493 = (state_51548[(10)]);
var inst_51490 = (state_51548[(19)]);
var inst_51491 = (state_51548[(9)]);
var inst_51492 = (state_51548[(20)]);
var inst_51504 = (state_51548[(2)]);
var inst_51505 = (inst_51493 + (1));
var tmp51569 = inst_51492;
var tmp51570 = inst_51490;
var tmp51571 = inst_51491;
var inst_51490__$1 = tmp51570;
var inst_51491__$1 = tmp51571;
var inst_51492__$1 = tmp51569;
var inst_51493__$1 = inst_51505;
var state_51548__$1 = (function (){var statearr_51574 = state_51548;
(statearr_51574[(21)] = inst_51504);

(statearr_51574[(19)] = inst_51490__$1);

(statearr_51574[(9)] = inst_51491__$1);

(statearr_51574[(20)] = inst_51492__$1);

(statearr_51574[(10)] = inst_51493__$1);

return statearr_51574;
})();
var statearr_51575_52629 = state_51548__$1;
(statearr_51575_52629[(2)] = null);

(statearr_51575_52629[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51549 === (40))){
var inst_51517 = (state_51548[(22)]);
var inst_51521 = m.cljs$core$async$Mult$untap_STAR_$arity$2(null,inst_51517);
var state_51548__$1 = state_51548;
var statearr_51576_52630 = state_51548__$1;
(statearr_51576_52630[(2)] = inst_51521);

(statearr_51576_52630[(1)] = (41));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51549 === (33))){
var inst_51508 = (state_51548[(23)]);
var inst_51510 = cljs.core.chunked_seq_QMARK_(inst_51508);
var state_51548__$1 = state_51548;
if(inst_51510){
var statearr_51577_52631 = state_51548__$1;
(statearr_51577_52631[(1)] = (36));

} else {
var statearr_51578_52632 = state_51548__$1;
(statearr_51578_52632[(1)] = (37));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51549 === (13))){
var inst_51439 = (state_51548[(24)]);
var inst_51442 = cljs.core.async.close_BANG_(inst_51439);
var state_51548__$1 = state_51548;
var statearr_51579_52633 = state_51548__$1;
(statearr_51579_52633[(2)] = inst_51442);

(statearr_51579_52633[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51549 === (22))){
var inst_51462 = (state_51548[(8)]);
var inst_51465 = cljs.core.async.close_BANG_(inst_51462);
var state_51548__$1 = state_51548;
var statearr_51580_52634 = state_51548__$1;
(statearr_51580_52634[(2)] = inst_51465);

(statearr_51580_52634[(1)] = (24));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51549 === (36))){
var inst_51508 = (state_51548[(23)]);
var inst_51512 = cljs.core.chunk_first(inst_51508);
var inst_51513 = cljs.core.chunk_rest(inst_51508);
var inst_51514 = cljs.core.count(inst_51512);
var inst_51490 = inst_51513;
var inst_51491 = inst_51512;
var inst_51492 = inst_51514;
var inst_51493 = (0);
var state_51548__$1 = (function (){var statearr_51581 = state_51548;
(statearr_51581[(19)] = inst_51490);

(statearr_51581[(9)] = inst_51491);

(statearr_51581[(20)] = inst_51492);

(statearr_51581[(10)] = inst_51493);

return statearr_51581;
})();
var statearr_51582_52635 = state_51548__$1;
(statearr_51582_52635[(2)] = null);

(statearr_51582_52635[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51549 === (41))){
var inst_51508 = (state_51548[(23)]);
var inst_51523 = (state_51548[(2)]);
var inst_51524 = cljs.core.next(inst_51508);
var inst_51490 = inst_51524;
var inst_51491 = null;
var inst_51492 = (0);
var inst_51493 = (0);
var state_51548__$1 = (function (){var statearr_51583 = state_51548;
(statearr_51583[(25)] = inst_51523);

(statearr_51583[(19)] = inst_51490);

(statearr_51583[(9)] = inst_51491);

(statearr_51583[(20)] = inst_51492);

(statearr_51583[(10)] = inst_51493);

return statearr_51583;
})();
var statearr_51584_52636 = state_51548__$1;
(statearr_51584_52636[(2)] = null);

(statearr_51584_52636[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51549 === (43))){
var state_51548__$1 = state_51548;
var statearr_51585_52637 = state_51548__$1;
(statearr_51585_52637[(2)] = null);

(statearr_51585_52637[(1)] = (44));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51549 === (29))){
var inst_51532 = (state_51548[(2)]);
var state_51548__$1 = state_51548;
var statearr_51586_52638 = state_51548__$1;
(statearr_51586_52638[(2)] = inst_51532);

(statearr_51586_52638[(1)] = (26));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51549 === (44))){
var inst_51541 = (state_51548[(2)]);
var state_51548__$1 = (function (){var statearr_51587 = state_51548;
(statearr_51587[(26)] = inst_51541);

return statearr_51587;
})();
var statearr_51588_52639 = state_51548__$1;
(statearr_51588_52639[(2)] = null);

(statearr_51588_52639[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51549 === (6))){
var inst_51482 = (state_51548[(27)]);
var inst_51481 = cljs.core.deref(cs);
var inst_51482__$1 = cljs.core.keys(inst_51481);
var inst_51483 = cljs.core.count(inst_51482__$1);
var inst_51484 = cljs.core.reset_BANG_(dctr,inst_51483);
var inst_51489 = cljs.core.seq(inst_51482__$1);
var inst_51490 = inst_51489;
var inst_51491 = null;
var inst_51492 = (0);
var inst_51493 = (0);
var state_51548__$1 = (function (){var statearr_51589 = state_51548;
(statearr_51589[(27)] = inst_51482__$1);

(statearr_51589[(28)] = inst_51484);

(statearr_51589[(19)] = inst_51490);

(statearr_51589[(9)] = inst_51491);

(statearr_51589[(20)] = inst_51492);

(statearr_51589[(10)] = inst_51493);

return statearr_51589;
})();
var statearr_51590_52642 = state_51548__$1;
(statearr_51590_52642[(2)] = null);

(statearr_51590_52642[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51549 === (28))){
var inst_51490 = (state_51548[(19)]);
var inst_51508 = (state_51548[(23)]);
var inst_51508__$1 = cljs.core.seq(inst_51490);
var state_51548__$1 = (function (){var statearr_51591 = state_51548;
(statearr_51591[(23)] = inst_51508__$1);

return statearr_51591;
})();
if(inst_51508__$1){
var statearr_51592_52643 = state_51548__$1;
(statearr_51592_52643[(1)] = (33));

} else {
var statearr_51593_52644 = state_51548__$1;
(statearr_51593_52644[(1)] = (34));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51549 === (25))){
var inst_51493 = (state_51548[(10)]);
var inst_51492 = (state_51548[(20)]);
var inst_51495 = (inst_51493 < inst_51492);
var inst_51496 = inst_51495;
var state_51548__$1 = state_51548;
if(cljs.core.truth_(inst_51496)){
var statearr_51594_52645 = state_51548__$1;
(statearr_51594_52645[(1)] = (27));

} else {
var statearr_51595_52646 = state_51548__$1;
(statearr_51595_52646[(1)] = (28));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51549 === (34))){
var state_51548__$1 = state_51548;
var statearr_51596_52648 = state_51548__$1;
(statearr_51596_52648[(2)] = null);

(statearr_51596_52648[(1)] = (35));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51549 === (17))){
var state_51548__$1 = state_51548;
var statearr_51597_52649 = state_51548__$1;
(statearr_51597_52649[(2)] = null);

(statearr_51597_52649[(1)] = (18));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51549 === (3))){
var inst_51546 = (state_51548[(2)]);
var state_51548__$1 = state_51548;
return cljs.core.async.impl.ioc_helpers.return_chan(state_51548__$1,inst_51546);
} else {
if((state_val_51549 === (12))){
var inst_51477 = (state_51548[(2)]);
var state_51548__$1 = state_51548;
var statearr_51598_52650 = state_51548__$1;
(statearr_51598_52650[(2)] = inst_51477);

(statearr_51598_52650[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51549 === (2))){
var state_51548__$1 = state_51548;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_51548__$1,(4),ch);
} else {
if((state_val_51549 === (23))){
var state_51548__$1 = state_51548;
var statearr_51599_52652 = state_51548__$1;
(statearr_51599_52652[(2)] = null);

(statearr_51599_52652[(1)] = (24));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51549 === (35))){
var inst_51530 = (state_51548[(2)]);
var state_51548__$1 = state_51548;
var statearr_51600_52653 = state_51548__$1;
(statearr_51600_52653[(2)] = inst_51530);

(statearr_51600_52653[(1)] = (29));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51549 === (19))){
var inst_51449 = (state_51548[(7)]);
var inst_51453 = cljs.core.chunk_first(inst_51449);
var inst_51454 = cljs.core.chunk_rest(inst_51449);
var inst_51455 = cljs.core.count(inst_51453);
var inst_51427 = inst_51454;
var inst_51428 = inst_51453;
var inst_51429 = inst_51455;
var inst_51430 = (0);
var state_51548__$1 = (function (){var statearr_51601 = state_51548;
(statearr_51601[(14)] = inst_51427);

(statearr_51601[(15)] = inst_51428);

(statearr_51601[(16)] = inst_51429);

(statearr_51601[(17)] = inst_51430);

return statearr_51601;
})();
var statearr_51602_52654 = state_51548__$1;
(statearr_51602_52654[(2)] = null);

(statearr_51602_52654[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51549 === (11))){
var inst_51427 = (state_51548[(14)]);
var inst_51449 = (state_51548[(7)]);
var inst_51449__$1 = cljs.core.seq(inst_51427);
var state_51548__$1 = (function (){var statearr_51603 = state_51548;
(statearr_51603[(7)] = inst_51449__$1);

return statearr_51603;
})();
if(inst_51449__$1){
var statearr_51604_52655 = state_51548__$1;
(statearr_51604_52655[(1)] = (16));

} else {
var statearr_51605_52656 = state_51548__$1;
(statearr_51605_52656[(1)] = (17));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51549 === (9))){
var inst_51479 = (state_51548[(2)]);
var state_51548__$1 = state_51548;
var statearr_51606_52657 = state_51548__$1;
(statearr_51606_52657[(2)] = inst_51479);

(statearr_51606_52657[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51549 === (5))){
var inst_51425 = cljs.core.deref(cs);
var inst_51426 = cljs.core.seq(inst_51425);
var inst_51427 = inst_51426;
var inst_51428 = null;
var inst_51429 = (0);
var inst_51430 = (0);
var state_51548__$1 = (function (){var statearr_51607 = state_51548;
(statearr_51607[(14)] = inst_51427);

(statearr_51607[(15)] = inst_51428);

(statearr_51607[(16)] = inst_51429);

(statearr_51607[(17)] = inst_51430);

return statearr_51607;
})();
var statearr_51608_52658 = state_51548__$1;
(statearr_51608_52658[(2)] = null);

(statearr_51608_52658[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51549 === (14))){
var state_51548__$1 = state_51548;
var statearr_51609_52659 = state_51548__$1;
(statearr_51609_52659[(2)] = null);

(statearr_51609_52659[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51549 === (45))){
var inst_51538 = (state_51548[(2)]);
var state_51548__$1 = state_51548;
var statearr_51610_52660 = state_51548__$1;
(statearr_51610_52660[(2)] = inst_51538);

(statearr_51610_52660[(1)] = (44));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51549 === (26))){
var inst_51482 = (state_51548[(27)]);
var inst_51534 = (state_51548[(2)]);
var inst_51535 = cljs.core.seq(inst_51482);
var state_51548__$1 = (function (){var statearr_51611 = state_51548;
(statearr_51611[(29)] = inst_51534);

return statearr_51611;
})();
if(inst_51535){
var statearr_51612_52661 = state_51548__$1;
(statearr_51612_52661[(1)] = (42));

} else {
var statearr_51613_52662 = state_51548__$1;
(statearr_51613_52662[(1)] = (43));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51549 === (16))){
var inst_51449 = (state_51548[(7)]);
var inst_51451 = cljs.core.chunked_seq_QMARK_(inst_51449);
var state_51548__$1 = state_51548;
if(inst_51451){
var statearr_51614_52663 = state_51548__$1;
(statearr_51614_52663[(1)] = (19));

} else {
var statearr_51615_52664 = state_51548__$1;
(statearr_51615_52664[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51549 === (38))){
var inst_51527 = (state_51548[(2)]);
var state_51548__$1 = state_51548;
var statearr_51616_52665 = state_51548__$1;
(statearr_51616_52665[(2)] = inst_51527);

(statearr_51616_52665[(1)] = (35));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51549 === (30))){
var state_51548__$1 = state_51548;
var statearr_51617_52666 = state_51548__$1;
(statearr_51617_52666[(2)] = null);

(statearr_51617_52666[(1)] = (32));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51549 === (10))){
var inst_51428 = (state_51548[(15)]);
var inst_51430 = (state_51548[(17)]);
var inst_51438 = cljs.core._nth(inst_51428,inst_51430);
var inst_51439 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_51438,(0),null);
var inst_51440 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_51438,(1),null);
var state_51548__$1 = (function (){var statearr_51618 = state_51548;
(statearr_51618[(24)] = inst_51439);

return statearr_51618;
})();
if(cljs.core.truth_(inst_51440)){
var statearr_51619_52671 = state_51548__$1;
(statearr_51619_52671[(1)] = (13));

} else {
var statearr_51620_52672 = state_51548__$1;
(statearr_51620_52672[(1)] = (14));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51549 === (18))){
var inst_51475 = (state_51548[(2)]);
var state_51548__$1 = state_51548;
var statearr_51621_52673 = state_51548__$1;
(statearr_51621_52673[(2)] = inst_51475);

(statearr_51621_52673[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51549 === (42))){
var state_51548__$1 = state_51548;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_51548__$1,(45),dchan);
} else {
if((state_val_51549 === (37))){
var inst_51508 = (state_51548[(23)]);
var inst_51517 = (state_51548[(22)]);
var inst_51418 = (state_51548[(12)]);
var inst_51517__$1 = cljs.core.first(inst_51508);
var inst_51518 = cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$3(inst_51517__$1,inst_51418,done);
var state_51548__$1 = (function (){var statearr_51622 = state_51548;
(statearr_51622[(22)] = inst_51517__$1);

return statearr_51622;
})();
if(cljs.core.truth_(inst_51518)){
var statearr_51623_52677 = state_51548__$1;
(statearr_51623_52677[(1)] = (39));

} else {
var statearr_51624_52678 = state_51548__$1;
(statearr_51624_52678[(1)] = (40));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51549 === (8))){
var inst_51430 = (state_51548[(17)]);
var inst_51429 = (state_51548[(16)]);
var inst_51432 = (inst_51430 < inst_51429);
var inst_51433 = inst_51432;
var state_51548__$1 = state_51548;
if(cljs.core.truth_(inst_51433)){
var statearr_51625_52679 = state_51548__$1;
(statearr_51625_52679[(1)] = (10));

} else {
var statearr_51626_52680 = state_51548__$1;
(statearr_51626_52680[(1)] = (11));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$mult_$_state_machine__50618__auto__ = null;
var cljs$core$async$mult_$_state_machine__50618__auto____0 = (function (){
var statearr_51627 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_51627[(0)] = cljs$core$async$mult_$_state_machine__50618__auto__);

(statearr_51627[(1)] = (1));

return statearr_51627;
});
var cljs$core$async$mult_$_state_machine__50618__auto____1 = (function (state_51548){
while(true){
var ret_value__50619__auto__ = (function (){try{while(true){
var result__50620__auto__ = switch__50617__auto__(state_51548);
if(cljs.core.keyword_identical_QMARK_(result__50620__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__50620__auto__;
}
break;
}
}catch (e51628){var ex__50621__auto__ = e51628;
var statearr_51629_52681 = state_51548;
(statearr_51629_52681[(2)] = ex__50621__auto__);


if(cljs.core.seq((state_51548[(4)]))){
var statearr_51630_52682 = state_51548;
(statearr_51630_52682[(1)] = cljs.core.first((state_51548[(4)])));

} else {
throw ex__50621__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__50619__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__52683 = state_51548;
state_51548 = G__52683;
continue;
} else {
return ret_value__50619__auto__;
}
break;
}
});
cljs$core$async$mult_$_state_machine__50618__auto__ = function(state_51548){
switch(arguments.length){
case 0:
return cljs$core$async$mult_$_state_machine__50618__auto____0.call(this);
case 1:
return cljs$core$async$mult_$_state_machine__50618__auto____1.call(this,state_51548);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$mult_$_state_machine__50618__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$mult_$_state_machine__50618__auto____0;
cljs$core$async$mult_$_state_machine__50618__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$mult_$_state_machine__50618__auto____1;
return cljs$core$async$mult_$_state_machine__50618__auto__;
})()
})();
var state__50789__auto__ = (function (){var statearr_51631 = f__50788__auto__();
(statearr_51631[(6)] = c__50787__auto___52615);

return statearr_51631;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__50789__auto__);
}));


return m;
});
/**
 * Copies the mult source onto the supplied channel.
 * 
 *   By default the channel will be closed when the source closes,
 *   but can be determined by the close? parameter.
 */
cljs.core.async.tap = (function cljs$core$async$tap(var_args){
var G__51633 = arguments.length;
switch (G__51633) {
case 2:
return cljs.core.async.tap.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.tap.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.tap.cljs$core$IFn$_invoke$arity$2 = (function (mult,ch){
return cljs.core.async.tap.cljs$core$IFn$_invoke$arity$3(mult,ch,true);
}));

(cljs.core.async.tap.cljs$core$IFn$_invoke$arity$3 = (function (mult,ch,close_QMARK_){
cljs.core.async.tap_STAR_(mult,ch,close_QMARK_);

return ch;
}));

(cljs.core.async.tap.cljs$lang$maxFixedArity = 3);

/**
 * Disconnects a target channel from a mult
 */
cljs.core.async.untap = (function cljs$core$async$untap(mult,ch){
return cljs.core.async.untap_STAR_(mult,ch);
});
/**
 * Disconnects all target channels from a mult
 */
cljs.core.async.untap_all = (function cljs$core$async$untap_all(mult){
return cljs.core.async.untap_all_STAR_(mult);
});

/**
 * @interface
 */
cljs.core.async.Mix = function(){};

var cljs$core$async$Mix$admix_STAR_$dyn_52685 = (function (m,ch){
var x__5519__auto__ = (((m == null))?null:m);
var m__5520__auto__ = (cljs.core.async.admix_STAR_[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5520__auto__.call(null,m,ch));
} else {
var m__5518__auto__ = (cljs.core.async.admix_STAR_["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5518__auto__.call(null,m,ch));
} else {
throw cljs.core.missing_protocol("Mix.admix*",m);
}
}
});
cljs.core.async.admix_STAR_ = (function cljs$core$async$admix_STAR_(m,ch){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$admix_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mix$admix_STAR_$arity$2(m,ch);
} else {
return cljs$core$async$Mix$admix_STAR_$dyn_52685(m,ch);
}
});

var cljs$core$async$Mix$unmix_STAR_$dyn_52686 = (function (m,ch){
var x__5519__auto__ = (((m == null))?null:m);
var m__5520__auto__ = (cljs.core.async.unmix_STAR_[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5520__auto__.call(null,m,ch));
} else {
var m__5518__auto__ = (cljs.core.async.unmix_STAR_["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$2(m,ch) : m__5518__auto__.call(null,m,ch));
} else {
throw cljs.core.missing_protocol("Mix.unmix*",m);
}
}
});
cljs.core.async.unmix_STAR_ = (function cljs$core$async$unmix_STAR_(m,ch){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$unmix_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mix$unmix_STAR_$arity$2(m,ch);
} else {
return cljs$core$async$Mix$unmix_STAR_$dyn_52686(m,ch);
}
});

var cljs$core$async$Mix$unmix_all_STAR_$dyn_52690 = (function (m){
var x__5519__auto__ = (((m == null))?null:m);
var m__5520__auto__ = (cljs.core.async.unmix_all_STAR_[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$1(m) : m__5520__auto__.call(null,m));
} else {
var m__5518__auto__ = (cljs.core.async.unmix_all_STAR_["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$1(m) : m__5518__auto__.call(null,m));
} else {
throw cljs.core.missing_protocol("Mix.unmix-all*",m);
}
}
});
cljs.core.async.unmix_all_STAR_ = (function cljs$core$async$unmix_all_STAR_(m){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$unmix_all_STAR_$arity$1 == null)))))){
return m.cljs$core$async$Mix$unmix_all_STAR_$arity$1(m);
} else {
return cljs$core$async$Mix$unmix_all_STAR_$dyn_52690(m);
}
});

var cljs$core$async$Mix$toggle_STAR_$dyn_52691 = (function (m,state_map){
var x__5519__auto__ = (((m == null))?null:m);
var m__5520__auto__ = (cljs.core.async.toggle_STAR_[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$2(m,state_map) : m__5520__auto__.call(null,m,state_map));
} else {
var m__5518__auto__ = (cljs.core.async.toggle_STAR_["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$2(m,state_map) : m__5518__auto__.call(null,m,state_map));
} else {
throw cljs.core.missing_protocol("Mix.toggle*",m);
}
}
});
cljs.core.async.toggle_STAR_ = (function cljs$core$async$toggle_STAR_(m,state_map){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$toggle_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mix$toggle_STAR_$arity$2(m,state_map);
} else {
return cljs$core$async$Mix$toggle_STAR_$dyn_52691(m,state_map);
}
});

var cljs$core$async$Mix$solo_mode_STAR_$dyn_52695 = (function (m,mode){
var x__5519__auto__ = (((m == null))?null:m);
var m__5520__auto__ = (cljs.core.async.solo_mode_STAR_[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$2(m,mode) : m__5520__auto__.call(null,m,mode));
} else {
var m__5518__auto__ = (cljs.core.async.solo_mode_STAR_["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$2(m,mode) : m__5518__auto__.call(null,m,mode));
} else {
throw cljs.core.missing_protocol("Mix.solo-mode*",m);
}
}
});
cljs.core.async.solo_mode_STAR_ = (function cljs$core$async$solo_mode_STAR_(m,mode){
if((((!((m == null)))) && ((!((m.cljs$core$async$Mix$solo_mode_STAR_$arity$2 == null)))))){
return m.cljs$core$async$Mix$solo_mode_STAR_$arity$2(m,mode);
} else {
return cljs$core$async$Mix$solo_mode_STAR_$dyn_52695(m,mode);
}
});

cljs.core.async.ioc_alts_BANG_ = (function cljs$core$async$ioc_alts_BANG_(var_args){
var args__5903__auto__ = [];
var len__5897__auto___52696 = arguments.length;
var i__5898__auto___52697 = (0);
while(true){
if((i__5898__auto___52697 < len__5897__auto___52696)){
args__5903__auto__.push((arguments[i__5898__auto___52697]));

var G__52698 = (i__5898__auto___52697 + (1));
i__5898__auto___52697 = G__52698;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((3) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((3)),(0),null)):null);
return cljs.core.async.ioc_alts_BANG_.cljs$core$IFn$_invoke$arity$variadic((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),argseq__5904__auto__);
});

(cljs.core.async.ioc_alts_BANG_.cljs$core$IFn$_invoke$arity$variadic = (function (state,cont_block,ports,p__51638){
var map__51639 = p__51638;
var map__51639__$1 = cljs.core.__destructure_map(map__51639);
var opts = map__51639__$1;
var statearr_51640_52699 = state;
(statearr_51640_52699[(1)] = cont_block);


var temp__5825__auto__ = cljs.core.async.do_alts((function (val){
var statearr_51641_52700 = state;
(statearr_51641_52700[(2)] = val);


return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state);
}),ports,opts);
if(cljs.core.truth_(temp__5825__auto__)){
var cb = temp__5825__auto__;
var statearr_51642_52701 = state;
(statearr_51642_52701[(2)] = cljs.core.deref(cb));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}));

(cljs.core.async.ioc_alts_BANG_.cljs$lang$maxFixedArity = (3));

/** @this {Function} */
(cljs.core.async.ioc_alts_BANG_.cljs$lang$applyTo = (function (seq51634){
var G__51635 = cljs.core.first(seq51634);
var seq51634__$1 = cljs.core.next(seq51634);
var G__51636 = cljs.core.first(seq51634__$1);
var seq51634__$2 = cljs.core.next(seq51634__$1);
var G__51637 = cljs.core.first(seq51634__$2);
var seq51634__$3 = cljs.core.next(seq51634__$2);
var self__5882__auto__ = this;
return self__5882__auto__.cljs$core$IFn$_invoke$arity$variadic(G__51635,G__51636,G__51637,seq51634__$3);
}));


/**
* @constructor
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.async.Mix}
 * @implements {cljs.core.async.Mux}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async51643 = (function (change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,meta51644){
this.change = change;
this.solo_mode = solo_mode;
this.pick = pick;
this.cs = cs;
this.calc_state = calc_state;
this.out = out;
this.changed = changed;
this.solo_modes = solo_modes;
this.attrs = attrs;
this.meta51644 = meta51644;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async51643.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_51645,meta51644__$1){
var self__ = this;
var _51645__$1 = this;
return (new cljs.core.async.t_cljs$core$async51643(self__.change,self__.solo_mode,self__.pick,self__.cs,self__.calc_state,self__.out,self__.changed,self__.solo_modes,self__.attrs,meta51644__$1));
}));

(cljs.core.async.t_cljs$core$async51643.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_51645){
var self__ = this;
var _51645__$1 = this;
return self__.meta51644;
}));

(cljs.core.async.t_cljs$core$async51643.prototype.cljs$core$async$Mux$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async51643.prototype.cljs$core$async$Mux$muxch_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.out;
}));

(cljs.core.async.t_cljs$core$async51643.prototype.cljs$core$async$Mix$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async51643.prototype.cljs$core$async$Mix$admix_STAR_$arity$2 = (function (_,ch){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(self__.cs,cljs.core.assoc,ch,cljs.core.PersistentArrayMap.EMPTY);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async51643.prototype.cljs$core$async$Mix$unmix_STAR_$arity$2 = (function (_,ch){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.cs,cljs.core.dissoc,ch);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async51643.prototype.cljs$core$async$Mix$unmix_all_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
cljs.core.reset_BANG_(self__.cs,cljs.core.PersistentArrayMap.EMPTY);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async51643.prototype.cljs$core$async$Mix$toggle_STAR_$arity$2 = (function (_,state_map){
var self__ = this;
var ___$1 = this;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.cs,cljs.core.partial.cljs$core$IFn$_invoke$arity$2(cljs.core.merge_with,cljs.core.merge),state_map);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async51643.prototype.cljs$core$async$Mix$solo_mode_STAR_$arity$2 = (function (_,mode){
var self__ = this;
var ___$1 = this;
if(cljs.core.truth_((self__.solo_modes.cljs$core$IFn$_invoke$arity$1 ? self__.solo_modes.cljs$core$IFn$_invoke$arity$1(mode) : self__.solo_modes.call(null,mode)))){
} else {
throw (new Error((""+"Assert failed: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1((""+"mode must be one of: "+cljs.core.str.cljs$core$IFn$_invoke$arity$1(self__.solo_modes)))+"\n"+"(solo-modes mode)")));
}

cljs.core.reset_BANG_(self__.solo_mode,mode);

return (self__.changed.cljs$core$IFn$_invoke$arity$0 ? self__.changed.cljs$core$IFn$_invoke$arity$0() : self__.changed.call(null));
}));

(cljs.core.async.t_cljs$core$async51643.getBasis = (function (){
return new cljs.core.PersistentVector(null, 10, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"change","change",477485025,null),new cljs.core.Symbol(null,"solo-mode","solo-mode",2031788074,null),new cljs.core.Symbol(null,"pick","pick",1300068175,null),new cljs.core.Symbol(null,"cs","cs",-117024463,null),new cljs.core.Symbol(null,"calc-state","calc-state",-349968968,null),new cljs.core.Symbol(null,"out","out",729986010,null),new cljs.core.Symbol(null,"changed","changed",-2083710852,null),new cljs.core.Symbol(null,"solo-modes","solo-modes",882180540,null),new cljs.core.Symbol(null,"attrs","attrs",-450137186,null),new cljs.core.Symbol(null,"meta51644","meta51644",1590280160,null)], null);
}));

(cljs.core.async.t_cljs$core$async51643.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async51643.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async51643");

(cljs.core.async.t_cljs$core$async51643.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"cljs.core.async/t_cljs$core$async51643");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async51643.
 */
cljs.core.async.__GT_t_cljs$core$async51643 = (function cljs$core$async$__GT_t_cljs$core$async51643(change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,meta51644){
return (new cljs.core.async.t_cljs$core$async51643(change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,meta51644));
});


/**
 * Creates and returns a mix of one or more input channels which will
 *   be put on the supplied out channel. Input sources can be added to
 *   the mix with 'admix', and removed with 'unmix'. A mix supports
 *   soloing, muting and pausing multiple inputs atomically using
 *   'toggle', and can solo using either muting or pausing as determined
 *   by 'solo-mode'.
 * 
 *   Each channel can have zero or more boolean modes set via 'toggle':
 * 
 *   :solo - when true, only this (ond other soloed) channel(s) will appear
 *        in the mix output channel. :mute and :pause states of soloed
 *        channels are ignored. If solo-mode is :mute, non-soloed
 *        channels are muted, if :pause, non-soloed channels are
 *        paused.
 * 
 *   :mute - muted channels will have their contents consumed but not included in the mix
 *   :pause - paused channels will not have their contents consumed (and thus also not included in the mix)
 */
cljs.core.async.mix = (function cljs$core$async$mix(out){
var cs = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var solo_modes = new cljs.core.PersistentHashSet(null, new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"pause","pause",-2095325672),null,new cljs.core.Keyword(null,"mute","mute",1151223646),null], null), null);
var attrs = cljs.core.conj.cljs$core$IFn$_invoke$arity$2(solo_modes,new cljs.core.Keyword(null,"solo","solo",-316350075));
var solo_mode = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(new cljs.core.Keyword(null,"mute","mute",1151223646));
var change = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(cljs.core.async.sliding_buffer((1)));
var changed = (function (){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(change,true);
});
var pick = (function (attr,chs){
return cljs.core.reduce_kv((function (ret,c,v){
if(cljs.core.truth_((attr.cljs$core$IFn$_invoke$arity$1 ? attr.cljs$core$IFn$_invoke$arity$1(v) : attr.call(null,v)))){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(ret,c);
} else {
return ret;
}
}),cljs.core.PersistentHashSet.EMPTY,chs);
});
var calc_state = (function (){
var chs = cljs.core.deref(cs);
var mode = cljs.core.deref(solo_mode);
var solos = pick(new cljs.core.Keyword(null,"solo","solo",-316350075),chs);
var pauses = pick(new cljs.core.Keyword(null,"pause","pause",-2095325672),chs);
return new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"solos","solos",1441458643),solos,new cljs.core.Keyword(null,"mutes","mutes",1068806309),pick(new cljs.core.Keyword(null,"mute","mute",1151223646),chs),new cljs.core.Keyword(null,"reads","reads",-1215067361),cljs.core.conj.cljs$core$IFn$_invoke$arity$2(((((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(mode,new cljs.core.Keyword(null,"pause","pause",-2095325672))) && (cljs.core.seq(solos))))?cljs.core.vec(solos):cljs.core.vec(cljs.core.remove.cljs$core$IFn$_invoke$arity$2(pauses,cljs.core.keys(chs)))),change)], null);
});
var m = (new cljs.core.async.t_cljs$core$async51643(change,solo_mode,pick,cs,calc_state,out,changed,solo_modes,attrs,cljs.core.PersistentArrayMap.EMPTY));
var c__50787__auto___52709 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__50788__auto__ = (function (){var switch__50617__auto__ = (function (state_51713){
var state_val_51714 = (state_51713[(1)]);
if((state_val_51714 === (7))){
var inst_51673 = (state_51713[(2)]);
var state_51713__$1 = state_51713;
if(cljs.core.truth_(inst_51673)){
var statearr_51715_52710 = state_51713__$1;
(statearr_51715_52710[(1)] = (8));

} else {
var statearr_51716_52711 = state_51713__$1;
(statearr_51716_52711[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51714 === (20))){
var inst_51666 = (state_51713[(7)]);
var state_51713__$1 = state_51713;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_51713__$1,(23),out,inst_51666);
} else {
if((state_val_51714 === (1))){
var inst_51649 = calc_state();
var inst_51650 = cljs.core.__destructure_map(inst_51649);
var inst_51651 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_51650,new cljs.core.Keyword(null,"solos","solos",1441458643));
var inst_51652 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_51650,new cljs.core.Keyword(null,"mutes","mutes",1068806309));
var inst_51653 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_51650,new cljs.core.Keyword(null,"reads","reads",-1215067361));
var inst_51654 = inst_51649;
var state_51713__$1 = (function (){var statearr_51717 = state_51713;
(statearr_51717[(8)] = inst_51651);

(statearr_51717[(9)] = inst_51652);

(statearr_51717[(10)] = inst_51653);

(statearr_51717[(11)] = inst_51654);

return statearr_51717;
})();
var statearr_51718_52712 = state_51713__$1;
(statearr_51718_52712[(2)] = null);

(statearr_51718_52712[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51714 === (24))){
var inst_51657 = (state_51713[(12)]);
var inst_51654 = inst_51657;
var state_51713__$1 = (function (){var statearr_51719 = state_51713;
(statearr_51719[(11)] = inst_51654);

return statearr_51719;
})();
var statearr_51720_52713 = state_51713__$1;
(statearr_51720_52713[(2)] = null);

(statearr_51720_52713[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51714 === (4))){
var inst_51666 = (state_51713[(7)]);
var inst_51668 = (state_51713[(13)]);
var inst_51665 = (state_51713[(2)]);
var inst_51666__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_51665,(0),null);
var inst_51667 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_51665,(1),null);
var inst_51668__$1 = (inst_51666__$1 == null);
var state_51713__$1 = (function (){var statearr_51721 = state_51713;
(statearr_51721[(7)] = inst_51666__$1);

(statearr_51721[(14)] = inst_51667);

(statearr_51721[(13)] = inst_51668__$1);

return statearr_51721;
})();
if(cljs.core.truth_(inst_51668__$1)){
var statearr_51722_52714 = state_51713__$1;
(statearr_51722_52714[(1)] = (5));

} else {
var statearr_51723_52715 = state_51713__$1;
(statearr_51723_52715[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51714 === (15))){
var inst_51658 = (state_51713[(15)]);
var inst_51687 = (state_51713[(16)]);
var inst_51687__$1 = cljs.core.empty_QMARK_(inst_51658);
var state_51713__$1 = (function (){var statearr_51724 = state_51713;
(statearr_51724[(16)] = inst_51687__$1);

return statearr_51724;
})();
if(inst_51687__$1){
var statearr_51725_52716 = state_51713__$1;
(statearr_51725_52716[(1)] = (17));

} else {
var statearr_51726_52717 = state_51713__$1;
(statearr_51726_52717[(1)] = (18));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51714 === (21))){
var inst_51657 = (state_51713[(12)]);
var inst_51654 = inst_51657;
var state_51713__$1 = (function (){var statearr_51727 = state_51713;
(statearr_51727[(11)] = inst_51654);

return statearr_51727;
})();
var statearr_51728_52718 = state_51713__$1;
(statearr_51728_52718[(2)] = null);

(statearr_51728_52718[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51714 === (13))){
var inst_51680 = (state_51713[(2)]);
var inst_51681 = calc_state();
var inst_51654 = inst_51681;
var state_51713__$1 = (function (){var statearr_51729 = state_51713;
(statearr_51729[(17)] = inst_51680);

(statearr_51729[(11)] = inst_51654);

return statearr_51729;
})();
var statearr_51730_52719 = state_51713__$1;
(statearr_51730_52719[(2)] = null);

(statearr_51730_52719[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51714 === (22))){
var inst_51707 = (state_51713[(2)]);
var state_51713__$1 = state_51713;
var statearr_51731_52720 = state_51713__$1;
(statearr_51731_52720[(2)] = inst_51707);

(statearr_51731_52720[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51714 === (6))){
var inst_51667 = (state_51713[(14)]);
var inst_51671 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_51667,change);
var state_51713__$1 = state_51713;
var statearr_51732_52721 = state_51713__$1;
(statearr_51732_52721[(2)] = inst_51671);

(statearr_51732_52721[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51714 === (25))){
var state_51713__$1 = state_51713;
var statearr_51733_52722 = state_51713__$1;
(statearr_51733_52722[(2)] = null);

(statearr_51733_52722[(1)] = (26));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51714 === (17))){
var inst_51659 = (state_51713[(18)]);
var inst_51667 = (state_51713[(14)]);
var inst_51689 = (inst_51659.cljs$core$IFn$_invoke$arity$1 ? inst_51659.cljs$core$IFn$_invoke$arity$1(inst_51667) : inst_51659.call(null,inst_51667));
var inst_51690 = cljs.core.not(inst_51689);
var state_51713__$1 = state_51713;
var statearr_51734_52723 = state_51713__$1;
(statearr_51734_52723[(2)] = inst_51690);

(statearr_51734_52723[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51714 === (3))){
var inst_51711 = (state_51713[(2)]);
var state_51713__$1 = state_51713;
return cljs.core.async.impl.ioc_helpers.return_chan(state_51713__$1,inst_51711);
} else {
if((state_val_51714 === (12))){
var state_51713__$1 = state_51713;
var statearr_51735_52724 = state_51713__$1;
(statearr_51735_52724[(2)] = null);

(statearr_51735_52724[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51714 === (2))){
var inst_51654 = (state_51713[(11)]);
var inst_51657 = (state_51713[(12)]);
var inst_51657__$1 = cljs.core.__destructure_map(inst_51654);
var inst_51658 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_51657__$1,new cljs.core.Keyword(null,"solos","solos",1441458643));
var inst_51659 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_51657__$1,new cljs.core.Keyword(null,"mutes","mutes",1068806309));
var inst_51660 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_51657__$1,new cljs.core.Keyword(null,"reads","reads",-1215067361));
var state_51713__$1 = (function (){var statearr_51736 = state_51713;
(statearr_51736[(12)] = inst_51657__$1);

(statearr_51736[(15)] = inst_51658);

(statearr_51736[(18)] = inst_51659);

return statearr_51736;
})();
return cljs.core.async.ioc_alts_BANG_(state_51713__$1,(4),inst_51660);
} else {
if((state_val_51714 === (23))){
var inst_51698 = (state_51713[(2)]);
var state_51713__$1 = state_51713;
if(cljs.core.truth_(inst_51698)){
var statearr_51737_52725 = state_51713__$1;
(statearr_51737_52725[(1)] = (24));

} else {
var statearr_51738_52726 = state_51713__$1;
(statearr_51738_52726[(1)] = (25));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51714 === (19))){
var inst_51693 = (state_51713[(2)]);
var state_51713__$1 = state_51713;
var statearr_51739_52727 = state_51713__$1;
(statearr_51739_52727[(2)] = inst_51693);

(statearr_51739_52727[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51714 === (11))){
var inst_51667 = (state_51713[(14)]);
var inst_51677 = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(cs,cljs.core.dissoc,inst_51667);
var state_51713__$1 = state_51713;
var statearr_51740_52728 = state_51713__$1;
(statearr_51740_52728[(2)] = inst_51677);

(statearr_51740_52728[(1)] = (13));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51714 === (9))){
var inst_51658 = (state_51713[(15)]);
var inst_51667 = (state_51713[(14)]);
var inst_51684 = (state_51713[(19)]);
var inst_51684__$1 = (inst_51658.cljs$core$IFn$_invoke$arity$1 ? inst_51658.cljs$core$IFn$_invoke$arity$1(inst_51667) : inst_51658.call(null,inst_51667));
var state_51713__$1 = (function (){var statearr_51741 = state_51713;
(statearr_51741[(19)] = inst_51684__$1);

return statearr_51741;
})();
if(cljs.core.truth_(inst_51684__$1)){
var statearr_51742_52729 = state_51713__$1;
(statearr_51742_52729[(1)] = (14));

} else {
var statearr_51743_52730 = state_51713__$1;
(statearr_51743_52730[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51714 === (5))){
var inst_51668 = (state_51713[(13)]);
var state_51713__$1 = state_51713;
var statearr_51744_52731 = state_51713__$1;
(statearr_51744_52731[(2)] = inst_51668);

(statearr_51744_52731[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51714 === (14))){
var inst_51684 = (state_51713[(19)]);
var state_51713__$1 = state_51713;
var statearr_51745_52732 = state_51713__$1;
(statearr_51745_52732[(2)] = inst_51684);

(statearr_51745_52732[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51714 === (26))){
var inst_51703 = (state_51713[(2)]);
var state_51713__$1 = state_51713;
var statearr_51746_52733 = state_51713__$1;
(statearr_51746_52733[(2)] = inst_51703);

(statearr_51746_52733[(1)] = (22));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51714 === (16))){
var inst_51695 = (state_51713[(2)]);
var state_51713__$1 = state_51713;
if(cljs.core.truth_(inst_51695)){
var statearr_51747_52734 = state_51713__$1;
(statearr_51747_52734[(1)] = (20));

} else {
var statearr_51748_52737 = state_51713__$1;
(statearr_51748_52737[(1)] = (21));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51714 === (10))){
var inst_51709 = (state_51713[(2)]);
var state_51713__$1 = state_51713;
var statearr_51749_52738 = state_51713__$1;
(statearr_51749_52738[(2)] = inst_51709);

(statearr_51749_52738[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51714 === (18))){
var inst_51687 = (state_51713[(16)]);
var state_51713__$1 = state_51713;
var statearr_51750_52739 = state_51713__$1;
(statearr_51750_52739[(2)] = inst_51687);

(statearr_51750_52739[(1)] = (19));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51714 === (8))){
var inst_51666 = (state_51713[(7)]);
var inst_51675 = (inst_51666 == null);
var state_51713__$1 = state_51713;
if(cljs.core.truth_(inst_51675)){
var statearr_51751_52740 = state_51713__$1;
(statearr_51751_52740[(1)] = (11));

} else {
var statearr_51752_52741 = state_51713__$1;
(statearr_51752_52741[(1)] = (12));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$mix_$_state_machine__50618__auto__ = null;
var cljs$core$async$mix_$_state_machine__50618__auto____0 = (function (){
var statearr_51753 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_51753[(0)] = cljs$core$async$mix_$_state_machine__50618__auto__);

(statearr_51753[(1)] = (1));

return statearr_51753;
});
var cljs$core$async$mix_$_state_machine__50618__auto____1 = (function (state_51713){
while(true){
var ret_value__50619__auto__ = (function (){try{while(true){
var result__50620__auto__ = switch__50617__auto__(state_51713);
if(cljs.core.keyword_identical_QMARK_(result__50620__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__50620__auto__;
}
break;
}
}catch (e51754){var ex__50621__auto__ = e51754;
var statearr_51755_52742 = state_51713;
(statearr_51755_52742[(2)] = ex__50621__auto__);


if(cljs.core.seq((state_51713[(4)]))){
var statearr_51756_52743 = state_51713;
(statearr_51756_52743[(1)] = cljs.core.first((state_51713[(4)])));

} else {
throw ex__50621__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__50619__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__52744 = state_51713;
state_51713 = G__52744;
continue;
} else {
return ret_value__50619__auto__;
}
break;
}
});
cljs$core$async$mix_$_state_machine__50618__auto__ = function(state_51713){
switch(arguments.length){
case 0:
return cljs$core$async$mix_$_state_machine__50618__auto____0.call(this);
case 1:
return cljs$core$async$mix_$_state_machine__50618__auto____1.call(this,state_51713);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$mix_$_state_machine__50618__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$mix_$_state_machine__50618__auto____0;
cljs$core$async$mix_$_state_machine__50618__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$mix_$_state_machine__50618__auto____1;
return cljs$core$async$mix_$_state_machine__50618__auto__;
})()
})();
var state__50789__auto__ = (function (){var statearr_51757 = f__50788__auto__();
(statearr_51757[(6)] = c__50787__auto___52709);

return statearr_51757;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__50789__auto__);
}));


return m;
});
/**
 * Adds ch as an input to the mix
 */
cljs.core.async.admix = (function cljs$core$async$admix(mix,ch){
return cljs.core.async.admix_STAR_(mix,ch);
});
/**
 * Removes ch as an input to the mix
 */
cljs.core.async.unmix = (function cljs$core$async$unmix(mix,ch){
return cljs.core.async.unmix_STAR_(mix,ch);
});
/**
 * removes all inputs from the mix
 */
cljs.core.async.unmix_all = (function cljs$core$async$unmix_all(mix){
return cljs.core.async.unmix_all_STAR_(mix);
});
/**
 * Atomically sets the state(s) of one or more channels in a mix. The
 *   state map is a map of channels -> channel-state-map. A
 *   channel-state-map is a map of attrs -> boolean, where attr is one or
 *   more of :mute, :pause or :solo. Any states supplied are merged with
 *   the current state.
 * 
 *   Note that channels can be added to a mix via toggle, which can be
 *   used to add channels in a particular (e.g. paused) state.
 */
cljs.core.async.toggle = (function cljs$core$async$toggle(mix,state_map){
return cljs.core.async.toggle_STAR_(mix,state_map);
});
/**
 * Sets the solo mode of the mix. mode must be one of :mute or :pause
 */
cljs.core.async.solo_mode = (function cljs$core$async$solo_mode(mix,mode){
return cljs.core.async.solo_mode_STAR_(mix,mode);
});

/**
 * @interface
 */
cljs.core.async.Pub = function(){};

var cljs$core$async$Pub$sub_STAR_$dyn_52745 = (function (p,v,ch,close_QMARK_){
var x__5519__auto__ = (((p == null))?null:p);
var m__5520__auto__ = (cljs.core.async.sub_STAR_[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$4 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$4(p,v,ch,close_QMARK_) : m__5520__auto__.call(null,p,v,ch,close_QMARK_));
} else {
var m__5518__auto__ = (cljs.core.async.sub_STAR_["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$4 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$4(p,v,ch,close_QMARK_) : m__5518__auto__.call(null,p,v,ch,close_QMARK_));
} else {
throw cljs.core.missing_protocol("Pub.sub*",p);
}
}
});
cljs.core.async.sub_STAR_ = (function cljs$core$async$sub_STAR_(p,v,ch,close_QMARK_){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$sub_STAR_$arity$4 == null)))))){
return p.cljs$core$async$Pub$sub_STAR_$arity$4(p,v,ch,close_QMARK_);
} else {
return cljs$core$async$Pub$sub_STAR_$dyn_52745(p,v,ch,close_QMARK_);
}
});

var cljs$core$async$Pub$unsub_STAR_$dyn_52747 = (function (p,v,ch){
var x__5519__auto__ = (((p == null))?null:p);
var m__5520__auto__ = (cljs.core.async.unsub_STAR_[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$3(p,v,ch) : m__5520__auto__.call(null,p,v,ch));
} else {
var m__5518__auto__ = (cljs.core.async.unsub_STAR_["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$3 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$3(p,v,ch) : m__5518__auto__.call(null,p,v,ch));
} else {
throw cljs.core.missing_protocol("Pub.unsub*",p);
}
}
});
cljs.core.async.unsub_STAR_ = (function cljs$core$async$unsub_STAR_(p,v,ch){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$unsub_STAR_$arity$3 == null)))))){
return p.cljs$core$async$Pub$unsub_STAR_$arity$3(p,v,ch);
} else {
return cljs$core$async$Pub$unsub_STAR_$dyn_52747(p,v,ch);
}
});

var cljs$core$async$Pub$unsub_all_STAR_$dyn_52748 = (function() {
var G__52749 = null;
var G__52749__1 = (function (p){
var x__5519__auto__ = (((p == null))?null:p);
var m__5520__auto__ = (cljs.core.async.unsub_all_STAR_[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$1(p) : m__5520__auto__.call(null,p));
} else {
var m__5518__auto__ = (cljs.core.async.unsub_all_STAR_["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$1(p) : m__5518__auto__.call(null,p));
} else {
throw cljs.core.missing_protocol("Pub.unsub-all*",p);
}
}
});
var G__52749__2 = (function (p,v){
var x__5519__auto__ = (((p == null))?null:p);
var m__5520__auto__ = (cljs.core.async.unsub_all_STAR_[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$2(p,v) : m__5520__auto__.call(null,p,v));
} else {
var m__5518__auto__ = (cljs.core.async.unsub_all_STAR_["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$2(p,v) : m__5518__auto__.call(null,p,v));
} else {
throw cljs.core.missing_protocol("Pub.unsub-all*",p);
}
}
});
G__52749 = function(p,v){
switch(arguments.length){
case 1:
return G__52749__1.call(this,p);
case 2:
return G__52749__2.call(this,p,v);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
G__52749.cljs$core$IFn$_invoke$arity$1 = G__52749__1;
G__52749.cljs$core$IFn$_invoke$arity$2 = G__52749__2;
return G__52749;
})()
;
cljs.core.async.unsub_all_STAR_ = (function cljs$core$async$unsub_all_STAR_(var_args){
var G__51759 = arguments.length;
switch (G__51759) {
case 1:
return cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$1 = (function (p){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$unsub_all_STAR_$arity$1 == null)))))){
return p.cljs$core$async$Pub$unsub_all_STAR_$arity$1(p);
} else {
return cljs$core$async$Pub$unsub_all_STAR_$dyn_52748(p);
}
}));

(cljs.core.async.unsub_all_STAR_.cljs$core$IFn$_invoke$arity$2 = (function (p,v){
if((((!((p == null)))) && ((!((p.cljs$core$async$Pub$unsub_all_STAR_$arity$2 == null)))))){
return p.cljs$core$async$Pub$unsub_all_STAR_$arity$2(p,v);
} else {
return cljs$core$async$Pub$unsub_all_STAR_$dyn_52748(p,v);
}
}));

(cljs.core.async.unsub_all_STAR_.cljs$lang$maxFixedArity = 2);



/**
* @constructor
 * @implements {cljs.core.async.Pub}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.async.Mux}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async51763 = (function (ch,topic_fn,buf_fn,mults,ensure_mult,meta51764){
this.ch = ch;
this.topic_fn = topic_fn;
this.buf_fn = buf_fn;
this.mults = mults;
this.ensure_mult = ensure_mult;
this.meta51764 = meta51764;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async51763.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_51765,meta51764__$1){
var self__ = this;
var _51765__$1 = this;
return (new cljs.core.async.t_cljs$core$async51763(self__.ch,self__.topic_fn,self__.buf_fn,self__.mults,self__.ensure_mult,meta51764__$1));
}));

(cljs.core.async.t_cljs$core$async51763.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_51765){
var self__ = this;
var _51765__$1 = this;
return self__.meta51764;
}));

(cljs.core.async.t_cljs$core$async51763.prototype.cljs$core$async$Mux$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async51763.prototype.cljs$core$async$Mux$muxch_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.ch;
}));

(cljs.core.async.t_cljs$core$async51763.prototype.cljs$core$async$Pub$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async51763.prototype.cljs$core$async$Pub$sub_STAR_$arity$4 = (function (p,topic,ch__$1,close_QMARK_){
var self__ = this;
var p__$1 = this;
var m = (self__.ensure_mult.cljs$core$IFn$_invoke$arity$1 ? self__.ensure_mult.cljs$core$IFn$_invoke$arity$1(topic) : self__.ensure_mult.call(null,topic));
return cljs.core.async.tap.cljs$core$IFn$_invoke$arity$3(m,ch__$1,close_QMARK_);
}));

(cljs.core.async.t_cljs$core$async51763.prototype.cljs$core$async$Pub$unsub_STAR_$arity$3 = (function (p,topic,ch__$1){
var self__ = this;
var p__$1 = this;
var temp__5825__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(self__.mults),topic);
if(cljs.core.truth_(temp__5825__auto__)){
var m = temp__5825__auto__;
return cljs.core.async.untap(m,ch__$1);
} else {
return null;
}
}));

(cljs.core.async.t_cljs$core$async51763.prototype.cljs$core$async$Pub$unsub_all_STAR_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.reset_BANG_(self__.mults,cljs.core.PersistentArrayMap.EMPTY);
}));

(cljs.core.async.t_cljs$core$async51763.prototype.cljs$core$async$Pub$unsub_all_STAR_$arity$2 = (function (_,topic){
var self__ = this;
var ___$1 = this;
return cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(self__.mults,cljs.core.dissoc,topic);
}));

(cljs.core.async.t_cljs$core$async51763.getBasis = (function (){
return new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"topic-fn","topic-fn",-862449736,null),new cljs.core.Symbol(null,"buf-fn","buf-fn",-1200281591,null),new cljs.core.Symbol(null,"mults","mults",-461114485,null),new cljs.core.Symbol(null,"ensure-mult","ensure-mult",1796584816,null),new cljs.core.Symbol(null,"meta51764","meta51764",-1531724174,null)], null);
}));

(cljs.core.async.t_cljs$core$async51763.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async51763.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async51763");

(cljs.core.async.t_cljs$core$async51763.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"cljs.core.async/t_cljs$core$async51763");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async51763.
 */
cljs.core.async.__GT_t_cljs$core$async51763 = (function cljs$core$async$__GT_t_cljs$core$async51763(ch,topic_fn,buf_fn,mults,ensure_mult,meta51764){
return (new cljs.core.async.t_cljs$core$async51763(ch,topic_fn,buf_fn,mults,ensure_mult,meta51764));
});


/**
 * Creates and returns a pub(lication) of the supplied channel,
 *   partitioned into topics by the topic-fn. topic-fn will be applied to
 *   each value on the channel and the result will determine the 'topic'
 *   on which that value will be put. Channels can be subscribed to
 *   receive copies of topics using 'sub', and unsubscribed using
 *   'unsub'. Each topic will be handled by an internal mult on a
 *   dedicated channel. By default these internal channels are
 *   unbuffered, but a buf-fn can be supplied which, given a topic,
 *   creates a buffer with desired properties.
 * 
 *   Each item is distributed to all subs in parallel and synchronously,
 *   i.e. each sub must accept before the next item is distributed. Use
 *   buffering/windowing to prevent slow subs from holding up the pub.
 * 
 *   Items received when there are no matching subs get dropped.
 * 
 *   Note that if buf-fns are used then each topic is handled
 *   asynchronously, i.e. if a channel is subscribed to more than one
 *   topic it should not expect them to be interleaved identically with
 *   the source.
 */
cljs.core.async.pub = (function cljs$core$async$pub(var_args){
var G__51762 = arguments.length;
switch (G__51762) {
case 2:
return cljs.core.async.pub.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.pub.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.pub.cljs$core$IFn$_invoke$arity$2 = (function (ch,topic_fn){
return cljs.core.async.pub.cljs$core$IFn$_invoke$arity$3(ch,topic_fn,cljs.core.constantly(null));
}));

(cljs.core.async.pub.cljs$core$IFn$_invoke$arity$3 = (function (ch,topic_fn,buf_fn){
var mults = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var ensure_mult = (function (topic){
var or__5162__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.deref(mults),topic);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.get.cljs$core$IFn$_invoke$arity$2(cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(mults,(function (p1__51760_SHARP_){
if(cljs.core.truth_((p1__51760_SHARP_.cljs$core$IFn$_invoke$arity$1 ? p1__51760_SHARP_.cljs$core$IFn$_invoke$arity$1(topic) : p1__51760_SHARP_.call(null,topic)))){
return p1__51760_SHARP_;
} else {
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(p1__51760_SHARP_,topic,cljs.core.async.mult(cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((buf_fn.cljs$core$IFn$_invoke$arity$1 ? buf_fn.cljs$core$IFn$_invoke$arity$1(topic) : buf_fn.call(null,topic)))));
}
})),topic);
}
});
var p = (new cljs.core.async.t_cljs$core$async51763(ch,topic_fn,buf_fn,mults,ensure_mult,cljs.core.PersistentArrayMap.EMPTY));
var c__50787__auto___52754 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__50788__auto__ = (function (){var switch__50617__auto__ = (function (state_51837){
var state_val_51838 = (state_51837[(1)]);
if((state_val_51838 === (7))){
var inst_51833 = (state_51837[(2)]);
var state_51837__$1 = state_51837;
var statearr_51839_52755 = state_51837__$1;
(statearr_51839_52755[(2)] = inst_51833);

(statearr_51839_52755[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51838 === (20))){
var state_51837__$1 = state_51837;
var statearr_51840_52756 = state_51837__$1;
(statearr_51840_52756[(2)] = null);

(statearr_51840_52756[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51838 === (1))){
var state_51837__$1 = state_51837;
var statearr_51841_52757 = state_51837__$1;
(statearr_51841_52757[(2)] = null);

(statearr_51841_52757[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51838 === (24))){
var inst_51816 = (state_51837[(7)]);
var inst_51825 = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$3(mults,cljs.core.dissoc,inst_51816);
var state_51837__$1 = state_51837;
var statearr_51842_52758 = state_51837__$1;
(statearr_51842_52758[(2)] = inst_51825);

(statearr_51842_52758[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51838 === (4))){
var inst_51768 = (state_51837[(8)]);
var inst_51768__$1 = (state_51837[(2)]);
var inst_51769 = (inst_51768__$1 == null);
var state_51837__$1 = (function (){var statearr_51843 = state_51837;
(statearr_51843[(8)] = inst_51768__$1);

return statearr_51843;
})();
if(cljs.core.truth_(inst_51769)){
var statearr_51844_52759 = state_51837__$1;
(statearr_51844_52759[(1)] = (5));

} else {
var statearr_51845_52761 = state_51837__$1;
(statearr_51845_52761[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51838 === (15))){
var inst_51810 = (state_51837[(2)]);
var state_51837__$1 = state_51837;
var statearr_51846_52762 = state_51837__$1;
(statearr_51846_52762[(2)] = inst_51810);

(statearr_51846_52762[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51838 === (21))){
var inst_51830 = (state_51837[(2)]);
var state_51837__$1 = (function (){var statearr_51847 = state_51837;
(statearr_51847[(9)] = inst_51830);

return statearr_51847;
})();
var statearr_51848_52763 = state_51837__$1;
(statearr_51848_52763[(2)] = null);

(statearr_51848_52763[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51838 === (13))){
var inst_51792 = (state_51837[(10)]);
var inst_51794 = cljs.core.chunked_seq_QMARK_(inst_51792);
var state_51837__$1 = state_51837;
if(inst_51794){
var statearr_51849_52764 = state_51837__$1;
(statearr_51849_52764[(1)] = (16));

} else {
var statearr_51850_52765 = state_51837__$1;
(statearr_51850_52765[(1)] = (17));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51838 === (22))){
var inst_51822 = (state_51837[(2)]);
var state_51837__$1 = state_51837;
if(cljs.core.truth_(inst_51822)){
var statearr_51851_52766 = state_51837__$1;
(statearr_51851_52766[(1)] = (23));

} else {
var statearr_51852_52767 = state_51837__$1;
(statearr_51852_52767[(1)] = (24));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51838 === (6))){
var inst_51768 = (state_51837[(8)]);
var inst_51816 = (state_51837[(7)]);
var inst_51818 = (state_51837[(11)]);
var inst_51816__$1 = (topic_fn.cljs$core$IFn$_invoke$arity$1 ? topic_fn.cljs$core$IFn$_invoke$arity$1(inst_51768) : topic_fn.call(null,inst_51768));
var inst_51817 = cljs.core.deref(mults);
var inst_51818__$1 = cljs.core.get.cljs$core$IFn$_invoke$arity$2(inst_51817,inst_51816__$1);
var state_51837__$1 = (function (){var statearr_51853 = state_51837;
(statearr_51853[(7)] = inst_51816__$1);

(statearr_51853[(11)] = inst_51818__$1);

return statearr_51853;
})();
if(cljs.core.truth_(inst_51818__$1)){
var statearr_51854_52768 = state_51837__$1;
(statearr_51854_52768[(1)] = (19));

} else {
var statearr_51855_52773 = state_51837__$1;
(statearr_51855_52773[(1)] = (20));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51838 === (25))){
var inst_51827 = (state_51837[(2)]);
var state_51837__$1 = state_51837;
var statearr_51856_52774 = state_51837__$1;
(statearr_51856_52774[(2)] = inst_51827);

(statearr_51856_52774[(1)] = (21));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51838 === (17))){
var inst_51792 = (state_51837[(10)]);
var inst_51801 = cljs.core.first(inst_51792);
var inst_51802 = cljs.core.async.muxch_STAR_(inst_51801);
var inst_51803 = cljs.core.async.close_BANG_(inst_51802);
var inst_51804 = cljs.core.next(inst_51792);
var inst_51778 = inst_51804;
var inst_51779 = null;
var inst_51780 = (0);
var inst_51781 = (0);
var state_51837__$1 = (function (){var statearr_51857 = state_51837;
(statearr_51857[(12)] = inst_51803);

(statearr_51857[(13)] = inst_51778);

(statearr_51857[(14)] = inst_51779);

(statearr_51857[(15)] = inst_51780);

(statearr_51857[(16)] = inst_51781);

return statearr_51857;
})();
var statearr_51858_52775 = state_51837__$1;
(statearr_51858_52775[(2)] = null);

(statearr_51858_52775[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51838 === (3))){
var inst_51835 = (state_51837[(2)]);
var state_51837__$1 = state_51837;
return cljs.core.async.impl.ioc_helpers.return_chan(state_51837__$1,inst_51835);
} else {
if((state_val_51838 === (12))){
var inst_51812 = (state_51837[(2)]);
var state_51837__$1 = state_51837;
var statearr_51859_52776 = state_51837__$1;
(statearr_51859_52776[(2)] = inst_51812);

(statearr_51859_52776[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51838 === (2))){
var state_51837__$1 = state_51837;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_51837__$1,(4),ch);
} else {
if((state_val_51838 === (23))){
var state_51837__$1 = state_51837;
var statearr_51860_52778 = state_51837__$1;
(statearr_51860_52778[(2)] = null);

(statearr_51860_52778[(1)] = (25));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51838 === (19))){
var inst_51818 = (state_51837[(11)]);
var inst_51768 = (state_51837[(8)]);
var inst_51820 = cljs.core.async.muxch_STAR_(inst_51818);
var state_51837__$1 = state_51837;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_51837__$1,(22),inst_51820,inst_51768);
} else {
if((state_val_51838 === (11))){
var inst_51778 = (state_51837[(13)]);
var inst_51792 = (state_51837[(10)]);
var inst_51792__$1 = cljs.core.seq(inst_51778);
var state_51837__$1 = (function (){var statearr_51861 = state_51837;
(statearr_51861[(10)] = inst_51792__$1);

return statearr_51861;
})();
if(inst_51792__$1){
var statearr_51862_52779 = state_51837__$1;
(statearr_51862_52779[(1)] = (13));

} else {
var statearr_51863_52780 = state_51837__$1;
(statearr_51863_52780[(1)] = (14));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51838 === (9))){
var inst_51814 = (state_51837[(2)]);
var state_51837__$1 = state_51837;
var statearr_51864_52781 = state_51837__$1;
(statearr_51864_52781[(2)] = inst_51814);

(statearr_51864_52781[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51838 === (5))){
var inst_51775 = cljs.core.deref(mults);
var inst_51776 = cljs.core.vals(inst_51775);
var inst_51777 = cljs.core.seq(inst_51776);
var inst_51778 = inst_51777;
var inst_51779 = null;
var inst_51780 = (0);
var inst_51781 = (0);
var state_51837__$1 = (function (){var statearr_51865 = state_51837;
(statearr_51865[(13)] = inst_51778);

(statearr_51865[(14)] = inst_51779);

(statearr_51865[(15)] = inst_51780);

(statearr_51865[(16)] = inst_51781);

return statearr_51865;
})();
var statearr_51866_52782 = state_51837__$1;
(statearr_51866_52782[(2)] = null);

(statearr_51866_52782[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51838 === (14))){
var state_51837__$1 = state_51837;
var statearr_51870_52783 = state_51837__$1;
(statearr_51870_52783[(2)] = null);

(statearr_51870_52783[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51838 === (16))){
var inst_51792 = (state_51837[(10)]);
var inst_51796 = cljs.core.chunk_first(inst_51792);
var inst_51797 = cljs.core.chunk_rest(inst_51792);
var inst_51798 = cljs.core.count(inst_51796);
var inst_51778 = inst_51797;
var inst_51779 = inst_51796;
var inst_51780 = inst_51798;
var inst_51781 = (0);
var state_51837__$1 = (function (){var statearr_51871 = state_51837;
(statearr_51871[(13)] = inst_51778);

(statearr_51871[(14)] = inst_51779);

(statearr_51871[(15)] = inst_51780);

(statearr_51871[(16)] = inst_51781);

return statearr_51871;
})();
var statearr_51872_52784 = state_51837__$1;
(statearr_51872_52784[(2)] = null);

(statearr_51872_52784[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51838 === (10))){
var inst_51779 = (state_51837[(14)]);
var inst_51781 = (state_51837[(16)]);
var inst_51778 = (state_51837[(13)]);
var inst_51780 = (state_51837[(15)]);
var inst_51786 = cljs.core._nth(inst_51779,inst_51781);
var inst_51787 = cljs.core.async.muxch_STAR_(inst_51786);
var inst_51788 = cljs.core.async.close_BANG_(inst_51787);
var inst_51789 = (inst_51781 + (1));
var tmp51867 = inst_51780;
var tmp51868 = inst_51778;
var tmp51869 = inst_51779;
var inst_51778__$1 = tmp51868;
var inst_51779__$1 = tmp51869;
var inst_51780__$1 = tmp51867;
var inst_51781__$1 = inst_51789;
var state_51837__$1 = (function (){var statearr_51873 = state_51837;
(statearr_51873[(17)] = inst_51788);

(statearr_51873[(13)] = inst_51778__$1);

(statearr_51873[(14)] = inst_51779__$1);

(statearr_51873[(15)] = inst_51780__$1);

(statearr_51873[(16)] = inst_51781__$1);

return statearr_51873;
})();
var statearr_51874_52786 = state_51837__$1;
(statearr_51874_52786[(2)] = null);

(statearr_51874_52786[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51838 === (18))){
var inst_51807 = (state_51837[(2)]);
var state_51837__$1 = state_51837;
var statearr_51875_52787 = state_51837__$1;
(statearr_51875_52787[(2)] = inst_51807);

(statearr_51875_52787[(1)] = (15));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51838 === (8))){
var inst_51781 = (state_51837[(16)]);
var inst_51780 = (state_51837[(15)]);
var inst_51783 = (inst_51781 < inst_51780);
var inst_51784 = inst_51783;
var state_51837__$1 = state_51837;
if(cljs.core.truth_(inst_51784)){
var statearr_51876_52788 = state_51837__$1;
(statearr_51876_52788[(1)] = (10));

} else {
var statearr_51877_52789 = state_51837__$1;
(statearr_51877_52789[(1)] = (11));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__50618__auto__ = null;
var cljs$core$async$state_machine__50618__auto____0 = (function (){
var statearr_51878 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_51878[(0)] = cljs$core$async$state_machine__50618__auto__);

(statearr_51878[(1)] = (1));

return statearr_51878;
});
var cljs$core$async$state_machine__50618__auto____1 = (function (state_51837){
while(true){
var ret_value__50619__auto__ = (function (){try{while(true){
var result__50620__auto__ = switch__50617__auto__(state_51837);
if(cljs.core.keyword_identical_QMARK_(result__50620__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__50620__auto__;
}
break;
}
}catch (e51879){var ex__50621__auto__ = e51879;
var statearr_51880_52791 = state_51837;
(statearr_51880_52791[(2)] = ex__50621__auto__);


if(cljs.core.seq((state_51837[(4)]))){
var statearr_51881_52792 = state_51837;
(statearr_51881_52792[(1)] = cljs.core.first((state_51837[(4)])));

} else {
throw ex__50621__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__50619__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__52796 = state_51837;
state_51837 = G__52796;
continue;
} else {
return ret_value__50619__auto__;
}
break;
}
});
cljs$core$async$state_machine__50618__auto__ = function(state_51837){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__50618__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__50618__auto____1.call(this,state_51837);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__50618__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__50618__auto____0;
cljs$core$async$state_machine__50618__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__50618__auto____1;
return cljs$core$async$state_machine__50618__auto__;
})()
})();
var state__50789__auto__ = (function (){var statearr_51882 = f__50788__auto__();
(statearr_51882[(6)] = c__50787__auto___52754);

return statearr_51882;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__50789__auto__);
}));


return p;
}));

(cljs.core.async.pub.cljs$lang$maxFixedArity = 3);

/**
 * Subscribes a channel to a topic of a pub.
 * 
 *   By default the channel will be closed when the source closes,
 *   but can be determined by the close? parameter.
 */
cljs.core.async.sub = (function cljs$core$async$sub(var_args){
var G__51884 = arguments.length;
switch (G__51884) {
case 3:
return cljs.core.async.sub.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
case 4:
return cljs.core.async.sub.cljs$core$IFn$_invoke$arity$4((arguments[(0)]),(arguments[(1)]),(arguments[(2)]),(arguments[(3)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.sub.cljs$core$IFn$_invoke$arity$3 = (function (p,topic,ch){
return cljs.core.async.sub.cljs$core$IFn$_invoke$arity$4(p,topic,ch,true);
}));

(cljs.core.async.sub.cljs$core$IFn$_invoke$arity$4 = (function (p,topic,ch,close_QMARK_){
return cljs.core.async.sub_STAR_(p,topic,ch,close_QMARK_);
}));

(cljs.core.async.sub.cljs$lang$maxFixedArity = 4);

/**
 * Unsubscribes a channel from a topic of a pub
 */
cljs.core.async.unsub = (function cljs$core$async$unsub(p,topic,ch){
return cljs.core.async.unsub_STAR_(p,topic,ch);
});
/**
 * Unsubscribes all channels from a pub, or a topic of a pub
 */
cljs.core.async.unsub_all = (function cljs$core$async$unsub_all(var_args){
var G__51886 = arguments.length;
switch (G__51886) {
case 1:
return cljs.core.async.unsub_all.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.unsub_all.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.unsub_all.cljs$core$IFn$_invoke$arity$1 = (function (p){
return cljs.core.async.unsub_all_STAR_(p);
}));

(cljs.core.async.unsub_all.cljs$core$IFn$_invoke$arity$2 = (function (p,topic){
return cljs.core.async.unsub_all_STAR_(p,topic);
}));

(cljs.core.async.unsub_all.cljs$lang$maxFixedArity = 2);

/**
 * Takes a function and a collection of source channels, and returns a
 *   channel which contains the values produced by applying f to the set
 *   of first items taken from each source channel, followed by applying
 *   f to the set of second items from each channel, until any one of the
 *   channels is closed, at which point the output channel will be
 *   closed. The returned channel will be unbuffered by default, or a
 *   buf-or-n can be supplied
 */
cljs.core.async.map = (function cljs$core$async$map(var_args){
var G__51888 = arguments.length;
switch (G__51888) {
case 2:
return cljs.core.async.map.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.map.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.map.cljs$core$IFn$_invoke$arity$2 = (function (f,chs){
return cljs.core.async.map.cljs$core$IFn$_invoke$arity$3(f,chs,null);
}));

(cljs.core.async.map.cljs$core$IFn$_invoke$arity$3 = (function (f,chs,buf_or_n){
var chs__$1 = cljs.core.vec(chs);
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var cnt = cljs.core.count(chs__$1);
var rets = cljs.core.object_array.cljs$core$IFn$_invoke$arity$1(cnt);
var dchan = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
var dctr = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(null);
var done = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2((function (i){
return (function (ret){
(rets[i] = ret);

if((cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(dctr,cljs.core.dec) === (0))){
return cljs.core.async.put_BANG_.cljs$core$IFn$_invoke$arity$2(dchan,rets.slice((0)));
} else {
return null;
}
});
}),cljs.core.range.cljs$core$IFn$_invoke$arity$1(cnt));
if((cnt === (0))){
cljs.core.async.close_BANG_(out);
} else {
var c__50787__auto___52800 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__50788__auto__ = (function (){var switch__50617__auto__ = (function (state_51931){
var state_val_51932 = (state_51931[(1)]);
if((state_val_51932 === (7))){
var state_51931__$1 = state_51931;
var statearr_51933_52801 = state_51931__$1;
(statearr_51933_52801[(2)] = null);

(statearr_51933_52801[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51932 === (1))){
var state_51931__$1 = state_51931;
var statearr_51934_52802 = state_51931__$1;
(statearr_51934_52802[(2)] = null);

(statearr_51934_52802[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51932 === (4))){
var inst_51892 = (state_51931[(7)]);
var inst_51891 = (state_51931[(8)]);
var inst_51894 = (inst_51892 < inst_51891);
var state_51931__$1 = state_51931;
if(cljs.core.truth_(inst_51894)){
var statearr_51935_52803 = state_51931__$1;
(statearr_51935_52803[(1)] = (6));

} else {
var statearr_51936_52804 = state_51931__$1;
(statearr_51936_52804[(1)] = (7));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51932 === (15))){
var inst_51917 = (state_51931[(9)]);
var inst_51922 = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(f,inst_51917);
var state_51931__$1 = state_51931;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_51931__$1,(17),out,inst_51922);
} else {
if((state_val_51932 === (13))){
var inst_51917 = (state_51931[(9)]);
var inst_51917__$1 = (state_51931[(2)]);
var inst_51918 = cljs.core.some(cljs.core.nil_QMARK_,inst_51917__$1);
var state_51931__$1 = (function (){var statearr_51937 = state_51931;
(statearr_51937[(9)] = inst_51917__$1);

return statearr_51937;
})();
if(cljs.core.truth_(inst_51918)){
var statearr_51938_52805 = state_51931__$1;
(statearr_51938_52805[(1)] = (14));

} else {
var statearr_51939_52806 = state_51931__$1;
(statearr_51939_52806[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51932 === (6))){
var state_51931__$1 = state_51931;
var statearr_51940_52807 = state_51931__$1;
(statearr_51940_52807[(2)] = null);

(statearr_51940_52807[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51932 === (17))){
var inst_51924 = (state_51931[(2)]);
var state_51931__$1 = (function (){var statearr_51942 = state_51931;
(statearr_51942[(10)] = inst_51924);

return statearr_51942;
})();
var statearr_51943_52808 = state_51931__$1;
(statearr_51943_52808[(2)] = null);

(statearr_51943_52808[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51932 === (3))){
var inst_51929 = (state_51931[(2)]);
var state_51931__$1 = state_51931;
return cljs.core.async.impl.ioc_helpers.return_chan(state_51931__$1,inst_51929);
} else {
if((state_val_51932 === (12))){
var _ = (function (){var statearr_51944 = state_51931;
(statearr_51944[(4)] = cljs.core.rest((state_51931[(4)])));

return statearr_51944;
})();
var state_51931__$1 = state_51931;
var ex51941 = (state_51931__$1[(2)]);
var statearr_51945_52809 = state_51931__$1;
(statearr_51945_52809[(5)] = ex51941);


if((ex51941 instanceof Object)){
var statearr_51946_52810 = state_51931__$1;
(statearr_51946_52810[(1)] = (11));

(statearr_51946_52810[(5)] = null);

} else {
throw ex51941;

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51932 === (2))){
var inst_51890 = cljs.core.reset_BANG_(dctr,cnt);
var inst_51891 = cnt;
var inst_51892 = (0);
var state_51931__$1 = (function (){var statearr_51947 = state_51931;
(statearr_51947[(11)] = inst_51890);

(statearr_51947[(8)] = inst_51891);

(statearr_51947[(7)] = inst_51892);

return statearr_51947;
})();
var statearr_51948_52811 = state_51931__$1;
(statearr_51948_52811[(2)] = null);

(statearr_51948_52811[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51932 === (11))){
var inst_51896 = (state_51931[(2)]);
var inst_51897 = cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$2(dctr,cljs.core.dec);
var state_51931__$1 = (function (){var statearr_51949 = state_51931;
(statearr_51949[(12)] = inst_51896);

return statearr_51949;
})();
var statearr_51950_52812 = state_51931__$1;
(statearr_51950_52812[(2)] = inst_51897);

(statearr_51950_52812[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51932 === (9))){
var inst_51892 = (state_51931[(7)]);
var _ = (function (){var statearr_51951 = state_51931;
(statearr_51951[(4)] = cljs.core.cons((12),(state_51931[(4)])));

return statearr_51951;
})();
var inst_51903 = (chs__$1.cljs$core$IFn$_invoke$arity$1 ? chs__$1.cljs$core$IFn$_invoke$arity$1(inst_51892) : chs__$1.call(null,inst_51892));
var inst_51904 = (done.cljs$core$IFn$_invoke$arity$1 ? done.cljs$core$IFn$_invoke$arity$1(inst_51892) : done.call(null,inst_51892));
var inst_51905 = cljs.core.async.take_BANG_.cljs$core$IFn$_invoke$arity$2(inst_51903,inst_51904);
var ___$1 = (function (){var statearr_51952 = state_51931;
(statearr_51952[(4)] = cljs.core.rest((state_51931[(4)])));

return statearr_51952;
})();
var state_51931__$1 = state_51931;
var statearr_51953_52813 = state_51931__$1;
(statearr_51953_52813[(2)] = inst_51905);

(statearr_51953_52813[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51932 === (5))){
var inst_51915 = (state_51931[(2)]);
var state_51931__$1 = (function (){var statearr_51954 = state_51931;
(statearr_51954[(13)] = inst_51915);

return statearr_51954;
})();
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_51931__$1,(13),dchan);
} else {
if((state_val_51932 === (14))){
var inst_51920 = cljs.core.async.close_BANG_(out);
var state_51931__$1 = state_51931;
var statearr_51955_52814 = state_51931__$1;
(statearr_51955_52814[(2)] = inst_51920);

(statearr_51955_52814[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51932 === (16))){
var inst_51927 = (state_51931[(2)]);
var state_51931__$1 = state_51931;
var statearr_51956_52815 = state_51931__$1;
(statearr_51956_52815[(2)] = inst_51927);

(statearr_51956_52815[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51932 === (10))){
var inst_51892 = (state_51931[(7)]);
var inst_51908 = (state_51931[(2)]);
var inst_51909 = (inst_51892 + (1));
var inst_51892__$1 = inst_51909;
var state_51931__$1 = (function (){var statearr_51957 = state_51931;
(statearr_51957[(14)] = inst_51908);

(statearr_51957[(7)] = inst_51892__$1);

return statearr_51957;
})();
var statearr_51958_52816 = state_51931__$1;
(statearr_51958_52816[(2)] = null);

(statearr_51958_52816[(1)] = (4));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_51932 === (8))){
var inst_51913 = (state_51931[(2)]);
var state_51931__$1 = state_51931;
var statearr_51959_52817 = state_51931__$1;
(statearr_51959_52817[(2)] = inst_51913);

(statearr_51959_52817[(1)] = (5));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__50618__auto__ = null;
var cljs$core$async$state_machine__50618__auto____0 = (function (){
var statearr_51960 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_51960[(0)] = cljs$core$async$state_machine__50618__auto__);

(statearr_51960[(1)] = (1));

return statearr_51960;
});
var cljs$core$async$state_machine__50618__auto____1 = (function (state_51931){
while(true){
var ret_value__50619__auto__ = (function (){try{while(true){
var result__50620__auto__ = switch__50617__auto__(state_51931);
if(cljs.core.keyword_identical_QMARK_(result__50620__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__50620__auto__;
}
break;
}
}catch (e51961){var ex__50621__auto__ = e51961;
var statearr_51962_52818 = state_51931;
(statearr_51962_52818[(2)] = ex__50621__auto__);


if(cljs.core.seq((state_51931[(4)]))){
var statearr_51963_52819 = state_51931;
(statearr_51963_52819[(1)] = cljs.core.first((state_51931[(4)])));

} else {
throw ex__50621__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__50619__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__52820 = state_51931;
state_51931 = G__52820;
continue;
} else {
return ret_value__50619__auto__;
}
break;
}
});
cljs$core$async$state_machine__50618__auto__ = function(state_51931){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__50618__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__50618__auto____1.call(this,state_51931);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__50618__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__50618__auto____0;
cljs$core$async$state_machine__50618__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__50618__auto____1;
return cljs$core$async$state_machine__50618__auto__;
})()
})();
var state__50789__auto__ = (function (){var statearr_51964 = f__50788__auto__();
(statearr_51964[(6)] = c__50787__auto___52800);

return statearr_51964;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__50789__auto__);
}));

}

return out;
}));

(cljs.core.async.map.cljs$lang$maxFixedArity = 3);

/**
 * Takes a collection of source channels and returns a channel which
 *   contains all values taken from them. The returned channel will be
 *   unbuffered by default, or a buf-or-n can be supplied. The channel
 *   will close after all the source channels have closed.
 */
cljs.core.async.merge = (function cljs$core$async$merge(var_args){
var G__51967 = arguments.length;
switch (G__51967) {
case 1:
return cljs.core.async.merge.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.merge.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.merge.cljs$core$IFn$_invoke$arity$1 = (function (chs){
return cljs.core.async.merge.cljs$core$IFn$_invoke$arity$2(chs,null);
}));

(cljs.core.async.merge.cljs$core$IFn$_invoke$arity$2 = (function (chs,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__50787__auto___52826 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__50788__auto__ = (function (){var switch__50617__auto__ = (function (state_51999){
var state_val_52000 = (state_51999[(1)]);
if((state_val_52000 === (7))){
var inst_51978 = (state_51999[(7)]);
var inst_51979 = (state_51999[(8)]);
var inst_51978__$1 = (state_51999[(2)]);
var inst_51979__$1 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_51978__$1,(0),null);
var inst_51980 = cljs.core.nth.cljs$core$IFn$_invoke$arity$3(inst_51978__$1,(1),null);
var inst_51981 = (inst_51979__$1 == null);
var state_51999__$1 = (function (){var statearr_52001 = state_51999;
(statearr_52001[(7)] = inst_51978__$1);

(statearr_52001[(8)] = inst_51979__$1);

(statearr_52001[(9)] = inst_51980);

return statearr_52001;
})();
if(cljs.core.truth_(inst_51981)){
var statearr_52002_52827 = state_51999__$1;
(statearr_52002_52827[(1)] = (8));

} else {
var statearr_52003_52828 = state_51999__$1;
(statearr_52003_52828[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52000 === (1))){
var inst_51968 = cljs.core.vec(chs);
var inst_51969 = inst_51968;
var state_51999__$1 = (function (){var statearr_52004 = state_51999;
(statearr_52004[(10)] = inst_51969);

return statearr_52004;
})();
var statearr_52005_52829 = state_51999__$1;
(statearr_52005_52829[(2)] = null);

(statearr_52005_52829[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52000 === (4))){
var inst_51969 = (state_51999[(10)]);
var state_51999__$1 = state_51999;
return cljs.core.async.ioc_alts_BANG_(state_51999__$1,(7),inst_51969);
} else {
if((state_val_52000 === (6))){
var inst_51995 = (state_51999[(2)]);
var state_51999__$1 = state_51999;
var statearr_52006_52830 = state_51999__$1;
(statearr_52006_52830[(2)] = inst_51995);

(statearr_52006_52830[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52000 === (3))){
var inst_51997 = (state_51999[(2)]);
var state_51999__$1 = state_51999;
return cljs.core.async.impl.ioc_helpers.return_chan(state_51999__$1,inst_51997);
} else {
if((state_val_52000 === (2))){
var inst_51969 = (state_51999[(10)]);
var inst_51971 = cljs.core.count(inst_51969);
var inst_51972 = (inst_51971 > (0));
var state_51999__$1 = state_51999;
if(cljs.core.truth_(inst_51972)){
var statearr_52008_52831 = state_51999__$1;
(statearr_52008_52831[(1)] = (4));

} else {
var statearr_52009_52832 = state_51999__$1;
(statearr_52009_52832[(1)] = (5));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52000 === (11))){
var inst_51969 = (state_51999[(10)]);
var inst_51988 = (state_51999[(2)]);
var tmp52007 = inst_51969;
var inst_51969__$1 = tmp52007;
var state_51999__$1 = (function (){var statearr_52010 = state_51999;
(statearr_52010[(11)] = inst_51988);

(statearr_52010[(10)] = inst_51969__$1);

return statearr_52010;
})();
var statearr_52011_52833 = state_51999__$1;
(statearr_52011_52833[(2)] = null);

(statearr_52011_52833[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52000 === (9))){
var inst_51979 = (state_51999[(8)]);
var state_51999__$1 = state_51999;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_51999__$1,(11),out,inst_51979);
} else {
if((state_val_52000 === (5))){
var inst_51993 = cljs.core.async.close_BANG_(out);
var state_51999__$1 = state_51999;
var statearr_52012_52834 = state_51999__$1;
(statearr_52012_52834[(2)] = inst_51993);

(statearr_52012_52834[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52000 === (10))){
var inst_51991 = (state_51999[(2)]);
var state_51999__$1 = state_51999;
var statearr_52013_52835 = state_51999__$1;
(statearr_52013_52835[(2)] = inst_51991);

(statearr_52013_52835[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52000 === (8))){
var inst_51969 = (state_51999[(10)]);
var inst_51978 = (state_51999[(7)]);
var inst_51979 = (state_51999[(8)]);
var inst_51980 = (state_51999[(9)]);
var inst_51983 = (function (){var cs = inst_51969;
var vec__51974 = inst_51978;
var v = inst_51979;
var c = inst_51980;
return (function (p1__51965_SHARP_){
return cljs.core.not_EQ_.cljs$core$IFn$_invoke$arity$2(c,p1__51965_SHARP_);
});
})();
var inst_51984 = cljs.core.filterv(inst_51983,inst_51969);
var inst_51969__$1 = inst_51984;
var state_51999__$1 = (function (){var statearr_52014 = state_51999;
(statearr_52014[(10)] = inst_51969__$1);

return statearr_52014;
})();
var statearr_52015_52836 = state_51999__$1;
(statearr_52015_52836[(2)] = null);

(statearr_52015_52836[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__50618__auto__ = null;
var cljs$core$async$state_machine__50618__auto____0 = (function (){
var statearr_52016 = [null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_52016[(0)] = cljs$core$async$state_machine__50618__auto__);

(statearr_52016[(1)] = (1));

return statearr_52016;
});
var cljs$core$async$state_machine__50618__auto____1 = (function (state_51999){
while(true){
var ret_value__50619__auto__ = (function (){try{while(true){
var result__50620__auto__ = switch__50617__auto__(state_51999);
if(cljs.core.keyword_identical_QMARK_(result__50620__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__50620__auto__;
}
break;
}
}catch (e52017){var ex__50621__auto__ = e52017;
var statearr_52018_52837 = state_51999;
(statearr_52018_52837[(2)] = ex__50621__auto__);


if(cljs.core.seq((state_51999[(4)]))){
var statearr_52019_52838 = state_51999;
(statearr_52019_52838[(1)] = cljs.core.first((state_51999[(4)])));

} else {
throw ex__50621__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__50619__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__52840 = state_51999;
state_51999 = G__52840;
continue;
} else {
return ret_value__50619__auto__;
}
break;
}
});
cljs$core$async$state_machine__50618__auto__ = function(state_51999){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__50618__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__50618__auto____1.call(this,state_51999);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__50618__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__50618__auto____0;
cljs$core$async$state_machine__50618__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__50618__auto____1;
return cljs$core$async$state_machine__50618__auto__;
})()
})();
var state__50789__auto__ = (function (){var statearr_52020 = f__50788__auto__();
(statearr_52020[(6)] = c__50787__auto___52826);

return statearr_52020;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__50789__auto__);
}));


return out;
}));

(cljs.core.async.merge.cljs$lang$maxFixedArity = 2);

/**
 * Returns a channel containing the single (collection) result of the
 *   items taken from the channel conjoined to the supplied
 *   collection. ch must close before into produces a result.
 */
cljs.core.async.into = (function cljs$core$async$into(coll,ch){
return cljs.core.async.reduce(cljs.core.conj,coll,ch);
});
/**
 * Returns a channel that will return, at most, n items from ch. After n items
 * have been returned, or ch has been closed, the return chanel will close.
 * 
 *   The output channel is unbuffered by default, unless buf-or-n is given.
 */
cljs.core.async.take = (function cljs$core$async$take(var_args){
var G__52022 = arguments.length;
switch (G__52022) {
case 2:
return cljs.core.async.take.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.take.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.take.cljs$core$IFn$_invoke$arity$2 = (function (n,ch){
return cljs.core.async.take.cljs$core$IFn$_invoke$arity$3(n,ch,null);
}));

(cljs.core.async.take.cljs$core$IFn$_invoke$arity$3 = (function (n,ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__50787__auto___52842 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__50788__auto__ = (function (){var switch__50617__auto__ = (function (state_52046){
var state_val_52047 = (state_52046[(1)]);
if((state_val_52047 === (7))){
var inst_52028 = (state_52046[(7)]);
var inst_52028__$1 = (state_52046[(2)]);
var inst_52029 = (inst_52028__$1 == null);
var inst_52030 = cljs.core.not(inst_52029);
var state_52046__$1 = (function (){var statearr_52048 = state_52046;
(statearr_52048[(7)] = inst_52028__$1);

return statearr_52048;
})();
if(inst_52030){
var statearr_52049_52844 = state_52046__$1;
(statearr_52049_52844[(1)] = (8));

} else {
var statearr_52050_52845 = state_52046__$1;
(statearr_52050_52845[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52047 === (1))){
var inst_52023 = (0);
var state_52046__$1 = (function (){var statearr_52051 = state_52046;
(statearr_52051[(8)] = inst_52023);

return statearr_52051;
})();
var statearr_52052_52846 = state_52046__$1;
(statearr_52052_52846[(2)] = null);

(statearr_52052_52846[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52047 === (4))){
var state_52046__$1 = state_52046;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_52046__$1,(7),ch);
} else {
if((state_val_52047 === (6))){
var inst_52041 = (state_52046[(2)]);
var state_52046__$1 = state_52046;
var statearr_52053_52847 = state_52046__$1;
(statearr_52053_52847[(2)] = inst_52041);

(statearr_52053_52847[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52047 === (3))){
var inst_52043 = (state_52046[(2)]);
var inst_52044 = cljs.core.async.close_BANG_(out);
var state_52046__$1 = (function (){var statearr_52054 = state_52046;
(statearr_52054[(9)] = inst_52043);

return statearr_52054;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_52046__$1,inst_52044);
} else {
if((state_val_52047 === (2))){
var inst_52023 = (state_52046[(8)]);
var inst_52025 = (inst_52023 < n);
var state_52046__$1 = state_52046;
if(cljs.core.truth_(inst_52025)){
var statearr_52055_52848 = state_52046__$1;
(statearr_52055_52848[(1)] = (4));

} else {
var statearr_52056_52849 = state_52046__$1;
(statearr_52056_52849[(1)] = (5));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52047 === (11))){
var inst_52023 = (state_52046[(8)]);
var inst_52033 = (state_52046[(2)]);
var inst_52034 = (inst_52023 + (1));
var inst_52023__$1 = inst_52034;
var state_52046__$1 = (function (){var statearr_52057 = state_52046;
(statearr_52057[(10)] = inst_52033);

(statearr_52057[(8)] = inst_52023__$1);

return statearr_52057;
})();
var statearr_52058_52850 = state_52046__$1;
(statearr_52058_52850[(2)] = null);

(statearr_52058_52850[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52047 === (9))){
var state_52046__$1 = state_52046;
var statearr_52059_52851 = state_52046__$1;
(statearr_52059_52851[(2)] = null);

(statearr_52059_52851[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52047 === (5))){
var state_52046__$1 = state_52046;
var statearr_52060_52852 = state_52046__$1;
(statearr_52060_52852[(2)] = null);

(statearr_52060_52852[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52047 === (10))){
var inst_52038 = (state_52046[(2)]);
var state_52046__$1 = state_52046;
var statearr_52061_52853 = state_52046__$1;
(statearr_52061_52853[(2)] = inst_52038);

(statearr_52061_52853[(1)] = (6));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52047 === (8))){
var inst_52028 = (state_52046[(7)]);
var state_52046__$1 = state_52046;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_52046__$1,(11),out,inst_52028);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__50618__auto__ = null;
var cljs$core$async$state_machine__50618__auto____0 = (function (){
var statearr_52062 = [null,null,null,null,null,null,null,null,null,null,null];
(statearr_52062[(0)] = cljs$core$async$state_machine__50618__auto__);

(statearr_52062[(1)] = (1));

return statearr_52062;
});
var cljs$core$async$state_machine__50618__auto____1 = (function (state_52046){
while(true){
var ret_value__50619__auto__ = (function (){try{while(true){
var result__50620__auto__ = switch__50617__auto__(state_52046);
if(cljs.core.keyword_identical_QMARK_(result__50620__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__50620__auto__;
}
break;
}
}catch (e52063){var ex__50621__auto__ = e52063;
var statearr_52064_52854 = state_52046;
(statearr_52064_52854[(2)] = ex__50621__auto__);


if(cljs.core.seq((state_52046[(4)]))){
var statearr_52065_52855 = state_52046;
(statearr_52065_52855[(1)] = cljs.core.first((state_52046[(4)])));

} else {
throw ex__50621__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__50619__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__52856 = state_52046;
state_52046 = G__52856;
continue;
} else {
return ret_value__50619__auto__;
}
break;
}
});
cljs$core$async$state_machine__50618__auto__ = function(state_52046){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__50618__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__50618__auto____1.call(this,state_52046);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__50618__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__50618__auto____0;
cljs$core$async$state_machine__50618__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__50618__auto____1;
return cljs$core$async$state_machine__50618__auto__;
})()
})();
var state__50789__auto__ = (function (){var statearr_52066 = f__50788__auto__();
(statearr_52066[(6)] = c__50787__auto___52842);

return statearr_52066;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__50789__auto__);
}));


return out;
}));

(cljs.core.async.take.cljs$lang$maxFixedArity = 3);


/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Handler}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async52071 = (function (f,ch,meta52069,_,fn1,meta52072){
this.f = f;
this.ch = ch;
this.meta52069 = meta52069;
this._ = _;
this.fn1 = fn1;
this.meta52072 = meta52072;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async52071.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_52073,meta52072__$1){
var self__ = this;
var _52073__$1 = this;
return (new cljs.core.async.t_cljs$core$async52071(self__.f,self__.ch,self__.meta52069,self__._,self__.fn1,meta52072__$1));
}));

(cljs.core.async.t_cljs$core$async52071.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_52073){
var self__ = this;
var _52073__$1 = this;
return self__.meta52072;
}));

(cljs.core.async.t_cljs$core$async52071.prototype.cljs$core$async$impl$protocols$Handler$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async52071.prototype.cljs$core$async$impl$protocols$Handler$active_QMARK_$arity$1 = (function (___$1){
var self__ = this;
var ___$2 = this;
return cljs.core.async.impl.protocols.active_QMARK_(self__.fn1);
}));

(cljs.core.async.t_cljs$core$async52071.prototype.cljs$core$async$impl$protocols$Handler$blockable_QMARK_$arity$1 = (function (___$1){
var self__ = this;
var ___$2 = this;
return true;
}));

(cljs.core.async.t_cljs$core$async52071.prototype.cljs$core$async$impl$protocols$Handler$commit$arity$1 = (function (___$1){
var self__ = this;
var ___$2 = this;
var f1 = cljs.core.async.impl.protocols.commit(self__.fn1);
return (function (p1__52067_SHARP_){
var G__52074 = (((p1__52067_SHARP_ == null))?null:(self__.f.cljs$core$IFn$_invoke$arity$1 ? self__.f.cljs$core$IFn$_invoke$arity$1(p1__52067_SHARP_) : self__.f.call(null,p1__52067_SHARP_)));
return (f1.cljs$core$IFn$_invoke$arity$1 ? f1.cljs$core$IFn$_invoke$arity$1(G__52074) : f1.call(null,G__52074));
});
}));

(cljs.core.async.t_cljs$core$async52071.getBasis = (function (){
return new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta52069","meta52069",-524273518,null),cljs.core.with_meta(new cljs.core.Symbol(null,"_","_",-1201019570,null),new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"tag","tag",-1290361223),new cljs.core.Symbol("cljs.core.async","t_cljs$core$async52068","cljs.core.async/t_cljs$core$async52068",662425752,null)], null)),new cljs.core.Symbol(null,"fn1","fn1",895834444,null),new cljs.core.Symbol(null,"meta52072","meta52072",1981878911,null)], null);
}));

(cljs.core.async.t_cljs$core$async52071.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async52071.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async52071");

(cljs.core.async.t_cljs$core$async52071.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"cljs.core.async/t_cljs$core$async52071");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async52071.
 */
cljs.core.async.__GT_t_cljs$core$async52071 = (function cljs$core$async$__GT_t_cljs$core$async52071(f,ch,meta52069,_,fn1,meta52072){
return (new cljs.core.async.t_cljs$core$async52071(f,ch,meta52069,_,fn1,meta52072));
});



/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Channel}
 * @implements {cljs.core.async.impl.protocols.WritePort}
 * @implements {cljs.core.async.impl.protocols.ReadPort}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async52068 = (function (f,ch,meta52069){
this.f = f;
this.ch = ch;
this.meta52069 = meta52069;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async52068.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_52070,meta52069__$1){
var self__ = this;
var _52070__$1 = this;
return (new cljs.core.async.t_cljs$core$async52068(self__.f,self__.ch,meta52069__$1));
}));

(cljs.core.async.t_cljs$core$async52068.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_52070){
var self__ = this;
var _52070__$1 = this;
return self__.meta52069;
}));

(cljs.core.async.t_cljs$core$async52068.prototype.cljs$core$async$impl$protocols$Channel$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async52068.prototype.cljs$core$async$impl$protocols$Channel$close_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.close_BANG_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async52068.prototype.cljs$core$async$impl$protocols$Channel$closed_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.closed_QMARK_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async52068.prototype.cljs$core$async$impl$protocols$ReadPort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async52068.prototype.cljs$core$async$impl$protocols$ReadPort$take_BANG_$arity$2 = (function (_,fn1){
var self__ = this;
var ___$1 = this;
var ret = cljs.core.async.impl.protocols.take_BANG_(self__.ch,(new cljs.core.async.t_cljs$core$async52071(self__.f,self__.ch,self__.meta52069,___$1,fn1,cljs.core.PersistentArrayMap.EMPTY)));
if(cljs.core.truth_((function (){var and__5160__auto__ = ret;
if(cljs.core.truth_(and__5160__auto__)){
return (!((cljs.core.deref(ret) == null)));
} else {
return and__5160__auto__;
}
})())){
return cljs.core.async.impl.channels.box((function (){var G__52075 = cljs.core.deref(ret);
return (self__.f.cljs$core$IFn$_invoke$arity$1 ? self__.f.cljs$core$IFn$_invoke$arity$1(G__52075) : self__.f.call(null,G__52075));
})());
} else {
return ret;
}
}));

(cljs.core.async.t_cljs$core$async52068.prototype.cljs$core$async$impl$protocols$WritePort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async52068.prototype.cljs$core$async$impl$protocols$WritePort$put_BANG_$arity$3 = (function (_,val,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.put_BANG_(self__.ch,val,fn1);
}));

(cljs.core.async.t_cljs$core$async52068.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta52069","meta52069",-524273518,null)], null);
}));

(cljs.core.async.t_cljs$core$async52068.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async52068.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async52068");

(cljs.core.async.t_cljs$core$async52068.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"cljs.core.async/t_cljs$core$async52068");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async52068.
 */
cljs.core.async.__GT_t_cljs$core$async52068 = (function cljs$core$async$__GT_t_cljs$core$async52068(f,ch,meta52069){
return (new cljs.core.async.t_cljs$core$async52068(f,ch,meta52069));
});


/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.map_LT_ = (function cljs$core$async$map_LT_(f,ch){
return (new cljs.core.async.t_cljs$core$async52068(f,ch,cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Channel}
 * @implements {cljs.core.async.impl.protocols.WritePort}
 * @implements {cljs.core.async.impl.protocols.ReadPort}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async52076 = (function (f,ch,meta52077){
this.f = f;
this.ch = ch;
this.meta52077 = meta52077;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async52076.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_52078,meta52077__$1){
var self__ = this;
var _52078__$1 = this;
return (new cljs.core.async.t_cljs$core$async52076(self__.f,self__.ch,meta52077__$1));
}));

(cljs.core.async.t_cljs$core$async52076.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_52078){
var self__ = this;
var _52078__$1 = this;
return self__.meta52077;
}));

(cljs.core.async.t_cljs$core$async52076.prototype.cljs$core$async$impl$protocols$Channel$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async52076.prototype.cljs$core$async$impl$protocols$Channel$close_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.close_BANG_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async52076.prototype.cljs$core$async$impl$protocols$ReadPort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async52076.prototype.cljs$core$async$impl$protocols$ReadPort$take_BANG_$arity$2 = (function (_,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.take_BANG_(self__.ch,fn1);
}));

(cljs.core.async.t_cljs$core$async52076.prototype.cljs$core$async$impl$protocols$WritePort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async52076.prototype.cljs$core$async$impl$protocols$WritePort$put_BANG_$arity$3 = (function (_,val,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.put_BANG_(self__.ch,(self__.f.cljs$core$IFn$_invoke$arity$1 ? self__.f.cljs$core$IFn$_invoke$arity$1(val) : self__.f.call(null,val)),fn1);
}));

(cljs.core.async.t_cljs$core$async52076.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"f","f",43394975,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta52077","meta52077",-1874106570,null)], null);
}));

(cljs.core.async.t_cljs$core$async52076.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async52076.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async52076");

(cljs.core.async.t_cljs$core$async52076.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"cljs.core.async/t_cljs$core$async52076");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async52076.
 */
cljs.core.async.__GT_t_cljs$core$async52076 = (function cljs$core$async$__GT_t_cljs$core$async52076(f,ch,meta52077){
return (new cljs.core.async.t_cljs$core$async52076(f,ch,meta52077));
});


/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.map_GT_ = (function cljs$core$async$map_GT_(f,ch){
return (new cljs.core.async.t_cljs$core$async52076(f,ch,cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {cljs.core.async.impl.protocols.Channel}
 * @implements {cljs.core.async.impl.protocols.WritePort}
 * @implements {cljs.core.async.impl.protocols.ReadPort}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
cljs.core.async.t_cljs$core$async52079 = (function (p,ch,meta52080){
this.p = p;
this.ch = ch;
this.meta52080 = meta52080;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(cljs.core.async.t_cljs$core$async52079.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_52081,meta52080__$1){
var self__ = this;
var _52081__$1 = this;
return (new cljs.core.async.t_cljs$core$async52079(self__.p,self__.ch,meta52080__$1));
}));

(cljs.core.async.t_cljs$core$async52079.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_52081){
var self__ = this;
var _52081__$1 = this;
return self__.meta52080;
}));

(cljs.core.async.t_cljs$core$async52079.prototype.cljs$core$async$impl$protocols$Channel$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async52079.prototype.cljs$core$async$impl$protocols$Channel$close_BANG_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.close_BANG_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async52079.prototype.cljs$core$async$impl$protocols$Channel$closed_QMARK_$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.closed_QMARK_(self__.ch);
}));

(cljs.core.async.t_cljs$core$async52079.prototype.cljs$core$async$impl$protocols$ReadPort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async52079.prototype.cljs$core$async$impl$protocols$ReadPort$take_BANG_$arity$2 = (function (_,fn1){
var self__ = this;
var ___$1 = this;
return cljs.core.async.impl.protocols.take_BANG_(self__.ch,fn1);
}));

(cljs.core.async.t_cljs$core$async52079.prototype.cljs$core$async$impl$protocols$WritePort$ = cljs.core.PROTOCOL_SENTINEL);

(cljs.core.async.t_cljs$core$async52079.prototype.cljs$core$async$impl$protocols$WritePort$put_BANG_$arity$3 = (function (_,val,fn1){
var self__ = this;
var ___$1 = this;
if(cljs.core.truth_((self__.p.cljs$core$IFn$_invoke$arity$1 ? self__.p.cljs$core$IFn$_invoke$arity$1(val) : self__.p.call(null,val)))){
return cljs.core.async.impl.protocols.put_BANG_(self__.ch,val,fn1);
} else {
return cljs.core.async.impl.channels.box(cljs.core.not(cljs.core.async.impl.protocols.closed_QMARK_(self__.ch)));
}
}));

(cljs.core.async.t_cljs$core$async52079.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"p","p",1791580836,null),new cljs.core.Symbol(null,"ch","ch",1085813622,null),new cljs.core.Symbol(null,"meta52080","meta52080",-352056880,null)], null);
}));

(cljs.core.async.t_cljs$core$async52079.cljs$lang$type = true);

(cljs.core.async.t_cljs$core$async52079.cljs$lang$ctorStr = "cljs.core.async/t_cljs$core$async52079");

(cljs.core.async.t_cljs$core$async52079.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"cljs.core.async/t_cljs$core$async52079");
}));

/**
 * Positional factory function for cljs.core.async/t_cljs$core$async52079.
 */
cljs.core.async.__GT_t_cljs$core$async52079 = (function cljs$core$async$__GT_t_cljs$core$async52079(p,ch,meta52080){
return (new cljs.core.async.t_cljs$core$async52079(p,ch,meta52080));
});


/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.filter_GT_ = (function cljs$core$async$filter_GT_(p,ch){
return (new cljs.core.async.t_cljs$core$async52079(p,ch,cljs.core.PersistentArrayMap.EMPTY));
});
/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.remove_GT_ = (function cljs$core$async$remove_GT_(p,ch){
return cljs.core.async.filter_GT_(cljs.core.complement(p),ch);
});
/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.filter_LT_ = (function cljs$core$async$filter_LT_(var_args){
var G__52083 = arguments.length;
switch (G__52083) {
case 2:
return cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$2 = (function (p,ch){
return cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$3(p,ch,null);
}));

(cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$3 = (function (p,ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__50787__auto___52865 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__50788__auto__ = (function (){var switch__50617__auto__ = (function (state_52104){
var state_val_52105 = (state_52104[(1)]);
if((state_val_52105 === (7))){
var inst_52100 = (state_52104[(2)]);
var state_52104__$1 = state_52104;
var statearr_52106_52866 = state_52104__$1;
(statearr_52106_52866[(2)] = inst_52100);

(statearr_52106_52866[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52105 === (1))){
var state_52104__$1 = state_52104;
var statearr_52107_52867 = state_52104__$1;
(statearr_52107_52867[(2)] = null);

(statearr_52107_52867[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52105 === (4))){
var inst_52086 = (state_52104[(7)]);
var inst_52086__$1 = (state_52104[(2)]);
var inst_52087 = (inst_52086__$1 == null);
var state_52104__$1 = (function (){var statearr_52108 = state_52104;
(statearr_52108[(7)] = inst_52086__$1);

return statearr_52108;
})();
if(cljs.core.truth_(inst_52087)){
var statearr_52109_52868 = state_52104__$1;
(statearr_52109_52868[(1)] = (5));

} else {
var statearr_52110_52869 = state_52104__$1;
(statearr_52110_52869[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52105 === (6))){
var inst_52086 = (state_52104[(7)]);
var inst_52091 = (p.cljs$core$IFn$_invoke$arity$1 ? p.cljs$core$IFn$_invoke$arity$1(inst_52086) : p.call(null,inst_52086));
var state_52104__$1 = state_52104;
if(cljs.core.truth_(inst_52091)){
var statearr_52111_52871 = state_52104__$1;
(statearr_52111_52871[(1)] = (8));

} else {
var statearr_52112_52872 = state_52104__$1;
(statearr_52112_52872[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52105 === (3))){
var inst_52102 = (state_52104[(2)]);
var state_52104__$1 = state_52104;
return cljs.core.async.impl.ioc_helpers.return_chan(state_52104__$1,inst_52102);
} else {
if((state_val_52105 === (2))){
var state_52104__$1 = state_52104;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_52104__$1,(4),ch);
} else {
if((state_val_52105 === (11))){
var inst_52094 = (state_52104[(2)]);
var state_52104__$1 = state_52104;
var statearr_52113_52873 = state_52104__$1;
(statearr_52113_52873[(2)] = inst_52094);

(statearr_52113_52873[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52105 === (9))){
var state_52104__$1 = state_52104;
var statearr_52114_52874 = state_52104__$1;
(statearr_52114_52874[(2)] = null);

(statearr_52114_52874[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52105 === (5))){
var inst_52089 = cljs.core.async.close_BANG_(out);
var state_52104__$1 = state_52104;
var statearr_52115_52875 = state_52104__$1;
(statearr_52115_52875[(2)] = inst_52089);

(statearr_52115_52875[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52105 === (10))){
var inst_52097 = (state_52104[(2)]);
var state_52104__$1 = (function (){var statearr_52116 = state_52104;
(statearr_52116[(8)] = inst_52097);

return statearr_52116;
})();
var statearr_52117_52876 = state_52104__$1;
(statearr_52117_52876[(2)] = null);

(statearr_52117_52876[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52105 === (8))){
var inst_52086 = (state_52104[(7)]);
var state_52104__$1 = state_52104;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_52104__$1,(11),out,inst_52086);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__50618__auto__ = null;
var cljs$core$async$state_machine__50618__auto____0 = (function (){
var statearr_52118 = [null,null,null,null,null,null,null,null,null];
(statearr_52118[(0)] = cljs$core$async$state_machine__50618__auto__);

(statearr_52118[(1)] = (1));

return statearr_52118;
});
var cljs$core$async$state_machine__50618__auto____1 = (function (state_52104){
while(true){
var ret_value__50619__auto__ = (function (){try{while(true){
var result__50620__auto__ = switch__50617__auto__(state_52104);
if(cljs.core.keyword_identical_QMARK_(result__50620__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__50620__auto__;
}
break;
}
}catch (e52119){var ex__50621__auto__ = e52119;
var statearr_52120_52881 = state_52104;
(statearr_52120_52881[(2)] = ex__50621__auto__);


if(cljs.core.seq((state_52104[(4)]))){
var statearr_52121_52882 = state_52104;
(statearr_52121_52882[(1)] = cljs.core.first((state_52104[(4)])));

} else {
throw ex__50621__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__50619__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__52883 = state_52104;
state_52104 = G__52883;
continue;
} else {
return ret_value__50619__auto__;
}
break;
}
});
cljs$core$async$state_machine__50618__auto__ = function(state_52104){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__50618__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__50618__auto____1.call(this,state_52104);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__50618__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__50618__auto____0;
cljs$core$async$state_machine__50618__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__50618__auto____1;
return cljs$core$async$state_machine__50618__auto__;
})()
})();
var state__50789__auto__ = (function (){var statearr_52122 = f__50788__auto__();
(statearr_52122[(6)] = c__50787__auto___52865);

return statearr_52122;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__50789__auto__);
}));


return out;
}));

(cljs.core.async.filter_LT_.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.remove_LT_ = (function cljs$core$async$remove_LT_(var_args){
var G__52124 = arguments.length;
switch (G__52124) {
case 2:
return cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$2 = (function (p,ch){
return cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$3(p,ch,null);
}));

(cljs.core.async.remove_LT_.cljs$core$IFn$_invoke$arity$3 = (function (p,ch,buf_or_n){
return cljs.core.async.filter_LT_.cljs$core$IFn$_invoke$arity$3(cljs.core.complement(p),ch,buf_or_n);
}));

(cljs.core.async.remove_LT_.cljs$lang$maxFixedArity = 3);

cljs.core.async.mapcat_STAR_ = (function cljs$core$async$mapcat_STAR_(f,in$,out){
var c__50787__auto__ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__50788__auto__ = (function (){var switch__50617__auto__ = (function (state_52186){
var state_val_52187 = (state_52186[(1)]);
if((state_val_52187 === (7))){
var inst_52182 = (state_52186[(2)]);
var state_52186__$1 = state_52186;
var statearr_52188_52885 = state_52186__$1;
(statearr_52188_52885[(2)] = inst_52182);

(statearr_52188_52885[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52187 === (20))){
var inst_52152 = (state_52186[(7)]);
var inst_52163 = (state_52186[(2)]);
var inst_52164 = cljs.core.next(inst_52152);
var inst_52138 = inst_52164;
var inst_52139 = null;
var inst_52140 = (0);
var inst_52141 = (0);
var state_52186__$1 = (function (){var statearr_52189 = state_52186;
(statearr_52189[(8)] = inst_52163);

(statearr_52189[(9)] = inst_52138);

(statearr_52189[(10)] = inst_52139);

(statearr_52189[(11)] = inst_52140);

(statearr_52189[(12)] = inst_52141);

return statearr_52189;
})();
var statearr_52190_52886 = state_52186__$1;
(statearr_52190_52886[(2)] = null);

(statearr_52190_52886[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52187 === (1))){
var state_52186__$1 = state_52186;
var statearr_52191_52887 = state_52186__$1;
(statearr_52191_52887[(2)] = null);

(statearr_52191_52887[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52187 === (4))){
var inst_52127 = (state_52186[(13)]);
var inst_52127__$1 = (state_52186[(2)]);
var inst_52128 = (inst_52127__$1 == null);
var state_52186__$1 = (function (){var statearr_52192 = state_52186;
(statearr_52192[(13)] = inst_52127__$1);

return statearr_52192;
})();
if(cljs.core.truth_(inst_52128)){
var statearr_52193_52888 = state_52186__$1;
(statearr_52193_52888[(1)] = (5));

} else {
var statearr_52194_52889 = state_52186__$1;
(statearr_52194_52889[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52187 === (15))){
var state_52186__$1 = state_52186;
var statearr_52198_52890 = state_52186__$1;
(statearr_52198_52890[(2)] = null);

(statearr_52198_52890[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52187 === (21))){
var state_52186__$1 = state_52186;
var statearr_52199_52891 = state_52186__$1;
(statearr_52199_52891[(2)] = null);

(statearr_52199_52891[(1)] = (23));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52187 === (13))){
var inst_52141 = (state_52186[(12)]);
var inst_52138 = (state_52186[(9)]);
var inst_52139 = (state_52186[(10)]);
var inst_52140 = (state_52186[(11)]);
var inst_52148 = (state_52186[(2)]);
var inst_52149 = (inst_52141 + (1));
var tmp52195 = inst_52139;
var tmp52196 = inst_52140;
var tmp52197 = inst_52138;
var inst_52138__$1 = tmp52197;
var inst_52139__$1 = tmp52195;
var inst_52140__$1 = tmp52196;
var inst_52141__$1 = inst_52149;
var state_52186__$1 = (function (){var statearr_52200 = state_52186;
(statearr_52200[(14)] = inst_52148);

(statearr_52200[(9)] = inst_52138__$1);

(statearr_52200[(10)] = inst_52139__$1);

(statearr_52200[(11)] = inst_52140__$1);

(statearr_52200[(12)] = inst_52141__$1);

return statearr_52200;
})();
var statearr_52201_52892 = state_52186__$1;
(statearr_52201_52892[(2)] = null);

(statearr_52201_52892[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52187 === (22))){
var state_52186__$1 = state_52186;
var statearr_52202_52893 = state_52186__$1;
(statearr_52202_52893[(2)] = null);

(statearr_52202_52893[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52187 === (6))){
var inst_52127 = (state_52186[(13)]);
var inst_52136 = (f.cljs$core$IFn$_invoke$arity$1 ? f.cljs$core$IFn$_invoke$arity$1(inst_52127) : f.call(null,inst_52127));
var inst_52137 = cljs.core.seq(inst_52136);
var inst_52138 = inst_52137;
var inst_52139 = null;
var inst_52140 = (0);
var inst_52141 = (0);
var state_52186__$1 = (function (){var statearr_52203 = state_52186;
(statearr_52203[(9)] = inst_52138);

(statearr_52203[(10)] = inst_52139);

(statearr_52203[(11)] = inst_52140);

(statearr_52203[(12)] = inst_52141);

return statearr_52203;
})();
var statearr_52204_52894 = state_52186__$1;
(statearr_52204_52894[(2)] = null);

(statearr_52204_52894[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52187 === (17))){
var inst_52152 = (state_52186[(7)]);
var inst_52156 = cljs.core.chunk_first(inst_52152);
var inst_52157 = cljs.core.chunk_rest(inst_52152);
var inst_52158 = cljs.core.count(inst_52156);
var inst_52138 = inst_52157;
var inst_52139 = inst_52156;
var inst_52140 = inst_52158;
var inst_52141 = (0);
var state_52186__$1 = (function (){var statearr_52205 = state_52186;
(statearr_52205[(9)] = inst_52138);

(statearr_52205[(10)] = inst_52139);

(statearr_52205[(11)] = inst_52140);

(statearr_52205[(12)] = inst_52141);

return statearr_52205;
})();
var statearr_52206_52895 = state_52186__$1;
(statearr_52206_52895[(2)] = null);

(statearr_52206_52895[(1)] = (8));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52187 === (3))){
var inst_52184 = (state_52186[(2)]);
var state_52186__$1 = state_52186;
return cljs.core.async.impl.ioc_helpers.return_chan(state_52186__$1,inst_52184);
} else {
if((state_val_52187 === (12))){
var inst_52172 = (state_52186[(2)]);
var state_52186__$1 = state_52186;
var statearr_52207_52897 = state_52186__$1;
(statearr_52207_52897[(2)] = inst_52172);

(statearr_52207_52897[(1)] = (9));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52187 === (2))){
var state_52186__$1 = state_52186;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_52186__$1,(4),in$);
} else {
if((state_val_52187 === (23))){
var inst_52180 = (state_52186[(2)]);
var state_52186__$1 = state_52186;
var statearr_52208_52899 = state_52186__$1;
(statearr_52208_52899[(2)] = inst_52180);

(statearr_52208_52899[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52187 === (19))){
var inst_52167 = (state_52186[(2)]);
var state_52186__$1 = state_52186;
var statearr_52209_52900 = state_52186__$1;
(statearr_52209_52900[(2)] = inst_52167);

(statearr_52209_52900[(1)] = (16));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52187 === (11))){
var inst_52138 = (state_52186[(9)]);
var inst_52152 = (state_52186[(7)]);
var inst_52152__$1 = cljs.core.seq(inst_52138);
var state_52186__$1 = (function (){var statearr_52210 = state_52186;
(statearr_52210[(7)] = inst_52152__$1);

return statearr_52210;
})();
if(inst_52152__$1){
var statearr_52211_52901 = state_52186__$1;
(statearr_52211_52901[(1)] = (14));

} else {
var statearr_52212_52902 = state_52186__$1;
(statearr_52212_52902[(1)] = (15));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52187 === (9))){
var inst_52174 = (state_52186[(2)]);
var inst_52175 = cljs.core.async.impl.protocols.closed_QMARK_(out);
var state_52186__$1 = (function (){var statearr_52213 = state_52186;
(statearr_52213[(15)] = inst_52174);

return statearr_52213;
})();
if(cljs.core.truth_(inst_52175)){
var statearr_52214_52903 = state_52186__$1;
(statearr_52214_52903[(1)] = (21));

} else {
var statearr_52215_52904 = state_52186__$1;
(statearr_52215_52904[(1)] = (22));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52187 === (5))){
var inst_52130 = cljs.core.async.close_BANG_(out);
var state_52186__$1 = state_52186;
var statearr_52216_52905 = state_52186__$1;
(statearr_52216_52905[(2)] = inst_52130);

(statearr_52216_52905[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52187 === (14))){
var inst_52152 = (state_52186[(7)]);
var inst_52154 = cljs.core.chunked_seq_QMARK_(inst_52152);
var state_52186__$1 = state_52186;
if(inst_52154){
var statearr_52217_52907 = state_52186__$1;
(statearr_52217_52907[(1)] = (17));

} else {
var statearr_52218_52908 = state_52186__$1;
(statearr_52218_52908[(1)] = (18));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52187 === (16))){
var inst_52170 = (state_52186[(2)]);
var state_52186__$1 = state_52186;
var statearr_52219_52909 = state_52186__$1;
(statearr_52219_52909[(2)] = inst_52170);

(statearr_52219_52909[(1)] = (12));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52187 === (10))){
var inst_52139 = (state_52186[(10)]);
var inst_52141 = (state_52186[(12)]);
var inst_52146 = cljs.core._nth(inst_52139,inst_52141);
var state_52186__$1 = state_52186;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_52186__$1,(13),out,inst_52146);
} else {
if((state_val_52187 === (18))){
var inst_52152 = (state_52186[(7)]);
var inst_52161 = cljs.core.first(inst_52152);
var state_52186__$1 = state_52186;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_52186__$1,(20),out,inst_52161);
} else {
if((state_val_52187 === (8))){
var inst_52141 = (state_52186[(12)]);
var inst_52140 = (state_52186[(11)]);
var inst_52143 = (inst_52141 < inst_52140);
var inst_52144 = inst_52143;
var state_52186__$1 = state_52186;
if(cljs.core.truth_(inst_52144)){
var statearr_52220_52911 = state_52186__$1;
(statearr_52220_52911[(1)] = (10));

} else {
var statearr_52221_52912 = state_52186__$1;
(statearr_52221_52912[(1)] = (11));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$mapcat_STAR__$_state_machine__50618__auto__ = null;
var cljs$core$async$mapcat_STAR__$_state_machine__50618__auto____0 = (function (){
var statearr_52222 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_52222[(0)] = cljs$core$async$mapcat_STAR__$_state_machine__50618__auto__);

(statearr_52222[(1)] = (1));

return statearr_52222;
});
var cljs$core$async$mapcat_STAR__$_state_machine__50618__auto____1 = (function (state_52186){
while(true){
var ret_value__50619__auto__ = (function (){try{while(true){
var result__50620__auto__ = switch__50617__auto__(state_52186);
if(cljs.core.keyword_identical_QMARK_(result__50620__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__50620__auto__;
}
break;
}
}catch (e52223){var ex__50621__auto__ = e52223;
var statearr_52224_52913 = state_52186;
(statearr_52224_52913[(2)] = ex__50621__auto__);


if(cljs.core.seq((state_52186[(4)]))){
var statearr_52225_52914 = state_52186;
(statearr_52225_52914[(1)] = cljs.core.first((state_52186[(4)])));

} else {
throw ex__50621__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__50619__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__52915 = state_52186;
state_52186 = G__52915;
continue;
} else {
return ret_value__50619__auto__;
}
break;
}
});
cljs$core$async$mapcat_STAR__$_state_machine__50618__auto__ = function(state_52186){
switch(arguments.length){
case 0:
return cljs$core$async$mapcat_STAR__$_state_machine__50618__auto____0.call(this);
case 1:
return cljs$core$async$mapcat_STAR__$_state_machine__50618__auto____1.call(this,state_52186);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$mapcat_STAR__$_state_machine__50618__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$mapcat_STAR__$_state_machine__50618__auto____0;
cljs$core$async$mapcat_STAR__$_state_machine__50618__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$mapcat_STAR__$_state_machine__50618__auto____1;
return cljs$core$async$mapcat_STAR__$_state_machine__50618__auto__;
})()
})();
var state__50789__auto__ = (function (){var statearr_52226 = f__50788__auto__();
(statearr_52226[(6)] = c__50787__auto__);

return statearr_52226;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__50789__auto__);
}));

return c__50787__auto__;
});
/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.mapcat_LT_ = (function cljs$core$async$mapcat_LT_(var_args){
var G__52228 = arguments.length;
switch (G__52228) {
case 2:
return cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$2 = (function (f,in$){
return cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$3(f,in$,null);
}));

(cljs.core.async.mapcat_LT_.cljs$core$IFn$_invoke$arity$3 = (function (f,in$,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
cljs.core.async.mapcat_STAR_(f,in$,out);

return out;
}));

(cljs.core.async.mapcat_LT_.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.mapcat_GT_ = (function cljs$core$async$mapcat_GT_(var_args){
var G__52230 = arguments.length;
switch (G__52230) {
case 2:
return cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$2 = (function (f,out){
return cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$3(f,out,null);
}));

(cljs.core.async.mapcat_GT_.cljs$core$IFn$_invoke$arity$3 = (function (f,out,buf_or_n){
var in$ = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
cljs.core.async.mapcat_STAR_(f,in$,out);

return in$;
}));

(cljs.core.async.mapcat_GT_.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.unique = (function cljs$core$async$unique(var_args){
var G__52232 = arguments.length;
switch (G__52232) {
case 1:
return cljs.core.async.unique.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
case 2:
return cljs.core.async.unique.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.unique.cljs$core$IFn$_invoke$arity$1 = (function (ch){
return cljs.core.async.unique.cljs$core$IFn$_invoke$arity$2(ch,null);
}));

(cljs.core.async.unique.cljs$core$IFn$_invoke$arity$2 = (function (ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__50787__auto___52920 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__50788__auto__ = (function (){var switch__50617__auto__ = (function (state_52256){
var state_val_52257 = (state_52256[(1)]);
if((state_val_52257 === (7))){
var inst_52251 = (state_52256[(2)]);
var state_52256__$1 = state_52256;
var statearr_52258_52921 = state_52256__$1;
(statearr_52258_52921[(2)] = inst_52251);

(statearr_52258_52921[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52257 === (1))){
var inst_52233 = null;
var state_52256__$1 = (function (){var statearr_52259 = state_52256;
(statearr_52259[(7)] = inst_52233);

return statearr_52259;
})();
var statearr_52260_52922 = state_52256__$1;
(statearr_52260_52922[(2)] = null);

(statearr_52260_52922[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52257 === (4))){
var inst_52236 = (state_52256[(8)]);
var inst_52236__$1 = (state_52256[(2)]);
var inst_52237 = (inst_52236__$1 == null);
var inst_52238 = cljs.core.not(inst_52237);
var state_52256__$1 = (function (){var statearr_52261 = state_52256;
(statearr_52261[(8)] = inst_52236__$1);

return statearr_52261;
})();
if(inst_52238){
var statearr_52262_52923 = state_52256__$1;
(statearr_52262_52923[(1)] = (5));

} else {
var statearr_52263_52924 = state_52256__$1;
(statearr_52263_52924[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52257 === (6))){
var state_52256__$1 = state_52256;
var statearr_52264_52925 = state_52256__$1;
(statearr_52264_52925[(2)] = null);

(statearr_52264_52925[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52257 === (3))){
var inst_52253 = (state_52256[(2)]);
var inst_52254 = cljs.core.async.close_BANG_(out);
var state_52256__$1 = (function (){var statearr_52265 = state_52256;
(statearr_52265[(9)] = inst_52253);

return statearr_52265;
})();
return cljs.core.async.impl.ioc_helpers.return_chan(state_52256__$1,inst_52254);
} else {
if((state_val_52257 === (2))){
var state_52256__$1 = state_52256;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_52256__$1,(4),ch);
} else {
if((state_val_52257 === (11))){
var inst_52236 = (state_52256[(8)]);
var inst_52245 = (state_52256[(2)]);
var inst_52233 = inst_52236;
var state_52256__$1 = (function (){var statearr_52266 = state_52256;
(statearr_52266[(10)] = inst_52245);

(statearr_52266[(7)] = inst_52233);

return statearr_52266;
})();
var statearr_52267_52929 = state_52256__$1;
(statearr_52267_52929[(2)] = null);

(statearr_52267_52929[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52257 === (9))){
var inst_52236 = (state_52256[(8)]);
var state_52256__$1 = state_52256;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_52256__$1,(11),out,inst_52236);
} else {
if((state_val_52257 === (5))){
var inst_52236 = (state_52256[(8)]);
var inst_52233 = (state_52256[(7)]);
var inst_52240 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_52236,inst_52233);
var state_52256__$1 = state_52256;
if(inst_52240){
var statearr_52269_52930 = state_52256__$1;
(statearr_52269_52930[(1)] = (8));

} else {
var statearr_52270_52931 = state_52256__$1;
(statearr_52270_52931[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52257 === (10))){
var inst_52248 = (state_52256[(2)]);
var state_52256__$1 = state_52256;
var statearr_52271_52932 = state_52256__$1;
(statearr_52271_52932[(2)] = inst_52248);

(statearr_52271_52932[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52257 === (8))){
var inst_52233 = (state_52256[(7)]);
var tmp52268 = inst_52233;
var inst_52233__$1 = tmp52268;
var state_52256__$1 = (function (){var statearr_52272 = state_52256;
(statearr_52272[(7)] = inst_52233__$1);

return statearr_52272;
})();
var statearr_52273_52933 = state_52256__$1;
(statearr_52273_52933[(2)] = null);

(statearr_52273_52933[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__50618__auto__ = null;
var cljs$core$async$state_machine__50618__auto____0 = (function (){
var statearr_52274 = [null,null,null,null,null,null,null,null,null,null,null];
(statearr_52274[(0)] = cljs$core$async$state_machine__50618__auto__);

(statearr_52274[(1)] = (1));

return statearr_52274;
});
var cljs$core$async$state_machine__50618__auto____1 = (function (state_52256){
while(true){
var ret_value__50619__auto__ = (function (){try{while(true){
var result__50620__auto__ = switch__50617__auto__(state_52256);
if(cljs.core.keyword_identical_QMARK_(result__50620__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__50620__auto__;
}
break;
}
}catch (e52275){var ex__50621__auto__ = e52275;
var statearr_52276_52934 = state_52256;
(statearr_52276_52934[(2)] = ex__50621__auto__);


if(cljs.core.seq((state_52256[(4)]))){
var statearr_52277_52935 = state_52256;
(statearr_52277_52935[(1)] = cljs.core.first((state_52256[(4)])));

} else {
throw ex__50621__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__50619__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__52936 = state_52256;
state_52256 = G__52936;
continue;
} else {
return ret_value__50619__auto__;
}
break;
}
});
cljs$core$async$state_machine__50618__auto__ = function(state_52256){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__50618__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__50618__auto____1.call(this,state_52256);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__50618__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__50618__auto____0;
cljs$core$async$state_machine__50618__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__50618__auto____1;
return cljs$core$async$state_machine__50618__auto__;
})()
})();
var state__50789__auto__ = (function (){var statearr_52278 = f__50788__auto__();
(statearr_52278[(6)] = c__50787__auto___52920);

return statearr_52278;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__50789__auto__);
}));


return out;
}));

(cljs.core.async.unique.cljs$lang$maxFixedArity = 2);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.partition = (function cljs$core$async$partition(var_args){
var G__52280 = arguments.length;
switch (G__52280) {
case 2:
return cljs.core.async.partition.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.partition.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.partition.cljs$core$IFn$_invoke$arity$2 = (function (n,ch){
return cljs.core.async.partition.cljs$core$IFn$_invoke$arity$3(n,ch,null);
}));

(cljs.core.async.partition.cljs$core$IFn$_invoke$arity$3 = (function (n,ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__50787__auto___52938 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__50788__auto__ = (function (){var switch__50617__auto__ = (function (state_52318){
var state_val_52319 = (state_52318[(1)]);
if((state_val_52319 === (7))){
var inst_52314 = (state_52318[(2)]);
var state_52318__$1 = state_52318;
var statearr_52320_52939 = state_52318__$1;
(statearr_52320_52939[(2)] = inst_52314);

(statearr_52320_52939[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52319 === (1))){
var inst_52281 = (new Array(n));
var inst_52282 = inst_52281;
var inst_52283 = (0);
var state_52318__$1 = (function (){var statearr_52321 = state_52318;
(statearr_52321[(7)] = inst_52282);

(statearr_52321[(8)] = inst_52283);

return statearr_52321;
})();
var statearr_52322_52941 = state_52318__$1;
(statearr_52322_52941[(2)] = null);

(statearr_52322_52941[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52319 === (4))){
var inst_52286 = (state_52318[(9)]);
var inst_52286__$1 = (state_52318[(2)]);
var inst_52287 = (inst_52286__$1 == null);
var inst_52288 = cljs.core.not(inst_52287);
var state_52318__$1 = (function (){var statearr_52323 = state_52318;
(statearr_52323[(9)] = inst_52286__$1);

return statearr_52323;
})();
if(inst_52288){
var statearr_52324_52946 = state_52318__$1;
(statearr_52324_52946[(1)] = (5));

} else {
var statearr_52325_52947 = state_52318__$1;
(statearr_52325_52947[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52319 === (15))){
var inst_52308 = (state_52318[(2)]);
var state_52318__$1 = state_52318;
var statearr_52326_52951 = state_52318__$1;
(statearr_52326_52951[(2)] = inst_52308);

(statearr_52326_52951[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52319 === (13))){
var state_52318__$1 = state_52318;
var statearr_52327_52952 = state_52318__$1;
(statearr_52327_52952[(2)] = null);

(statearr_52327_52952[(1)] = (14));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52319 === (6))){
var inst_52283 = (state_52318[(8)]);
var inst_52304 = (inst_52283 > (0));
var state_52318__$1 = state_52318;
if(cljs.core.truth_(inst_52304)){
var statearr_52328_52953 = state_52318__$1;
(statearr_52328_52953[(1)] = (12));

} else {
var statearr_52329_52954 = state_52318__$1;
(statearr_52329_52954[(1)] = (13));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52319 === (3))){
var inst_52316 = (state_52318[(2)]);
var state_52318__$1 = state_52318;
return cljs.core.async.impl.ioc_helpers.return_chan(state_52318__$1,inst_52316);
} else {
if((state_val_52319 === (12))){
var inst_52282 = (state_52318[(7)]);
var inst_52306 = cljs.core.vec(inst_52282);
var state_52318__$1 = state_52318;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_52318__$1,(15),out,inst_52306);
} else {
if((state_val_52319 === (2))){
var state_52318__$1 = state_52318;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_52318__$1,(4),ch);
} else {
if((state_val_52319 === (11))){
var inst_52298 = (state_52318[(2)]);
var inst_52299 = (new Array(n));
var inst_52282 = inst_52299;
var inst_52283 = (0);
var state_52318__$1 = (function (){var statearr_52330 = state_52318;
(statearr_52330[(10)] = inst_52298);

(statearr_52330[(7)] = inst_52282);

(statearr_52330[(8)] = inst_52283);

return statearr_52330;
})();
var statearr_52331_52958 = state_52318__$1;
(statearr_52331_52958[(2)] = null);

(statearr_52331_52958[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52319 === (9))){
var inst_52282 = (state_52318[(7)]);
var inst_52296 = cljs.core.vec(inst_52282);
var state_52318__$1 = state_52318;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_52318__$1,(11),out,inst_52296);
} else {
if((state_val_52319 === (5))){
var inst_52282 = (state_52318[(7)]);
var inst_52283 = (state_52318[(8)]);
var inst_52286 = (state_52318[(9)]);
var inst_52291 = (state_52318[(11)]);
var inst_52290 = (inst_52282[inst_52283] = inst_52286);
var inst_52291__$1 = (inst_52283 + (1));
var inst_52292 = (inst_52291__$1 < n);
var state_52318__$1 = (function (){var statearr_52332 = state_52318;
(statearr_52332[(12)] = inst_52290);

(statearr_52332[(11)] = inst_52291__$1);

return statearr_52332;
})();
if(cljs.core.truth_(inst_52292)){
var statearr_52333_52959 = state_52318__$1;
(statearr_52333_52959[(1)] = (8));

} else {
var statearr_52334_52960 = state_52318__$1;
(statearr_52334_52960[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52319 === (14))){
var inst_52311 = (state_52318[(2)]);
var inst_52312 = cljs.core.async.close_BANG_(out);
var state_52318__$1 = (function (){var statearr_52336 = state_52318;
(statearr_52336[(13)] = inst_52311);

return statearr_52336;
})();
var statearr_52337_52964 = state_52318__$1;
(statearr_52337_52964[(2)] = inst_52312);

(statearr_52337_52964[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52319 === (10))){
var inst_52302 = (state_52318[(2)]);
var state_52318__$1 = state_52318;
var statearr_52338_52965 = state_52318__$1;
(statearr_52338_52965[(2)] = inst_52302);

(statearr_52338_52965[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52319 === (8))){
var inst_52282 = (state_52318[(7)]);
var inst_52291 = (state_52318[(11)]);
var tmp52335 = inst_52282;
var inst_52282__$1 = tmp52335;
var inst_52283 = inst_52291;
var state_52318__$1 = (function (){var statearr_52339 = state_52318;
(statearr_52339[(7)] = inst_52282__$1);

(statearr_52339[(8)] = inst_52283);

return statearr_52339;
})();
var statearr_52340_52966 = state_52318__$1;
(statearr_52340_52966[(2)] = null);

(statearr_52340_52966[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__50618__auto__ = null;
var cljs$core$async$state_machine__50618__auto____0 = (function (){
var statearr_52341 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_52341[(0)] = cljs$core$async$state_machine__50618__auto__);

(statearr_52341[(1)] = (1));

return statearr_52341;
});
var cljs$core$async$state_machine__50618__auto____1 = (function (state_52318){
while(true){
var ret_value__50619__auto__ = (function (){try{while(true){
var result__50620__auto__ = switch__50617__auto__(state_52318);
if(cljs.core.keyword_identical_QMARK_(result__50620__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__50620__auto__;
}
break;
}
}catch (e52342){var ex__50621__auto__ = e52342;
var statearr_52343_52967 = state_52318;
(statearr_52343_52967[(2)] = ex__50621__auto__);


if(cljs.core.seq((state_52318[(4)]))){
var statearr_52344_52969 = state_52318;
(statearr_52344_52969[(1)] = cljs.core.first((state_52318[(4)])));

} else {
throw ex__50621__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__50619__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__52972 = state_52318;
state_52318 = G__52972;
continue;
} else {
return ret_value__50619__auto__;
}
break;
}
});
cljs$core$async$state_machine__50618__auto__ = function(state_52318){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__50618__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__50618__auto____1.call(this,state_52318);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__50618__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__50618__auto____0;
cljs$core$async$state_machine__50618__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__50618__auto____1;
return cljs$core$async$state_machine__50618__auto__;
})()
})();
var state__50789__auto__ = (function (){var statearr_52345 = f__50788__auto__();
(statearr_52345[(6)] = c__50787__auto___52938);

return statearr_52345;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__50789__auto__);
}));


return out;
}));

(cljs.core.async.partition.cljs$lang$maxFixedArity = 3);

/**
 * Deprecated - this function will be removed. Use transducer instead
 */
cljs.core.async.partition_by = (function cljs$core$async$partition_by(var_args){
var G__52347 = arguments.length;
switch (G__52347) {
case 2:
return cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$2 = (function (f,ch){
return cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$3(f,ch,null);
}));

(cljs.core.async.partition_by.cljs$core$IFn$_invoke$arity$3 = (function (f,ch,buf_or_n){
var out = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1(buf_or_n);
var c__50787__auto___52974 = cljs.core.async.chan.cljs$core$IFn$_invoke$arity$1((1));
cljs.core.async.impl.dispatch.run((function (){
var f__50788__auto__ = (function (){var switch__50617__auto__ = (function (state_52392){
var state_val_52393 = (state_52392[(1)]);
if((state_val_52393 === (7))){
var inst_52388 = (state_52392[(2)]);
var state_52392__$1 = state_52392;
var statearr_52394_52975 = state_52392__$1;
(statearr_52394_52975[(2)] = inst_52388);

(statearr_52394_52975[(1)] = (3));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52393 === (1))){
var inst_52348 = [];
var inst_52349 = inst_52348;
var inst_52350 = new cljs.core.Keyword("cljs.core.async","nothing","cljs.core.async/nothing",-69252123);
var state_52392__$1 = (function (){var statearr_52395 = state_52392;
(statearr_52395[(7)] = inst_52349);

(statearr_52395[(8)] = inst_52350);

return statearr_52395;
})();
var statearr_52396_52977 = state_52392__$1;
(statearr_52396_52977[(2)] = null);

(statearr_52396_52977[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52393 === (4))){
var inst_52353 = (state_52392[(9)]);
var inst_52353__$1 = (state_52392[(2)]);
var inst_52354 = (inst_52353__$1 == null);
var inst_52355 = cljs.core.not(inst_52354);
var state_52392__$1 = (function (){var statearr_52397 = state_52392;
(statearr_52397[(9)] = inst_52353__$1);

return statearr_52397;
})();
if(inst_52355){
var statearr_52398_52979 = state_52392__$1;
(statearr_52398_52979[(1)] = (5));

} else {
var statearr_52399_52980 = state_52392__$1;
(statearr_52399_52980[(1)] = (6));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52393 === (15))){
var inst_52349 = (state_52392[(7)]);
var inst_52380 = cljs.core.vec(inst_52349);
var state_52392__$1 = state_52392;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_52392__$1,(18),out,inst_52380);
} else {
if((state_val_52393 === (13))){
var inst_52375 = (state_52392[(2)]);
var state_52392__$1 = state_52392;
var statearr_52400_52982 = state_52392__$1;
(statearr_52400_52982[(2)] = inst_52375);

(statearr_52400_52982[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52393 === (6))){
var inst_52349 = (state_52392[(7)]);
var inst_52377 = inst_52349.length;
var inst_52378 = (inst_52377 > (0));
var state_52392__$1 = state_52392;
if(cljs.core.truth_(inst_52378)){
var statearr_52401_52983 = state_52392__$1;
(statearr_52401_52983[(1)] = (15));

} else {
var statearr_52402_52984 = state_52392__$1;
(statearr_52402_52984[(1)] = (16));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52393 === (17))){
var inst_52385 = (state_52392[(2)]);
var inst_52386 = cljs.core.async.close_BANG_(out);
var state_52392__$1 = (function (){var statearr_52403 = state_52392;
(statearr_52403[(10)] = inst_52385);

return statearr_52403;
})();
var statearr_52404_52985 = state_52392__$1;
(statearr_52404_52985[(2)] = inst_52386);

(statearr_52404_52985[(1)] = (7));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52393 === (3))){
var inst_52390 = (state_52392[(2)]);
var state_52392__$1 = state_52392;
return cljs.core.async.impl.ioc_helpers.return_chan(state_52392__$1,inst_52390);
} else {
if((state_val_52393 === (12))){
var inst_52349 = (state_52392[(7)]);
var inst_52368 = cljs.core.vec(inst_52349);
var state_52392__$1 = state_52392;
return cljs.core.async.impl.ioc_helpers.put_BANG_(state_52392__$1,(14),out,inst_52368);
} else {
if((state_val_52393 === (2))){
var state_52392__$1 = state_52392;
return cljs.core.async.impl.ioc_helpers.take_BANG_(state_52392__$1,(4),ch);
} else {
if((state_val_52393 === (11))){
var inst_52349 = (state_52392[(7)]);
var inst_52353 = (state_52392[(9)]);
var inst_52357 = (state_52392[(11)]);
var inst_52365 = inst_52349.push(inst_52353);
var tmp52405 = inst_52349;
var inst_52349__$1 = tmp52405;
var inst_52350 = inst_52357;
var state_52392__$1 = (function (){var statearr_52406 = state_52392;
(statearr_52406[(12)] = inst_52365);

(statearr_52406[(7)] = inst_52349__$1);

(statearr_52406[(8)] = inst_52350);

return statearr_52406;
})();
var statearr_52407_52987 = state_52392__$1;
(statearr_52407_52987[(2)] = null);

(statearr_52407_52987[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52393 === (9))){
var inst_52350 = (state_52392[(8)]);
var inst_52361 = cljs.core.keyword_identical_QMARK_(inst_52350,new cljs.core.Keyword("cljs.core.async","nothing","cljs.core.async/nothing",-69252123));
var state_52392__$1 = state_52392;
var statearr_52408_52988 = state_52392__$1;
(statearr_52408_52988[(2)] = inst_52361);

(statearr_52408_52988[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52393 === (5))){
var inst_52353 = (state_52392[(9)]);
var inst_52357 = (state_52392[(11)]);
var inst_52350 = (state_52392[(8)]);
var inst_52358 = (state_52392[(13)]);
var inst_52357__$1 = (f.cljs$core$IFn$_invoke$arity$1 ? f.cljs$core$IFn$_invoke$arity$1(inst_52353) : f.call(null,inst_52353));
var inst_52358__$1 = cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2(inst_52357__$1,inst_52350);
var state_52392__$1 = (function (){var statearr_52409 = state_52392;
(statearr_52409[(11)] = inst_52357__$1);

(statearr_52409[(13)] = inst_52358__$1);

return statearr_52409;
})();
if(inst_52358__$1){
var statearr_52410_52989 = state_52392__$1;
(statearr_52410_52989[(1)] = (8));

} else {
var statearr_52411_52990 = state_52392__$1;
(statearr_52411_52990[(1)] = (9));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52393 === (14))){
var inst_52353 = (state_52392[(9)]);
var inst_52357 = (state_52392[(11)]);
var inst_52370 = (state_52392[(2)]);
var inst_52371 = [];
var inst_52372 = inst_52371.push(inst_52353);
var inst_52349 = inst_52371;
var inst_52350 = inst_52357;
var state_52392__$1 = (function (){var statearr_52412 = state_52392;
(statearr_52412[(14)] = inst_52370);

(statearr_52412[(15)] = inst_52372);

(statearr_52412[(7)] = inst_52349);

(statearr_52412[(8)] = inst_52350);

return statearr_52412;
})();
var statearr_52413_52991 = state_52392__$1;
(statearr_52413_52991[(2)] = null);

(statearr_52413_52991[(1)] = (2));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52393 === (16))){
var state_52392__$1 = state_52392;
var statearr_52414_52992 = state_52392__$1;
(statearr_52414_52992[(2)] = null);

(statearr_52414_52992[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52393 === (10))){
var inst_52363 = (state_52392[(2)]);
var state_52392__$1 = state_52392;
if(cljs.core.truth_(inst_52363)){
var statearr_52415_52993 = state_52392__$1;
(statearr_52415_52993[(1)] = (11));

} else {
var statearr_52416_52994 = state_52392__$1;
(statearr_52416_52994[(1)] = (12));

}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52393 === (18))){
var inst_52382 = (state_52392[(2)]);
var state_52392__$1 = state_52392;
var statearr_52417_52995 = state_52392__$1;
(statearr_52417_52995[(2)] = inst_52382);

(statearr_52417_52995[(1)] = (17));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
if((state_val_52393 === (8))){
var inst_52358 = (state_52392[(13)]);
var state_52392__$1 = state_52392;
var statearr_52418_52996 = state_52392__$1;
(statearr_52418_52996[(2)] = inst_52358);

(statearr_52418_52996[(1)] = (10));


return new cljs.core.Keyword(null,"recur","recur",-437573268);
} else {
return null;
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
}
});
return (function() {
var cljs$core$async$state_machine__50618__auto__ = null;
var cljs$core$async$state_machine__50618__auto____0 = (function (){
var statearr_52419 = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
(statearr_52419[(0)] = cljs$core$async$state_machine__50618__auto__);

(statearr_52419[(1)] = (1));

return statearr_52419;
});
var cljs$core$async$state_machine__50618__auto____1 = (function (state_52392){
while(true){
var ret_value__50619__auto__ = (function (){try{while(true){
var result__50620__auto__ = switch__50617__auto__(state_52392);
if(cljs.core.keyword_identical_QMARK_(result__50620__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
continue;
} else {
return result__50620__auto__;
}
break;
}
}catch (e52420){var ex__50621__auto__ = e52420;
var statearr_52421_52997 = state_52392;
(statearr_52421_52997[(2)] = ex__50621__auto__);


if(cljs.core.seq((state_52392[(4)]))){
var statearr_52422_52998 = state_52392;
(statearr_52422_52998[(1)] = cljs.core.first((state_52392[(4)])));

} else {
throw ex__50621__auto__;
}

return new cljs.core.Keyword(null,"recur","recur",-437573268);
}})();
if(cljs.core.keyword_identical_QMARK_(ret_value__50619__auto__,new cljs.core.Keyword(null,"recur","recur",-437573268))){
var G__52999 = state_52392;
state_52392 = G__52999;
continue;
} else {
return ret_value__50619__auto__;
}
break;
}
});
cljs$core$async$state_machine__50618__auto__ = function(state_52392){
switch(arguments.length){
case 0:
return cljs$core$async$state_machine__50618__auto____0.call(this);
case 1:
return cljs$core$async$state_machine__50618__auto____1.call(this,state_52392);
}
throw(new Error('Invalid arity: ' + arguments.length));
};
cljs$core$async$state_machine__50618__auto__.cljs$core$IFn$_invoke$arity$0 = cljs$core$async$state_machine__50618__auto____0;
cljs$core$async$state_machine__50618__auto__.cljs$core$IFn$_invoke$arity$1 = cljs$core$async$state_machine__50618__auto____1;
return cljs$core$async$state_machine__50618__auto__;
})()
})();
var state__50789__auto__ = (function (){var statearr_52423 = f__50788__auto__();
(statearr_52423[(6)] = c__50787__auto___52974);

return statearr_52423;
})();
return cljs.core.async.impl.ioc_helpers.run_state_machine_wrapped(state__50789__auto__);
}));


return out;
}));

(cljs.core.async.partition_by.cljs$lang$maxFixedArity = 3);


//# sourceMappingURL=cljs.core.async.js.map
