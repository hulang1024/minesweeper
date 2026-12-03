goog.provide('malli.dev.pretty');
malli.dev.pretty._printer = (function malli$dev$pretty$_printer(var_args){
var G__44015 = arguments.length;
switch (G__44015) {
case 0:
return malli.dev.pretty._printer.cljs$core$IFn$_invoke$arity$0();

break;
case 1:
return malli.dev.pretty._printer.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(malli.dev.pretty._printer.cljs$core$IFn$_invoke$arity$0 = (function (){
return malli.dev.pretty._printer.cljs$core$IFn$_invoke$arity$1(null);
}));

(malli.dev.pretty._printer.cljs$core$IFn$_invoke$arity$1 = (function (options){
return malli.dev.virhe._printer.cljs$core$IFn$_invoke$arity$1(cljs.core.merge.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([new cljs.core.PersistentArrayMap(null, 6, [new cljs.core.Keyword(null,"title","title",636505583),"Schema Error",new cljs.core.Keyword(null,"width","width",-384071477),(80),new cljs.core.Keyword(null,"colors","colors",1157174732),malli.dev.virhe._dark_colors,new cljs.core.Keyword(null,"unknown","unknown",-935977881),(function (x){
if(malli.core.schema_QMARK_(x)){
return malli.core.form.cljs$core$IFn$_invoke$arity$1(x);
} else {
return null;
}
}),new cljs.core.Keyword(null,"throwing-fn-top-level-ns-names","throwing-fn-top-level-ns-names",1959105244),new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, ["malli","clojure","malli","nrepl"], null),new cljs.core.Keyword("malli.error","mask-valid-values","malli.error/mask-valid-values",1682135332),new cljs.core.Symbol(null,"...","...",-1926939749,null)], null),options], 0)));
}));

(malli.dev.pretty._printer.cljs$lang$maxFixedArity = 1);

malli.dev.pretty._errors = (function malli$dev$pretty$_errors(explanation,printer){
return cljs.core.interpose.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"break","break",126570225),(function (){var iter__5649__auto__ = (function malli$dev$pretty$_errors_$_iter__44017(s__44018){
return (new cljs.core.LazySeq(null,(function (){
var s__44018__$1 = s__44018;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__44018__$1);
if(temp__5825__auto__){
var s__44018__$2 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(s__44018__$2)){
var c__5647__auto__ = cljs.core.chunk_first(s__44018__$2);
var size__5648__auto__ = cljs.core.count(c__5647__auto__);
var b__44020 = cljs.core.chunk_buffer(size__5648__auto__);
if((function (){var i__44019 = (0);
while(true){
if((i__44019 < size__5648__auto__)){
var error = cljs.core._nth(c__5647__auto__,i__44019);
cljs.core.chunk_append(b__44020,malli.dev.virhe._visit(cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,error),printer));

var G__44346 = (i__44019 + (1));
i__44019 = G__44346;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__44020),malli$dev$pretty$_errors_$_iter__44017(cljs.core.chunk_rest(s__44018__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__44020),null);
}
} else {
var error = cljs.core.first(s__44018__$2);
return cljs.core.cons(malli.dev.virhe._visit(cljs.core.into.cljs$core$IFn$_invoke$arity$2(cljs.core.PersistentArrayMap.EMPTY,error),printer),malli$dev$pretty$_errors_$_iter__44017(cljs.core.rest(s__44018__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5649__auto__(new cljs.core.Keyword(null,"errors","errors",-908790718).cljs$core$IFn$_invoke$arity$1(malli.error.with_error_messages.cljs$core$IFn$_invoke$arity$1(explanation)));
})());
});
malli.dev.pretty._explain = (function malli$dev$pretty$_explain(schema,value,printer){
return malli.dev.pretty._errors(malli.core.explain.cljs$core$IFn$_invoke$arity$2(schema,value),printer);
});
malli.dev.pretty._log_BANG_ = (function malli$dev$pretty$_log_BANG_(text,printer){
return malli.dev.virhe._print_doc(new cljs.core.PersistentVector(null, 3, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"group","group",582596132),malli.dev.virhe._color(new cljs.core.Keyword(null,"title","title",636505583),"malli: ",printer),text], null),printer);
});
malli.dev.pretty._ref_text = (function malli$dev$pretty$_ref_text(printer){
return new cljs.core.PersistentVector(null, 15, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"group","group",582596132),"Reference should be one of the following",new cljs.core.Keyword(null,"break","break",126570225),new cljs.core.Keyword(null,"break","break",126570225),"- a qualified keyword, ",malli.dev.virhe._visit(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ref","ref",1289896967),new cljs.core.Keyword("user","id","user/id",-1375756663)], null),printer),new cljs.core.Keyword(null,"break","break",126570225),"- a qualified symbol,  ",malli.dev.virhe._visit(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ref","ref",1289896967),cljs.core.symbol.cljs$core$IFn$_invoke$arity$2("'user","id")], null),printer),new cljs.core.Keyword(null,"break","break",126570225),"- a string,            ",malli.dev.virhe._visit(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ref","ref",1289896967),"user/id"], null),printer),new cljs.core.Keyword(null,"break","break",126570225),"- a Var,               ",malli.dev.virhe._visit(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ref","ref",1289896967),cljs.core.symbol.cljs$core$IFn$_invoke$arity$2("#'user","id")], null),printer)], null);
});
malli.dev.virhe._format.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword("malli.core","explain","malli.core/explain",36932858),(function (_,p__44036,printer){
var map__44037 = p__44036;
var map__44037__$1 = cljs.core.__destructure_map(map__44037);
var explanation = map__44037__$1;
var schema = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__44037__$1,new cljs.core.Keyword(null,"schema","schema",-1582001791));
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"body","body",-2049205669),new cljs.core.PersistentVector(null, 11, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"group","group",582596132),malli.dev.virhe._block("Value",malli.dev.virhe._visit(malli.error.error_value.cljs$core$IFn$_invoke$arity$2(explanation,printer),printer),printer),new cljs.core.Keyword(null,"break","break",126570225),new cljs.core.Keyword(null,"break","break",126570225),malli.dev.virhe._block("Errors",malli.dev.virhe._visit(malli.error.humanize.cljs$core$IFn$_invoke$arity$1(malli.error.with_spell_checking.cljs$core$IFn$_invoke$arity$1(explanation)),printer),printer),new cljs.core.Keyword(null,"break","break",126570225),new cljs.core.Keyword(null,"break","break",126570225),malli.dev.virhe._block("Schema",malli.dev.virhe._visit(schema,printer),printer),new cljs.core.Keyword(null,"break","break",126570225),new cljs.core.Keyword(null,"break","break",126570225),malli.dev.virhe._block("More information",malli.dev.virhe._link("https://cljdoc.org/d/metosin/malli/CURRENT",printer),printer)], null)], null);
}));
malli.dev.virhe._format.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword("malli.core","coercion","malli.core/coercion",698994541),(function (_,p__44043,printer){
var map__44044 = p__44043;
var map__44044__$1 = cljs.core.__destructure_map(map__44044);
var explain = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__44044__$1,new cljs.core.Keyword(null,"explain","explain",484226146));
return malli.dev.virhe.format(malli.core._exception(new cljs.core.Keyword("malli.core","explain","malli.core/explain",36932858),explain),printer);
}));
malli.dev.virhe._format.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword("malli.core","invalid-input","malli.core/invalid-input",2010057279),(function (_,p__44052,printer){
var map__44053 = p__44052;
var map__44053__$1 = cljs.core.__destructure_map(map__44053);
var args = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__44053__$1,new cljs.core.Keyword(null,"args","args",1315556576));
var input = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__44053__$1,new cljs.core.Keyword(null,"input","input",556931961));
var fn_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__44053__$1,new cljs.core.Keyword(null,"fn-name","fn-name",-766594004));
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"title","title",636505583),"Invalid Function Input",new cljs.core.Keyword(null,"body","body",-2049205669),new cljs.core.PersistentVector(null, 12, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"group","group",582596132),malli.dev.virhe._block("Invalid function arguments",malli.dev.virhe._visit(args,printer),printer),new cljs.core.Keyword(null,"break","break",126570225),new cljs.core.Keyword(null,"break","break",126570225),(cljs.core.truth_(fn_name)?new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),malli.dev.virhe._block("Function Var",malli.dev.virhe._visit(fn_name,printer),printer),new cljs.core.Keyword(null,"break","break",126570225),new cljs.core.Keyword(null,"break","break",126570225)], null):null),malli.dev.virhe._block("Input Schema",malli.dev.virhe._visit(input,printer),printer),new cljs.core.Keyword(null,"break","break",126570225),new cljs.core.Keyword(null,"break","break",126570225),malli.dev.virhe._block("Errors",malli.dev.pretty._explain(input,args,printer),printer),new cljs.core.Keyword(null,"break","break",126570225),new cljs.core.Keyword(null,"break","break",126570225),malli.dev.virhe._block("More information",malli.dev.virhe._link("https://cljdoc.org/d/metosin/malli/CURRENT/doc/function-schemas",printer),printer)], null)], null);
}));
malli.dev.virhe._format.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword("malli.core","invalid-output","malli.core/invalid-output",-147363519),(function (_,p__44064,printer){
var map__44071 = p__44064;
var map__44071__$1 = cljs.core.__destructure_map(map__44071);
var value = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__44071__$1,new cljs.core.Keyword(null,"value","value",305978217));
var args = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__44071__$1,new cljs.core.Keyword(null,"args","args",1315556576));
var output = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__44071__$1,new cljs.core.Keyword(null,"output","output",-1105869043));
var fn_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__44071__$1,new cljs.core.Keyword(null,"fn-name","fn-name",-766594004));
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"title","title",636505583),"Invalid Function Output",new cljs.core.Keyword(null,"body","body",-2049205669),new cljs.core.PersistentVector(null, 15, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"group","group",582596132),malli.dev.virhe._block("Invalid function return value",malli.dev.virhe._visit(value,printer),printer),new cljs.core.Keyword(null,"break","break",126570225),new cljs.core.Keyword(null,"break","break",126570225),(cljs.core.truth_(fn_name)?new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),malli.dev.virhe._block("Function Var",malli.dev.virhe._visit(fn_name,printer),printer),new cljs.core.Keyword(null,"break","break",126570225),new cljs.core.Keyword(null,"break","break",126570225)], null):null),malli.dev.virhe._block("Function arguments",malli.dev.virhe._visit(args,printer),printer),new cljs.core.Keyword(null,"break","break",126570225),new cljs.core.Keyword(null,"break","break",126570225),malli.dev.virhe._block("Output Schema",malli.dev.virhe._visit(output,printer),printer),new cljs.core.Keyword(null,"break","break",126570225),new cljs.core.Keyword(null,"break","break",126570225),malli.dev.virhe._block("Errors",malli.dev.pretty._explain(output,value,printer),printer),new cljs.core.Keyword(null,"break","break",126570225),new cljs.core.Keyword(null,"break","break",126570225),malli.dev.virhe._block("More information",malli.dev.virhe._link("https://cljdoc.org/d/metosin/malli/CURRENT/doc/function-schemas",printer),printer)], null)], null);
}));
malli.dev.virhe._format.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword("malli.core","invalid-guard","malli.core/invalid-guard",-946413611),(function (_,p__44086,printer){
var map__44087 = p__44086;
var map__44087__$1 = cljs.core.__destructure_map(map__44087);
var value = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__44087__$1,new cljs.core.Keyword(null,"value","value",305978217));
var args = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__44087__$1,new cljs.core.Keyword(null,"args","args",1315556576));
var guard = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__44087__$1,new cljs.core.Keyword(null,"guard","guard",-873147811));
var fn_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__44087__$1,new cljs.core.Keyword(null,"fn-name","fn-name",-766594004));
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"title","title",636505583),"Function Guard Error",new cljs.core.Keyword(null,"body","body",-2049205669),new cljs.core.PersistentVector(null, 12, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"group","group",582596132),(cljs.core.truth_(fn_name)?new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"span","span",1394872991),malli.dev.virhe._block("Function Var",malli.dev.virhe._visit(fn_name,printer),printer),new cljs.core.Keyword(null,"break","break",126570225),new cljs.core.Keyword(null,"break","break",126570225)], null):null),malli.dev.virhe._block("Guard arguments",malli.dev.virhe._visit(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [args,value], null),printer),printer),new cljs.core.Keyword(null,"break","break",126570225),new cljs.core.Keyword(null,"break","break",126570225),malli.dev.virhe._block("Guard Schema",malli.dev.virhe._visit(guard,printer),printer),new cljs.core.Keyword(null,"break","break",126570225),new cljs.core.Keyword(null,"break","break",126570225),malli.dev.virhe._block("Errors",malli.dev.pretty._explain(guard,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [args,value], null),printer),printer),new cljs.core.Keyword(null,"break","break",126570225),new cljs.core.Keyword(null,"break","break",126570225),malli.dev.virhe._block("More information",malli.dev.virhe._link("https://cljdoc.org/d/metosin/malli/CURRENT/doc/function-schemas",printer),printer)], null)], null);
}));
malli.dev.virhe._format.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword("malli.core","invalid-arity","malli.core/invalid-arity",577014581),(function (_,p__44092,printer){
var map__44093 = p__44092;
var map__44093__$1 = cljs.core.__destructure_map(map__44093);
var args = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__44093__$1,new cljs.core.Keyword(null,"args","args",1315556576));
var arity = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__44093__$1,new cljs.core.Keyword(null,"arity","arity",-1808556135));
var schema = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__44093__$1,new cljs.core.Keyword(null,"schema","schema",-1582001791));
var fn_name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__44093__$1,new cljs.core.Keyword(null,"fn-name","fn-name",-766594004));
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"body","body",-2049205669),new cljs.core.PersistentVector(null, 11, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"group","group",582596132),malli.dev.virhe._block((""+"Invalid function arity ("+cljs.core.str.cljs$core$IFn$_invoke$arity$1(arity)+")"),malli.dev.virhe._visit(args,printer),printer),new cljs.core.Keyword(null,"break","break",126570225),new cljs.core.Keyword(null,"break","break",126570225),malli.dev.virhe._block("Function Schema",malli.dev.virhe._visit(schema,printer),printer),new cljs.core.Keyword(null,"break","break",126570225),new cljs.core.Keyword(null,"break","break",126570225),malli.dev.virhe._block("Function Var",malli.dev.virhe._visit(fn_name,printer),printer),new cljs.core.Keyword(null,"break","break",126570225),new cljs.core.Keyword(null,"break","break",126570225),malli.dev.virhe._block("More information",malli.dev.virhe._link("https://cljdoc.org/d/metosin/malli/CURRENT/doc/function-schemas",printer),printer)], null)], null);
}));
malli.dev.virhe._format.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword("malli.core","register-function-schema","malli.core/register-function-schema",-1224381998),(function (_,p__44107,printer){
var map__44108 = p__44107;
var map__44108__$1 = cljs.core.__destructure_map(map__44108);
var ns = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__44108__$1,new cljs.core.Keyword(null,"ns","ns",441598760));
var name = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__44108__$1,new cljs.core.Keyword(null,"name","name",1843675177));
var schema = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__44108__$1,new cljs.core.Keyword(null,"schema","schema",-1582001791));
var _data = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__44108__$1,new cljs.core.Keyword(null,"_data","_data",-1394265439));
var key = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__44108__$1,new cljs.core.Keyword(null,"key","key",-1516042587));
var _exception = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__44108__$1,new cljs.core.Keyword(null,"_exception","_exception",69029009));
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"title","title",636505583),"Error in registering a Function Schema",new cljs.core.Keyword(null,"body","body",-2049205669),new cljs.core.PersistentVector(null, 8, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"group","group",582596132),malli.dev.virhe._block("Function Var",new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"group","group",582596132),malli.dev.virhe._visit(cljs.core.symbol.cljs$core$IFn$_invoke$arity$2((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(ns)),(""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(name))),printer)," (",malli.dev.virhe._visit(key,printer),")"], null),printer),new cljs.core.Keyword(null,"break","break",126570225),new cljs.core.Keyword(null,"break","break",126570225),malli.dev.virhe._block("Function Schema",malli.dev.virhe._visit(schema,printer),printer),new cljs.core.Keyword(null,"break","break",126570225),new cljs.core.Keyword(null,"break","break",126570225),malli.dev.virhe._block("More information",malli.dev.virhe._link("https://cljdoc.org/d/metosin/malli/CURRENT/doc/function-schemas",printer),printer)], null)], null);
}));
malli.dev.virhe._format.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword("malli.core","invalid-ref","malli.core/invalid-ref",-1109933109),(function (_,p__44137,printer){
var map__44138 = p__44137;
var map__44138__$1 = cljs.core.__destructure_map(map__44138);
var ref = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__44138__$1,new cljs.core.Keyword(null,"ref","ref",1289896967));
return new cljs.core.PersistentArrayMap(null, 1, [new cljs.core.Keyword(null,"body","body",-2049205669),new cljs.core.PersistentVector(null, 8, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"group","group",582596132),malli.dev.virhe._block("Invalid Reference",malli.dev.virhe._visit(new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"ref","ref",1289896967),ref], null),printer),printer),new cljs.core.Keyword(null,"break","break",126570225),new cljs.core.Keyword(null,"break","break",126570225),malli.dev.virhe._block("Reason",malli.dev.pretty._ref_text(printer),printer),new cljs.core.Keyword(null,"break","break",126570225),new cljs.core.Keyword(null,"break","break",126570225),malli.dev.virhe._block("More information",malli.dev.virhe._link("https://cljdoc.org/d/metosin/malli/CURRENT",printer),printer)], null)], null);
}));
malli.dev.virhe._format.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword("malli.core","invalid-schema","malli.core/invalid-schema",1923990979),(function (_,p__44143,printer){
var map__44145 = p__44143;
var map__44145__$1 = cljs.core.__destructure_map(map__44145);
var schema = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__44145__$1,new cljs.core.Keyword(null,"schema","schema",-1582001791));
var form = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__44145__$1,new cljs.core.Keyword(null,"form","form",-1624062471));
var proposals = cljs.core.seq(malli.error._most_similar_to(cljs.core.PersistentHashSet.createAsIfByAssoc([schema]),schema,cljs.core.set(cljs.core.keys(malli.registry.schemas(malli.core.default_registry)))));
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"title","title",636505583),"Schema Creation Error",new cljs.core.Keyword(null,"body","body",-2049205669),new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"group","group",582596132),malli.dev.virhe._block("Invalid Schema",malli.dev.virhe._visit(form,printer),printer),new cljs.core.Keyword(null,"break","break",126570225),new cljs.core.Keyword(null,"break","break",126570225),((proposals)?new cljs.core.PersistentVector(null, 4, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"group","group",582596132),malli.dev.virhe._block("Did you mean",cljs.core.interpose.cljs$core$IFn$_invoke$arity$2(new cljs.core.Keyword(null,"break","break",126570225),(function (){var iter__5649__auto__ = (function malli$dev$pretty$iter__44148(s__44149){
return (new cljs.core.LazySeq(null,(function (){
var s__44149__$1 = s__44149;
while(true){
var temp__5825__auto__ = cljs.core.seq(s__44149__$1);
if(temp__5825__auto__){
var s__44149__$2 = temp__5825__auto__;
if(cljs.core.chunked_seq_QMARK_(s__44149__$2)){
var c__5647__auto__ = cljs.core.chunk_first(s__44149__$2);
var size__5648__auto__ = cljs.core.count(c__5647__auto__);
var b__44151 = cljs.core.chunk_buffer(size__5648__auto__);
if((function (){var i__44150 = (0);
while(true){
if((i__44150 < size__5648__auto__)){
var proposal = cljs.core._nth(c__5647__auto__,i__44150);
cljs.core.chunk_append(b__44151,malli.dev.virhe._visit(proposal,printer));

var G__44406 = (i__44150 + (1));
i__44150 = G__44406;
continue;
} else {
return true;
}
break;
}
})()){
return cljs.core.chunk_cons(cljs.core.chunk(b__44151),malli$dev$pretty$iter__44148(cljs.core.chunk_rest(s__44149__$2)));
} else {
return cljs.core.chunk_cons(cljs.core.chunk(b__44151),null);
}
} else {
var proposal = cljs.core.first(s__44149__$2);
return cljs.core.cons(malli.dev.virhe._visit(proposal,printer),malli$dev$pretty$iter__44148(cljs.core.rest(s__44149__$2)));
}
} else {
return null;
}
break;
}
}),null,null));
});
return iter__5649__auto__(proposals);
})()),printer),new cljs.core.Keyword(null,"break","break",126570225),new cljs.core.Keyword(null,"break","break",126570225)], null):null),malli.dev.virhe._block("More information",malli.dev.virhe._link("https://cljdoc.org/d/metosin/malli/CURRENT",printer),printer)], null)], null);
}));
malli.dev.virhe._format.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword("malli.core","child-error","malli.core/child-error",-473817473),(function (_,p__44170,printer){
var map__44172 = p__44170;
var map__44172__$1 = cljs.core.__destructure_map(map__44172);
var data = map__44172__$1;
var type = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__44172__$1,new cljs.core.Keyword(null,"type","type",1174270348));
var children = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__44172__$1,new cljs.core.Keyword(null,"children","children",-940561982));
var properties = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__44172__$1,new cljs.core.Keyword(null,"properties","properties",685819552));
var form = malli.core._raw_form(type,properties,children);
var constraints = cljs.core.reduce.cljs$core$IFn$_invoke$arity$3((function (acc,k){
var temp__5823__auto__ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(data,k);
if(cljs.core.truth_(temp__5823__auto__)){
var v = temp__5823__auto__;
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(acc,k,v);
} else {
return acc;
}
}),null,new cljs.core.PersistentVector(null, 2, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"min","min",444991522),new cljs.core.Keyword(null,"max","max",61366548)], null));
var size = cljs.core.count(children);
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"title","title",636505583),"Schema Creation Error",new cljs.core.Keyword(null,"body","body",-2049205669),new cljs.core.PersistentVector(null, 8, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"group","group",582596132),malli.dev.virhe._block("Invalid Schema",malli.dev.virhe._visit(form,printer),printer),new cljs.core.Keyword(null,"break","break",126570225),new cljs.core.Keyword(null,"break","break",126570225),malli.dev.virhe._block("Reason",new cljs.core.PersistentVector(null, 6, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"group","group",582596132),"Schema has ",malli.dev.virhe._visit(size,printer),((cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((1),size))?" child":" children"),", expected ",malli.dev.virhe._visit(constraints,printer)], null),printer),new cljs.core.Keyword(null,"break","break",126570225),new cljs.core.Keyword(null,"break","break",126570225),malli.dev.virhe._block("More information",malli.dev.virhe._link("https://cljdoc.org/d/metosin/malli/CURRENT",printer),printer)], null)], null);
}));
malli.dev.virhe._format.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword("malli.core","invalid-entry","malli.core/invalid-entry",-1401097281),(function (_,p__44210,printer){
var map__44214 = p__44210;
var map__44214__$1 = cljs.core.__destructure_map(map__44214);
var entry = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__44214__$1,new cljs.core.Keyword(null,"entry","entry",505168823));
var wrap = ((cljs.core.sequential_QMARK_(entry))?cljs.core.vec:cljs.core.vector);
var wrapped = (wrap.cljs$core$IFn$_invoke$arity$1 ? wrap.cljs$core$IFn$_invoke$arity$1(entry) : wrap.call(null,entry));
var example = (function (){var G__44219 = wrapped;
if(cljs.core._EQ_.cljs$core$IFn$_invoke$arity$2((1),cljs.core.count(wrapped))){
return cljs.core.conj.cljs$core$IFn$_invoke$arity$2(G__44219,new cljs.core.Keyword(null,"any","any",1705907423));
} else {
return G__44219;
}
})();
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"title","title",636505583),"Schema Creation Error",new cljs.core.Keyword(null,"body","body",-2049205669),new cljs.core.PersistentVector(null, 8, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"group","group",582596132),malli.dev.virhe._block("Invalid Entry",malli.dev.virhe._visit(entry,printer),printer),new cljs.core.Keyword(null,"break","break",126570225),new cljs.core.Keyword(null,"break","break",126570225),malli.dev.virhe._block("Did you mean",malli.dev.virhe._visit(example,printer),printer),new cljs.core.Keyword(null,"break","break",126570225),new cljs.core.Keyword(null,"break","break",126570225),malli.dev.virhe._block("More information",malli.dev.virhe._link("https://cljdoc.org/d/metosin/malli/CURRENT",printer),printer)], null)], null);
}));
malli.dev.virhe._format.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword("malli.core","duplicate-keys","malli.core/duplicate-keys",1684166326),(function (_,p__44223,printer){
var map__44224 = p__44223;
var map__44224__$1 = cljs.core.__destructure_map(map__44224);
var arr = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__44224__$1,new cljs.core.Keyword(null,"arr","arr",474961448));
var keys = cljs.core.take_nth.cljs$core$IFn$_invoke$arity$2((2),cljs.core.vec(arr));
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"title","title",636505583),"Schema Creation Error",new cljs.core.Keyword(null,"body","body",-2049205669),new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"group","group",582596132),malli.dev.virhe._block("Duplicate Keys",malli.dev.virhe._visit(keys,printer),printer),new cljs.core.Keyword(null,"break","break",126570225),new cljs.core.Keyword(null,"break","break",126570225),malli.dev.virhe._block("More information",malli.dev.virhe._link("https://cljdoc.org/d/metosin/malli/CURRENT",printer),printer)], null)], null);
}));
malli.dev.virhe._format.cljs$core$IMultiFn$_add_method$arity$3(null,new cljs.core.Keyword("malli.edn","var-parsing-not-supported","malli.edn/var-parsing-not-supported",-283037656),(function (_,p__44243,printer){
var map__44244 = p__44243;
var map__44244__$1 = cljs.core.__destructure_map(map__44244);
var string = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__44244__$1,new cljs.core.Keyword(null,"string","string",-1989541586));
var var$ = cljs.core.get.cljs$core$IFn$_invoke$arity$2(map__44244__$1,new cljs.core.Keyword(null,"var","var",-769682797));
var parse = (function (string__$1){
try{return malli.edn._parse_string.cljs$core$IFn$_invoke$arity$2(string__$1,new cljs.core.PersistentArrayMap(null, 3, [new cljs.core.Keyword(null,"regex","regex",939488856),true,new cljs.core.Keyword(null,"fn","fn",-1175266204),true,new cljs.core.Keyword(null,"var","var",-769682797),malli.edn._var_symbol], null));
}catch (e44250){if((e44250 instanceof Error)){
var ___$1 = e44250;
return string__$1;
} else {
throw e44250;

}
}});
return new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"title","title",636505583),"Deserialization Error",new cljs.core.Keyword(null,"body","body",-2049205669),new cljs.core.PersistentVector(null, 14, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"group","group",582596132),malli.dev.virhe._block("Var",malli.dev.virhe._visit(var$,printer),printer),new cljs.core.Keyword(null,"break","break",126570225),new cljs.core.Keyword(null,"break","break",126570225),malli.dev.virhe._block("Data",malli.dev.virhe._visit(parse(string),printer),printer),new cljs.core.Keyword(null,"break","break",126570225),new cljs.core.Keyword(null,"break","break",126570225),malli.dev.virhe._block("Error",new cljs.core.PersistentVector(null, 7, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"group","group",582596132),"Var deserialization is disabled by default, because:",new cljs.core.Keyword(null,"break","break",126570225),new cljs.core.Keyword(null,"break","break",126570225),"- Vars don't work at runtime in ClojureScript",new cljs.core.Keyword(null,"break","break",126570225),"- Var resolutions has overhead with GraalVM Native Image"], null),printer),new cljs.core.Keyword(null,"break","break",126570225),new cljs.core.Keyword(null,"break","break",126570225),malli.dev.virhe._block("Resolution",new cljs.core.PersistentVector(null, 5, 5, cljs.core.PersistentVector.EMPTY_NODE, [new cljs.core.Keyword(null,"group","group",582596132),"To deserialize Var with Clojure:",new cljs.core.Keyword(null,"break","break",126570225),new cljs.core.Keyword(null,"break","break",126570225),malli.dev.virhe._visit(cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Symbol("malli.edn","read-string","malli.edn/read-string",1383595859,null),null,(1),null)),(new cljs.core.List(null,string,null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.array_map,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$2((new cljs.core.List(null,new cljs.core.Keyword("malli.edn","edamame-options","malli.edn/edamame-options",1062392066),null,(1),null)),(new cljs.core.List(null,cljs.core.apply.cljs$core$IFn$_invoke$arity$2(cljs.core.array_map,cljs.core.sequence.cljs$core$IFn$_invoke$arity$1(cljs.core.seq(cljs.core.concat.cljs$core$IFn$_invoke$arity$variadic((new cljs.core.List(null,new cljs.core.Keyword(null,"regex","regex",939488856),null,(1),null)),(new cljs.core.List(null,true,null,(1),null)),cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(new cljs.core.List(null,new cljs.core.Keyword(null,"fn","fn",-1175266204),null,(1),null)),(new cljs.core.List(null,true,null,(1),null)),(new cljs.core.List(null,new cljs.core.Keyword(null,"var","var",-769682797),null,(1),null)),(new cljs.core.List(null,new cljs.core.Symbol("cljs.core","resolve","cljs.core/resolve",1796776582,null),null,(1),null))], 0))))),null,(1),null)))))),null,(1),null))], 0)))),printer)], null),printer),new cljs.core.Keyword(null,"break","break",126570225),new cljs.core.Keyword(null,"break","break",126570225),malli.dev.virhe._block("More information",malli.dev.virhe._link("https://cljdoc.org/d/metosin/malli/CURRENT",printer),printer)], null)], null);
}));
malli.dev.pretty.reporter = (function malli$dev$pretty$reporter(var_args){
var G__44284 = arguments.length;
switch (G__44284) {
case 0:
return malli.dev.pretty.reporter.cljs$core$IFn$_invoke$arity$0();

break;
case 1:
return malli.dev.pretty.reporter.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(malli.dev.pretty.reporter.cljs$core$IFn$_invoke$arity$0 = (function (){
return malli.dev.pretty.reporter.cljs$core$IFn$_invoke$arity$1(malli.dev.pretty._printer.cljs$core$IFn$_invoke$arity$0());
}));

(malli.dev.pretty.reporter.cljs$core$IFn$_invoke$arity$1 = (function (printer){
return (function (type,data){
return cljs.core.println.cljs$core$IFn$_invoke$arity$variadic(cljs.core.prim_seq.cljs$core$IFn$_invoke$arity$2([(function (){var sb__5816__auto__ = (new goog.string.StringBuffer());
var _STAR_print_newline_STAR__orig_val__44287_44438 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_fn_STAR__orig_val__44288_44439 = cljs.core._STAR_print_fn_STAR_;
var _STAR_print_newline_STAR__temp_val__44289_44440 = true;
var _STAR_print_fn_STAR__temp_val__44290_44441 = (function (x__5817__auto__){
return sb__5816__auto__.append(x__5817__auto__);
});
(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__44289_44440);

(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__temp_val__44290_44441);

try{malli.dev.virhe._print_doc(malli.dev.virhe.exception_document(cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2((""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(type)),new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"type","type",1174270348),type,new cljs.core.Keyword(null,"data","data",-232669377),data], null)),printer),printer);
}finally {(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__orig_val__44288_44439);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__44287_44438);
}
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sb__5816__auto__));
})()], 0));
});
}));

(malli.dev.pretty.reporter.cljs$lang$maxFixedArity = 1);

malli.dev.pretty.thrower = (function malli$dev$pretty$thrower(var_args){
var G__44298 = arguments.length;
switch (G__44298) {
case 0:
return malli.dev.pretty.thrower.cljs$core$IFn$_invoke$arity$0();

break;
case 1:
return malli.dev.pretty.thrower.cljs$core$IFn$_invoke$arity$1((arguments[(0)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(malli.dev.pretty.thrower.cljs$core$IFn$_invoke$arity$0 = (function (){
return malli.dev.pretty.thrower.cljs$core$IFn$_invoke$arity$1(malli.dev.pretty._printer.cljs$core$IFn$_invoke$arity$0());
}));

(malli.dev.pretty.thrower.cljs$core$IFn$_invoke$arity$1 = (function (printer){
var report = malli.dev.pretty.reporter.cljs$core$IFn$_invoke$arity$1(printer);
return (function (type,data){
var message = (function (){var sb__5816__auto__ = (new goog.string.StringBuffer());
var _STAR_print_newline_STAR__orig_val__44312_44451 = cljs.core._STAR_print_newline_STAR_;
var _STAR_print_fn_STAR__orig_val__44313_44452 = cljs.core._STAR_print_fn_STAR_;
var _STAR_print_newline_STAR__temp_val__44314_44453 = true;
var _STAR_print_fn_STAR__temp_val__44315_44454 = (function (x__5817__auto__){
return sb__5816__auto__.append(x__5817__auto__);
});
(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__temp_val__44314_44453);

(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__temp_val__44315_44454);

try{report(type,data);
}finally {(cljs.core._STAR_print_fn_STAR_ = _STAR_print_fn_STAR__orig_val__44313_44452);

(cljs.core._STAR_print_newline_STAR_ = _STAR_print_newline_STAR__orig_val__44312_44451);
}
return (""+cljs.core.str.cljs$core$IFn$_invoke$arity$1(sb__5816__auto__));
})();
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2(message,new cljs.core.PersistentArrayMap(null, 2, [new cljs.core.Keyword(null,"type","type",1174270348),type,new cljs.core.Keyword(null,"data","data",-232669377),data], null));
});
}));

(malli.dev.pretty.thrower.cljs$lang$maxFixedArity = 1);

malli.dev.pretty.prettifier = (function malli$dev$pretty$prettifier(type,title,f,options){
var printer = cljs.core.assoc.cljs$core$IFn$_invoke$arity$3((function (){var or__5162__auto__ = new cljs.core.Keyword("malli.dev.pretty","printer","malli.dev.pretty/printer",-1293932392).cljs$core$IFn$_invoke$arity$1(options);
if(cljs.core.truth_(or__5162__auto__)){
return or__5162__auto__;
} else {
return cljs.core.assoc.cljs$core$IFn$_invoke$arity$3(malli.dev.pretty._printer.cljs$core$IFn$_invoke$arity$0(),new cljs.core.Keyword(null,"width","width",-384071477),(60));
}
})(),new cljs.core.Keyword(null,"title","title",636505583),title);
var actor = new cljs.core.Keyword("malli.dev.pretty","actor","malli.dev.pretty/actor",-1785917433).cljs$core$IFn$_invoke$arity$2(options,malli.dev.pretty.reporter);
return (function() { 
var G__44469__delegate = function (args){
var temp__5825__auto__ = cljs.core.apply.cljs$core$IFn$_invoke$arity$2(f,args);
if(cljs.core.truth_(temp__5825__auto__)){
var res = temp__5825__auto__;
var fexpr__44321_44471 = (actor.cljs$core$IFn$_invoke$arity$1 ? actor.cljs$core$IFn$_invoke$arity$1(printer) : actor.call(null,printer));
(fexpr__44321_44471.cljs$core$IFn$_invoke$arity$2 ? fexpr__44321_44471.cljs$core$IFn$_invoke$arity$2(type,res) : fexpr__44321_44471.call(null,type,res));

return res;
} else {
return null;
}
};
var G__44469 = function (var_args){
var args = null;
if (arguments.length > 0) {
var G__44472__i = 0, G__44472__a = new Array(arguments.length -  0);
while (G__44472__i < G__44472__a.length) {G__44472__a[G__44472__i] = arguments[G__44472__i + 0]; ++G__44472__i;}
  args = new cljs.core.IndexedSeq(G__44472__a,0,null);
} 
return G__44469__delegate.call(this,args);};
G__44469.cljs$lang$maxFixedArity = 0;
G__44469.cljs$lang$applyTo = (function (arglist__44473){
var args = cljs.core.seq(arglist__44473);
return G__44469__delegate(args);
});
G__44469.cljs$core$IFn$_invoke$arity$variadic = G__44469__delegate;
return G__44469;
})()
;
});
malli.dev.pretty.explain = (function malli$dev$pretty$explain(var_args){
var G__44327 = arguments.length;
switch (G__44327) {
case 2:
return malli.dev.pretty.explain.cljs$core$IFn$_invoke$arity$2((arguments[(0)]),(arguments[(1)]));

break;
case 3:
return malli.dev.pretty.explain.cljs$core$IFn$_invoke$arity$3((arguments[(0)]),(arguments[(1)]),(arguments[(2)]));

break;
default:
throw (new Error(["Invalid arity: ",arguments.length].join("")));

}
});

(malli.dev.pretty.explain.cljs$core$IFn$_invoke$arity$2 = (function (_QMARK_schema,value){
return malli.dev.pretty.explain.cljs$core$IFn$_invoke$arity$3(_QMARK_schema,value,null);
}));

(malli.dev.pretty.explain.cljs$core$IFn$_invoke$arity$3 = (function (_QMARK_schema,value,options){
var explain = (function (){
return malli.error.with_error_messages.cljs$core$IFn$_invoke$arity$1(malli.core.explain.cljs$core$IFn$_invoke$arity$3(_QMARK_schema,value,options));
});
return malli.dev.pretty.prettifier(new cljs.core.Keyword("malli.core","explain","malli.core/explain",36932858),"Validation Error",explain,options)();
}));

(malli.dev.pretty.explain.cljs$lang$maxFixedArity = 3);


//# sourceMappingURL=malli.dev.pretty.js.map
