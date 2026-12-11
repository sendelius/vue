import { TransitionGroup as e, computed as t, createBlock as n, createCommentVNode as r, createElementBlock as i, createElementVNode as a, createTextVNode as o, createVNode as s, defineComponent as c, h as l, nextTick as u, normalizeClass as d, openBlock as f, ref as p, resolveComponent as m, toDisplayString as h, unref as g, vModelText as _, withCtx as v, withDirectives as y, withModifiers as ee } from "vue";
import { t as b } from "./_plugin-vue_export-helper-Djzt4Yr7.js";
import './TableSettings.css';// node_modules/sortablejs/modular/sortable.esm.js
function x(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function S(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? x(Object(n), !0).forEach(function(t) {
			w(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : x(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function C(e) {
	"@babel/helpers - typeof";
	return C = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
		return typeof e;
	} : function(e) {
		return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
	}, C(e);
}
function w(e, t, n) {
	return t in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function T() {
	return T = Object.assign || function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, T.apply(this, arguments);
}
function E(e, t) {
	if (e == null) return {};
	for (var n = {}, r = Object.keys(e), i, a = 0; a < r.length; a++) i = r[a], t.indexOf(i) >= 0 || (n[i] = e[i]);
	return n;
}
function te(e, t) {
	if (e == null) return {};
	var n = E(e, t), r, i;
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (i = 0; i < a.length; i++) r = a[i], t.indexOf(r) >= 0 || Object.prototype.propertyIsEnumerable.call(e, r) && (n[r] = e[r]);
	}
	return n;
}
var D = "1.14.0";
function O(e) {
	if (typeof window < "u" && window.navigator) return !!/*@__PURE__*/ navigator.userAgent.match(e);
}
var k = O(/(?:Trident.*rv[ :]?11\.|msie|iemobile|Windows Phone)/i), A = O(/Edge/i), ne = O(/firefox/i), re = O(/safari/i) && !O(/chrome/i) && !O(/android/i), ie = O(/iP(ad|od|hone)/i), ae = O(/chrome/i) && O(/android/i), oe = {
	capture: !1,
	passive: !1
};
function j(e, t, n) {
	e.addEventListener(t, n, !k && oe);
}
function M(e, t, n) {
	e.removeEventListener(t, n, !k && oe);
}
function se(e, t) {
	if (t) {
		if (t[0] === ">" && (t = t.substring(1)), e) try {
			if (e.matches) return e.matches(t);
			if (e.msMatchesSelector) return e.msMatchesSelector(t);
			if (e.webkitMatchesSelector) return e.webkitMatchesSelector(t);
		} catch {
			return !1;
		}
		return !1;
	}
}
function ce(e) {
	return e.host && e !== document && e.host.nodeType ? e.host : e.parentNode;
}
function N(e, t, n, r) {
	if (e) {
		n ||= document;
		do {
			if (t != null && (t[0] === ">" ? e.parentNode === n && se(e, t) : se(e, t)) || r && e === n) return e;
			if (e === n) break;
		} while (e = ce(e));
	}
	return null;
}
var le = /\s+/g;
function P(e, t, n) {
	e && t && (e.classList ? e.classList[n ? "add" : "remove"](t) : e.className = ((" " + e.className + " ").replace(le, " ").replace(" " + t + " ", " ") + (n ? " " + t : "")).replace(le, " "));
}
function F(e, t, n) {
	var r = e && e.style;
	if (r) {
		if (n === void 0) return document.defaultView && document.defaultView.getComputedStyle ? n = document.defaultView.getComputedStyle(e, "") : e.currentStyle && (n = e.currentStyle), t === void 0 ? n : n[t];
		!(t in r) && t.indexOf("webkit") === -1 && (t = "-webkit-" + t), r[t] = n + (typeof n == "string" ? "" : "px");
	}
}
function ue(e, t) {
	var n = "";
	if (typeof e == "string") n = e;
	else do {
		var r = F(e, "transform");
		r && r !== "none" && (n = r + " " + n);
	} while (!t && (e = e.parentNode));
	var i = window.DOMMatrix || window.WebKitCSSMatrix || window.CSSMatrix || window.MSCSSMatrix;
	return i && new i(n);
}
function de(e, t, n) {
	if (e) {
		var r = e.getElementsByTagName(t), i = 0, a = r.length;
		if (n) for (; i < a; i++) n(r[i], i);
		return r;
	}
	return [];
}
function I() {
	return document.scrollingElement || document.documentElement;
}
function L(e, t, n, r, i) {
	if (e.getBoundingClientRect || e === window) {
		var a, o, s, c, l, u, d;
		if (e !== window && e.parentNode && e !== I() ? (a = e.getBoundingClientRect(), o = a.top, s = a.left, c = a.bottom, l = a.right, u = a.height, d = a.width) : (o = 0, s = 0, c = window.innerHeight, l = window.innerWidth, u = window.innerHeight, d = window.innerWidth), (t || n) && e !== window && (i ||= e.parentNode, !k)) do
			if (i && i.getBoundingClientRect && (F(i, "transform") !== "none" || n && F(i, "position") !== "static")) {
				var f = i.getBoundingClientRect();
				o -= f.top + parseInt(F(i, "border-top-width")), s -= f.left + parseInt(F(i, "border-left-width")), c = o + a.height, l = s + a.width;
				break;
			}
		while (i = i.parentNode);
		if (r && e !== window) {
			var p = ue(i || e), m = p && p.a, h = p && p.d;
			p && (o /= h, s /= m, d /= m, u /= h, c = o + u, l = s + d);
		}
		return {
			top: o,
			left: s,
			bottom: c,
			right: l,
			width: d,
			height: u
		};
	}
}
function fe(e, t, n) {
	for (var r = z(e, !0), i = L(e)[t]; r;) {
		var a = L(r)[n], o = void 0;
		if (o = n === "top" || n === "left" ? i >= a : i <= a, !o) return r;
		if (r === I()) break;
		r = z(r, !1);
	}
	return !1;
}
function pe(e, t, n, r) {
	for (var i = 0, a = 0, o = e.children; a < o.length;) {
		if (o[a].style.display !== "none" && o[a] !== Q.ghost && (r || o[a] !== Q.dragged) && N(o[a], n.draggable, e, !1)) {
			if (i === t) return o[a];
			i++;
		}
		a++;
	}
	return null;
}
function me(e, t) {
	for (var n = e.lastElementChild; n && (n === Q.ghost || F(n, "display") === "none" || t && !se(n, t));) n = n.previousElementSibling;
	return n || null;
}
function R(e, t) {
	var n = 0;
	if (!e || !e.parentNode) return -1;
	for (; e = e.previousElementSibling;) e.nodeName.toUpperCase() !== "TEMPLATE" && e !== Q.clone && (!t || se(e, t)) && n++;
	return n;
}
function he(e) {
	var t = 0, n = 0, r = I();
	if (e) do {
		var i = ue(e), a = i.a, o = i.d;
		t += e.scrollLeft * a, n += e.scrollTop * o;
	} while (e !== r && (e = e.parentNode));
	return [t, n];
}
function ge(e, t) {
	for (var n in e) if (e.hasOwnProperty(n)) {
		for (var r in t) if (t.hasOwnProperty(r) && t[r] === e[n][r]) return Number(n);
	}
	return -1;
}
function z(e, t) {
	if (!e || !e.getBoundingClientRect) return I();
	var n = e, r = !1;
	do
		if (n.clientWidth < n.scrollWidth || n.clientHeight < n.scrollHeight) {
			var i = F(n);
			if (n.clientWidth < n.scrollWidth && (i.overflowX == "auto" || i.overflowX == "scroll") || n.clientHeight < n.scrollHeight && (i.overflowY == "auto" || i.overflowY == "scroll")) {
				if (!n.getBoundingClientRect || n === document.body) return I();
				if (r || t) return n;
				r = !0;
			}
		}
	while (n = n.parentNode);
	return I();
}
function _e(e, t) {
	if (e && t) for (var n in t) t.hasOwnProperty(n) && (e[n] = t[n]);
	return e;
}
function ve(e, t) {
	return Math.round(e.top) === Math.round(t.top) && Math.round(e.left) === Math.round(t.left) && Math.round(e.height) === Math.round(t.height) && Math.round(e.width) === Math.round(t.width);
}
var ye;
function be(e, t) {
	return function() {
		if (!ye) {
			var n = arguments, r = this;
			n.length === 1 ? e.call(r, n[0]) : e.apply(r, n), ye = setTimeout(function() {
				ye = void 0;
			}, t);
		}
	};
}
function xe() {
	clearTimeout(ye), ye = void 0;
}
function Se(e, t, n) {
	e.scrollLeft += t, e.scrollTop += n;
}
function Ce(e) {
	var t = window.Polymer, n = window.jQuery || window.Zepto;
	return t && t.dom ? t.dom(e).cloneNode(!0) : n ? n(e).clone(!0)[0] : e.cloneNode(!0);
}
var B = "Sortable" + (/* @__PURE__ */ new Date()).getTime();
function we() {
	var e = [], t;
	return {
		captureAnimationState: function() {
			e = [], this.options.animation && [].slice.call(this.el.children).forEach(function(t) {
				if (F(t, "display") !== "none" && t !== Q.ghost) {
					e.push({
						target: t,
						rect: L(t)
					});
					var n = S({}, e[e.length - 1].rect);
					if (t.thisAnimationDuration) {
						var r = ue(t, !0);
						r && (n.top -= r.f, n.left -= r.e);
					}
					t.fromRect = n;
				}
			});
		},
		addAnimationState: function(t) {
			e.push(t);
		},
		removeAnimationState: function(t) {
			e.splice(ge(e, { target: t }), 1);
		},
		animateAll: function(n) {
			var r = this;
			if (!this.options.animation) clearTimeout(t), typeof n == "function" && n();
			else {
				var i = !1, a = 0;
				e.forEach(function(e) {
					var t = 0, n = e.target, o = n.fromRect, s = L(n), c = n.prevFromRect, l = n.prevToRect, u = e.rect, d = ue(n, !0);
					d && (s.top -= d.f, s.left -= d.e), n.toRect = s, n.thisAnimationDuration && ve(c, s) && !ve(o, s) && (u.top - s.top) / (u.left - s.left) === (o.top - s.top) / (o.left - s.left) && (t = Ee(u, c, l, r.options)), ve(s, o) || (n.prevFromRect = o, n.prevToRect = s, t ||= r.options.animation, r.animate(n, u, s, t)), t && (i = !0, a = Math.max(a, t), clearTimeout(n.animationResetTimer), n.animationResetTimer = setTimeout(function() {
						n.animationTime = 0, n.prevFromRect = null, n.fromRect = null, n.prevToRect = null, n.thisAnimationDuration = null;
					}, t), n.thisAnimationDuration = t);
				}), clearTimeout(t), i ? t = setTimeout(function() {
					typeof n == "function" && n();
				}, a) : typeof n == "function" && n(), e = [];
			}
		},
		animate: function(e, t, n, r) {
			if (r) {
				F(e, "transition", ""), F(e, "transform", "");
				var i = ue(this.el), a = i && i.a, o = i && i.d, s = (t.left - n.left) / (a || 1), c = (t.top - n.top) / (o || 1);
				e.animatingX = !!s, e.animatingY = !!c, F(e, "transform", "translate3d(" + s + "px," + c + "px,0)"), this.forRepaintDummy = Te(e), F(e, "transition", "transform " + r + "ms" + (this.options.easing ? " " + this.options.easing : "")), F(e, "transform", "translate3d(0,0,0)"), typeof e.animated == "number" && clearTimeout(e.animated), e.animated = setTimeout(function() {
					F(e, "transition", ""), F(e, "transform", ""), e.animated = !1, e.animatingX = !1, e.animatingY = !1;
				}, r);
			}
		}
	};
}
function Te(e) {
	return e.offsetWidth;
}
function Ee(e, t, n, r) {
	return Math.sqrt((t.top - e.top) ** 2 + (t.left - e.left) ** 2) / Math.sqrt((t.top - n.top) ** 2 + (t.left - n.left) ** 2) * r.animation;
}
var De = [], Oe = { initializeByDefault: !0 }, ke = {
	mount: function(e) {
		for (var t in Oe) Oe.hasOwnProperty(t) && !(t in e) && (e[t] = Oe[t]);
		De.forEach(function(t) {
			if (t.pluginName === e.pluginName) throw `Sortable: Cannot mount plugin ${e.pluginName} more than once`;
		}), De.push(e);
	},
	pluginEvent: function(e, t, n) {
		var r = this;
		this.eventCanceled = !1, n.cancel = function() {
			r.eventCanceled = !0;
		};
		var i = e + "Global";
		De.forEach(function(r) {
			t[r.pluginName] && (t[r.pluginName][i] && t[r.pluginName][i](S({ sortable: t }, n)), t.options[r.pluginName] && t[r.pluginName][e] && t[r.pluginName][e](S({ sortable: t }, n)));
		});
	},
	initializePlugins: function(e, t, n, r) {
		for (var i in De.forEach(function(r) {
			var i = r.pluginName;
			if (e.options[i] || r.initializeByDefault) {
				var a = new r(e, t, e.options);
				a.sortable = e, a.options = e.options, e[i] = a, T(n, a.defaults);
			}
		}), e.options) if (e.options.hasOwnProperty(i)) {
			var a = this.modifyOption(e, i, e.options[i]);
			a !== void 0 && (e.options[i] = a);
		}
	},
	getEventProperties: function(e, t) {
		var n = {};
		return De.forEach(function(r) {
			typeof r.eventProperties == "function" && T(n, r.eventProperties.call(t[r.pluginName], e));
		}), n;
	},
	modifyOption: function(e, t, n) {
		var r;
		return De.forEach(function(i) {
			e[i.pluginName] && i.optionListeners && typeof i.optionListeners[t] == "function" && (r = i.optionListeners[t].call(e[i.pluginName], n));
		}), r;
	}
};
function Ae(e) {
	var t = e.sortable, n = e.rootEl, r = e.name, i = e.targetEl, a = e.cloneEl, o = e.toEl, s = e.fromEl, c = e.oldIndex, l = e.newIndex, u = e.oldDraggableIndex, d = e.newDraggableIndex, f = e.originalEvent, p = e.putSortable, m = e.extraEventProperties;
	if (t ||= n && n[B], t) {
		var h, g = t.options, _ = "on" + r.charAt(0).toUpperCase() + r.substr(1);
		window.CustomEvent && !k && !A ? h = new CustomEvent(r, {
			bubbles: !0,
			cancelable: !0
		}) : (h = document.createEvent("Event"), h.initEvent(r, !0, !0)), h.to = o || n, h.from = s || n, h.item = i || n, h.clone = a, h.oldIndex = c, h.newIndex = l, h.oldDraggableIndex = u, h.newDraggableIndex = d, h.originalEvent = f, h.pullMode = p ? p.lastPutMode : void 0;
		var v = S(S({}, m), ke.getEventProperties(r, t));
		for (var y in v) h[y] = v[y];
		n && n.dispatchEvent(h), g[_] && g[_].call(t, h);
	}
}
var je = ["evt"], V = function(e, t) {
	var n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {}, r = n.evt, i = te(n, je);
	ke.pluginEvent.bind(Q)(e, t, S({
		dragEl: U,
		parentEl: W,
		ghostEl: G,
		rootEl: K,
		nextEl: Me,
		lastDownEl: Ne,
		cloneEl: q,
		cloneHidden: Pe,
		dragStarted: qe,
		putSortable: Y,
		activeSortable: Q.active,
		originalEvent: r,
		oldIndex: Fe,
		oldDraggableIndex: Ie,
		newIndex: J,
		newDraggableIndex: Le,
		hideGhostForTarget: dt,
		unhideGhostForTarget: ft,
		cloneNowHidden: function() {
			Pe = !0;
		},
		cloneNowShown: function() {
			Pe = !1;
		},
		dispatchSortableEvent: function(e) {
			H({
				sortable: t,
				name: e,
				originalEvent: r
			});
		}
	}, i));
};
function H(e) {
	Ae(S({
		putSortable: Y,
		cloneEl: q,
		targetEl: U,
		rootEl: K,
		oldIndex: Fe,
		oldDraggableIndex: Ie,
		newIndex: J,
		newDraggableIndex: Le
	}, e));
}
var U, W, G, K, Me, Ne, q, Pe, Fe, J, Ie, Le, Re, Y, ze = !1, Be = !1, Ve = [], He, X, Ue, We, Ge, Ke, qe, Je, Ye, Xe = !1, Ze = !1, Qe, Z, $e = [], et = !1, tt = [], nt = typeof document < "u", rt = ie, it = A || k ? "cssFloat" : "float", at = nt && !ae && !ie && "draggable" in document.createElement("div"), ot = function() {
	if (nt) {
		if (k) return !1;
		var e = document.createElement("x");
		return e.style.cssText = "pointer-events:auto", e.style.pointerEvents === "auto";
	}
}(), st = function(e, t) {
	var n = F(e), r = parseInt(n.width) - parseInt(n.paddingLeft) - parseInt(n.paddingRight) - parseInt(n.borderLeftWidth) - parseInt(n.borderRightWidth), i = pe(e, 0, t), a = pe(e, 1, t), o = i && F(i), s = a && F(a), c = o && parseInt(o.marginLeft) + parseInt(o.marginRight) + L(i).width, l = s && parseInt(s.marginLeft) + parseInt(s.marginRight) + L(a).width;
	if (n.display === "flex") return n.flexDirection === "column" || n.flexDirection === "column-reverse" ? "vertical" : "horizontal";
	if (n.display === "grid") return n.gridTemplateColumns.split(" ").length <= 1 ? "vertical" : "horizontal";
	if (i && o.float && o.float !== "none") {
		var u = o.float === "left" ? "left" : "right";
		return a && (s.clear === "both" || s.clear === u) ? "vertical" : "horizontal";
	}
	return i && (o.display === "block" || o.display === "flex" || o.display === "table" || o.display === "grid" || c >= r && n[it] === "none" || a && n[it] === "none" && c + l > r) ? "vertical" : "horizontal";
}, ct = function(e, t, n) {
	var r = n ? e.left : e.top, i = n ? e.right : e.bottom, a = n ? e.width : e.height, o = n ? t.left : t.top, s = n ? t.right : t.bottom, c = n ? t.width : t.height;
	return r === o || i === s || r + a / 2 === o + c / 2;
}, lt = function(e, t) {
	var n;
	return Ve.some(function(r) {
		var i = r[B].options.emptyInsertThreshold;
		if (i && !me(r)) {
			var a = L(r), o = e >= a.left - i && e <= a.right + i, s = t >= a.top - i && t <= a.bottom + i;
			if (o && s) return n = r;
		}
	}), n;
}, ut = function(e) {
	function t(e, n) {
		return function(r, i, a, o) {
			var s = r.options.group.name && i.options.group.name && r.options.group.name === i.options.group.name;
			if (e == null && (n || s)) return !0;
			if (e == null || e === !1) return !1;
			if (n && e === "clone") return e;
			if (typeof e == "function") return t(e(r, i, a, o), n)(r, i, a, o);
			var c = (n ? r : i).options.group.name;
			return e === !0 || typeof e == "string" && e === c || e.join && e.indexOf(c) > -1;
		};
	}
	var n = {}, r = e.group;
	r && C(r) == "object" || (r = { name: r }), n.name = r.name, n.checkPull = t(r.pull, !0), n.checkPut = t(r.put), n.revertClone = r.revertClone, e.group = n;
}, dt = function() {
	!ot && G && F(G, "display", "none");
}, ft = function() {
	!ot && G && F(G, "display", "");
};
nt && document.addEventListener("click", function(e) {
	if (Be) return e.preventDefault(), e.stopPropagation && e.stopPropagation(), e.stopImmediatePropagation && e.stopImmediatePropagation(), Be = !1, !1;
}, !0);
var pt = function(e) {
	if (U) {
		e = e.touches ? e.touches[0] : e;
		var t = lt(e.clientX, e.clientY);
		if (t) {
			var n = {};
			for (var r in e) e.hasOwnProperty(r) && (n[r] = e[r]);
			n.target = n.rootEl = t, n.preventDefault = void 0, n.stopPropagation = void 0, t[B]._onDragOver(n);
		}
	}
}, mt = function(e) {
	U && U.parentNode[B]._isOutsideThisEl(e.target);
};
function Q(e, t) {
	if (!(e && e.nodeType && e.nodeType === 1)) throw `Sortable: \`el\` must be an HTMLElement, not ${{}.toString.call(e)}`;
	this.el = e, this.options = t = T({}, t), e[B] = this;
	var n = {
		group: null,
		sort: !0,
		disabled: !1,
		store: null,
		handle: null,
		draggable: /^[uo]l$/i.test(e.nodeName) ? ">li" : ">*",
		swapThreshold: 1,
		invertSwap: !1,
		invertedSwapThreshold: null,
		removeCloneOnHide: !0,
		direction: function() {
			return st(e, this.options);
		},
		ghostClass: "sortable-ghost",
		chosenClass: "sortable-chosen",
		dragClass: "sortable-drag",
		ignore: "a, img",
		filter: null,
		preventOnFilter: !0,
		animation: 0,
		easing: null,
		setData: function(e, t) {
			e.setData("Text", t.textContent);
		},
		dropBubble: !1,
		dragoverBubble: !1,
		dataIdAttr: "data-id",
		delay: 0,
		delayOnTouchOnly: !1,
		touchStartThreshold: (Number.parseInt ? Number : window).parseInt(window.devicePixelRatio, 10) || 1,
		forceFallback: !1,
		fallbackClass: "sortable-fallback",
		fallbackOnBody: !1,
		fallbackTolerance: 0,
		fallbackOffset: {
			x: 0,
			y: 0
		},
		supportPointer: Q.supportPointer !== !1 && "PointerEvent" in window && !re,
		emptyInsertThreshold: 5
	};
	for (var r in ke.initializePlugins(this, e, n), n) !(r in t) && (t[r] = n[r]);
	for (var i in ut(t), this) i.charAt(0) === "_" && typeof this[i] == "function" && (this[i] = this[i].bind(this));
	this.nativeDraggable = !t.forceFallback && at, this.nativeDraggable && (this.options.touchStartThreshold = 1), t.supportPointer ? j(e, "pointerdown", this._onTapStart) : (j(e, "mousedown", this._onTapStart), j(e, "touchstart", this._onTapStart)), this.nativeDraggable && (j(e, "dragover", this), j(e, "dragenter", this)), Ve.push(this.el), t.store && t.store.get && this.sort(t.store.get(this) || []), T(this, we());
}
Q.prototype = {
	constructor: Q,
	_isOutsideThisEl: function(e) {
		!this.el.contains(e) && e !== this.el && (Je = null);
	},
	_getDirection: function(e, t) {
		return typeof this.options.direction == "function" ? this.options.direction.call(this, e, t, U) : this.options.direction;
	},
	_onTapStart: function(e) {
		if (e.cancelable) {
			var t = this, n = this.el, r = this.options, i = r.preventOnFilter, a = e.type, o = e.touches && e.touches[0] || e.pointerType && e.pointerType === "touch" && e, s = (o || e).target, c = e.target.shadowRoot && (e.path && e.path[0] || e.composedPath && e.composedPath()[0]) || s, l = r.filter;
			if (wt(n), !U && !(/mousedown|pointerdown/.test(a) && e.button !== 0 || r.disabled) && !c.isContentEditable && !(!this.nativeDraggable && re && s && s.tagName.toUpperCase() === "SELECT") && (s = N(s, r.draggable, n, !1), !(s && s.animated) && Ne !== s)) {
				if (Fe = R(s), Ie = R(s, r.draggable), typeof l == "function") {
					if (l.call(this, e, s, this)) {
						H({
							sortable: t,
							rootEl: c,
							name: "filter",
							targetEl: s,
							toEl: n,
							fromEl: n
						}), V("filter", t, { evt: e }), i && e.cancelable && e.preventDefault();
						return;
					}
				} else if (l && (l = l.split(",").some(function(r) {
					if (r = N(c, r.trim(), n, !1), r) return H({
						sortable: t,
						rootEl: r,
						name: "filter",
						targetEl: s,
						fromEl: n,
						toEl: n
					}), V("filter", t, { evt: e }), !0;
				}), l)) {
					i && e.cancelable && e.preventDefault();
					return;
				}
				(!r.handle || N(c, r.handle, n, !1)) && this._prepareDragStart(e, o, s);
			}
		}
	},
	_prepareDragStart: function(e, t, n) {
		var r = this, i = r.el, a = r.options, o = i.ownerDocument, s;
		if (n && !U && n.parentNode === i) {
			var c = L(n);
			if (K = i, U = n, W = U.parentNode, Me = U.nextSibling, Ne = n, Re = a.group, Q.dragged = U, He = {
				target: U,
				clientX: (t || e).clientX,
				clientY: (t || e).clientY
			}, Ge = He.clientX - c.left, Ke = He.clientY - c.top, this._lastX = (t || e).clientX, this._lastY = (t || e).clientY, U.style["will-change"] = "all", s = function() {
				V("delayEnded", r, { evt: e }), Q.eventCanceled ? r._onDrop() : (r._disableDelayedDragEvents(), !ne && r.nativeDraggable && (U.draggable = !0), r._triggerDragStart(e, t), H({
					sortable: r,
					name: "choose",
					originalEvent: e
				}), P(U, a.chosenClass, !0));
			}, a.ignore.split(",").forEach(function(e) {
				de(U, e.trim(), _t);
			}), j(o, "dragover", pt), j(o, "mousemove", pt), j(o, "touchmove", pt), j(o, "mouseup", r._onDrop), j(o, "touchend", r._onDrop), j(o, "touchcancel", r._onDrop), ne && this.nativeDraggable && (this.options.touchStartThreshold = 4, U.draggable = !0), V("delayStart", this, { evt: e }), a.delay && (!a.delayOnTouchOnly || t) && (!this.nativeDraggable || !(A || k))) {
				if (Q.eventCanceled) {
					this._onDrop();
					return;
				}
				j(o, "mouseup", r._disableDelayedDrag), j(o, "touchend", r._disableDelayedDrag), j(o, "touchcancel", r._disableDelayedDrag), j(o, "mousemove", r._delayedDragTouchMoveHandler), j(o, "touchmove", r._delayedDragTouchMoveHandler), a.supportPointer && j(o, "pointermove", r._delayedDragTouchMoveHandler), r._dragStartTimer = setTimeout(s, a.delay);
			} else s();
		}
	},
	_delayedDragTouchMoveHandler: function(e) {
		var t = e.touches ? e.touches[0] : e;
		Math.max(Math.abs(t.clientX - this._lastX), Math.abs(t.clientY - this._lastY)) >= Math.floor(this.options.touchStartThreshold / (this.nativeDraggable && window.devicePixelRatio || 1)) && this._disableDelayedDrag();
	},
	_disableDelayedDrag: function() {
		U && _t(U), clearTimeout(this._dragStartTimer), this._disableDelayedDragEvents();
	},
	_disableDelayedDragEvents: function() {
		var e = this.el.ownerDocument;
		M(e, "mouseup", this._disableDelayedDrag), M(e, "touchend", this._disableDelayedDrag), M(e, "touchcancel", this._disableDelayedDrag), M(e, "mousemove", this._delayedDragTouchMoveHandler), M(e, "touchmove", this._delayedDragTouchMoveHandler), M(e, "pointermove", this._delayedDragTouchMoveHandler);
	},
	_triggerDragStart: function(e, t) {
		t ||= e.pointerType == "touch" && e, !this.nativeDraggable || t ? this.options.supportPointer ? j(document, "pointermove", this._onTouchMove) : t ? j(document, "touchmove", this._onTouchMove) : j(document, "mousemove", this._onTouchMove) : (j(U, "dragend", this), j(K, "dragstart", this._onDragStart));
		try {
			document.selection ? Tt(function() {
				document.selection.empty();
			}) : window.getSelection().removeAllRanges();
		} catch {}
	},
	_dragStarted: function(e, t) {
		if (ze = !1, K && U) {
			V("dragStarted", this, { evt: t }), this.nativeDraggable && j(document, "dragover", mt);
			var n = this.options;
			!e && P(U, n.dragClass, !1), P(U, n.ghostClass, !0), Q.active = this, e && this._appendGhost(), H({
				sortable: this,
				name: "start",
				originalEvent: t
			});
		} else this._nulling();
	},
	_emulateDragOver: function() {
		if (X) {
			this._lastX = X.clientX, this._lastY = X.clientY, dt();
			for (var e = document.elementFromPoint(X.clientX, X.clientY), t = e; e && e.shadowRoot && (e = e.shadowRoot.elementFromPoint(X.clientX, X.clientY), e !== t);) t = e;
			if (U.parentNode[B]._isOutsideThisEl(e), t) do {
				if (t[B]) {
					var n = void 0;
					if (n = t[B]._onDragOver({
						clientX: X.clientX,
						clientY: X.clientY,
						target: e,
						rootEl: t
					}), n && !this.options.dragoverBubble) break;
				}
				e = t;
			} while (t = t.parentNode);
			ft();
		}
	},
	_onTouchMove: function(e) {
		if (He) {
			var t = this.options, n = t.fallbackTolerance, r = t.fallbackOffset, i = e.touches ? e.touches[0] : e, a = G && ue(G, !0), o = G && a && a.a, s = G && a && a.d, c = rt && Z && he(Z), l = (i.clientX - He.clientX + r.x) / (o || 1) + (c ? c[0] - $e[0] : 0) / (o || 1), u = (i.clientY - He.clientY + r.y) / (s || 1) + (c ? c[1] - $e[1] : 0) / (s || 1);
			if (!Q.active && !ze) {
				if (n && Math.max(Math.abs(i.clientX - this._lastX), Math.abs(i.clientY - this._lastY)) < n) return;
				this._onDragStart(e, !0);
			}
			if (G) {
				a ? (a.e += l - (Ue || 0), a.f += u - (We || 0)) : a = {
					a: 1,
					b: 0,
					c: 0,
					d: 1,
					e: l,
					f: u
				};
				var d = `matrix(${a.a},${a.b},${a.c},${a.d},${a.e},${a.f})`;
				F(G, "webkitTransform", d), F(G, "mozTransform", d), F(G, "msTransform", d), F(G, "transform", d), Ue = l, We = u, X = i;
			}
			e.cancelable && e.preventDefault();
		}
	},
	_appendGhost: function() {
		if (!G) {
			var e = this.options.fallbackOnBody ? document.body : K, t = L(U, !0, rt, !0, e), n = this.options;
			if (rt) {
				for (Z = e; F(Z, "position") === "static" && F(Z, "transform") === "none" && Z !== document;) Z = Z.parentNode;
				Z !== document.body && Z !== document.documentElement ? (Z === document && (Z = I()), t.top += Z.scrollTop, t.left += Z.scrollLeft) : Z = I(), $e = he(Z);
			}
			G = U.cloneNode(!0), P(G, n.ghostClass, !1), P(G, n.fallbackClass, !0), P(G, n.dragClass, !0), F(G, "transition", ""), F(G, "transform", ""), F(G, "box-sizing", "border-box"), F(G, "margin", 0), F(G, "top", t.top), F(G, "left", t.left), F(G, "width", t.width), F(G, "height", t.height), F(G, "opacity", "0.8"), F(G, "position", rt ? "absolute" : "fixed"), F(G, "zIndex", "100000"), F(G, "pointerEvents", "none"), Q.ghost = G, e.appendChild(G), F(G, "transform-origin", Ge / parseInt(G.style.width) * 100 + "% " + Ke / parseInt(G.style.height) * 100 + "%");
		}
	},
	_onDragStart: function(e, t) {
		var n = this, r = e.dataTransfer, i = n.options;
		V("dragStart", this, { evt: e }), Q.eventCanceled ? this._onDrop() : (V("setupClone", this), Q.eventCanceled || (q = Ce(U), q.draggable = !1, q.style["will-change"] = "", this._hideClone(), P(q, this.options.chosenClass, !1), Q.clone = q), n.cloneId = Tt(function() {
			V("clone", n), Q.eventCanceled || (n.options.removeCloneOnHide || K.insertBefore(q, U), n._hideClone(), H({
				sortable: n,
				name: "clone"
			}));
		}), !t && P(U, i.dragClass, !0), t ? (Be = !0, n._loopId = setInterval(n._emulateDragOver, 50)) : (M(document, "mouseup", n._onDrop), M(document, "touchend", n._onDrop), M(document, "touchcancel", n._onDrop), r && (r.effectAllowed = "move", i.setData && i.setData.call(n, r, U)), j(document, "drop", n), F(U, "transform", "translateZ(0)")), ze = !0, n._dragStartId = Tt(n._dragStarted.bind(n, t, e)), j(document, "selectstart", n), qe = !0, re && F(document.body, "user-select", "none"));
	},
	_onDragOver: function(e) {
		var t = this.el, n = e.target, r, i, a, o = this.options, s = o.group, c = Q.active, l = Re === s, u = o.sort, d = Y || c, f, p = this, m = !1;
		if (et) return;
		function h(o, s) {
			V(o, p, S({
				evt: e,
				isOwner: l,
				axis: f ? "vertical" : "horizontal",
				revert: a,
				dragRect: r,
				targetRect: i,
				canSort: u,
				fromSortable: d,
				target: n,
				completed: _,
				onMove: function(n, i) {
					return gt(K, t, U, r, n, L(n), e, i);
				},
				changed: v
			}, s));
		}
		function g() {
			h("dragOverAnimationCapture"), p.captureAnimationState(), p !== d && d.captureAnimationState();
		}
		function _(r) {
			return h("dragOverCompleted", { insertion: r }), r && (l ? c._hideClone() : c._showClone(p), p !== d && (P(U, Y ? Y.options.ghostClass : c.options.ghostClass, !1), P(U, o.ghostClass, !0)), Y !== p && p !== Q.active ? Y = p : p === Q.active && Y && (Y = null), d === p && (p._ignoreWhileAnimating = n), p.animateAll(function() {
				h("dragOverAnimationComplete"), p._ignoreWhileAnimating = null;
			}), p !== d && (d.animateAll(), d._ignoreWhileAnimating = null)), (n === U && !U.animated || n === t && !n.animated) && (Je = null), !o.dragoverBubble && !e.rootEl && n !== document && (U.parentNode[B]._isOutsideThisEl(e.target), !r && pt(e)), !o.dragoverBubble && e.stopPropagation && e.stopPropagation(), m = !0;
		}
		function v() {
			J = R(U), Le = R(U, o.draggable), H({
				sortable: p,
				name: "change",
				toEl: t,
				newIndex: J,
				newDraggableIndex: Le,
				originalEvent: e
			});
		}
		if (e.preventDefault !== void 0 && e.cancelable && e.preventDefault(), n = N(n, o.draggable, t, !0), h("dragOver"), Q.eventCanceled) return m;
		if (U.contains(e.target) || n.animated && n.animatingX && n.animatingY || p._ignoreWhileAnimating === n) return _(!1);
		if (Be = !1, c && !o.disabled && (l ? u || (a = W !== K) : Y === this || (this.lastPutMode = Re.checkPull(this, c, U, e)) && s.checkPut(this, c, U, e))) {
			if (f = this._getDirection(e, n) === "vertical", r = L(U), h("dragOverValid"), Q.eventCanceled) return m;
			if (a) return W = K, g(), this._hideClone(), h("revert"), Q.eventCanceled || (Me ? K.insertBefore(U, Me) : K.appendChild(U)), _(!0);
			var y = me(t, o.draggable);
			if (!y || bt(e, f, this) && !y.animated) {
				if (y === U) return _(!1);
				if (y && t === e.target && (n = y), n && (i = L(n)), gt(K, t, U, r, n, i, e, !!n) !== !1) return g(), t.appendChild(U), W = t, v(), _(!0);
			} else if (y && yt(e, f, this)) {
				var ee = pe(t, 0, o, !0);
				if (ee === U) return _(!1);
				if (n = ee, i = L(n), gt(K, t, U, r, n, i, e, !1) !== !1) return g(), t.insertBefore(U, ee), W = t, v(), _(!0);
			} else if (n.parentNode === t) {
				i = L(n);
				var b = 0, x, C = U.parentNode !== t, w = !ct(U.animated && U.toRect || r, n.animated && n.toRect || i, f), T = f ? "top" : "left", E = fe(n, "top", "top") || fe(U, "top", "top"), te = E ? E.scrollTop : void 0;
				Je !== n && (x = i[T], Xe = !1, Ze = !w && o.invertSwap || C), b = xt(e, n, i, f, w ? 1 : o.swapThreshold, o.invertedSwapThreshold == null ? o.swapThreshold : o.invertedSwapThreshold, Ze, Je === n);
				var D;
				if (b !== 0) {
					var O = R(U);
					do
						O -= b, D = W.children[O];
					while (D && (F(D, "display") === "none" || D === G));
				}
				if (b === 0 || D === n) return _(!1);
				Je = n, Ye = b;
				var k = n.nextElementSibling, A = !1;
				A = b === 1;
				var ne = gt(K, t, U, r, n, i, e, A);
				if (ne !== !1) return (ne === 1 || ne === -1) && (A = ne === 1), et = !0, setTimeout(vt, 30), g(), A && !k ? t.appendChild(U) : n.parentNode.insertBefore(U, A ? k : n), E && Se(E, 0, te - E.scrollTop), W = U.parentNode, x !== void 0 && !Ze && (Qe = Math.abs(x - L(n)[T])), v(), _(!0);
			}
			if (t.contains(U)) return _(!1);
		}
		return !1;
	},
	_ignoreWhileAnimating: null,
	_offMoveEvents: function() {
		M(document, "mousemove", this._onTouchMove), M(document, "touchmove", this._onTouchMove), M(document, "pointermove", this._onTouchMove), M(document, "dragover", pt), M(document, "mousemove", pt), M(document, "touchmove", pt);
	},
	_offUpEvents: function() {
		var e = this.el.ownerDocument;
		M(e, "mouseup", this._onDrop), M(e, "touchend", this._onDrop), M(e, "pointerup", this._onDrop), M(e, "touchcancel", this._onDrop), M(document, "selectstart", this);
	},
	_onDrop: function(e) {
		var t = this.el, n = this.options;
		J = R(U), Le = R(U, n.draggable), V("drop", this, { evt: e }), W = U && U.parentNode, J = R(U), Le = R(U, n.draggable), Q.eventCanceled || (ze = !1, Ze = !1, Xe = !1, clearInterval(this._loopId), clearTimeout(this._dragStartTimer), Et(this.cloneId), Et(this._dragStartId), this.nativeDraggable && (M(document, "drop", this), M(t, "dragstart", this._onDragStart)), this._offMoveEvents(), this._offUpEvents(), re && F(document.body, "user-select", ""), F(U, "transform", ""), e && (qe && (e.cancelable && e.preventDefault(), !n.dropBubble && e.stopPropagation()), G && G.parentNode && G.parentNode.removeChild(G), (K === W || Y && Y.lastPutMode !== "clone") && q && q.parentNode && q.parentNode.removeChild(q), U && (this.nativeDraggable && M(U, "dragend", this), _t(U), U.style["will-change"] = "", qe && !ze && P(U, Y ? Y.options.ghostClass : this.options.ghostClass, !1), P(U, this.options.chosenClass, !1), H({
			sortable: this,
			name: "unchoose",
			toEl: W,
			newIndex: null,
			newDraggableIndex: null,
			originalEvent: e
		}), K === W ? J !== Fe && J >= 0 && (H({
			sortable: this,
			name: "update",
			toEl: W,
			originalEvent: e
		}), H({
			sortable: this,
			name: "sort",
			toEl: W,
			originalEvent: e
		})) : (J >= 0 && (H({
			rootEl: W,
			name: "add",
			toEl: W,
			fromEl: K,
			originalEvent: e
		}), H({
			sortable: this,
			name: "remove",
			toEl: W,
			originalEvent: e
		}), H({
			rootEl: W,
			name: "sort",
			toEl: W,
			fromEl: K,
			originalEvent: e
		}), H({
			sortable: this,
			name: "sort",
			toEl: W,
			originalEvent: e
		})), Y && Y.save()), Q.active && ((J == null || J === -1) && (J = Fe, Le = Ie), H({
			sortable: this,
			name: "end",
			toEl: W,
			originalEvent: e
		}), this.save())))), this._nulling();
	},
	_nulling: function() {
		V("nulling", this), K = U = W = G = Me = q = Ne = Pe = He = X = qe = J = Le = Fe = Ie = Je = Ye = Y = Re = Q.dragged = Q.ghost = Q.clone = Q.active = null, tt.forEach(function(e) {
			e.checked = !0;
		}), tt.length = Ue = We = 0;
	},
	handleEvent: function(e) {
		switch (e.type) {
			case "drop":
			case "dragend":
				this._onDrop(e);
				break;
			case "dragenter":
			case "dragover":
				U && (this._onDragOver(e), ht(e));
				break;
			case "selectstart": e.preventDefault();
		}
	},
	toArray: function() {
		for (var e = [], t, n = this.el.children, r = 0, i = n.length, a = this.options; r < i; r++) t = n[r], N(t, a.draggable, this.el, !1) && e.push(t.getAttribute(a.dataIdAttr) || Ct(t));
		return e;
	},
	sort: function(e, t) {
		var n = {}, r = this.el;
		this.toArray().forEach(function(e, t) {
			var i = r.children[t];
			N(i, this.options.draggable, r, !1) && (n[e] = i);
		}, this), t && this.captureAnimationState(), e.forEach(function(e) {
			n[e] && (r.removeChild(n[e]), r.appendChild(n[e]));
		}), t && this.animateAll();
	},
	save: function() {
		var e = this.options.store;
		e && e.set && e.set(this);
	},
	closest: function(e, t) {
		return N(e, t || this.options.draggable, this.el, !1);
	},
	option: function(e, t) {
		var n = this.options;
		if (t === void 0) return n[e];
		var r = ke.modifyOption(this, e, t);
		n[e] = r === void 0 ? t : r, e === "group" && ut(n);
	},
	destroy: function() {
		V("destroy", this);
		var e = this.el;
		e[B] = null, M(e, "mousedown", this._onTapStart), M(e, "touchstart", this._onTapStart), M(e, "pointerdown", this._onTapStart), this.nativeDraggable && (M(e, "dragover", this), M(e, "dragenter", this)), Array.prototype.forEach.call(e.querySelectorAll("[draggable]"), function(e) {
			e.removeAttribute("draggable");
		}), this._onDrop(), this._disableDelayedDragEvents(), Ve.splice(Ve.indexOf(this.el), 1), this.el = e = null;
	},
	_hideClone: function() {
		if (!Pe) {
			if (V("hideClone", this), Q.eventCanceled) return;
			F(q, "display", "none"), this.options.removeCloneOnHide && q.parentNode && q.parentNode.removeChild(q), Pe = !0;
		}
	},
	_showClone: function(e) {
		if (e.lastPutMode !== "clone") this._hideClone();
		else if (Pe) {
			if (V("showClone", this), Q.eventCanceled) return;
			U.parentNode == K && !this.options.group.revertClone ? K.insertBefore(q, U) : Me ? K.insertBefore(q, Me) : K.appendChild(q), this.options.group.revertClone && this.animate(U, q), F(q, "display", ""), Pe = !1;
		}
	}
};
function ht(e) {
	e.dataTransfer && (e.dataTransfer.dropEffect = "move"), e.cancelable && e.preventDefault();
}
function gt(e, t, n, r, i, a, o, s) {
	var c, l = e[B], u = l.options.onMove, d;
	return window.CustomEvent && !k && !A ? c = new CustomEvent("move", {
		bubbles: !0,
		cancelable: !0
	}) : (c = document.createEvent("Event"), c.initEvent("move", !0, !0)), c.to = t, c.from = e, c.dragged = n, c.draggedRect = r, c.related = i || t, c.relatedRect = a || L(t), c.willInsertAfter = s, c.originalEvent = o, e.dispatchEvent(c), u && (d = u.call(l, c, o)), d;
}
function _t(e) {
	e.draggable = !1;
}
function vt() {
	et = !1;
}
function yt(e, t, n) {
	var r = L(pe(n.el, 0, n.options, !0)), i = 10;
	return t ? e.clientX < r.left - i || e.clientY < r.top && e.clientX < r.right : e.clientY < r.top - i || e.clientY < r.bottom && e.clientX < r.left;
}
function bt(e, t, n) {
	var r = L(me(n.el, n.options.draggable)), i = 10;
	return t ? e.clientX > r.right + i || e.clientX <= r.right && e.clientY > r.bottom && e.clientX >= r.left : e.clientX > r.right && e.clientY > r.top || e.clientX <= r.right && e.clientY > r.bottom + i;
}
function xt(e, t, n, r, i, a, o, s) {
	var c = r ? e.clientY : e.clientX, l = r ? n.height : n.width, u = r ? n.top : n.left, d = r ? n.bottom : n.right, f = !1;
	if (!o) {
		if (s && Qe < l * i) {
			if (!Xe && (Ye === 1 ? c > u + l * a / 2 : c < d - l * a / 2) && (Xe = !0), Xe) f = !0;
			else if (Ye === 1 ? c < u + Qe : c > d - Qe) return -Ye;
		} else if (c > u + l * (1 - i) / 2 && c < d - l * (1 - i) / 2) return St(t);
	}
	return f ||= o, f && (c < u + l * a / 2 || c > d - l * a / 2) ? c > u + l / 2 ? 1 : -1 : 0;
}
function St(e) {
	return R(U) < R(e) ? 1 : -1;
}
function Ct(e) {
	for (var t = e.tagName + e.className + e.src + e.href + e.textContent, n = t.length, r = 0; n--;) r += t.charCodeAt(n);
	return r.toString(36);
}
function wt(e) {
	tt.length = 0;
	for (var t = e.getElementsByTagName("input"), n = t.length; n--;) {
		var r = t[n];
		r.checked && tt.push(r);
	}
}
function Tt(e) {
	return setTimeout(e, 0);
}
function Et(e) {
	return clearTimeout(e);
}
nt && j(document, "touchmove", function(e) {
	(Q.active || ze) && e.cancelable && e.preventDefault();
}), Q.utils = {
	on: j,
	off: M,
	css: F,
	find: de,
	is: function(e, t) {
		return !!N(e, t, e, !1);
	},
	extend: _e,
	throttle: be,
	closest: N,
	toggleClass: P,
	clone: Ce,
	index: R,
	nextTick: Tt,
	cancelNextTick: Et,
	detectDirection: st,
	getChild: pe
}, Q.get = function(e) {
	return e[B];
}, Q.mount = function() {
	var e = [...arguments];
	e[0].constructor === Array && (e = e[0]), e.forEach(function(e) {
		if (!e.prototype || !e.prototype.constructor) throw `Sortable: Mounted plugin must be a constructor function, not ${{}.toString.call(e)}`;
		e.utils && (Q.utils = S(S({}, Q.utils), e.utils)), ke.mount(e);
	});
}, Q.create = function(e, t) {
	return new Q(e, t);
}, Q.version = D;
var $ = [], Dt, Ot, kt = !1, At, jt, Mt, Nt;
function Pt() {
	function e() {
		for (var e in this.defaults = {
			scroll: !0,
			forceAutoScrollFallback: !1,
			scrollSensitivity: 30,
			scrollSpeed: 10,
			bubbleScroll: !0
		}, this) e.charAt(0) === "_" && typeof this[e] == "function" && (this[e] = this[e].bind(this));
	}
	return e.prototype = {
		dragStarted: function(e) {
			var t = e.originalEvent;
			this.sortable.nativeDraggable ? j(document, "dragover", this._handleAutoScroll) : this.options.supportPointer ? j(document, "pointermove", this._handleFallbackAutoScroll) : t.touches ? j(document, "touchmove", this._handleFallbackAutoScroll) : j(document, "mousemove", this._handleFallbackAutoScroll);
		},
		dragOverCompleted: function(e) {
			var t = e.originalEvent;
			!this.options.dragOverBubble && !t.rootEl && this._handleAutoScroll(t);
		},
		drop: function() {
			this.sortable.nativeDraggable ? M(document, "dragover", this._handleAutoScroll) : (M(document, "pointermove", this._handleFallbackAutoScroll), M(document, "touchmove", this._handleFallbackAutoScroll), M(document, "mousemove", this._handleFallbackAutoScroll)), It(), Ft(), xe();
		},
		nulling: function() {
			Mt = Ot = Dt = kt = Nt = At = jt = null, $.length = 0;
		},
		_handleFallbackAutoScroll: function(e) {
			this._handleAutoScroll(e, !0);
		},
		_handleAutoScroll: function(e, t) {
			var n = this, r = (e.touches ? e.touches[0] : e).clientX, i = (e.touches ? e.touches[0] : e).clientY, a = document.elementFromPoint(r, i);
			if (Mt = e, t || this.options.forceAutoScrollFallback || A || k || re) {
				Lt(e, this.options, a, t);
				var o = z(a, !0);
				kt && (!Nt || r !== At || i !== jt) && (Nt && It(), Nt = setInterval(function() {
					var a = z(document.elementFromPoint(r, i), !0);
					a !== o && (o = a, Ft()), Lt(e, n.options, a, t);
				}, 10), At = r, jt = i);
			} else {
				if (!this.options.bubbleScroll || z(a, !0) === I()) {
					Ft();
					return;
				}
				Lt(e, this.options, z(a, !1), !1);
			}
		}
	}, T(e, {
		pluginName: "scroll",
		initializeByDefault: !0
	});
}
function Ft() {
	$.forEach(function(e) {
		clearInterval(e.pid);
	}), $ = [];
}
function It() {
	clearInterval(Nt);
}
var Lt = be(function(e, t, n, r) {
	if (t.scroll) {
		var i = (e.touches ? e.touches[0] : e).clientX, a = (e.touches ? e.touches[0] : e).clientY, o = t.scrollSensitivity, s = t.scrollSpeed, c = I(), l = !1, u;
		Ot !== n && (Ot = n, Ft(), Dt = t.scroll, u = t.scrollFn, Dt === !0 && (Dt = z(n, !0)));
		var d = 0, f = Dt;
		do {
			var p = f, m = L(p), h = m.top, g = m.bottom, _ = m.left, v = m.right, y = m.width, ee = m.height, b = void 0, x = void 0, S = p.scrollWidth, C = p.scrollHeight, w = F(p), T = p.scrollLeft, E = p.scrollTop;
			p === c ? (b = y < S && (w.overflowX === "auto" || w.overflowX === "scroll" || w.overflowX === "visible"), x = ee < C && (w.overflowY === "auto" || w.overflowY === "scroll" || w.overflowY === "visible")) : (b = y < S && (w.overflowX === "auto" || w.overflowX === "scroll"), x = ee < C && (w.overflowY === "auto" || w.overflowY === "scroll"));
			var te = b && (Math.abs(v - i) <= o && T + y < S) - (Math.abs(_ - i) <= o && !!T), D = x && (Math.abs(g - a) <= o && E + ee < C) - (Math.abs(h - a) <= o && !!E);
			if (!$[d]) for (var O = 0; O <= d; O++) $[O] || ($[O] = {});
			($[d].vx != te || $[d].vy != D || $[d].el !== p) && ($[d].el = p, $[d].vx = te, $[d].vy = D, clearInterval($[d].pid), (te != 0 || D != 0) && (l = !0, $[d].pid = setInterval(function() {
				r && this.layer === 0 && Q.active._onTouchMove(Mt);
				var t = $[this.layer].vy ? $[this.layer].vy * s : 0, n = $[this.layer].vx ? $[this.layer].vx * s : 0;
				(typeof u != "function" || u.call(Q.dragged.parentNode[B], n, t, e, Mt, $[this.layer].el) === "continue") && Se($[this.layer].el, n, t);
			}.bind({ layer: d }), 24))), d++;
		} while (t.bubbleScroll && f !== c && (f = z(f, !1)));
		kt = l;
	}
}, 30), Rt = function(e) {
	var t = e.originalEvent, n = e.putSortable, r = e.dragEl, i = e.activeSortable, a = e.dispatchSortableEvent, o = e.hideGhostForTarget, s = e.unhideGhostForTarget;
	if (t) {
		var c = n || i;
		o();
		var l = t.changedTouches && t.changedTouches.length ? t.changedTouches[0] : t, u = document.elementFromPoint(l.clientX, l.clientY);
		s(), c && !c.el.contains(u) && (a("spill"), this.onSpill({
			dragEl: r,
			putSortable: n
		}));
	}
};
function zt() {}
zt.prototype = {
	startIndex: null,
	dragStart: function(e) {
		var t = e.oldDraggableIndex;
		this.startIndex = t;
	},
	onSpill: function(e) {
		var t = e.dragEl, n = e.putSortable;
		this.sortable.captureAnimationState(), n && n.captureAnimationState();
		var r = pe(this.sortable.el, this.startIndex, this.options);
		r ? this.sortable.el.insertBefore(t, r) : this.sortable.el.appendChild(t), this.sortable.animateAll(), n && n.animateAll();
	},
	drop: Rt
}, T(zt, { pluginName: "revertOnSpill" });
function Bt() {}
Bt.prototype = {
	onSpill: function(e) {
		var t = e.dragEl, n = e.putSortable || this.sortable;
		n.captureAnimationState(), t.parentNode && t.parentNode.removeChild(t), n.animateAll();
	},
	drop: Rt
}, T(Bt, { pluginName: "removeOnSpill" }), Q.mount(new Pt()), Q.mount(Bt, zt);
// node_modules/vuedraggable/src/util/htmlHelper.js
function Vt(e) {
	e.parentElement !== null && e.parentElement.removeChild(e);
}
function Ht(e, t, n) {
	let r = n === 0 ? e.children[0] : e.children[n - 1].nextSibling;
	e.insertBefore(t, r);
}
// node_modules/vuedraggable/src/util/console.js
function Ut() {
	return typeof window < "u" ? window.console : global.console;
}
var Wt = Ut();
// node_modules/vuedraggable/src/util/string.js
function Gt(e) {
	let t = Object.create(null);
	return function(n) {
		return t[n] || (t[n] = e(n));
	};
}
var Kt = /-(\w)/g, qt = Gt((e) => e.replace(Kt, (e, t) => t.toUpperCase())), Jt = [
	"Start",
	"Add",
	"Remove",
	"Update",
	"End"
], Yt = [
	"Choose",
	"Unchoose",
	"Sort",
	"Filter",
	"Clone"
], Xt = ["Move"], Zt = [
	Xt,
	Jt,
	Yt
].flatMap((e) => e).map((e) => `on${e}`), Qt = {
	manage: Xt,
	manageAndEmit: Jt,
	emit: Yt
};
function $t(e) {
	return Zt.indexOf(e) !== -1;
}
// node_modules/vuedraggable/src/util/tags.js
var en = /* @__PURE__ */ "a.abbr.address.area.article.aside.audio.b.base.bdi.bdo.blockquote.body.br.button.canvas.caption.cite.code.col.colgroup.data.datalist.dd.del.details.dfn.dialog.div.dl.dt.em.embed.fieldset.figcaption.figure.footer.form.h1.h2.h3.h4.h5.h6.head.header.hgroup.hr.html.i.iframe.img.input.ins.kbd.label.legend.li.link.main.map.mark.math.menu.menuitem.meta.meter.nav.noscript.object.ol.optgroup.option.output.p.param.picture.pre.progress.q.rb.rp.rt.rtc.ruby.s.samp.script.section.select.slot.small.source.span.strong.style.sub.summary.sup.svg.table.tbody.td.template.textarea.tfoot.th.thead.time.title.tr.track.u.ul.var.video.wbr".split(".");
function tn(e) {
	return en.includes(e);
}
function nn(e) {
	return ["transition-group", "TransitionGroup"].includes(e);
}
function rn(e) {
	return [
		"id",
		"class",
		"role",
		"style"
	].includes(e) || e.startsWith("data-") || e.startsWith("aria-") || e.startsWith("on");
}
// node_modules/vuedraggable/src/core/componentBuilderHelper.js
function an(e) {
	return e.reduce((e, [t, n]) => (e[t] = n, e), {});
}
function on({ $attrs: e, componentData: t = {} }) {
	return {
		...an(Object.entries(e).filter(([e, t]) => rn(e))),
		...t
	};
}
function sn({ $attrs: e, callBackBuilder: t }) {
	let n = an(cn(e));
	Object.entries(t).forEach(([e, t]) => {
		Qt[e].forEach((e) => {
			n[`on${e}`] = t(e);
		});
	});
	let r = `[data-draggable]${n.draggable || ""}`;
	return {
		...n,
		draggable: r
	};
}
function cn(e) {
	return Object.entries(e).filter(([e, t]) => !rn(e)).map(([e, t]) => [qt(e), t]).filter(([e, t]) => !$t(e));
}
// node_modules/vuedraggable/src/core/componentStructure.js
var ln = ({ el: e }) => e, un = (e, t) => e.__draggable_context = t, dn = (e) => e.__draggable_context, fn = class {
	constructor({ nodes: { header: e, default: t, footer: n }, root: r, realList: i }) {
		this.defaultNodes = t, this.children = [
			...e,
			...t,
			...n
		], this.externalComponent = r.externalComponent, this.rootTransition = r.transition, this.tag = r.tag, this.realList = i;
	}
	get _isRootComponent() {
		return this.externalComponent || this.rootTransition;
	}
	render(e, t) {
		let { tag: n, children: r, _isRootComponent: i } = this;
		return e(n, t, i ? { default: () => r } : r);
	}
	updated() {
		let { defaultNodes: e, realList: t } = this;
		e.forEach((e, n) => {
			un(ln(e), {
				element: t[n],
				index: n
			});
		});
	}
	getUnderlyingVm(e) {
		return dn(e);
	}
	getVmIndexFromDomIndex(e, t) {
		let { defaultNodes: n } = this, { length: r } = n, i = t.children, a = i.item(e);
		if (a === null) return r;
		let o = dn(a);
		if (o) return o.index;
		if (r === 0) return 0;
		let s = ln(n[0]);
		return e < [...i].findIndex((e) => e === s) ? 0 : r;
	}
};
// node_modules/vuedraggable/src/core/renderHelper.js
function pn(e, t) {
	let n = e[t];
	return n ? n() : [];
}
function mn({ $slots: e, realList: t, getKey: n }) {
	let r = t || [], [i, a] = ["header", "footer"].map((t) => pn(e, t)), { item: o } = e;
	if (!o) throw Error("draggable element must have an item slot");
	let s = r.flatMap((e, t) => o({
		element: e,
		index: t
	}).map((t) => (t.key = n(e), t.props = {
		...t.props || {},
		"data-draggable": !0
	}, t)));
	if (s.length !== r.length) throw Error("Item slot must have only one child");
	return {
		header: i,
		footer: a,
		default: s
	};
}
function hn(t) {
	let n = nn(t), r = !tn(t) && !n;
	return {
		transition: n,
		externalComponent: r,
		tag: r ? m(t) : n ? e : t
	};
}
function gn({ $slots: e, tag: t, realList: n, getKey: r }) {
	return new fn({
		nodes: mn({
			$slots: e,
			realList: n,
			getKey: r
		}),
		root: hn(t),
		realList: n
	});
}
// node_modules/vuedraggable/src/vuedraggable.js
function _n(e, t) {
	u(() => this.$emit(e.toLowerCase(), t));
}
function vn(e) {
	return (t, n) => {
		if (this.realList !== null) return this[`onDrag${e}`](t, n);
	};
}
function yn(e) {
	let t = vn.call(this, e);
	return (n, r) => {
		t.call(this, n, r), _n.call(this, e, n);
	};
}
var bn = null, xn = {
	list: {
		type: Array,
		required: !1,
		default: null
	},
	modelValue: {
		type: Array,
		required: !1,
		default: null
	},
	itemKey: {
		type: [String, Function],
		required: !0
	},
	clone: {
		type: Function,
		default: (e) => e
	},
	tag: {
		type: String,
		default: "div"
	},
	move: {
		type: Function,
		default: null
	},
	componentData: {
		type: Object,
		required: !1,
		default: null
	}
}, Sn = [
	"update:modelValue",
	"change",
	...[...Qt.manageAndEmit, ...Qt.emit].map((e) => e.toLowerCase())
], Cn = c({
	name: "draggable",
	inheritAttrs: !1,
	props: xn,
	emits: Sn,
	data() {
		return { error: !1 };
	},
	render() {
		try {
			this.error = !1;
			let { $slots: e, $attrs: t, tag: n, componentData: r, realList: i, getKey: a } = this, o = gn({
				$slots: e,
				tag: n,
				realList: i,
				getKey: a
			});
			this.componentStructure = o;
			let s = on({
				$attrs: t,
				componentData: r
			});
			return o.render(l, s);
		} catch (e) {
			return this.error = !0, l("pre", { style: { color: "red" } }, e.stack);
		}
	},
	created() {
		this.list !== null && this.modelValue !== null && Wt.error("modelValue and list props are mutually exclusive! Please set one or another.");
	},
	mounted() {
		if (this.error) return;
		let { $attrs: e, $el: t, componentStructure: n } = this;
		n.updated();
		let r = sn({
			$attrs: e,
			callBackBuilder: {
				manageAndEmit: (e) => yn.call(this, e),
				emit: (e) => _n.bind(this, e),
				manage: (e) => vn.call(this, e)
			}
		}), i = t.nodeType === 1 ? t : t.parentElement;
		this._sortable = new Q(i, r), this.targetDomElement = i, i.__draggable_component__ = this;
	},
	updated() {
		this.componentStructure.updated();
	},
	beforeUnmount() {
		this._sortable !== void 0 && this._sortable.destroy();
	},
	computed: {
		realList() {
			let { list: e } = this;
			return e || this.modelValue;
		},
		getKey() {
			let { itemKey: e } = this;
			return typeof e == "function" ? e : (t) => t[e];
		}
	},
	watch: { $attrs: {
		handler(e) {
			let { _sortable: t } = this;
			t && cn(e).forEach(([e, n]) => {
				t.option(e, n);
			});
		},
		deep: !0
	} },
	methods: {
		getUnderlyingVm(e) {
			return this.componentStructure.getUnderlyingVm(e) || null;
		},
		getUnderlyingPotencialDraggableComponent(e) {
			return e.__draggable_component__;
		},
		emitChanges(e) {
			u(() => this.$emit("change", e));
		},
		alterList(e) {
			if (this.list) {
				e(this.list);
				return;
			}
			let t = [...this.modelValue];
			e(t), this.$emit("update:modelValue", t);
		},
		spliceList() {
			this.alterList((e) => e.splice(...arguments));
		},
		updatePosition(e, t) {
			this.alterList((n) => n.splice(t, 0, n.splice(e, 1)[0]));
		},
		getRelatedContextFromMoveEvent({ to: e, related: t }) {
			let n = this.getUnderlyingPotencialDraggableComponent(e);
			if (!n) return { component: n };
			let r = n.realList, i = {
				list: r,
				component: n
			};
			return e !== t && r ? {
				...n.getUnderlyingVm(t) || {},
				...i
			} : i;
		},
		getVmIndexFromDomIndex(e) {
			return this.componentStructure.getVmIndexFromDomIndex(e, this.targetDomElement);
		},
		onDragStart(e) {
			this.context = this.getUnderlyingVm(e.item), e.item._underlying_vm_ = this.clone(this.context.element), bn = e.item;
		},
		onDragAdd(e) {
			let t = e.item._underlying_vm_;
			if (t === void 0) return;
			Vt(e.item);
			let n = this.getVmIndexFromDomIndex(e.newIndex);
			this.spliceList(n, 0, t);
			let r = {
				element: t,
				newIndex: n
			};
			this.emitChanges({ added: r });
		},
		onDragRemove(e) {
			if (Ht(this.$el, e.item, e.oldIndex), e.pullMode === "clone") {
				Vt(e.clone);
				return;
			}
			let { index: t, element: n } = this.context;
			this.spliceList(t, 1);
			let r = {
				element: n,
				oldIndex: t
			};
			this.emitChanges({ removed: r });
		},
		onDragUpdate(e) {
			Vt(e.item), Ht(e.from, e.item, e.oldIndex);
			let t = this.context.index, n = this.getVmIndexFromDomIndex(e.newIndex);
			this.updatePosition(t, n);
			let r = {
				element: this.context.element,
				oldIndex: t,
				newIndex: n
			};
			this.emitChanges({ moved: r });
		},
		computeFutureIndex(e, t) {
			if (!e.element) return 0;
			let n = [...t.to.children].filter((e) => e.style.display !== "none"), r = n.indexOf(t.related), i = e.component.getVmIndexFromDomIndex(r);
			return n.indexOf(bn) !== -1 || !t.willInsertAfter ? i : i + 1;
		},
		onDragMove(e, t) {
			let { move: n, realList: r } = this;
			if (!n || !r) return !0;
			let i = this.getRelatedContextFromMoveEvent(e), a = this.computeFutureIndex(i, e), o = {
				...this.context,
				futureIndex: a
			};
			return n({
				...e,
				relatedContext: i,
				draggedContext: o
			}, t);
		},
		onDragEnd() {
			bn = null;
		}
	}
}), wn = { class: "table-settings" }, Tn = { class: "table-settings-section" }, En = { class: "table-settings-item" }, Dn = { class: "table-settings-item-info" }, On = { class: "table-settings-item-name" }, kn = {
	key: 0,
	class: "table-settings-default"
}, An = { class: "table-settings-actions" }, jn = ["disabled", "onClick"], Mn = ["disabled", "onClick"], Nn = ["onClick"], Pn = ["onClick"], Fn = ["onClick"], In = {
	key: 1,
	class: "table-settings-empty"
}, Ln = ["disabled"], Rn = {
	key: 3,
	class: "table-settings-footer"
}, zn = ["disabled"], Bn = { class: "table-settings-section" }, Vn = { class: "table-settings-item" }, Hn = { class: "table-settings-column" }, Un = ["checked", "onChange"], Wn = { class: "table-settings-actions" }, Gn = ["disabled", "onClick"], Kn = ["disabled", "onClick"], qn = /*#__PURE__*/ b({
	__name: "TableSettings",
	props: {
		filters: {
			type: Object,
			default: () => ({})
		},
		quickFilters: {
			type: Array,
			default: () => []
		},
		defaultQuickFilter: {
			type: [String, Boolean],
			default: !1
		},
		columns: {
			type: Array,
			required: !0
		}
	},
	emits: [
		"update:quickFilters",
		"update:defaultQuickFilter",
		"update:columns",
		"apply-filter",
		"reset-filter",
		"reset-quick-filter",
		"reset-settings"
	],
	setup(e, { emit: c }) {
		let l = e, u = c, m = p(!1), b = p(null), x = p(""), S = t(() => Object.values(l.filters).some((e) => e !== "" && e != null)), C = t(() => l.columns.filter((e) => !e.locked)), w = t({
			get: () => C.value,
			set: (e) => {
				let t = 0, n = l.columns.map((n) => n.locked ? n : e[t++]);
				u("update:columns", n);
			}
		}), T = (e) => {
			u("update:quickFilters", e);
		}, E = t({
			get: () => l.quickFilters,
			set: T
		}), te = () => {
			let e = x.value.trim();
			if (!e) return;
			let t = [...l.quickFilters];
			if (b.value) {
				let n = t.findIndex((e) => e.id === b.value);
				if (n === -1) return;
				t[n] = {
					...t[n],
					title: e,
					values: { ...l.filters }
				};
			} else t.push({
				id: globalThis.crypto?.randomUUID?.() || `${Date.now()}`,
				title: e,
				values: { ...l.filters }
			});
			T(t), O();
		}, D = (e) => {
			b.value = e.id, x.value = e.title, m.value = !0;
		}, O = () => {
			b.value = null, x.value = "", m.value = !1;
		}, k = (e) => {
			T(l.quickFilters.filter((t) => t.id !== e)), l.defaultQuickFilter === e && u("update:defaultQuickFilter", null), b.value === e && O();
		}, A = (e, t, n) => {
			let r = t + n;
			if (r < 0 || r >= e.length) return;
			let i = [...e], [a] = i.splice(t, 1);
			return i.splice(r, 0, a), i;
		}, ne = (e, t) => {
			let n = A(l.quickFilters, e, t);
			n && T(n);
		}, re = (e, t) => {
			let n = [...l.columns], r = [...C.value], i = e + t;
			if (i < 0 || i >= r.length) return;
			let [a] = r.splice(e, 1);
			r.splice(i, 0, a);
			let o = 0, s = n.map((e) => e.locked ? e : r[o++]);
			u("update:columns", s);
		}, ie = (e, t) => {
			let n = l.columns.find((t) => t.key === e);
			n && !n.locked && u("update:columns", l.columns.map((n) => n.key === e ? {
				...n,
				visible: t
			} : n));
		}, ae = (e) => {
			u("update:defaultQuickFilter", l.defaultQuickFilter === e ? null : e);
		}, oe = () => {
			O(), u("reset-filter");
		}, j = () => {
			O(), u("reset-quick-filter");
		}, M = () => {
			O(), u("reset-settings");
		};
		return (t, c) => (f(), i("div", wn, [
			a("section", Tn, [
				c[5] ||= a("div", { class: "table-settings-title" }, " Быстрые фильтры ", -1),
				e.quickFilters.length ? (f(), n(g(Cn), {
					key: 0,
					modelValue: E.value,
					"onUpdate:modelValue": c[0] ||= (e) => E.value = e,
					"item-key": "id",
					tag: "div",
					class: "table-settings-list",
					handle: ".table-settings-drag",
					animation: 150,
					"ghost-class": "table-settings-ghost",
					"chosen-class": "table-settings-chosen"
				}, {
					item: v(({ element: t, index: n }) => [a("div", En, [a("div", Dn, [a("span", On, h(t.title), 1), e.defaultQuickFilter === t.id ? (f(), i("span", kn, " Стартовый ")) : r("", !0)]), a("div", An, [
						c[4] ||= a("span", {
							class: "table-settings-drag",
							title: "Перетащить"
						}, "⠿", -1),
						a("button", {
							type: "button",
							title: "Переместить вверх",
							disabled: n === 0,
							onClick: (e) => ne(n, -1)
						}, "↑ ", 8, jn),
						a("button", {
							type: "button",
							title: "Переместить вниз",
							disabled: n === e.quickFilters.length - 1,
							onClick: (e) => ne(n, 1)
						}, "↓ ", 8, Mn),
						a("button", {
							type: "button",
							title: "Сделать стартовым",
							class: d({ active: e.defaultQuickFilter === t.id }),
							onClick: (e) => ae(t.id)
						}, "★ ", 10, Nn),
						a("button", {
							type: "button",
							title: "Редактировать",
							onClick: (e) => D(t)
						}, "✎ ", 8, Pn),
						a("button", {
							type: "button",
							title: "Удалить",
							onClick: (e) => k(t.id)
						}, "× ", 8, Fn)
					])])]),
					_: 1
				}, 8, ["modelValue"])) : (f(), i("div", In, " Нет сохранённых фильтров ")),
				m.value ? (f(), i("form", {
					key: 2,
					class: "table-settings-form",
					onSubmit: ee(te, ["prevent"])
				}, [
					y(a("input", {
						"onUpdate:modelValue": c[1] ||= (e) => x.value = e,
						type: "text",
						placeholder: "Название фильтра",
						maxlength: "60",
						autofocus: ""
					}, null, 512), [[_, x.value]]),
					a("button", {
						type: "submit",
						disabled: !x.value.trim()
					}, " Сохранить ", 8, Ln),
					a("button", {
						type: "button",
						onClick: O
					}, " Отмена ")
				], 32)) : (f(), i("div", Rn, [a("button", {
					type: "button",
					disabled: !S.value,
					onClick: c[2] ||= (e) => m.value = !0
				}, " + Сохранить текущие фильтры ", 8, zn)])),
				a("button", {
					type: "button",
					class: "table-settings-reset",
					onClick: j
				}, " Сбросить настройки быстрых фильтров ")
			]),
			a("section", Bn, [
				c[7] ||= a("div", { class: "table-settings-title" }, " Колонки ", -1),
				s(g(Cn), {
					modelValue: w.value,
					"onUpdate:modelValue": c[3] ||= (e) => w.value = e,
					"item-key": "key",
					tag: "div",
					class: "table-settings-list",
					handle: ".table-settings-drag",
					animation: 150,
					"ghost-class": "table-settings-ghost",
					"chosen-class": "table-settings-chosen"
				}, {
					item: v(({ element: e, index: t }) => [a("div", Vn, [a("label", Hn, [a("input", {
						type: "checkbox",
						checked: e.visible !== !1,
						onChange: (t) => ie(e.key, t.target.checked)
					}, null, 40, Un), o(" " + h(e.title), 1)]), a("div", Wn, [
						c[6] ||= a("span", {
							class: "table-settings-drag",
							title: "Перетащить"
						}, "⠿", -1),
						a("button", {
							type: "button",
							disabled: t === 0,
							title: "Переместить вверх",
							onClick: (e) => re(t, -1)
						}, "↑ ", 8, Gn),
						a("button", {
							type: "button",
							disabled: t === C.value.length - 1,
							title: "Переместить вниз",
							onClick: (e) => re(t, 1)
						}, "↓ ", 8, Kn)
					])])]),
					_: 1
				}, 8, ["modelValue"]),
				a("button", {
					type: "button",
					class: "table-settings-reset",
					onClick: M
				}, " Сбросить настройки колонок ")
			]),
			a("section", { class: "table-settings-section" }, [a("button", {
				type: "button",
				class: "table-settings-reset",
				onClick: oe
			}, " Сбросить фильтры и сортировку ")])
		]));
	}
}, [["__scopeId", "data-v-0a3a8cba"]]);
export { qn as t };
