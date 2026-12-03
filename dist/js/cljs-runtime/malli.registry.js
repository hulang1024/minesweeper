goog.provide('malli.registry');
/**
 * @define {string}
 */
malli.registry.mode = goog.define("malli.registry.mode","default");
/**
 * @define {string}
 */
malli.registry.type = goog.define("malli.registry.type","default");

/**
 * @interface
 */
malli.registry.Registry = function(){};

var malli$registry$Registry$_schema$dyn_29043 = (function (this$,type){
var x__5519__auto__ = (((this$ == null))?null:this$);
var m__5520__auto__ = (malli.registry._schema[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$2(this$,type) : m__5520__auto__.call(null,this$,type));
} else {
var m__5518__auto__ = (malli.registry._schema["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$2 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$2(this$,type) : m__5518__auto__.call(null,this$,type));
} else {
throw cljs.core.missing_protocol("Registry.-schema",this$);
}
}
});
/**
 * returns the schema from a registry
 */
malli.registry._schema = (function malli$registry$_schema(this$,type){
if((((!((this$ == null)))) && ((!((this$.malli$registry$Registry$_schema$arity$2 == null)))))){
return this$.malli$registry$Registry$_schema$arity$2(this$,type);
} else {
return malli$registry$Registry$_schema$dyn_29043(this$,type);
}
});

var malli$registry$Registry$_schemas$dyn_29045 = (function (this$){
var x__5519__auto__ = (((this$ == null))?null:this$);
var m__5520__auto__ = (malli.registry._schemas[goog.typeOf(x__5519__auto__)]);
if((!((m__5520__auto__ == null)))){
return (m__5520__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5520__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5520__auto__.call(null,this$));
} else {
var m__5518__auto__ = (malli.registry._schemas["_"]);
if((!((m__5518__auto__ == null)))){
return (m__5518__auto__.cljs$core$IFn$_invoke$arity$1 ? m__5518__auto__.cljs$core$IFn$_invoke$arity$1(this$) : m__5518__auto__.call(null,this$));
} else {
throw cljs.core.missing_protocol("Registry.-schemas",this$);
}
}
});
/**
 * returns all schemas from a registry
 */
malli.registry._schemas = (function malli$registry$_schemas(this$){
if((((!((this$ == null)))) && ((!((this$.malli$registry$Registry$_schemas$arity$1 == null)))))){
return this$.malli$registry$Registry$_schemas$arity$1(this$);
} else {
return malli$registry$Registry$_schemas$dyn_29045(this$);
}
});

malli.registry.registry_QMARK_ = (function malli$registry$registry_QMARK_(x){
if((!((x == null)))){
if(((false) || ((cljs.core.PROTOCOL_SENTINEL === x.malli$registry$Registry$)))){
return true;
} else {
return false;
}
} else {
return false;
}
});

/**
* @constructor
 * @implements {malli.registry.Registry}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
malli.registry.t_malli$registry28885 = (function (m,fm,meta28886){
this.m = m;
this.fm = fm;
this.meta28886 = meta28886;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(malli.registry.t_malli$registry28885.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_28887,meta28886__$1){
var self__ = this;
var _28887__$1 = this;
return (new malli.registry.t_malli$registry28885(self__.m,self__.fm,meta28886__$1));
}));

(malli.registry.t_malli$registry28885.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_28887){
var self__ = this;
var _28887__$1 = this;
return self__.meta28886;
}));

(malli.registry.t_malli$registry28885.prototype.malli$registry$Registry$ = cljs.core.PROTOCOL_SENTINEL);

(malli.registry.t_malli$registry28885.prototype.malli$registry$Registry$_schema$arity$2 = (function (_,type){
var self__ = this;
var ___$1 = this;
return self__.fm.get(type);
}));

(malli.registry.t_malli$registry28885.prototype.malli$registry$Registry$_schemas$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.m;
}));

(malli.registry.t_malli$registry28885.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"m","m",-1021758608,null),new cljs.core.Symbol(null,"fm","fm",-1190690268,null),new cljs.core.Symbol(null,"meta28886","meta28886",1696980510,null)], null);
}));

(malli.registry.t_malli$registry28885.cljs$lang$type = true);

(malli.registry.t_malli$registry28885.cljs$lang$ctorStr = "malli.registry/t_malli$registry28885");

(malli.registry.t_malli$registry28885.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"malli.registry/t_malli$registry28885");
}));

/**
 * Positional factory function for malli.registry/t_malli$registry28885.
 */
malli.registry.__GT_t_malli$registry28885 = (function malli$registry$__GT_t_malli$registry28885(m,fm,meta28886){
return (new malli.registry.t_malli$registry28885(m,fm,meta28886));
});


malli.registry.fast_registry = (function malli$registry$fast_registry(m){
var fm = m;
return (new malli.registry.t_malli$registry28885(m,fm,cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {malli.registry.Registry}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
malli.registry.t_malli$registry28896 = (function (m,meta28897){
this.m = m;
this.meta28897 = meta28897;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(malli.registry.t_malli$registry28896.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_28898,meta28897__$1){
var self__ = this;
var _28898__$1 = this;
return (new malli.registry.t_malli$registry28896(self__.m,meta28897__$1));
}));

(malli.registry.t_malli$registry28896.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_28898){
var self__ = this;
var _28898__$1 = this;
return self__.meta28897;
}));

(malli.registry.t_malli$registry28896.prototype.malli$registry$Registry$ = cljs.core.PROTOCOL_SENTINEL);

(malli.registry.t_malli$registry28896.prototype.malli$registry$Registry$_schema$arity$2 = (function (_,type){
var self__ = this;
var ___$1 = this;
return (self__.m.cljs$core$IFn$_invoke$arity$1 ? self__.m.cljs$core$IFn$_invoke$arity$1(type) : self__.m.call(null,type));
}));

(malli.registry.t_malli$registry28896.prototype.malli$registry$Registry$_schemas$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return self__.m;
}));

(malli.registry.t_malli$registry28896.getBasis = (function (){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"m","m",-1021758608,null),new cljs.core.Symbol(null,"meta28897","meta28897",1739700410,null)], null);
}));

(malli.registry.t_malli$registry28896.cljs$lang$type = true);

(malli.registry.t_malli$registry28896.cljs$lang$ctorStr = "malli.registry/t_malli$registry28896");

(malli.registry.t_malli$registry28896.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"malli.registry/t_malli$registry28896");
}));

/**
 * Positional factory function for malli.registry/t_malli$registry28896.
 */
malli.registry.__GT_t_malli$registry28896 = (function malli$registry$__GT_t_malli$registry28896(m,meta28897){
return (new malli.registry.t_malli$registry28896(m,meta28897));
});


malli.registry.simple_registry = (function malli$registry$simple_registry(m){
return (new malli.registry.t_malli$registry28896(m,cljs.core.PersistentArrayMap.EMPTY));
});
malli.registry.registry = (function malli$registry$registry(_QMARK_registry){
if((_QMARK_registry == null)){
return null;
} else {
if(malli.registry.registry_QMARK_(_QMARK_registry)){
return _QMARK_registry;
} else {
if(cljs.core.map_QMARK_(_QMARK_registry)){
return malli.registry.simple_registry(_QMARK_registry);
} else {
if((((!((_QMARK_registry == null))))?((((false) || ((cljs.core.PROTOCOL_SENTINEL === _QMARK_registry.malli$registry$Registry$))))?true:(((!_QMARK_registry.cljs$lang$protocol_mask$partition$))?cljs.core.native_satisfies_QMARK_(malli.registry.Registry,_QMARK_registry):false)):cljs.core.native_satisfies_QMARK_(malli.registry.Registry,_QMARK_registry))){
return _QMARK_registry;
} else {
return null;
}
}
}
}
});
malli.registry.registry_STAR_ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(malli.registry.simple_registry(cljs.core.PersistentArrayMap.EMPTY));
malli.registry.set_default_registry_BANG_ = (function malli$registry$set_default_registry_BANG_(_QMARK_registry){
if((!((malli.registry.mode === "strict")))){
return cljs.core.reset_BANG_(malli.registry.registry_STAR_,malli.registry.registry(_QMARK_registry));
} else {
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2("can't set default registry, invalid mode",new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"mode","mode",654403691),malli.registry.mode,new cljs.core.Keyword(null,"type","type",1174270348),malli.registry.type], null));
}
});

/**
* @constructor
 * @implements {malli.registry.Registry}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
malli.registry.t_malli$registry28909 = (function (meta28910){
this.meta28910 = meta28910;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(malli.registry.t_malli$registry28909.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_28911,meta28910__$1){
var self__ = this;
var _28911__$1 = this;
return (new malli.registry.t_malli$registry28909(meta28910__$1));
}));

(malli.registry.t_malli$registry28909.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_28911){
var self__ = this;
var _28911__$1 = this;
return self__.meta28910;
}));

(malli.registry.t_malli$registry28909.prototype.malli$registry$Registry$ = cljs.core.PROTOCOL_SENTINEL);

(malli.registry.t_malli$registry28909.prototype.malli$registry$Registry$_schema$arity$2 = (function (_,type){
var self__ = this;
var ___$1 = this;
return malli.registry._schema(cljs.core.deref(malli.registry.registry_STAR_),type);
}));

(malli.registry.t_malli$registry28909.prototype.malli$registry$Registry$_schemas$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return malli.registry._schemas(cljs.core.deref(malli.registry.registry_STAR_));
}));

(malli.registry.t_malli$registry28909.getBasis = (function (){
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"meta28910","meta28910",-931309162,null)], null);
}));

(malli.registry.t_malli$registry28909.cljs$lang$type = true);

(malli.registry.t_malli$registry28909.cljs$lang$ctorStr = "malli.registry/t_malli$registry28909");

(malli.registry.t_malli$registry28909.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"malli.registry/t_malli$registry28909");
}));

/**
 * Positional factory function for malli.registry/t_malli$registry28909.
 */
malli.registry.__GT_t_malli$registry28909 = (function malli$registry$__GT_t_malli$registry28909(meta28910){
return (new malli.registry.t_malli$registry28909(meta28910));
});


malli.registry.custom_default_registry = (function malli$registry$custom_default_registry(){
return (new malli.registry.t_malli$registry28909(cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {malli.registry.Registry}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
malli.registry.t_malli$registry28930 = (function (_QMARK_registries,registries,meta28931){
this._QMARK_registries = _QMARK_registries;
this.registries = registries;
this.meta28931 = meta28931;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(malli.registry.t_malli$registry28930.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_28932,meta28931__$1){
var self__ = this;
var _28932__$1 = this;
return (new malli.registry.t_malli$registry28930(self__._QMARK_registries,self__.registries,meta28931__$1));
}));

(malli.registry.t_malli$registry28930.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_28932){
var self__ = this;
var _28932__$1 = this;
return self__.meta28931;
}));

(malli.registry.t_malli$registry28930.prototype.malli$registry$Registry$ = cljs.core.PROTOCOL_SENTINEL);

(malli.registry.t_malli$registry28930.prototype.malli$registry$Registry$_schema$arity$2 = (function (_,type){
var self__ = this;
var ___$1 = this;
return cljs.core.some((function (p1__28917_SHARP_){
return malli.registry._schema(p1__28917_SHARP_,type);
}),self__.registries);
}));

(malli.registry.t_malli$registry28930.prototype.malli$registry$Registry$_schemas$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.reduce.cljs$core$IFn$_invoke$arity$2(cljs.core.merge,cljs.core.map.cljs$core$IFn$_invoke$arity$2(malli.registry._schemas,cljs.core.reverse(self__.registries)));
}));

(malli.registry.t_malli$registry28930.getBasis = (function (){
return new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"?registries","?registries",2135368100,null),new cljs.core.Symbol(null,"registries","registries",-1366064418,null),new cljs.core.Symbol(null,"meta28931","meta28931",-789428644,null)], null);
}));

(malli.registry.t_malli$registry28930.cljs$lang$type = true);

(malli.registry.t_malli$registry28930.cljs$lang$ctorStr = "malli.registry/t_malli$registry28930");

(malli.registry.t_malli$registry28930.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"malli.registry/t_malli$registry28930");
}));

/**
 * Positional factory function for malli.registry/t_malli$registry28930.
 */
malli.registry.__GT_t_malli$registry28930 = (function malli$registry$__GT_t_malli$registry28930(_QMARK_registries,registries,meta28931){
return (new malli.registry.t_malli$registry28930(_QMARK_registries,registries,meta28931));
});


malli.registry.composite_registry = (function malli$registry$composite_registry(var_args){
var args__5903__auto__ = [];
var len__5897__auto___29073 = arguments.length;
var i__5898__auto___29074 = (0);
while(true){
if((i__5898__auto___29074 < len__5897__auto___29073)){
args__5903__auto__.push((arguments[i__5898__auto___29074]));

var G__29075 = (i__5898__auto___29074 + (1));
i__5898__auto___29074 = G__29075;
continue;
} else {
}
break;
}

var argseq__5904__auto__ = ((((0) < args__5903__auto__.length))?(new cljs.core.IndexedSeq(args__5903__auto__.slice((0)),(0),null)):null);
return malli.registry.composite_registry.cljs$core$IFn$_invoke$arity$variadic(argseq__5904__auto__);
});

(malli.registry.composite_registry.cljs$core$IFn$_invoke$arity$variadic = (function (_QMARK_registries){
var registries = cljs.core.mapv.cljs$core$IFn$_invoke$arity$2(malli.registry.registry,_QMARK_registries);
return (new malli.registry.t_malli$registry28930(_QMARK_registries,registries,cljs.core.PersistentArrayMap.EMPTY));
}));

(malli.registry.composite_registry.cljs$lang$maxFixedArity = (0));

/** @this {Function} */
(malli.registry.composite_registry.cljs$lang$applyTo = (function (seq28920){
var self__5883__auto__ = this;
return self__5883__auto__.cljs$core$IFn$_invoke$arity$variadic(cljs.core.seq(seq28920));
}));


/**
* @constructor
 * @implements {malli.registry.Registry}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
malli.registry.t_malli$registry28949 = (function (db,meta28950){
this.db = db;
this.meta28950 = meta28950;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(malli.registry.t_malli$registry28949.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_28951,meta28950__$1){
var self__ = this;
var _28951__$1 = this;
return (new malli.registry.t_malli$registry28949(self__.db,meta28950__$1));
}));

(malli.registry.t_malli$registry28949.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_28951){
var self__ = this;
var _28951__$1 = this;
return self__.meta28950;
}));

(malli.registry.t_malli$registry28949.prototype.malli$registry$Registry$ = cljs.core.PROTOCOL_SENTINEL);

(malli.registry.t_malli$registry28949.prototype.malli$registry$Registry$_schema$arity$2 = (function (_,type){
var self__ = this;
var ___$1 = this;
return malli.registry._schema(malli.registry.registry(cljs.core.deref(self__.db)),type);
}));

(malli.registry.t_malli$registry28949.prototype.malli$registry$Registry$_schemas$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return malli.registry._schemas(malli.registry.registry(cljs.core.deref(self__.db)));
}));

(malli.registry.t_malli$registry28949.getBasis = (function (){
return new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"db","db",-1661185010,null),new cljs.core.Symbol(null,"meta28950","meta28950",1844040286,null)], null);
}));

(malli.registry.t_malli$registry28949.cljs$lang$type = true);

(malli.registry.t_malli$registry28949.cljs$lang$ctorStr = "malli.registry/t_malli$registry28949");

(malli.registry.t_malli$registry28949.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"malli.registry/t_malli$registry28949");
}));

/**
 * Positional factory function for malli.registry/t_malli$registry28949.
 */
malli.registry.__GT_t_malli$registry28949 = (function malli$registry$__GT_t_malli$registry28949(db,meta28950){
return (new malli.registry.t_malli$registry28949(db,meta28950));
});


malli.registry.mutable_registry = (function malli$registry$mutable_registry(db){
return (new malli.registry.t_malli$registry28949(db,cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {malli.registry.Registry}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
malli.registry.t_malli$registry28957 = (function (meta28958){
this.meta28958 = meta28958;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(malli.registry.t_malli$registry28957.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_28959,meta28958__$1){
var self__ = this;
var _28959__$1 = this;
return (new malli.registry.t_malli$registry28957(meta28958__$1));
}));

(malli.registry.t_malli$registry28957.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_28959){
var self__ = this;
var _28959__$1 = this;
return self__.meta28958;
}));

(malli.registry.t_malli$registry28957.prototype.malli$registry$Registry$ = cljs.core.PROTOCOL_SENTINEL);

(malli.registry.t_malli$registry28957.prototype.malli$registry$Registry$_schema$arity$2 = (function (_,type){
var self__ = this;
var ___$1 = this;
if(cljs.core.var_QMARK_(type)){
return cljs.core.deref(type);
} else {
return null;
}
}));

(malli.registry.t_malli$registry28957.prototype.malli$registry$Registry$_schemas$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return null;
}));

(malli.registry.t_malli$registry28957.getBasis = (function (){
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"meta28958","meta28958",1448293279,null)], null);
}));

(malli.registry.t_malli$registry28957.cljs$lang$type = true);

(malli.registry.t_malli$registry28957.cljs$lang$ctorStr = "malli.registry/t_malli$registry28957");

(malli.registry.t_malli$registry28957.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"malli.registry/t_malli$registry28957");
}));

/**
 * Positional factory function for malli.registry/t_malli$registry28957.
 */
malli.registry.__GT_t_malli$registry28957 = (function malli$registry$__GT_t_malli$registry28957(meta28958){
return (new malli.registry.t_malli$registry28957(meta28958));
});


malli.registry.var_registry = (function malli$registry$var_registry(){
return (new malli.registry.t_malli$registry28957(cljs.core.PersistentArrayMap.EMPTY));
});
malli.registry._STAR_registry_STAR_ = cljs.core.PersistentArrayMap.EMPTY;

/**
* @constructor
 * @implements {malli.registry.Registry}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
malli.registry.t_malli$registry28979 = (function (meta28980){
this.meta28980 = meta28980;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(malli.registry.t_malli$registry28979.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_28981,meta28980__$1){
var self__ = this;
var _28981__$1 = this;
return (new malli.registry.t_malli$registry28979(meta28980__$1));
}));

(malli.registry.t_malli$registry28979.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_28981){
var self__ = this;
var _28981__$1 = this;
return self__.meta28980;
}));

(malli.registry.t_malli$registry28979.prototype.malli$registry$Registry$ = cljs.core.PROTOCOL_SENTINEL);

(malli.registry.t_malli$registry28979.prototype.malli$registry$Registry$_schema$arity$2 = (function (_,type){
var self__ = this;
var ___$1 = this;
return malli.registry._schema(malli.registry.registry(malli.registry._STAR_registry_STAR_),type);
}));

(malli.registry.t_malli$registry28979.prototype.malli$registry$Registry$_schemas$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return malli.registry._schemas(malli.registry.registry(malli.registry._STAR_registry_STAR_));
}));

(malli.registry.t_malli$registry28979.getBasis = (function (){
return new cljs.core.PersistentVector(null, 1, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"meta28980","meta28980",1629451235,null)], null);
}));

(malli.registry.t_malli$registry28979.cljs$lang$type = true);

(malli.registry.t_malli$registry28979.cljs$lang$ctorStr = "malli.registry/t_malli$registry28979");

(malli.registry.t_malli$registry28979.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"malli.registry/t_malli$registry28979");
}));

/**
 * Positional factory function for malli.registry/t_malli$registry28979.
 */
malli.registry.__GT_t_malli$registry28979 = (function malli$registry$__GT_t_malli$registry28979(meta28980){
return (new malli.registry.t_malli$registry28979(meta28980));
});


malli.registry.dynamic_registry = (function malli$registry$dynamic_registry(){
return (new malli.registry.t_malli$registry28979(cljs.core.PersistentArrayMap.EMPTY));
});

/**
* @constructor
 * @implements {malli.registry.Registry}
 * @implements {cljs.core.IMeta}
 * @implements {cljs.core.IWithMeta}
*/
malli.registry.t_malli$registry29009 = (function (default_registry,provider,cache_STAR_,registry_STAR_,meta29010){
this.default_registry = default_registry;
this.provider = provider;
this.cache_STAR_ = cache_STAR_;
this.registry_STAR_ = registry_STAR_;
this.meta29010 = meta29010;
this.cljs$lang$protocol_mask$partition0$ = 393216;
this.cljs$lang$protocol_mask$partition1$ = 0;
});
(malli.registry.t_malli$registry29009.prototype.cljs$core$IWithMeta$_with_meta$arity$2 = (function (_29011,meta29010__$1){
var self__ = this;
var _29011__$1 = this;
return (new malli.registry.t_malli$registry29009(self__.default_registry,self__.provider,self__.cache_STAR_,self__.registry_STAR_,meta29010__$1));
}));

(malli.registry.t_malli$registry29009.prototype.cljs$core$IMeta$_meta$arity$1 = (function (_29011){
var self__ = this;
var _29011__$1 = this;
return self__.meta29010;
}));

(malli.registry.t_malli$registry29009.prototype.malli$registry$Registry$ = cljs.core.PROTOCOL_SENTINEL);

(malli.registry.t_malli$registry29009.prototype.malli$registry$Registry$_schema$arity$2 = (function (_,name){
var self__ = this;
var ___$1 = this;
var or__5162__auto__ = (function (){var fexpr__29024 = cljs.core.deref(self__.cache_STAR_);
return (fexpr__29024.cljs$core$IFn$_invoke$arity$1 ? fexpr__29024.cljs$core$IFn$_invoke$arity$1(name) : fexpr__29024.call(null,name));
})();
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
var temp__5825__auto__ = (function (){var G__29026 = name;
var G__29027 = cljs.core.deref(self__.registry_STAR_);
return (self__.provider.cljs$core$IFn$_invoke$arity$2 ? self__.provider.cljs$core$IFn$_invoke$arity$2(G__29026,G__29027) : self__.provider.call(null,G__29026,G__29027));
})();
if(cljs.core.truth_(temp__5825__auto__)){
var schema = temp__5825__auto__;
cljs.core.swap_BANG_.cljs$core$IFn$_invoke$arity$4(self__.cache_STAR_,cljs.core.assoc,name,schema);

return schema;
} else {
return null;
}
}
}));

(malli.registry.t_malli$registry29009.prototype.malli$registry$Registry$_schemas$arity$1 = (function (_){
var self__ = this;
var ___$1 = this;
return cljs.core.deref(self__.cache_STAR_);
}));

(malli.registry.t_malli$registry29009.getBasis = (function (){
return new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Symbol(null,"default-registry","default-registry",732204441,null),new cljs.core.Symbol(null,"provider","provider",1338474627,null),new cljs.core.Symbol(null,"cache*","cache*",-548597526,null),new cljs.core.Symbol(null,"registry*","registry*",-268031273,null),new cljs.core.Symbol(null,"meta29010","meta29010",-2129898763,null)], null);
}));

(malli.registry.t_malli$registry29009.cljs$lang$type = true);

(malli.registry.t_malli$registry29009.cljs$lang$ctorStr = "malli.registry/t_malli$registry29009");

(malli.registry.t_malli$registry29009.cljs$lang$ctorPrWriter = (function (this__5455__auto__,writer__5456__auto__,opt__5457__auto__){
return cljs.core._write(writer__5456__auto__,"malli.registry/t_malli$registry29009");
}));

/**
 * Positional factory function for malli.registry/t_malli$registry29009.
 */
malli.registry.__GT_t_malli$registry29009 = (function malli$registry$__GT_t_malli$registry29009(default_registry,provider,cache_STAR_,registry_STAR_,meta29010){
return (new malli.registry.t_malli$registry29009(default_registry,provider,cache_STAR_,registry_STAR_,meta29010));
});


malli.registry.lazy_registry = (function malli$registry$lazy_registry(default_registry,provider){
var cache_STAR_ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(cljs.core.PersistentArrayMap.EMPTY);
var registry_STAR_ = cljs.core.atom.cljs$core$IFn$_invoke$arity$1(default_registry);
return cljs.core.reset_BANG_(registry_STAR_,malli.registry.composite_registry.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([default_registry,(new malli.registry.t_malli$registry29009(default_registry,provider,cache_STAR_,registry_STAR_,cljs.core.PersistentArrayMap.EMPTY))], 0)));
});
/**
 * finds a schema from a registry
 */
malli.registry.schema = (function malli$registry$schema(registry,type){
return malli.registry._schema(registry,type);
});
/**
 * finds all schemas from a registry
 */
malli.registry.schemas = (function malli$registry$schemas(registry){
return malli.registry._schemas(registry);
});

//# sourceMappingURL=malli.registry.js.map
