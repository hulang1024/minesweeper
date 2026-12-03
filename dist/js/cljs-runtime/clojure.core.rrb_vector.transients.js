goog.provide('clojure.core.rrb_vector.transients');
clojure.core.rrb_vector.transients.ensure_editable = (function clojure$core$rrb_vector$transients$ensure_editable(edit,node){
if((node.edit === edit)){
return node;
} else {
var new_arr = cljs.core.aclone(node.arr);
if(((33) === new_arr.length)){
(new_arr[(32)] = cljs.core.aclone((new_arr[(32)])));
} else {
}

return (new cljs.core.VectorNode(edit,new_arr));
}
});
clojure.core.rrb_vector.transients.editable_root = (function clojure$core$rrb_vector$transients$editable_root(root){
var new_arr = cljs.core.aclone(root.arr);
if(((33) === new_arr.length)){
(new_arr[(32)] = cljs.core.aclone((new_arr[(32)])));
} else {
}

return (new cljs.core.VectorNode(({}),new_arr));
});
clojure.core.rrb_vector.transients.editable_tail = (function clojure$core$rrb_vector$transients$editable_tail(tail){
var ret = [null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
cljs.core.array_copy(tail,(0),ret,(0),tail.length);

return ret;
});
clojure.core.rrb_vector.transients.push_tail_BANG_ = (function clojure$core$rrb_vector$transients$push_tail_BANG_(shift,cnt,root_edit,current_node,tail_node){
var ret = clojure.core.rrb_vector.transients.ensure_editable(root_edit,current_node);
if(clojure.core.rrb_vector.nodes.regular_QMARK_(ret)){
var n_35375 = ret;
var shift_35376__$1 = shift;
while(true){
var arr_35377 = n_35375.arr;
var subidx_35378 = (((cnt - (1)) >> shift_35376__$1) & (31));
if((shift_35376__$1 === (5))){
(arr_35377[subidx_35378] = tail_node);
} else {
var child_35379 = (arr_35377[subidx_35378]);
if((child_35379 == null)){
(arr_35377[subidx_35378] = clojure.core.rrb_vector.trees.new_path(tail_node.arr,root_edit,(shift_35376__$1 - (5)),tail_node));
} else {
var editable_child_35380 = clojure.core.rrb_vector.transients.ensure_editable(root_edit,child_35379);
(arr_35377[subidx_35378] = editable_child_35380);

var G__35381 = editable_child_35380;
var G__35382 = (shift_35376__$1 - (5));
n_35375 = G__35381;
shift_35376__$1 = G__35382;
continue;
}
}
break;
}

return ret;
} else {
var arr = ret.arr;
var rngs = clojure.core.rrb_vector.nodes.node_ranges(ret);
var li = ((rngs[(32)]) - (1));
var cret = (((shift === (5)))?null:(function (){var child = clojure.core.rrb_vector.transients.ensure_editable(root_edit,(arr[li]));
var ccnt = ((((li > (0)))?((rngs[li]) - (rngs[(li - (1))])):(rngs[(0)])) + (32));
if((!(clojure.core.rrb_vector.nodes.overflow_QMARK_(child,(shift - (5)),ccnt)))){
var G__35343 = (shift - (5));
var G__35344 = ccnt;
var G__35345 = root_edit;
var G__35346 = child;
var G__35347 = tail_node;
return (clojure.core.rrb_vector.transients.push_tail_BANG_.cljs$core$IFn$_invoke$arity$5 ? clojure.core.rrb_vector.transients.push_tail_BANG_.cljs$core$IFn$_invoke$arity$5(G__35343,G__35344,G__35345,G__35346,G__35347) : clojure.core.rrb_vector.transients.push_tail_BANG_.call(null,G__35343,G__35344,G__35345,G__35346,G__35347));
} else {
return null;
}
})());
if(cljs.core.truth_(cret)){
(arr[li] = cret);

(rngs[li] = ((rngs[li]) + (32)));

return ret;
} else {
if((li >= (31))){
var msg_35383 = (""+"Assigning index "+cljs.core.str.cljs$core$IFn$_invoke$arity$1((li + (1)))+" of vector"+" object array to become a node, when that"+" index should only be used for storing"+" range arrays.");
var data_35384 = new cljs.core.PersistentArrayMap(null, 7, [new cljs.core.Keyword(null,"shift","shift",997140064),shift,new cljs.core.Keyword(null,"cnd","cnd",-521882032),cnt,new cljs.core.Keyword(null,"current-node","current-node",-814308842),current_node,new cljs.core.Keyword(null,"tail-node","tail-node",-1373693221),tail_node,new cljs.core.Keyword(null,"rngs","rngs",-8039697),rngs,new cljs.core.Keyword(null,"li","li",723558921),li,new cljs.core.Keyword(null,"cret","cret",2090504467),cret], null);
throw cljs.core.ex_info.cljs$core$IFn$_invoke$arity$2(msg_35383,data_35384);
} else {
}

(arr[(li + (1))] = clojure.core.rrb_vector.trees.new_path(tail_node.arr,root_edit,(shift - (5)),tail_node));

(rngs[(li + (1))] = ((rngs[li]) + (32)));

(rngs[(32)] = ((rngs[(32)]) + (1)));

return ret;
}
}
});
clojure.core.rrb_vector.transients.pop_tail_BANG_ = (function clojure$core$rrb_vector$transients$pop_tail_BANG_(shift,cnt,root_edit,current_node){
var ret = clojure.core.rrb_vector.transients.ensure_editable(root_edit,current_node);
if(clojure.core.rrb_vector.nodes.regular_QMARK_(ret)){
var subidx = (((cnt - (2)) >> shift) & (31));
if((shift > (5))){
var child = (function (){var G__35353 = (shift - (5));
var G__35354 = cnt;
var G__35355 = root_edit;
var G__35356 = (ret.arr[subidx]);
return (clojure.core.rrb_vector.transients.pop_tail_BANG_.cljs$core$IFn$_invoke$arity$4 ? clojure.core.rrb_vector.transients.pop_tail_BANG_.cljs$core$IFn$_invoke$arity$4(G__35353,G__35354,G__35355,G__35356) : clojure.core.rrb_vector.transients.pop_tail_BANG_.call(null,G__35353,G__35354,G__35355,G__35356));
})();
if((((child == null)) && ((subidx === (0))))){
return null;
} else {
var arr = ret.arr;
(arr[subidx] = child);

return ret;
}
} else {
if((subidx === (0))){
return null;
} else {
var arr = ret.arr;
(arr[subidx] = null);

return ret;

}
}
} else {
var rngs = clojure.core.rrb_vector.nodes.node_ranges(ret);
var subidx = ((rngs[(32)]) - (1));
if((shift > (5))){
var child = (ret.arr[subidx]);
var child_cnt = (((subidx === (0)))?(rngs[(0)]):((rngs[subidx]) - (rngs[(subidx - (1))])));
var new_child = (function (){var G__35357 = (shift - (5));
var G__35358 = child_cnt;
var G__35359 = root_edit;
var G__35360 = child;
return (clojure.core.rrb_vector.transients.pop_tail_BANG_.cljs$core$IFn$_invoke$arity$4 ? clojure.core.rrb_vector.transients.pop_tail_BANG_.cljs$core$IFn$_invoke$arity$4(G__35357,G__35358,G__35359,G__35360) : clojure.core.rrb_vector.transients.pop_tail_BANG_.call(null,G__35357,G__35358,G__35359,G__35360));
})();
if((((new_child == null)) && ((subidx === (0))))){
return null;
} else {
if(clojure.core.rrb_vector.nodes.regular_QMARK_(child)){
var arr = ret.arr;
(rngs[subidx] = ((rngs[subidx]) - (32)));

(arr[subidx] = new_child);

if((new_child == null)){
(rngs[(32)] = ((rngs[(32)]) - (1)));
} else {
}

return ret;
} else {
var rng = clojure.core.rrb_vector.nodes.last_range(child);
var diff = (rng - (cljs.core.truth_(new_child)?clojure.core.rrb_vector.nodes.last_range(new_child):(0)));
var arr = ret.arr;
(rngs[subidx] = ((rngs[subidx]) - diff));

(arr[subidx] = new_child);

if((new_child == null)){
(rngs[(32)] = ((rngs[(32)]) - (1)));
} else {
}

return ret;

}
}
} else {
if((subidx === (0))){
return null;
} else {
var arr = ret.arr;
var child = (arr[subidx]);
(arr[subidx] = null);

(rngs[subidx] = (0));

(rngs[(32)] = ((rngs[(32)]) - (1)));

return ret;

}
}
}
});
clojure.core.rrb_vector.transients.do_assoc_BANG_ = (function clojure$core$rrb_vector$transients$do_assoc_BANG_(shift,root_edit,current_node,i,val){
var ret = clojure.core.rrb_vector.transients.ensure_editable(root_edit,current_node);
if(clojure.core.rrb_vector.nodes.regular_QMARK_(ret)){
var shift_35394__$1 = shift;
var node_35395 = ret;
while(true){
if((shift_35394__$1 === (0))){
var arr_35398 = node_35395.arr;
(arr_35398[(i & (31))] = val);
} else {
var arr_35399 = node_35395.arr;
var subidx_35400 = ((i >> shift_35394__$1) & (31));
var child_35401 = clojure.core.rrb_vector.transients.ensure_editable(root_edit,(arr_35399[subidx_35400]));
(arr_35399[subidx_35400] = child_35401);

var G__35402 = (shift_35394__$1 - (5));
var G__35403 = child_35401;
shift_35394__$1 = G__35402;
node_35395 = G__35403;
continue;
}
break;
}
} else {
var arr_35404 = ret.arr;
var rngs_35405 = clojure.core.rrb_vector.nodes.node_ranges(ret);
var subidx_35406 = ((i >> shift) & (31));
var subidx_35407__$1 = (function (){var subidx_35407__$1 = subidx_35406;
while(true){
if((i < ((rngs_35405[subidx_35407__$1]) | 0))){
return subidx_35407__$1;
} else {
var G__35409 = (subidx_35407__$1 + (1));
subidx_35407__$1 = G__35409;
continue;
}
break;
}
})();
var i_35408__$1 = (((subidx_35407__$1 === (0)))?i:(i - (rngs_35405[(subidx_35407__$1 - (1))])));
(arr_35404[subidx_35407__$1] = (function (){var G__35366 = (shift - (5));
var G__35367 = root_edit;
var G__35368 = (arr_35404[subidx_35407__$1]);
var G__35369 = i_35408__$1;
var G__35370 = val;
return (clojure.core.rrb_vector.transients.do_assoc_BANG_.cljs$core$IFn$_invoke$arity$5 ? clojure.core.rrb_vector.transients.do_assoc_BANG_.cljs$core$IFn$_invoke$arity$5(G__35366,G__35367,G__35368,G__35369,G__35370) : clojure.core.rrb_vector.transients.do_assoc_BANG_.call(null,G__35366,G__35367,G__35368,G__35369,G__35370));
})());
}

return ret;
});

//# sourceMappingURL=clojure.core.rrb_vector.transients.js.map
