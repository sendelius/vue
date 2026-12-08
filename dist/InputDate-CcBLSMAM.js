import { Fragment as e, Teleport as t, Transition as n, computed as r, createBlock as i, createCommentVNode as a, createElementBlock as o, createElementVNode as s, createSlots as c, createTextVNode as l, createVNode as u, defineComponent as d, getCurrentScope as f, guardReactiveProps as p, h as m, inject as h, mergeDefaults as g, mergeProps as _, nextTick as v, normalizeClass as y, normalizeProps as b, normalizeStyle as x, onBeforeUpdate as S, onMounted as C, onScopeDispose as w, onUnmounted as T, openBlock as E, provide as D, reactive as O, readonly as k, ref as A, renderList as j, renderSlot as M, resolveDynamicComponent as N, shallowReadonly as P, shallowRef as F, toDisplayString as I, toRaw as ee, toRef as L, toValue as R, unref as z, useSlots as B, useTemplateRef as V, vShow as te, watch as H, withCtx as U, withDirectives as W, withKeys as G, withModifiers as K } from "vue";
import ne from "./ui/btn/Btn.js";
import { t as re } from "./_plugin-vue_export-helper-Djzt4Yr7.js";
import './InputDate.css';// node_modules/@vueuse/shared/dist/index.js
var q = typeof window < "u" && typeof document < "u";
typeof WorkerGlobalScope < "u" && globalThis instanceof WorkerGlobalScope;
var ie = Object.prototype.toString, J = (e) => ie.call(e) === "[object Object]", ae = () => {}, oe = /* #__PURE__ */ se();
function se() {
	var e, t;
	return q && !!((e = window) != null && (e = e.navigator) != null && e.userAgent) && (/iP(?:ad|hone|od)/.test(window.navigator.userAgent) || ((t = window) == null || (t = t.navigator) == null ? void 0 : t.maxTouchPoints) > 2 && /iPad|Macintosh/.test(window?.navigator.userAgent));
}
function ce(e) {
	return Array.isArray(e) ? e : [e];
}
function le(e, t, n) {
	return H(e, t, {
		...n,
		immediate: !0
	});
}
// node_modules/@vueuse/core/dist/index.js
var ue = q ? window : void 0;
q && window.document, q && window.navigator, q && window.location;
function de(e) {
	let t = R(e);
	return t?.$el ?? t;
}
function fe(...e) {
	let t = (e, t, n, r) => (e.addEventListener(t, n, r), () => e.removeEventListener(t, n, r)), n = r(() => {
		let t = ce(R(e[0])).filter((e) => e != null);
		return t.every((e) => typeof e != "string") ? t : void 0;
	});
	return le(() => [
		n.value?.map((e) => de(e)) ?? [ue].filter((e) => e != null),
		ce(R(n.value ? e[1] : e[0])),
		ce(z(n.value ? e[2] : e[1])),
		R(n.value ? e[3] : e[2])
	], ([e, n, r, i], a, o) => {
		if (!e?.length || !n?.length || !r?.length) return;
		let s = J(i) ? { ...i } : i, c = e.flatMap((e) => n.flatMap((n) => r.map((r) => t(e, n, r, s))));
		o(() => {
			c.forEach((e) => e());
		});
	}, { flush: "post" });
}
var pe = !1;
function me(e, t, n = {}) {
	let { window: r = ue, ignore: i = [], capture: a = !0, detectIframe: o = !1, controls: s = !1 } = n;
	if (!r) return s ? {
		stop: ae,
		cancel: ae,
		trigger: ae
	} : ae;
	if (oe && !pe) {
		pe = !0;
		let e = { passive: !0 };
		Array.from(r.document.body.children).forEach((t) => t.addEventListener("click", ae, e)), r.document.documentElement.addEventListener("click", ae, e);
	}
	let c = !0, l = (e) => R(i).some((t) => {
		if (typeof t == "string") return Array.from(r.document.querySelectorAll(t)).some((t) => t === e.target || e.composedPath().includes(t));
		{
			let n = de(t);
			return n && (e.target === n || e.composedPath().includes(n));
		}
	});
	function u(e) {
		let t = R(e);
		return t && t.$.subTree.shapeFlag === 16;
	}
	function d(e, t) {
		let n = R(e), r = n.$.subTree && n.$.subTree.children;
		return r == null || !Array.isArray(r) ? !1 : r.some((e) => e.el === t.target || t.composedPath().includes(e.el));
	}
	let f = (n) => {
		let r = de(e);
		n.target != null && (!(r instanceof Element) && u(e) && d(e, n) || r && r !== n.target && !n.composedPath().includes(r) && ("detail" in n && n.detail === 0 && (c = !l(n)), c ? t(n) : c = !0));
	}, p = !1, m = [
		fe(r, "click", (e) => {
			p || (p = !0, setTimeout(() => {
				p = !1;
			}, 0), f(e));
		}, {
			passive: !0,
			capture: a
		}),
		fe(r, "pointerdown", (t) => {
			let n = de(e);
			c = !l(t) && !(!n || t.composedPath().includes(n));
		}, { passive: !0 }),
		o && fe(r, "blur", (n) => {
			setTimeout(() => {
				let i = de(e), a = r.document.activeElement;
				for (; a?.shadowRoot;) a = a.shadowRoot.activeElement;
				a?.tagName === "IFRAME" && !i?.contains(r.document.activeElement) && t(n);
			}, 0);
		}, { passive: !0 })
	].filter(Boolean), h = () => m.forEach((e) => e());
	return s ? {
		stop: h,
		cancel: () => {
			c = !1;
		},
		trigger: (e) => {
			c = !0, f(e), c = !1;
		}
	} : h;
}
function he(e, t = {}) {
	let { threshold: n = 50, onSwipe: i, onSwipeEnd: a, onSwipeStart: o, passive: s = !0 } = t, c = O({
		x: 0,
		y: 0
	}), l = O({
		x: 0,
		y: 0
	}), u = r(() => c.x - l.x), d = r(() => c.y - l.y), { max: f, abs: p } = Math, m = r(() => f(p(u.value), p(d.value)) >= n), h = F(!1), g = r(() => m.value ? p(u.value) > p(d.value) ? u.value > 0 ? "left" : "right" : d.value > 0 ? "up" : "down" : "none"), _ = (e) => [e.touches[0].clientX, e.touches[0].clientY], v = (e, t) => {
		c.x = e, c.y = t;
	}, y = (e, t) => {
		l.x = e, l.y = t;
	}, b = {
		passive: s,
		capture: !s
	}, x = [
		fe(e, "touchstart", (e) => {
			if (e.touches.length !== 1) return;
			let [t, n] = _(e);
			v(t, n), y(t, n), o?.(e);
		}, b),
		fe(e, "touchmove", (e) => {
			if (e.touches.length !== 1) return;
			let [t, n] = _(e);
			y(t, n), b.capture && !b.passive && Math.abs(u.value) > Math.abs(d.value) && e.preventDefault(), !h.value && m.value && (h.value = !0), h.value && i?.(e);
		}, b),
		fe(e, ["touchend", "touchcancel"], (e) => {
			h.value && a?.(e, g.value), h.value = !1;
		}, b)
	];
	return {
		isSwiping: h,
		direction: g,
		coordsStart: c,
		coordsEnd: l,
		lengthX: u,
		lengthY: d,
		stop: () => x.forEach((e) => e())
	};
}
/* @__NO_SIDE_EFFECTS__ */
function ge() {
	let e = A([]);
	return e.value.set = (t) => {
		t && e.value.push(t);
	}, S(() => {
		e.value.length = 0;
	}), e;
}
// node_modules/@floating-ui/utils/dist/floating-ui.utils.mjs
var _e = Math.min, ve = Math.max, ye = Math.round, be = Math.floor, xe = (e) => ({
	x: e,
	y: e
}), Se = {
	left: "right",
	right: "left",
	bottom: "top",
	top: "bottom"
};
function Ce(e, t, n) {
	return ve(e, _e(t, n));
}
function we(e, t) {
	return typeof e == "function" ? e(t) : e;
}
function Te(e) {
	return e.split("-")[0];
}
function Ee(e) {
	return e.split("-")[1];
}
function De(e) {
	return e === "x" ? "y" : "x";
}
function Oe(e) {
	return e === "y" ? "height" : "width";
}
function ke(e) {
	let t = e[0];
	return t === "t" || t === "b" ? "y" : "x";
}
function Ae(e) {
	return De(ke(e));
}
function je(e, t, n) {
	n === void 0 && (n = !1);
	let r = Ee(e), i = Ae(e), a = Oe(i), o = i === "x" ? r === (n ? "end" : "start") ? "right" : "left" : r === "start" ? "bottom" : "top";
	return t.reference[a] > t.floating[a] && (o = Be(o)), [o, Be(o)];
}
function Me(e) {
	let t = Be(e);
	return [
		Ne(e),
		t,
		Ne(t)
	];
}
function Ne(e) {
	return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
var Pe = ["left", "right"], Fe = ["right", "left"], Ie = ["top", "bottom"], Le = ["bottom", "top"];
function Re(e, t, n) {
	switch (e) {
		case "top":
		case "bottom": return n ? t ? Fe : Pe : t ? Pe : Fe;
		case "left":
		case "right": return t ? Ie : Le;
		default: return [];
	}
}
function ze(e, t, n, r) {
	let i = Ee(e), a = Re(Te(e), n === "start", r);
	return i && (a = a.map((e) => e + "-" + i), t && (a = a.concat(a.map(Ne)))), a;
}
function Be(e) {
	let t = Te(e);
	return Se[t] + e.slice(t.length);
}
function Ve(e) {
	return {
		top: e.top ?? 0,
		right: e.right ?? 0,
		bottom: e.bottom ?? 0,
		left: e.left ?? 0
	};
}
function He(e) {
	return typeof e == "number" ? {
		top: e,
		right: e,
		bottom: e,
		left: e
	} : Ve(e);
}
function Ue(e) {
	let { x: t, y: n, width: r, height: i } = e;
	return {
		width: r,
		height: i,
		top: n,
		left: t,
		right: t + r,
		bottom: n + i,
		x: t,
		y: n
	};
}
// node_modules/@floating-ui/core/dist/floating-ui.core.mjs
function We(e, t, n) {
	let { reference: r, floating: i } = e, a = ke(t), o = Ae(t), s = Oe(o), c = Te(t), l = a === "y", u = r.x + r.width / 2 - i.width / 2, d = r.y + r.height / 2 - i.height / 2, f = r[s] / 2 - i[s] / 2, p;
	switch (c) {
		case "top":
			p = {
				x: u,
				y: r.y - i.height
			};
			break;
		case "bottom":
			p = {
				x: u,
				y: r.y + r.height
			};
			break;
		case "right":
			p = {
				x: r.x + r.width,
				y: d
			};
			break;
		case "left":
			p = {
				x: r.x - i.width,
				y: d
			};
			break;
		default: p = {
			x: r.x,
			y: r.y
		};
	}
	let m = Ee(t);
	return m && (p[o] += f * (m === "end" ? 1 : -1) * (n && l ? -1 : 1)), p;
}
async function Ge(e, t) {
	t === void 0 && (t = {});
	let { x: n, y: r, platform: i, rects: a, elements: o, strategy: s } = e, { boundary: c = "clippingAncestors", rootBoundary: l = "viewport", elementContext: u = "floating", altBoundary: d = !1, padding: f = 0 } = we(t, e), p = He(f), m = o[d ? u === "floating" ? "reference" : "floating" : u], h = Ue(await i.getClippingRect({
		element: await (i.isElement == null ? void 0 : i.isElement(m)) ?? !0 ? m : m.contextElement || await (i.getDocumentElement == null ? void 0 : i.getDocumentElement(o.floating)),
		boundary: c,
		rootBoundary: l,
		strategy: s
	})), g = u === "floating" ? {
		x: n,
		y: r,
		width: a.floating.width,
		height: a.floating.height
	} : a.reference, _ = await (i.getOffsetParent == null ? void 0 : i.getOffsetParent(o.floating)), v = await (i.isElement == null ? void 0 : i.isElement(_)) && await (i.getScale == null ? void 0 : i.getScale(_)) || {
		x: 1,
		y: 1
	}, y = Ue(i.convertOffsetParentRelativeRectToViewportRelativeRect ? await i.convertOffsetParentRelativeRectToViewportRelativeRect({
		elements: o,
		rect: g,
		offsetParent: _,
		strategy: s
	}) : g);
	return {
		top: (h.top - y.top + p.top) / v.y,
		bottom: (y.bottom - h.bottom + p.bottom) / v.y,
		left: (h.left - y.left + p.left) / v.x,
		right: (y.right - h.right + p.right) / v.x
	};
}
var Ke = 50, qe = async (e, t, n) => {
	let { placement: r = "bottom", strategy: i = "absolute", middleware: a = [], platform: o } = n, s = o.detectOverflow ? o : {
		...o,
		detectOverflow: Ge
	}, c = await (o.isRTL == null ? void 0 : o.isRTL(t)), l = await o.getElementRects({
		reference: e,
		floating: t,
		strategy: i
	}), { x: u, y: d } = We(l, r, c), f = r, p = 0, m = {};
	for (let n = 0; n < a.length; n++) {
		let h = a[n];
		if (!h) continue;
		let { name: g, fn: _ } = h, { x: v, y, data: b, reset: x } = await _({
			x: u,
			y: d,
			initialPlacement: r,
			placement: f,
			strategy: i,
			middlewareData: m,
			rects: l,
			platform: s,
			elements: {
				reference: e,
				floating: t
			}
		});
		u = v ?? u, d = y ?? d, m[g] = {
			...m[g],
			...b
		}, x && p < Ke && (p++, typeof x == "object" && (x.placement && (f = x.placement), x.rects && (l = x.rects === !0 ? await o.getElementRects({
			reference: e,
			floating: t,
			strategy: i
		}) : x.rects), {x: u, y: d} = We(l, f, c)), n = -1);
	}
	return {
		x: u,
		y: d,
		placement: f,
		strategy: i,
		middlewareData: m
	};
}, Je = (e) => ({
	name: "arrow",
	options: e,
	async fn(t) {
		let { x: n, y: r, placement: i, rects: a, platform: o, elements: s, middlewareData: c } = t, { element: l, padding: u = 0 } = we(e, t) || {};
		if (l == null) return {};
		let d = He(u), f = {
			x: n,
			y: r
		}, p = Ae(i), m = Oe(p), h = await o.getDimensions(l), g = p === "y", _ = g ? "top" : "left", v = g ? "bottom" : "right", y = g ? "clientHeight" : "clientWidth", b = a.reference[m] + a.reference[p] - f[p] - a.floating[m], x = f[p] - a.reference[p], S = await (o.getOffsetParent == null ? void 0 : o.getOffsetParent(l)), C = S ? S[y] : 0;
		C && await (o.isElement == null ? void 0 : o.isElement(S)) || (C = s.floating[y] || a.floating[m]);
		let w = b / 2 - x / 2, T = C / 2 - h[m] / 2 - 1, E = _e(d[_], T), D = _e(d[v], T), O = C - h[m] - D, k = C / 2 - h[m] / 2 + w, A = Ce(E, k, O), j = !c.arrow && Ee(i) != null && k !== A && a.reference[m] / 2 - (k < E ? E : D) - h[m] / 2 < 0, M = j ? k < E ? k - E : k - O : 0;
		return {
			[p]: f[p] + M,
			data: {
				[p]: A,
				centerOffset: k - A - M,
				...j && { alignmentOffset: M }
			},
			reset: j
		};
	}
}), Ye = function(e) {
	return e === void 0 && (e = {}), {
		name: "flip",
		options: e,
		async fn(t) {
			var n;
			let { placement: r, middlewareData: i, rects: a, initialPlacement: o, platform: s, elements: c } = t, { mainAxis: l = !0, crossAxis: u = !0, fallbackPlacements: d, fallbackStrategy: f = "bestFit", fallbackAxisSideDirection: p = "none", flipAlignment: m = !0, ...h } = we(e, t);
			if ((n = i.arrow) != null && n.alignmentOffset) return {};
			let g = Te(r), _ = ke(o), v = Te(o) === o, y = await (s.isRTL == null ? void 0 : s.isRTL(c.floating)), b = d || (v || !m ? [Be(o)] : Me(o)), x = p !== "none";
			!d && x && b.push(...ze(o, m, p, y));
			let S = [o, ...b], C = await s.detectOverflow(t, h), w = [], T = i.flip?.overflows || [];
			if (l && w.push(C[g]), u) {
				let e = je(r, a, y);
				w.push(C[e[0]], C[e[1]]);
			}
			if (T = [...T, {
				placement: r,
				overflows: w
			}], !w.every((e) => e <= 0)) {
				let e = (i.flip?.index || 0) + 1, t = S[e];
				if (t && (u !== "alignment" || _ === ke(t) || T.every((e) => ke(e.placement) !== _ || e.overflows[0] > 0))) return {
					data: {
						index: e,
						overflows: T
					},
					reset: { placement: t }
				};
				let n = T.filter((e) => e.overflows[0] <= 0).sort((e, t) => e.overflows[1] - t.overflows[1])[0]?.placement;
				if (!n) switch (f) {
					case "bestFit": {
						let e = T.filter((e) => {
							if (x) {
								let t = ke(e.placement);
								return t === _ || t === "y";
							}
							return !0;
						}).map((e) => [e.placement, e.overflows.filter((e) => e > 0).reduce((e, t) => e + t, 0)]).sort((e, t) => e[1] - t[1])[0]?.[0];
						e && (n = e);
						break;
					}
					case "initialPlacement": n = o;
				}
				if (r !== n) return { reset: { placement: n } };
			}
			return {};
		}
	};
}, Xe = /*#__PURE__*/ new Set(["left", "top"]);
async function Ze(e, t) {
	let { placement: n, platform: r, elements: i } = e, a = await (r.isRTL == null ? void 0 : r.isRTL(i.floating)), o = Te(n), s = Ee(n), c = ke(n) === "y", l = Xe.has(o) ? -1 : 1, u = a && c ? -1 : 1, d = we(t, e), { mainAxis: f, crossAxis: p, alignmentAxis: m } = typeof d == "number" ? {
		mainAxis: d,
		crossAxis: 0,
		alignmentAxis: null
	} : {
		mainAxis: d.mainAxis || 0,
		crossAxis: d.crossAxis || 0,
		alignmentAxis: d.alignmentAxis
	};
	return s && typeof m == "number" && (p = s === "end" ? m * -1 : m), c ? {
		x: p * u,
		y: f * l
	} : {
		x: f * l,
		y: p * u
	};
}
var Qe = function(e) {
	return e === void 0 && (e = 0), {
		name: "offset",
		options: e,
		async fn(t) {
			var n;
			let { x: r, y: i, placement: a, middlewareData: o } = t, s = await Ze(t, e);
			return a === o.offset?.placement && (n = o.arrow) != null && n.alignmentOffset ? {} : {
				x: r + s.x,
				y: i + s.y,
				data: {
					...s,
					placement: a
				}
			};
		}
	};
}, $e = function(e) {
	return e === void 0 && (e = {}), {
		name: "shift",
		options: e,
		async fn(t) {
			let { x: n, y: r, placement: i, platform: a } = t, { mainAxis: o = !0, crossAxis: s = !1, limiter: c = { fn: (e) => {
				let { x: t, y: n } = e;
				return {
					x: t,
					y: n
				};
			} }, ...l } = we(e, t), u = {
				x: n,
				y: r
			}, d = await a.detectOverflow(t, l), f = ke(i), p = De(f), m = u[p], h = u[f], g = (e, t) => Ce(t + d[e === "y" ? "top" : "left"], t, t - d[e === "y" ? "bottom" : "right"]);
			o && (m = g(p, m)), s && (h = g(f, h));
			let _ = c.fn({
				...t,
				[p]: m,
				[f]: h
			});
			return {
				..._,
				data: {
					x: _.x - n,
					y: _.y - r,
					enabled: {
						[p]: o,
						[f]: s
					}
				}
			};
		}
	};
};
// node_modules/@floating-ui/utils/dist/floating-ui.utils.dom.mjs
function et() {
	return typeof window < "u";
}
function tt(e) {
	return it(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function nt(e) {
	var t;
	return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function rt(e) {
	return ((it(e) ? e.ownerDocument : e.document) || window.document)?.documentElement;
}
function it(e) {
	return et() ? e instanceof Node || e instanceof nt(e).Node : !1;
}
function at(e) {
	return et() ? e instanceof Element || e instanceof nt(e).Element : !1;
}
function ot(e) {
	return et() ? e instanceof HTMLElement || e instanceof nt(e).HTMLElement : !1;
}
function st(e) {
	return !et() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof nt(e).ShadowRoot;
}
function ct(e) {
	let { overflow: t, overflowX: n, overflowY: r, display: i } = yt(e);
	return /auto|scroll|overlay|hidden|clip/.test(t + r + n) && i !== "inline" && i !== "contents";
}
function lt(e) {
	return /^(table|td|th)$/.test(tt(e));
}
function ut(e) {
	try {
		if (e.matches(":popover-open")) return !0;
	} catch {}
	try {
		return e.matches(":modal");
	} catch {
		return !1;
	}
}
var dt = /transform|translate|scale|rotate|perspective|filter/, ft = /paint|layout|strict|content/, pt = (e) => !!e && e !== "none", mt;
function ht(e) {
	let t = at(e) ? yt(e) : e;
	return pt(t.transform) || pt(t.translate) || pt(t.scale) || pt(t.rotate) || pt(t.perspective) || !_t() && (pt(t.backdropFilter) || pt(t.filter)) || dt.test(t.willChange || "") || ft.test(t.contain || "");
}
function gt(e) {
	let t = xt(e);
	for (; ot(t) && !vt(t);) {
		if (ht(t)) return t;
		if (ut(t)) return null;
		t = xt(t);
	}
	return null;
}
function _t() {
	return mt ??= typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none"), mt;
}
function vt(e) {
	return /^(html|body|#document)$/.test(tt(e));
}
function yt(e) {
	return nt(e).getComputedStyle(e);
}
function bt(e) {
	return at(e) ? {
		scrollLeft: e.scrollLeft,
		scrollTop: e.scrollTop
	} : {
		scrollLeft: e.scrollX,
		scrollTop: e.scrollY
	};
}
function xt(e) {
	if (tt(e) === "html") return e;
	let t = e.assignedSlot || e.parentNode || st(e) && e.host || rt(e);
	return st(t) ? t.host : t;
}
function St(e) {
	let t = xt(e);
	return vt(t) ? (e.ownerDocument || e).body : ot(t) && ct(t) ? t : St(t);
}
function Ct(e, t, n) {
	t === void 0 && (t = []), n === void 0 && (n = !0);
	let r = St(e), i = r === e.ownerDocument?.body, a = nt(r);
	if (i) {
		let e = wt(a);
		return t.concat(a, a.visualViewport || [], ct(r) ? r : [], e && n ? Ct(e) : []);
	}
	return t.concat(r, Ct(r, [], n));
}
function wt(e) {
	return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
// node_modules/@floating-ui/dom/dist/floating-ui.dom.mjs
function Tt(e) {
	let t = yt(e), n = parseFloat(t.width) || 0, r = parseFloat(t.height) || 0, i = ot(e), a = i ? e.offsetWidth : n, o = i ? e.offsetHeight : r, s = ye(n) !== a || ye(r) !== o;
	return s && (n = a, r = o), {
		width: n,
		height: r,
		$: s
	};
}
function Et(e) {
	return at(e) ? e : e.contextElement;
}
function Dt(e) {
	let t = Et(e);
	if (!ot(t)) return xe(1);
	let n = t.getBoundingClientRect(), { width: r, height: i, $: a } = Tt(t), o = (a ? ye(n.width) : n.width) / r, s = (a ? ye(n.height) : n.height) / i;
	return o && Number.isFinite(o) || (o = 1), s && Number.isFinite(s) || (s = 1), {
		x: o,
		y: s
	};
}
var Ot = /*#__PURE__*/ xe(0);
function kt(e) {
	let t = nt(e);
	return !_t() || !t.visualViewport ? Ot : {
		x: t.visualViewport.offsetLeft,
		y: t.visualViewport.offsetTop
	};
}
function At(e, t, n) {
	return t === void 0 && (t = !1), !!n && t && n === nt(e);
}
function jt(e, t, n, r) {
	t === void 0 && (t = !1), n === void 0 && (n = !1);
	let i = e.getBoundingClientRect(), a = Et(e), o = xe(1);
	t && (r ? at(r) && (o = Dt(r)) : o = Dt(e));
	let s = At(a, n, r) ? kt(a) : xe(0), c = (i.left + s.x) / o.x, l = (i.top + s.y) / o.y, u = i.width / o.x, d = i.height / o.y;
	if (a && r) {
		let e = nt(a), t = at(r) ? nt(r) : r, n = e, i = wt(n);
		for (; i && t !== n;) {
			let e = Dt(i), t = i.getBoundingClientRect(), r = yt(i), a = t.left + (i.clientLeft + parseFloat(r.paddingLeft)) * e.x, o = t.top + (i.clientTop + parseFloat(r.paddingTop)) * e.y;
			c *= e.x, l *= e.y, u *= e.x, d *= e.y, c += a, l += o, n = nt(i), i = wt(n);
		}
	}
	return Ue({
		width: u,
		height: d,
		x: c,
		y: l
	});
}
function Mt(e, t) {
	let n = bt(e).scrollLeft;
	return t ? t.left + n : jt(rt(e)).left + n;
}
function Nt(e, t) {
	let n = e.getBoundingClientRect();
	return {
		x: n.left + t.scrollLeft - Mt(e, n),
		y: n.top + t.scrollTop
	};
}
function Pt(e) {
	let { elements: t, rect: n, offsetParent: r, strategy: i } = e, a = i === "fixed", o = rt(r), s = t ? ut(t.floating) : !1;
	if (r === o || s && a) return n;
	let c = {
		scrollLeft: 0,
		scrollTop: 0
	}, l = xe(1), u = xe(0), d = ot(r);
	if ((d || !a) && ((tt(r) !== "body" || ct(o)) && (c = bt(r)), d)) {
		let e = jt(r);
		l = Dt(r), u.x = e.x + r.clientLeft, u.y = e.y + r.clientTop;
	}
	let f = o && !d && !a ? Nt(o, c) : xe(0);
	return {
		width: n.width * l.x,
		height: n.height * l.y,
		x: n.x * l.x - c.scrollLeft * l.x + u.x + f.x,
		y: n.y * l.y - c.scrollTop * l.y + u.y + f.y
	};
}
function Ft(e) {
	return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function It(e) {
	let t = bt(e), n = e.ownerDocument.body, r = ve(e.scrollWidth, e.clientWidth, n.scrollWidth, n.clientWidth), i = ve(e.scrollHeight, e.clientHeight, n.scrollHeight, n.clientHeight), a = -t.scrollLeft + Mt(e), o = -t.scrollTop;
	return yt(n).direction === "rtl" && (a += ve(e.clientWidth, n.clientWidth) - r), {
		width: r,
		height: i,
		x: a,
		y: o
	};
}
var Lt = 25;
function Rt(e, t, n) {
	n === void 0 && (n = "viewport");
	let r = n === "layoutViewport", i = nt(e), a = rt(e), o = i.visualViewport, s = a.clientWidth, c = a.clientHeight, l = 0, u = 0;
	if (o) {
		let e = !_t() || t === "fixed";
		r ? e || (l = -o.offsetLeft, u = -o.offsetTop) : (s = o.width, c = o.height, e && (l = o.offsetLeft, u = o.offsetTop));
	}
	if (Mt(a) <= 0) {
		let e = a.ownerDocument, t = e.body, n = getComputedStyle(t), r = e.compatMode === "CSS1Compat" && parseFloat(n.marginLeft) + parseFloat(n.marginRight) || 0, i = Math.abs(a.clientWidth - t.clientWidth - r), o = getComputedStyle(a).scrollbarGutter === "stable both-edges" ? i / 2 : i;
		o <= Lt && (s -= o);
	}
	return {
		width: s,
		height: c,
		x: l,
		y: u
	};
}
function zt(e, t) {
	let n = jt(e, !0, t === "fixed"), r = n.top + e.clientTop, i = n.left + e.clientLeft, a = Dt(e);
	return {
		width: e.clientWidth * a.x,
		height: e.clientHeight * a.y,
		x: i * a.x,
		y: r * a.y
	};
}
function Bt(e, t, n) {
	let r;
	if (t === "viewport" || t === "layoutViewport") r = Rt(e, n, t);
	else if (t === "document") r = It(rt(e));
	else if (at(t)) r = zt(t, n);
	else {
		let n = kt(e);
		r = {
			x: t.x - n.x,
			y: t.y - n.y,
			width: t.width,
			height: t.height
		};
	}
	return Ue(r);
}
function Vt(e, t) {
	let n = t.get(e);
	if (n) return n;
	let r = Ct(e, [], !1).filter((e) => at(e) && tt(e) !== "body"), i = null, a = yt(e).position === "fixed", o = a ? xt(e) : e;
	for (; at(o) && !vt(o);) {
		let e = yt(o), t = ht(o), n = i ? i.position : a ? "fixed" : "";
		!t && (n === "fixed" || n === "absolute" && e.position === "static") ? r = r.filter((e) => e !== o) : i = e, o = xt(o);
	}
	return t.set(e, r), r;
}
function Ht(e) {
	let { element: t, boundary: n, rootBoundary: r, strategy: i } = e, a = [...n === "clippingAncestors" ? ut(t) ? [] : Vt(t, this._c) : [].concat(n), r], o = Bt(t, a[0], i), s = o.top, c = o.right, l = o.bottom, u = o.left;
	for (let e = 1; e < a.length; e++) {
		let n = Bt(t, a[e], i);
		s = ve(n.top, s), c = _e(n.right, c), l = _e(n.bottom, l), u = ve(n.left, u);
	}
	return {
		width: c - u,
		height: l - s,
		x: u,
		y: s
	};
}
function Ut(e) {
	let { width: t, height: n } = Tt(e);
	return {
		width: t,
		height: n
	};
}
function Wt(e, t, n) {
	let r = ot(t), i = rt(t), a = n === "fixed", o = jt(e, !0, a, t), s = {
		scrollLeft: 0,
		scrollTop: 0
	}, c = xe(0);
	if ((r || !a) && ((tt(t) !== "body" || ct(i)) && (s = bt(t)), r)) {
		let e = jt(t, !0, a, t);
		c.x = e.x + t.clientLeft, c.y = e.y + t.clientTop;
	}
	!r && i && (c.x = Mt(i));
	let l = i && !r && !a ? Nt(i, s) : xe(0);
	return {
		x: o.left + s.scrollLeft - c.x - l.x,
		y: o.top + s.scrollTop - c.y - l.y,
		width: o.width,
		height: o.height
	};
}
function Gt(e) {
	return yt(e).position === "static";
}
function Kt(e, t) {
	if (!ot(e) || yt(e).position === "fixed") return null;
	if (t) return t(e);
	let n = e.offsetParent;
	return rt(e) === n && (n = n.ownerDocument.body), n;
}
function qt(e, t) {
	let n = nt(e);
	if (ut(e)) return n;
	if (!ot(e)) {
		let t = xt(e);
		for (; t && !vt(t);) {
			if (at(t) && !Gt(t)) return t;
			t = xt(t);
		}
		return n;
	}
	let r = Kt(e, t);
	for (; r && lt(r) && Gt(r);) r = Kt(r, t);
	return r && vt(r) && Gt(r) && !ht(r) ? n : r || gt(e) || n;
}
var Jt = async function(e) {
	let t = this.getOffsetParent || qt, n = await (0, this.getDimensions)(e.floating);
	return {
		reference: Wt(e.reference, await t(e.floating), e.strategy),
		floating: {
			x: 0,
			y: 0,
			width: n.width,
			height: n.height
		}
	};
};
function Yt(e) {
	return yt(e).direction === "rtl";
}
var Xt = {
	convertOffsetParentRelativeRectToViewportRelativeRect: Pt,
	getDocumentElement: rt,
	getClippingRect: Ht,
	getOffsetParent: qt,
	getElementRects: Jt,
	getClientRects: Ft,
	getDimensions: Ut,
	getScale: Dt,
	isElement: at,
	isRTL: Yt
};
function Zt(e, t) {
	return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function Qt(e, t, n) {
	let r = null, i, a = rt(e);
	function o() {
		var e;
		clearTimeout(i), (e = r) == null || e.disconnect(), r = null;
	}
	function s(n, c) {
		n === void 0 && (n = !1), c === void 0 && (c = 1), o();
		let l = e.getBoundingClientRect(), { left: u, top: d, width: f, height: p } = l;
		if (n || t(), !f || !p) return;
		let m = be(d), h = be(a.clientWidth - (u + f)), g = be(a.clientHeight - (d + p)), _ = be(u), v = {
			rootMargin: -m + "px " + -h + "px " + -g + "px " + -_ + "px",
			threshold: ve(0, _e(1, c)) || 1
		}, y = !0;
		function b(t) {
			let n = t[0].intersectionRatio;
			if (!Zt(l, e.getBoundingClientRect())) return s();
			if (n !== c) {
				if (!y) return s();
				n ? s(!1, n) : i = setTimeout(() => {
					s(!1, 1e-7);
				}, 1e3);
			}
			y = !1;
		}
		try {
			r = new IntersectionObserver(b, {
				...v,
				root: a.ownerDocument
			});
		} catch {
			r = new IntersectionObserver(b, v);
		}
		r.observe(e);
	}
	let c = nt(e), l = () => s(n);
	return c.addEventListener("resize", l), s(!0), () => {
		c.removeEventListener("resize", l), o();
	};
}
function $t(e, t, n, r) {
	r === void 0 && (r = {});
	let { ancestorScroll: i = !0, ancestorResize: a = !0, elementResize: o = typeof ResizeObserver == "function", layoutShift: s = typeof IntersectionObserver == "function", animationFrame: c = !1 } = r, l = Et(e), u = i || a ? [...l ? Ct(l) : [], ...t ? Ct(t) : []] : [];
	u.forEach((e) => {
		i && e.addEventListener("scroll", n), a && e.addEventListener("resize", n);
	});
	let d = l && s ? Qt(l, n, a) : null, f = -1, p = null;
	o && (p = new ResizeObserver((e) => {
		let [r] = e;
		r && r.target === l && p && t && (p.unobserve(t), cancelAnimationFrame(f), f = requestAnimationFrame(() => {
			var e;
			(e = p) == null || e.observe(t);
		})), n();
	}), l && !c && p.observe(l), t && p.observe(t));
	let m, h = c ? jt(e) : null;
	c && g();
	function g() {
		let t = jt(e);
		h && !Zt(h, t) && n(), h = t, m = requestAnimationFrame(g);
	}
	return n(), () => {
		var e;
		u.forEach((e) => {
			i && e.removeEventListener("scroll", n), a && e.removeEventListener("resize", n);
		}), d?.(), (e = p) == null || e.disconnect(), p = null, c && cancelAnimationFrame(m);
	};
}
var en = Qe, tn = $e, nn = Ye, rn = Je, an = (e, t, n) => {
	let r = /* @__PURE__ */ new Map(), i = n ?? {}, a = {
		...Xt,
		...i.platform,
		_c: r
	};
	return qe(e, t, {
		...i,
		platform: a
	});
};
// node_modules/@floating-ui/vue/dist/floating-ui.vue.mjs
function on(e) {
	return typeof e == "object" && !!e && "$el" in e;
}
function sn(e) {
	if (on(e)) {
		let t = e.$el;
		return it(t) && tt(t) === "#comment" ? null : t;
	}
	return e;
}
function cn(e) {
	return {
		name: "arrow",
		options: e,
		fn(t) {
			let n = sn(R(e.element));
			return n == null ? {} : rn({
				element: n,
				padding: e.padding
			}).fn(t);
		}
	};
}
function ln(e) {
	return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function un(e, t) {
	let n = ln(e);
	return Math.round(t * n) / n;
}
function dn(e, t, n) {
	n === void 0 && (n = {});
	let i = n.whileElementsMounted, a = r(() => R(n.open) ?? !0), o = r(() => R(n.middleware)), s = r(() => R(n.placement) ?? "bottom"), c = r(() => R(n.strategy) ?? "absolute"), l = r(() => R(n.transform) ?? !0), u = r(() => sn(e.value)), d = r(() => sn(t.value)), p = A(0), m = A(0), h = A(c.value), g = A(s.value), _ = F({}), v = A(!1), y = r(() => {
		let e = {
			position: h.value,
			left: "0",
			top: "0"
		};
		if (!d.value) return e;
		let t = un(d.value, p.value), n = un(d.value, m.value);
		return l.value ? {
			...e,
			transform: "translate(" + t + "px, " + n + "px)",
			...ln(d.value) >= 1.5 && { willChange: "transform" }
		} : {
			position: h.value,
			left: t + "px",
			top: n + "px"
		};
	}), b;
	function x() {
		if (u.value == null || d.value == null) return;
		let e = a.value;
		an(u.value, d.value, {
			middleware: o.value,
			placement: s.value,
			strategy: c.value
		}).then((t) => {
			p.value = t.x, m.value = t.y, h.value = t.strategy, g.value = t.placement, _.value = t.middlewareData, v.value = e !== !1;
		});
	}
	function S() {
		typeof b == "function" && (b(), b = void 0);
	}
	function C() {
		S(), i === void 0 ? x() : u.value != null && d.value != null && (b = i(u.value, d.value, x));
	}
	function T() {
		a.value || (v.value = !1);
	}
	return H([
		o,
		s,
		c,
		a
	], x, { flush: "sync" }), H([u, d], C, { flush: "sync" }), H(a, T, { flush: "sync" }), f() && w(S), {
		x: P(p),
		y: P(m),
		strategy: P(h),
		placement: P(g),
		middlewareData: P(_),
		isPositioned: P(v),
		floatingStyles: y,
		update: x
	};
}
var fn = 6048e5, pn = 864e5, mn = 6e4, hn = 36e5, gn = 1e3, _n = Symbol.for("constructDateFrom");
// node_modules/date-fns/constructFrom.js
function vn(e, t) {
	return typeof e == "function" ? e(t) : e && typeof e == "object" && _n in e ? e[_n](t) : e instanceof Date ? new e.constructor(t) : new Date(t);
}
// node_modules/date-fns/toDate.js
function Y(e, t) {
	return vn(t || e, e);
}
// node_modules/date-fns/addDays.js
function yn(e, t, n) {
	let r = Y(e, n?.in);
	return isNaN(t) ? vn(n?.in || e, NaN) : (t && r.setDate(r.getDate() + t), r);
}
// node_modules/date-fns/addMonths.js
function bn(e, t, n) {
	let r = Y(e, n?.in);
	if (isNaN(t)) return vn(n?.in || e, NaN);
	if (!t) return r;
	let i = r.getDate(), a = vn(n?.in || e, r.getTime());
	return a.setMonth(r.getMonth() + t + 1, 0), i >= a.getDate() ? a : (r.setFullYear(a.getFullYear(), a.getMonth(), i), r);
}
// node_modules/date-fns/add.js
function xn(e, t, n) {
	let { years: r = 0, months: i = 0, weeks: a = 0, days: o = 0, hours: s = 0, minutes: c = 0, seconds: l = 0 } = t, u = Y(e, n?.in), d = i || r ? bn(u, i + r * 12) : u, f = o || a ? yn(d, o + a * 7) : d, p = (l + (c + s * 60) * 60) * 1e3;
	return vn(n?.in || e, +f + p);
}
// node_modules/date-fns/_lib/defaultOptions.js
var Sn = {};
function Cn() {
	return Sn;
}
// node_modules/date-fns/startOfWeek.js
function wn(e, t) {
	let n = Cn(), r = t?.weekStartsOn ?? t?.locale?.options?.weekStartsOn ?? n.weekStartsOn ?? n.locale?.options?.weekStartsOn ?? 0, i = Y(e, t?.in), a = i.getDay(), o = (a < r ? 7 : 0) + a - r;
	return i.setDate(i.getDate() - o), i.setHours(0, 0, 0, 0), i;
}
// node_modules/date-fns/startOfISOWeek.js
function Tn(e, t) {
	return wn(e, {
		...t,
		weekStartsOn: 1
	});
}
// node_modules/date-fns/getISOWeekYear.js
function En(e, t) {
	let n = Y(e, t?.in), r = n.getFullYear(), i = vn(n, 0);
	i.setFullYear(r + 1, 0, 4), i.setHours(0, 0, 0, 0);
	let a = Tn(i), o = vn(n, 0);
	o.setFullYear(r, 0, 4), o.setHours(0, 0, 0, 0);
	let s = Tn(o);
	return n.getTime() >= a.getTime() ? r + 1 : n.getTime() >= s.getTime() ? r : r - 1;
}
// node_modules/date-fns/_lib/getTimezoneOffsetInMilliseconds.js
function Dn(e) {
	let t = Y(e), n = new Date(Date.UTC(t.getFullYear(), t.getMonth(), t.getDate(), t.getHours(), t.getMinutes(), t.getSeconds(), t.getMilliseconds()));
	return n.setUTCFullYear(t.getFullYear()), +e - n;
}
// node_modules/date-fns/_lib/normalizeDates.js
function On(e, ...t) {
	let n = vn.bind(null, e || t.find((e) => typeof e == "object"));
	return t.map(n);
}
// node_modules/date-fns/startOfDay.js
function kn(e, t) {
	let n = Y(e, t?.in);
	return n.setHours(0, 0, 0, 0), n;
}
// node_modules/date-fns/differenceInCalendarDays.js
function An(e, t, n) {
	let [r, i] = On(n?.in, e, t), a = kn(r), o = kn(i), s = +a - Dn(a), c = +o - Dn(o);
	return Math.round((s - c) / pn);
}
// node_modules/date-fns/startOfISOWeekYear.js
function jn(e, t) {
	let n = En(e, t), r = vn(t?.in || e, 0);
	return r.setFullYear(n, 0, 4), r.setHours(0, 0, 0, 0), Tn(r);
}
// node_modules/date-fns/addQuarters.js
function Mn(e, t, n) {
	return bn(e, t * 3, n);
}
// node_modules/date-fns/addYears.js
function Nn(e, t, n) {
	return bn(e, t * 12, n);
}
// node_modules/date-fns/compareAsc.js
function Pn(e, t) {
	let n = +Y(e) - Y(t);
	return n < 0 ? -1 : n > 0 ? 1 : n;
}
// node_modules/date-fns/isSameDay.js
function Fn(e, t, n) {
	let [r, i] = On(n?.in, e, t);
	return +kn(r) == +kn(i);
}
// node_modules/date-fns/isDate.js
function In(e) {
	return e instanceof Date || typeof e == "object" && Object.prototype.toString.call(e) === "[object Date]";
}
// node_modules/date-fns/isValid.js
function Ln(e) {
	return !(!In(e) && typeof e != "number" || isNaN(+Y(e)));
}
// node_modules/date-fns/differenceInCalendarMonths.js
function Rn(e, t, n) {
	let [r, i] = On(n?.in, e, t), a = r.getFullYear() - i.getFullYear(), o = r.getMonth() - i.getMonth();
	return a * 12 + o;
}
// node_modules/date-fns/getQuarter.js
function zn(e, t) {
	let n = Y(e, t?.in);
	return Math.trunc(n.getMonth() / 3) + 1;
}
// node_modules/date-fns/differenceInCalendarYears.js
function Bn(e, t, n) {
	let [r, i] = On(n?.in, e, t);
	return r.getFullYear() - i.getFullYear();
}
// node_modules/date-fns/_lib/getRoundingMethod.js
function Vn(e) {
	return (t) => {
		let n = (e ? Math[e] : Math.trunc)(t);
		return n === 0 ? 0 : n;
	};
}
// node_modules/date-fns/endOfDay.js
function Hn(e, t) {
	let n = Y(e, t?.in);
	return n.setHours(23, 59, 59, 999), n;
}
// node_modules/date-fns/endOfMonth.js
function Un(e, t) {
	let n = Y(e, t?.in), r = n.getMonth();
	return n.setFullYear(n.getFullYear(), r + 1, 0), n.setHours(23, 59, 59, 999), n;
}
// node_modules/date-fns/isLastDayOfMonth.js
function Wn(e, t) {
	let n = Y(e, t?.in);
	return +Hn(n, t) == +Un(n, t);
}
// node_modules/date-fns/differenceInMonths.js
function Gn(e, t, n) {
	let [r, i, a] = On(n?.in, e, e, t), o = Pn(i, a), s = Math.abs(Rn(i, a));
	if (s < 1) return 0;
	i.getMonth() === 1 && i.getDate() > 27 && i.setDate(30), i.setMonth(i.getMonth() - o * s);
	let c = Pn(i, a) === -o;
	Wn(r) && s === 1 && Pn(r, a) === 1 && (c = !1);
	let l = o * (s - +c);
	return l === 0 ? 0 : l;
}
// node_modules/date-fns/differenceInYears.js
function Kn(e, t, n) {
	let [r, i] = On(n?.in, e, t), a = Pn(r, i), o = Math.abs(Bn(r, i));
	r.setFullYear(1584), i.setFullYear(1584);
	let s = a * (o - +(Pn(r, i) === -a));
	return s === 0 ? 0 : s;
}
// node_modules/date-fns/_lib/normalizeInterval.js
function qn(e, t) {
	let [n, r] = On(e, t.start, t.end);
	return {
		start: n,
		end: r
	};
}
// node_modules/date-fns/eachDayOfInterval.js
function Jn(e, t) {
	let { start: n, end: r } = qn(t?.in, e), i = +n > +r, a = i ? +n : +r, o = i ? r : n;
	o.setHours(0, 0, 0, 0);
	let s = t?.step ?? 1;
	if (!s) return [];
	s < 0 && (s = -s, i = !i);
	let c = [];
	for (; +o <= a;) c.push(vn(n, o)), o.setDate(o.getDate() + s), o.setHours(0, 0, 0, 0);
	return i ? c.reverse() : c;
}
// node_modules/date-fns/startOfQuarter.js
function Yn(e, t) {
	let n = Y(e, t?.in), r = n.getMonth(), i = r - r % 3;
	return n.setMonth(i, 1), n.setHours(0, 0, 0, 0), n;
}
// node_modules/date-fns/eachQuarterOfInterval.js
function Xn(e, t) {
	let { start: n, end: r } = qn(t?.in, e), i = +n > +r, a = i ? +Yn(n) : +Yn(r), o = Yn(i ? r : n), s = t?.step ?? 1;
	if (!s) return [];
	s < 0 && (s = -s, i = !i);
	let c = [];
	for (; +o <= a;) c.push(vn(n, o)), o = Mn(o, s);
	return i ? c.reverse() : c;
}
// node_modules/date-fns/startOfMonth.js
function Zn(e, t) {
	let n = Y(e, t?.in);
	return n.setDate(1), n.setHours(0, 0, 0, 0), n;
}
// node_modules/date-fns/endOfYear.js
function Qn(e, t) {
	let n = Y(e, t?.in), r = n.getFullYear();
	return n.setFullYear(r + 1, 0, 0), n.setHours(23, 59, 59, 999), n;
}
// node_modules/date-fns/startOfYear.js
function $n(e, t) {
	let n = Y(e, t?.in);
	return n.setFullYear(n.getFullYear(), 0, 1), n.setHours(0, 0, 0, 0), n;
}
// node_modules/date-fns/endOfWeek.js
function er(e, t) {
	let n = Cn(), r = t?.weekStartsOn ?? t?.locale?.options?.weekStartsOn ?? n.weekStartsOn ?? n.locale?.options?.weekStartsOn ?? 0, i = Y(e, t?.in), a = i.getDay(), o = (a < r ? -7 : 0) + 6 - (a - r);
	return i.setDate(i.getDate() + o), i.setHours(23, 59, 59, 999), i;
}
// node_modules/date-fns/endOfQuarter.js
function tr(e, t) {
	let n = Y(e, t?.in), r = n.getMonth(), i = r - r % 3 + 3;
	return n.setMonth(i, 0), n.setHours(23, 59, 59, 999), n;
}
// node_modules/date-fns/locale/en-US/_lib/formatDistance.js
var nr = {
	lessThanXSeconds: {
		one: "less than a second",
		other: "less than {{count}} seconds"
	},
	xSeconds: {
		one: "1 second",
		other: "{{count}} seconds"
	},
	halfAMinute: "half a minute",
	lessThanXMinutes: {
		one: "less than a minute",
		other: "less than {{count}} minutes"
	},
	xMinutes: {
		one: "1 minute",
		other: "{{count}} minutes"
	},
	aboutXHours: {
		one: "about 1 hour",
		other: "about {{count}} hours"
	},
	xHours: {
		one: "1 hour",
		other: "{{count}} hours"
	},
	xDays: {
		one: "1 day",
		other: "{{count}} days"
	},
	aboutXWeeks: {
		one: "about 1 week",
		other: "about {{count}} weeks"
	},
	xWeeks: {
		one: "1 week",
		other: "{{count}} weeks"
	},
	aboutXMonths: {
		one: "about 1 month",
		other: "about {{count}} months"
	},
	xMonths: {
		one: "1 month",
		other: "{{count}} months"
	},
	aboutXYears: {
		one: "about 1 year",
		other: "about {{count}} years"
	},
	xYears: {
		one: "1 year",
		other: "{{count}} years"
	},
	overXYears: {
		one: "over 1 year",
		other: "over {{count}} years"
	},
	almostXYears: {
		one: "almost 1 year",
		other: "almost {{count}} years"
	}
}, rr = (e, t, n) => {
	let r, i = nr[e];
	return r = typeof i == "string" ? i : t === 1 ? i.one : i.other.replace("{{count}}", t.toString()), n?.addSuffix ? n.comparison && n.comparison > 0 ? "in " + r : r + " ago" : r;
};
// node_modules/date-fns/locale/_lib/buildFormatLongFn.js
function ir(e) {
	return (t = {}) => {
		let n = t.width ? String(t.width) : e.defaultWidth;
		return e.formats[n] || e.formats[e.defaultWidth];
	};
}
var ar = {
	date: ir({
		formats: {
			full: "EEEE, MMMM do, y",
			long: "MMMM do, y",
			medium: "MMM d, y",
			short: "MM/dd/yyyy"
		},
		defaultWidth: "full"
	}),
	time: ir({
		formats: {
			full: "h:mm:ss a zzzz",
			long: "h:mm:ss a z",
			medium: "h:mm:ss a",
			short: "h:mm a"
		},
		defaultWidth: "full"
	}),
	dateTime: ir({
		formats: {
			full: "{{date}} 'at' {{time}}",
			long: "{{date}} 'at' {{time}}",
			medium: "{{date}}, {{time}}",
			short: "{{date}}, {{time}}"
		},
		defaultWidth: "full"
	})
}, or = {
	lastWeek: "'last' eeee 'at' p",
	yesterday: "'yesterday at' p",
	today: "'today at' p",
	tomorrow: "'tomorrow at' p",
	nextWeek: "eeee 'at' p",
	other: "P"
}, sr = (e, t, n, r) => or[e];
// node_modules/date-fns/locale/_lib/buildLocalizeFn.js
function cr(e) {
	return (t, n) => {
		let r = n?.context ? String(n.context) : "standalone", i;
		if (r === "formatting" && e.formattingValues) {
			let t = e.defaultFormattingWidth || e.defaultWidth, r = n?.width ? String(n.width) : t;
			i = e.formattingValues[r] || e.formattingValues[t];
		} else {
			let t = e.defaultWidth, r = n?.width ? String(n.width) : e.defaultWidth;
			i = e.values[r] || e.values[t];
		}
		let a = e.argumentCallback ? e.argumentCallback(t) : t;
		return i[a];
	};
}
var lr = {
	ordinalNumber: (e, t) => {
		let n = Number(e), r = n % 100;
		if (r > 20 || r < 10) switch (r % 10) {
			case 1: return n + "st";
			case 2: return n + "nd";
			case 3: return n + "rd";
		}
		return n + "th";
	},
	era: cr({
		values: {
			narrow: ["B", "A"],
			abbreviated: ["BC", "AD"],
			wide: ["Before Christ", "Anno Domini"]
		},
		defaultWidth: "wide"
	}),
	quarter: cr({
		values: {
			narrow: [
				"1",
				"2",
				"3",
				"4"
			],
			abbreviated: [
				"Q1",
				"Q2",
				"Q3",
				"Q4"
			],
			wide: [
				"1st quarter",
				"2nd quarter",
				"3rd quarter",
				"4th quarter"
			]
		},
		defaultWidth: "wide",
		argumentCallback: (e) => e - 1
	}),
	month: cr({
		values: {
			narrow: [
				"J",
				"F",
				"M",
				"A",
				"M",
				"J",
				"J",
				"A",
				"S",
				"O",
				"N",
				"D"
			],
			abbreviated: [
				"Jan",
				"Feb",
				"Mar",
				"Apr",
				"May",
				"Jun",
				"Jul",
				"Aug",
				"Sep",
				"Oct",
				"Nov",
				"Dec"
			],
			wide: [
				"January",
				"February",
				"March",
				"April",
				"May",
				"June",
				"July",
				"August",
				"September",
				"October",
				"November",
				"December"
			]
		},
		defaultWidth: "wide"
	}),
	day: cr({
		values: {
			narrow: [
				"S",
				"M",
				"T",
				"W",
				"T",
				"F",
				"S"
			],
			short: [
				"Su",
				"Mo",
				"Tu",
				"We",
				"Th",
				"Fr",
				"Sa"
			],
			abbreviated: [
				"Sun",
				"Mon",
				"Tue",
				"Wed",
				"Thu",
				"Fri",
				"Sat"
			],
			wide: [
				"Sunday",
				"Monday",
				"Tuesday",
				"Wednesday",
				"Thursday",
				"Friday",
				"Saturday"
			]
		},
		defaultWidth: "wide"
	}),
	dayPeriod: cr({
		values: {
			narrow: {
				am: "a",
				pm: "p",
				midnight: "mi",
				noon: "n",
				morning: "morning",
				afternoon: "afternoon",
				evening: "evening",
				night: "night"
			},
			abbreviated: {
				am: "AM",
				pm: "PM",
				midnight: "midnight",
				noon: "noon",
				morning: "morning",
				afternoon: "afternoon",
				evening: "evening",
				night: "night"
			},
			wide: {
				am: "a.m.",
				pm: "p.m.",
				midnight: "midnight",
				noon: "noon",
				morning: "morning",
				afternoon: "afternoon",
				evening: "evening",
				night: "night"
			}
		},
		defaultWidth: "wide",
		formattingValues: {
			narrow: {
				am: "a",
				pm: "p",
				midnight: "mi",
				noon: "n",
				morning: "in the morning",
				afternoon: "in the afternoon",
				evening: "in the evening",
				night: "at night"
			},
			abbreviated: {
				am: "AM",
				pm: "PM",
				midnight: "midnight",
				noon: "noon",
				morning: "in the morning",
				afternoon: "in the afternoon",
				evening: "in the evening",
				night: "at night"
			},
			wide: {
				am: "a.m.",
				pm: "p.m.",
				midnight: "midnight",
				noon: "noon",
				morning: "in the morning",
				afternoon: "in the afternoon",
				evening: "in the evening",
				night: "at night"
			}
		},
		defaultFormattingWidth: "wide"
	})
};
// node_modules/date-fns/locale/_lib/buildMatchFn.js
function ur(e) {
	return (t, n = {}) => {
		let r = n.width, i = r && e.matchPatterns[r] || e.matchPatterns[e.defaultMatchWidth], a = t.match(i);
		if (!a) return null;
		let o = a[0], s = r && e.parsePatterns[r] || e.parsePatterns[e.defaultParseWidth], c = Array.isArray(s) ? fr(s, (e) => e.test(o)) : dr(s, (e) => e.test(o)), l;
		l = e.valueCallback ? e.valueCallback(c) : c, l = n.valueCallback ? n.valueCallback(l) : l;
		let u = t.slice(o.length);
		return {
			value: l,
			rest: u
		};
	};
}
function dr(e, t) {
	for (let n in e) if (Object.prototype.hasOwnProperty.call(e, n) && t(e[n])) return n;
}
function fr(e, t) {
	for (let n = 0; n < e.length; n++) if (t(e[n])) return n;
}
// node_modules/date-fns/locale/_lib/buildMatchPatternFn.js
function pr(e) {
	return (t, n = {}) => {
		let r = t.match(e.matchPattern);
		if (!r) return null;
		let i = r[0], a = t.match(e.parsePattern);
		if (!a) return null;
		let o = e.valueCallback ? e.valueCallback(a[0]) : a[0];
		o = n.valueCallback ? n.valueCallback(o) : o;
		let s = t.slice(i.length);
		return {
			value: o,
			rest: s
		};
	};
}
// node_modules/date-fns/locale/en-US.js
var mr = {
	code: "en-US",
	formatDistance: rr,
	formatLong: ar,
	formatRelative: sr,
	localize: lr,
	match: {
		ordinalNumber: pr({
			matchPattern: /^(\d+)(th|st|nd|rd)?/i,
			parsePattern: /\d+/i,
			valueCallback: (e) => parseInt(e, 10)
		}),
		era: ur({
			matchPatterns: {
				narrow: /^(b|a)/i,
				abbreviated: /^(b\.?\s?c\.?|b\.?\s?c\.?\s?e\.?|a\.?\s?d\.?|c\.?\s?e\.?)/i,
				wide: /^(before christ|before common era|anno domini|common era)/i
			},
			defaultMatchWidth: "wide",
			parsePatterns: { any: [/^b/i, /^(a|c)/i] },
			defaultParseWidth: "any"
		}),
		quarter: ur({
			matchPatterns: {
				narrow: /^[1234]/i,
				abbreviated: /^q[1234]/i,
				wide: /^[1234](th|st|nd|rd)? quarter/i
			},
			defaultMatchWidth: "wide",
			parsePatterns: { any: [
				/1/i,
				/2/i,
				/3/i,
				/4/i
			] },
			defaultParseWidth: "any",
			valueCallback: (e) => e + 1
		}),
		month: ur({
			matchPatterns: {
				narrow: /^[jfmasond]/i,
				abbreviated: /^(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/i,
				wide: /^(january|february|march|april|may|june|july|august|september|october|november|december)/i
			},
			defaultMatchWidth: "wide",
			parsePatterns: {
				narrow: [
					/^j/i,
					/^f/i,
					/^m/i,
					/^a/i,
					/^m/i,
					/^j/i,
					/^j/i,
					/^a/i,
					/^s/i,
					/^o/i,
					/^n/i,
					/^d/i
				],
				any: [
					/^ja/i,
					/^f/i,
					/^mar/i,
					/^ap/i,
					/^may/i,
					/^jun/i,
					/^jul/i,
					/^au/i,
					/^s/i,
					/^o/i,
					/^n/i,
					/^d/i
				]
			},
			defaultParseWidth: "any"
		}),
		day: ur({
			matchPatterns: {
				narrow: /^[smtwf]/i,
				short: /^(su|mo|tu|we|th|fr|sa)/i,
				abbreviated: /^(sun|mon|tue|wed|thu|fri|sat)/i,
				wide: /^(sunday|monday|tuesday|wednesday|thursday|friday|saturday)/i
			},
			defaultMatchWidth: "wide",
			parsePatterns: {
				narrow: [
					/^s/i,
					/^m/i,
					/^t/i,
					/^w/i,
					/^t/i,
					/^f/i,
					/^s/i
				],
				any: [
					/^su/i,
					/^m/i,
					/^tu/i,
					/^w/i,
					/^th/i,
					/^f/i,
					/^sa/i
				]
			},
			defaultParseWidth: "any"
		}),
		dayPeriod: ur({
			matchPatterns: {
				narrow: /^(a|p|mi|n|(in the|at) (morning|afternoon|evening|night))/i,
				any: /^([ap]\.?\s?m\.?|midnight|noon|(in the|at) (morning|afternoon|evening|night))/i
			},
			defaultMatchWidth: "any",
			parsePatterns: { any: {
				am: /^a/i,
				pm: /^p/i,
				midnight: /^mi/i,
				noon: /^no/i,
				morning: /morning/i,
				afternoon: /afternoon/i,
				evening: /evening/i,
				night: /night/i
			} },
			defaultParseWidth: "any"
		})
	},
	options: {
		weekStartsOn: 0,
		firstWeekContainsDate: 1
	}
};
// node_modules/date-fns/getDayOfYear.js
function hr(e, t) {
	let n = Y(e, t?.in);
	return An(n, $n(n)) + 1;
}
// node_modules/date-fns/getISOWeek.js
function gr(e, t) {
	let n = Y(e, t?.in), r = +Tn(n) - jn(n);
	return Math.round(r / fn) + 1;
}
// node_modules/date-fns/getWeekYear.js
function _r(e, t) {
	let n = Y(e, t?.in), r = n.getFullYear(), i = Cn(), a = t?.firstWeekContainsDate ?? t?.locale?.options?.firstWeekContainsDate ?? i.firstWeekContainsDate ?? i.locale?.options?.firstWeekContainsDate ?? 1, o = vn(t?.in || e, 0);
	o.setFullYear(r + 1, 0, a), o.setHours(0, 0, 0, 0);
	let s = wn(o, t), c = vn(t?.in || e, 0);
	c.setFullYear(r, 0, a), c.setHours(0, 0, 0, 0);
	let l = wn(c, t);
	return +n >= +s ? r + 1 : +n >= +l ? r : r - 1;
}
// node_modules/date-fns/startOfWeekYear.js
function vr(e, t) {
	let n = Cn(), r = t?.firstWeekContainsDate ?? t?.locale?.options?.firstWeekContainsDate ?? n.firstWeekContainsDate ?? n.locale?.options?.firstWeekContainsDate ?? 1, i = _r(e, t), a = vn(t?.in || e, 0);
	return a.setFullYear(i, 0, r), a.setHours(0, 0, 0, 0), wn(a, t);
}
// node_modules/date-fns/getWeek.js
function yr(e, t) {
	let n = Y(e, t?.in), r = +wn(n, t) - vr(n, t);
	return Math.round(r / fn) + 1;
}
// node_modules/date-fns/_lib/addLeadingZeros.js
function br(e, t) {
	return (e < 0 ? "-" : "") + Math.abs(e).toString().padStart(t, "0");
}
// node_modules/date-fns/_lib/format/lightFormatters.js
var xr = {
	y(e, t) {
		let n = e.getFullYear(), r = n > 0 ? n : 1 - n;
		return br(t === "yy" ? r % 100 : r, t.length);
	},
	M(e, t) {
		let n = e.getMonth();
		return t === "M" ? String(n + 1) : br(n + 1, 2);
	},
	d(e, t) {
		return br(e.getDate(), t.length);
	},
	a(e, t) {
		let n = e.getHours() / 12 >= 1 ? "pm" : "am";
		switch (t) {
			case "a":
			case "aa": return n.toUpperCase();
			case "aaa": return n;
			case "aaaaa": return n[0];
			default: return n === "am" ? "a.m." : "p.m.";
		}
	},
	h(e, t) {
		return br(e.getHours() % 12 || 12, t.length);
	},
	H(e, t) {
		return br(e.getHours(), t.length);
	},
	m(e, t) {
		return br(e.getMinutes(), t.length);
	},
	s(e, t) {
		return br(e.getSeconds(), t.length);
	},
	S(e, t) {
		let n = t.length, r = e.getMilliseconds();
		return br(Math.trunc(r * 10 ** (n - 3)), t.length);
	}
}, Sr = {
	am: "am",
	pm: "pm",
	midnight: "midnight",
	noon: "noon",
	morning: "morning",
	afternoon: "afternoon",
	evening: "evening",
	night: "night"
}, Cr = {
	G: function(e, t, n) {
		let r = +(e.getFullYear() > 0);
		switch (t) {
			case "G":
			case "GG":
			case "GGG": return n.era(r, { width: "abbreviated" });
			case "GGGGG": return n.era(r, { width: "narrow" });
			default: return n.era(r, { width: "wide" });
		}
	},
	y: function(e, t, n) {
		if (t === "yo") {
			let t = e.getFullYear(), r = t > 0 ? t : 1 - t;
			return n.ordinalNumber(r, { unit: "year" });
		}
		return xr.y(e, t);
	},
	Y: function(e, t, n, r) {
		let i = _r(e, r), a = i > 0 ? i : 1 - i;
		return t === "YY" ? br(a % 100, 2) : t === "Yo" ? n.ordinalNumber(a, { unit: "year" }) : br(a, t.length);
	},
	R: function(e, t) {
		return br(En(e), t.length);
	},
	u: function(e, t) {
		return br(e.getFullYear(), t.length);
	},
	Q: function(e, t, n) {
		let r = Math.ceil((e.getMonth() + 1) / 3);
		switch (t) {
			case "Q": return String(r);
			case "QQ": return br(r, 2);
			case "Qo": return n.ordinalNumber(r, { unit: "quarter" });
			case "QQQ": return n.quarter(r, {
				width: "abbreviated",
				context: "formatting"
			});
			case "QQQQQ": return n.quarter(r, {
				width: "narrow",
				context: "formatting"
			});
			default: return n.quarter(r, {
				width: "wide",
				context: "formatting"
			});
		}
	},
	q: function(e, t, n) {
		let r = Math.ceil((e.getMonth() + 1) / 3);
		switch (t) {
			case "q": return String(r);
			case "qq": return br(r, 2);
			case "qo": return n.ordinalNumber(r, { unit: "quarter" });
			case "qqq": return n.quarter(r, {
				width: "abbreviated",
				context: "standalone"
			});
			case "qqqqq": return n.quarter(r, {
				width: "narrow",
				context: "standalone"
			});
			default: return n.quarter(r, {
				width: "wide",
				context: "standalone"
			});
		}
	},
	M: function(e, t, n) {
		let r = e.getMonth();
		switch (t) {
			case "M":
			case "MM": return xr.M(e, t);
			case "Mo": return n.ordinalNumber(r + 1, { unit: "month" });
			case "MMM": return n.month(r, {
				width: "abbreviated",
				context: "formatting"
			});
			case "MMMMM": return n.month(r, {
				width: "narrow",
				context: "formatting"
			});
			default: return n.month(r, {
				width: "wide",
				context: "formatting"
			});
		}
	},
	L: function(e, t, n) {
		let r = e.getMonth();
		switch (t) {
			case "L": return String(r + 1);
			case "LL": return br(r + 1, 2);
			case "Lo": return n.ordinalNumber(r + 1, { unit: "month" });
			case "LLL": return n.month(r, {
				width: "abbreviated",
				context: "standalone"
			});
			case "LLLLL": return n.month(r, {
				width: "narrow",
				context: "standalone"
			});
			default: return n.month(r, {
				width: "wide",
				context: "standalone"
			});
		}
	},
	w: function(e, t, n, r) {
		let i = yr(e, r);
		return t === "wo" ? n.ordinalNumber(i, { unit: "week" }) : br(i, t.length);
	},
	I: function(e, t, n) {
		let r = gr(e);
		return t === "Io" ? n.ordinalNumber(r, { unit: "week" }) : br(r, t.length);
	},
	d: function(e, t, n) {
		return t === "do" ? n.ordinalNumber(e.getDate(), { unit: "date" }) : xr.d(e, t);
	},
	D: function(e, t, n) {
		let r = hr(e);
		return t === "Do" ? n.ordinalNumber(r, { unit: "dayOfYear" }) : br(r, t.length);
	},
	E: function(e, t, n) {
		let r = e.getDay();
		switch (t) {
			case "E":
			case "EE":
			case "EEE": return n.day(r, {
				width: "abbreviated",
				context: "formatting"
			});
			case "EEEEE": return n.day(r, {
				width: "narrow",
				context: "formatting"
			});
			case "EEEEEE": return n.day(r, {
				width: "short",
				context: "formatting"
			});
			default: return n.day(r, {
				width: "wide",
				context: "formatting"
			});
		}
	},
	e: function(e, t, n, r) {
		let i = e.getDay(), a = (i - r.weekStartsOn + 8) % 7 || 7;
		switch (t) {
			case "e": return String(a);
			case "ee": return br(a, 2);
			case "eo": return n.ordinalNumber(a, { unit: "day" });
			case "eee": return n.day(i, {
				width: "abbreviated",
				context: "formatting"
			});
			case "eeeee": return n.day(i, {
				width: "narrow",
				context: "formatting"
			});
			case "eeeeee": return n.day(i, {
				width: "short",
				context: "formatting"
			});
			default: return n.day(i, {
				width: "wide",
				context: "formatting"
			});
		}
	},
	c: function(e, t, n, r) {
		let i = e.getDay(), a = (i - r.weekStartsOn + 8) % 7 || 7;
		switch (t) {
			case "c": return String(a);
			case "cc": return br(a, t.length);
			case "co": return n.ordinalNumber(a, { unit: "day" });
			case "ccc": return n.day(i, {
				width: "abbreviated",
				context: "standalone"
			});
			case "ccccc": return n.day(i, {
				width: "narrow",
				context: "standalone"
			});
			case "cccccc": return n.day(i, {
				width: "short",
				context: "standalone"
			});
			default: return n.day(i, {
				width: "wide",
				context: "standalone"
			});
		}
	},
	i: function(e, t, n) {
		let r = e.getDay(), i = r === 0 ? 7 : r;
		switch (t) {
			case "i": return String(i);
			case "ii": return br(i, t.length);
			case "io": return n.ordinalNumber(i, { unit: "day" });
			case "iii": return n.day(r, {
				width: "abbreviated",
				context: "formatting"
			});
			case "iiiii": return n.day(r, {
				width: "narrow",
				context: "formatting"
			});
			case "iiiiii": return n.day(r, {
				width: "short",
				context: "formatting"
			});
			default: return n.day(r, {
				width: "wide",
				context: "formatting"
			});
		}
	},
	a: function(e, t, n) {
		let r = e.getHours() / 12 >= 1 ? "pm" : "am";
		switch (t) {
			case "a":
			case "aa": return n.dayPeriod(r, {
				width: "abbreviated",
				context: "formatting"
			});
			case "aaa": return n.dayPeriod(r, {
				width: "abbreviated",
				context: "formatting"
			}).toLowerCase();
			case "aaaaa": return n.dayPeriod(r, {
				width: "narrow",
				context: "formatting"
			});
			default: return n.dayPeriod(r, {
				width: "wide",
				context: "formatting"
			});
		}
	},
	b: function(e, t, n) {
		let r = e.getHours(), i;
		switch (i = r === 12 ? Sr.noon : r === 0 ? Sr.midnight : r / 12 >= 1 ? "pm" : "am", t) {
			case "b":
			case "bb": return n.dayPeriod(i, {
				width: "abbreviated",
				context: "formatting"
			});
			case "bbb": return n.dayPeriod(i, {
				width: "abbreviated",
				context: "formatting"
			}).toLowerCase();
			case "bbbbb": return n.dayPeriod(i, {
				width: "narrow",
				context: "formatting"
			});
			default: return n.dayPeriod(i, {
				width: "wide",
				context: "formatting"
			});
		}
	},
	B: function(e, t, n) {
		let r = e.getHours(), i;
		switch (i = r >= 17 ? Sr.evening : r >= 12 ? Sr.afternoon : r >= 4 ? Sr.morning : Sr.night, t) {
			case "B":
			case "BB":
			case "BBB": return n.dayPeriod(i, {
				width: "abbreviated",
				context: "formatting"
			});
			case "BBBBB": return n.dayPeriod(i, {
				width: "narrow",
				context: "formatting"
			});
			default: return n.dayPeriod(i, {
				width: "wide",
				context: "formatting"
			});
		}
	},
	h: function(e, t, n) {
		if (t === "ho") {
			let t = e.getHours() % 12;
			return t === 0 && (t = 12), n.ordinalNumber(t, { unit: "hour" });
		}
		return xr.h(e, t);
	},
	H: function(e, t, n) {
		return t === "Ho" ? n.ordinalNumber(e.getHours(), { unit: "hour" }) : xr.H(e, t);
	},
	K: function(e, t, n) {
		let r = e.getHours() % 12;
		return t === "Ko" ? n.ordinalNumber(r, { unit: "hour" }) : br(r, t.length);
	},
	k: function(e, t, n) {
		let r = e.getHours();
		return r === 0 && (r = 24), t === "ko" ? n.ordinalNumber(r, { unit: "hour" }) : br(r, t.length);
	},
	m: function(e, t, n) {
		return t === "mo" ? n.ordinalNumber(e.getMinutes(), { unit: "minute" }) : xr.m(e, t);
	},
	s: function(e, t, n) {
		return t === "so" ? n.ordinalNumber(e.getSeconds(), { unit: "second" }) : xr.s(e, t);
	},
	S: function(e, t) {
		return xr.S(e, t);
	},
	X: function(e, t, n) {
		let r = e.getTimezoneOffset();
		if (r === 0) return "Z";
		switch (t) {
			case "X": return Tr(r);
			case "XXXX":
			case "XX": return Er(r);
			default: return Er(r, ":");
		}
	},
	x: function(e, t, n) {
		let r = e.getTimezoneOffset();
		switch (t) {
			case "x": return Tr(r);
			case "xxxx":
			case "xx": return Er(r);
			default: return Er(r, ":");
		}
	},
	O: function(e, t, n) {
		let r = e.getTimezoneOffset();
		switch (t) {
			case "O":
			case "OO":
			case "OOO": return "GMT" + wr(r, ":");
			default: return "GMT" + Er(r, ":");
		}
	},
	z: function(e, t, n) {
		let r = e.getTimezoneOffset();
		switch (t) {
			case "z":
			case "zz":
			case "zzz": return "GMT" + wr(r, ":");
			default: return "GMT" + Er(r, ":");
		}
	},
	t: function(e, t, n) {
		return br(Math.trunc(e / 1e3), t.length);
	},
	T: function(e, t, n) {
		return br(+e, t.length);
	}
};
function wr(e, t = "") {
	let n = e > 0 ? "-" : "+", r = Math.abs(e), i = Math.trunc(r / 60), a = r % 60;
	return a === 0 ? n + String(i) : n + String(i) + t + br(a, 2);
}
function Tr(e, t) {
	return e % 60 == 0 ? (e > 0 ? "-" : "+") + br(Math.abs(e) / 60, 2) : Er(e, t);
}
function Er(e, t = "") {
	let n = e > 0 ? "-" : "+", r = Math.abs(e), i = br(Math.trunc(r / 60), 2), a = br(r % 60, 2);
	return n + i + t + a;
}
// node_modules/date-fns/_lib/format/longFormatters.js
var Dr = (e, t) => {
	switch (e) {
		case "P": return t.date({ width: "short" });
		case "PP": return t.date({ width: "medium" });
		case "PPP": return t.date({ width: "long" });
		default: return t.date({ width: "full" });
	}
}, Or = (e, t) => {
	switch (e) {
		case "p": return t.time({ width: "short" });
		case "pp": return t.time({ width: "medium" });
		case "ppp": return t.time({ width: "long" });
		default: return t.time({ width: "full" });
	}
}, kr = {
	p: Or,
	P: (e, t) => {
		let n = e.match(/(P+)(p+)?/) || [], r = n[1], i = n[2];
		if (!i) return Dr(e, t);
		let a;
		switch (r) {
			case "P":
				a = t.dateTime({ width: "short" });
				break;
			case "PP":
				a = t.dateTime({ width: "medium" });
				break;
			case "PPP":
				a = t.dateTime({ width: "long" });
				break;
			default: a = t.dateTime({ width: "full" });
		}
		return a.replace("{{date}}", Dr(r, t)).replace("{{time}}", Or(i, t));
	}
}, Ar = /^D+$/, jr = /^Y+$/, Mr = [
	"D",
	"DD",
	"YY",
	"YYYY"
];
function Nr(e) {
	return Ar.test(e);
}
function Pr(e) {
	return jr.test(e);
}
function Fr(e, t, n) {
	let r = Ir(e, t, n);
	if (console.warn(r), Mr.includes(e)) throw RangeError(r);
}
function Ir(e, t, n) {
	let r = e[0] === "Y" ? "years" : "days of the month";
	return `Use \`${e.toLowerCase()}\` instead of \`${e}\` (in \`${t}\`) for formatting ${r} to the input \`${n}\`; see: https://github.com/date-fns/date-fns/blob/master/docs/unicodeTokens.md`;
}
// node_modules/date-fns/format.js
var Lr = /[yYQqMLwIdDecihHKkms]o|(\w)\1*|''|'(''|[^'])+('|$)|./g, Rr = /P+p+|P+|p+|''|'(''|[^'])+('|$)|./g, zr = /^'([^]*?)'?$/, Br = /''/g, Vr = /[a-zA-Z]/;
function Hr(e, t, n) {
	let r = Cn(), i = n?.locale ?? r.locale ?? mr, a = n?.firstWeekContainsDate ?? n?.locale?.options?.firstWeekContainsDate ?? r.firstWeekContainsDate ?? r.locale?.options?.firstWeekContainsDate ?? 1, o = n?.weekStartsOn ?? n?.locale?.options?.weekStartsOn ?? r.weekStartsOn ?? r.locale?.options?.weekStartsOn ?? 0, s = Y(e, n?.in);
	if (!Ln(s)) throw RangeError("Invalid time value");
	let c = t.match(Rr).map((e) => {
		let t = e[0];
		return t === "p" || t === "P" ? (0, kr[t])(e, i.formatLong) : e;
	}).join("").match(Lr).map((e) => {
		if (e === "''") return {
			isToken: !1,
			value: "'"
		};
		let t = e[0];
		if (t === "'") return {
			isToken: !1,
			value: Ur(e)
		};
		if (Cr[t]) return {
			isToken: !0,
			value: e
		};
		if (t.match(Vr)) throw RangeError("Format string contains an unescaped latin alphabet character `" + t + "`");
		return {
			isToken: !1,
			value: e
		};
	});
	i.localize.preprocessor && (c = i.localize.preprocessor(s, c));
	let l = {
		firstWeekContainsDate: a,
		weekStartsOn: o,
		locale: i
	};
	return c.map((r) => {
		if (!r.isToken) return r.value;
		let a = r.value;
		return (!n?.useAdditionalWeekYearTokens && Pr(a) || !n?.useAdditionalDayOfYearTokens && Nr(a)) && Fr(a, t, String(e)), (0, Cr[a[0]])(s, a, i.localize, l);
	}).join("");
}
function Ur(e) {
	let t = e.match(zr);
	return t ? t[1].replace(Br, "'") : e;
}
// node_modules/date-fns/getDay.js
function Wr(e, t) {
	return Y(e, t?.in).getDay();
}
// node_modules/date-fns/getDaysInMonth.js
function Gr(e, t) {
	let n = Y(e, t?.in), r = n.getFullYear(), i = n.getMonth(), a = vn(n, 0);
	return a.setFullYear(r, i + 1, 0), a.setHours(0, 0, 0, 0), a.getDate();
}
// node_modules/date-fns/getDefaultOptions.js
function Kr() {
	return Object.assign({}, Cn());
}
// node_modules/date-fns/getHours.js
function qr(e, t) {
	return Y(e, t?.in).getHours();
}
// node_modules/date-fns/getISODay.js
function Jr(e, t) {
	let n = Y(e, t?.in).getDay();
	return n === 0 ? 7 : n;
}
// node_modules/date-fns/getMinutes.js
function Yr(e, t) {
	return Y(e, t?.in).getMinutes();
}
// node_modules/date-fns/getMonth.js
function X(e, t) {
	return Y(e, t?.in).getMonth();
}
// node_modules/date-fns/getSeconds.js
function Xr(e) {
	return Y(e).getSeconds();
}
// node_modules/date-fns/getYear.js
function Z(e, t) {
	return Y(e, t?.in).getFullYear();
}
// node_modules/date-fns/isAfter.js
function Zr(e, t) {
	return +Y(e) > +Y(t);
}
// node_modules/date-fns/isBefore.js
function Qr(e, t) {
	return +Y(e) < +Y(t);
}
// node_modules/date-fns/isEqual.js
function $r(e, t) {
	return +Y(e) == +Y(t);
}
// node_modules/date-fns/transpose.js
function ei(e, t) {
	let n = ti(t) ? new t(0) : vn(t, 0);
	return n.setFullYear(e.getFullYear(), e.getMonth(), e.getDate()), n.setHours(e.getHours(), e.getMinutes(), e.getSeconds(), e.getMilliseconds()), n;
}
function ti(e) {
	return typeof e == "function" && e.prototype?.constructor === e;
}
// node_modules/date-fns/parse/_lib/Setter.js
var ni = 10, ri = class {
	subPriority = 0;
	validate(e, t) {
		return !0;
	}
}, ii = class extends ri {
	constructor(e, t, n, r, i) {
		super(), this.value = e, this.validateValue = t, this.setValue = n, this.priority = r, i && (this.subPriority = i);
	}
	validate(e, t) {
		return this.validateValue(e, this.value, t);
	}
	set(e, t, n) {
		return this.setValue(e, t, this.value, n);
	}
}, ai = class extends ri {
	priority = ni;
	subPriority = -1;
	constructor(e, t) {
		super(), this.context = e || ((e) => vn(t, e));
	}
	set(e, t) {
		return t.timestampIsSet ? e : vn(e, ei(e, this.context));
	}
}, oi = class {
	run(e, t, n, r) {
		let i = this.parse(e, t, n, r);
		return i ? {
			setter: new ii(i.value, this.validate, this.set, this.priority, this.subPriority),
			rest: i.rest
		} : null;
	}
	validate(e, t, n) {
		return !0;
	}
}, si = class extends oi {
	priority = 140;
	parse(e, t, n) {
		switch (t) {
			case "G":
			case "GG":
			case "GGG": return n.era(e, { width: "abbreviated" }) || n.era(e, { width: "narrow" });
			case "GGGGG": return n.era(e, { width: "narrow" });
			default: return n.era(e, { width: "wide" }) || n.era(e, { width: "abbreviated" }) || n.era(e, { width: "narrow" });
		}
	}
	set(e, t, n) {
		return t.era = n, e.setFullYear(n, 0, 1), e.setHours(0, 0, 0, 0), e;
	}
	incompatibleTokens = [
		"R",
		"u",
		"t",
		"T"
	];
}, ci = {
	month: /^(1[0-2]|0?\d)/,
	date: /^(3[0-1]|[0-2]?\d)/,
	dayOfYear: /^(36[0-6]|3[0-5]\d|[0-2]?\d?\d)/,
	week: /^(5[0-3]|[0-4]?\d)/,
	hour23h: /^(2[0-3]|[0-1]?\d)/,
	hour24h: /^(2[0-4]|[0-1]?\d)/,
	hour11h: /^(1[0-1]|0?\d)/,
	hour12h: /^(1[0-2]|0?\d)/,
	minute: /^[0-5]?\d/,
	second: /^[0-5]?\d/,
	singleDigit: /^\d/,
	twoDigits: /^\d{1,2}/,
	threeDigits: /^\d{1,3}/,
	fourDigits: /^\d{1,4}/,
	anyDigitsSigned: /^-?\d+/,
	singleDigitSigned: /^-?\d/,
	twoDigitsSigned: /^-?\d{1,2}/,
	threeDigitsSigned: /^-?\d{1,3}/,
	fourDigitsSigned: /^-?\d{1,4}/
}, li = {
	basicOptionalMinutes: /^([+-])(\d{2})(\d{2})?|Z/,
	basic: /^([+-])(\d{2})(\d{2})|Z/,
	basicOptionalSeconds: /^([+-])(\d{2})(\d{2})((\d{2}))?|Z/,
	extended: /^([+-])(\d{2}):(\d{2})|Z/,
	extendedOptionalSeconds: /^([+-])(\d{2}):(\d{2})(:(\d{2}))?|Z/
};
// node_modules/date-fns/parse/_lib/utils.js
function ui(e, t) {
	return e && {
		value: t(e.value),
		rest: e.rest
	};
}
function di(e, t) {
	let n = t.match(e);
	return n ? {
		value: parseInt(n[0], 10),
		rest: t.slice(n[0].length)
	} : null;
}
function fi(e, t) {
	let n = t.match(e);
	if (!n) return null;
	if (n[0] === "Z") return {
		value: 0,
		rest: t.slice(1)
	};
	let r = n[1] === "+" ? 1 : -1, i = n[2] ? parseInt(n[2], 10) : 0, a = n[3] ? parseInt(n[3], 10) : 0, o = n[5] ? parseInt(n[5], 10) : 0;
	return {
		value: r * (i * hn + a * mn + o * gn),
		rest: t.slice(n[0].length)
	};
}
function pi(e) {
	return di(ci.anyDigitsSigned, e);
}
function mi(e, t) {
	switch (e) {
		case 1: return di(ci.singleDigit, t);
		case 2: return di(ci.twoDigits, t);
		case 3: return di(ci.threeDigits, t);
		case 4: return di(ci.fourDigits, t);
		default: return di(RegExp("^\\d{1," + e + "}"), t);
	}
}
function hi(e, t) {
	switch (e) {
		case 1: return di(ci.singleDigitSigned, t);
		case 2: return di(ci.twoDigitsSigned, t);
		case 3: return di(ci.threeDigitsSigned, t);
		case 4: return di(ci.fourDigitsSigned, t);
		default: return di(RegExp("^-?\\d{1," + e + "}"), t);
	}
}
function gi(e) {
	switch (e) {
		case "morning": return 4;
		case "evening": return 17;
		case "pm":
		case "noon":
		case "afternoon": return 12;
		default: return 0;
	}
}
function _i(e, t) {
	let n = t > 0, r = n ? t : 1 - t, i;
	if (r <= 50) i = e || 100;
	else {
		let t = r + 50, n = Math.trunc(t / 100) * 100, a = e >= t % 100;
		i = e + n - (a ? 100 : 0);
	}
	return n ? i : 1 - i;
}
function vi(e) {
	return e % 400 == 0 || e % 4 == 0 && e % 100 != 0;
}
// node_modules/date-fns/parse/_lib/parsers/YearParser.js
var yi = class extends oi {
	priority = 130;
	incompatibleTokens = [
		"Y",
		"R",
		"u",
		"w",
		"I",
		"i",
		"e",
		"c",
		"t",
		"T"
	];
	parse(e, t, n) {
		let r = (e) => ({
			year: e,
			isTwoDigitYear: t === "yy"
		});
		switch (t) {
			case "y": return ui(mi(4, e), r);
			case "yo": return ui(n.ordinalNumber(e, { unit: "year" }), r);
			default: return ui(mi(t.length, e), r);
		}
	}
	validate(e, t) {
		return t.isTwoDigitYear || t.year > 0;
	}
	set(e, t, n) {
		let r = e.getFullYear();
		if (n.isTwoDigitYear) {
			let t = _i(n.year, r);
			return e.setFullYear(t, 0, 1), e.setHours(0, 0, 0, 0), e;
		}
		let i = !("era" in t) || t.era === 1 ? n.year : 1 - n.year;
		return e.setFullYear(i, 0, 1), e.setHours(0, 0, 0, 0), e;
	}
}, bi = class extends oi {
	priority = 130;
	parse(e, t, n) {
		let r = (e) => ({
			year: e,
			isTwoDigitYear: t === "YY"
		});
		switch (t) {
			case "Y": return ui(mi(4, e), r);
			case "Yo": return ui(n.ordinalNumber(e, { unit: "year" }), r);
			default: return ui(mi(t.length, e), r);
		}
	}
	validate(e, t) {
		return t.isTwoDigitYear || t.year > 0;
	}
	set(e, t, n, r) {
		let i = _r(e, r);
		if (n.isTwoDigitYear) {
			let t = _i(n.year, i);
			return e.setFullYear(t, 0, r.firstWeekContainsDate), e.setHours(0, 0, 0, 0), wn(e, r);
		}
		let a = !("era" in t) || t.era === 1 ? n.year : 1 - n.year;
		return e.setFullYear(a, 0, r.firstWeekContainsDate), e.setHours(0, 0, 0, 0), wn(e, r);
	}
	incompatibleTokens = [
		"y",
		"R",
		"u",
		"Q",
		"q",
		"M",
		"L",
		"I",
		"d",
		"D",
		"i",
		"t",
		"T"
	];
}, xi = class extends oi {
	priority = 130;
	parse(e, t) {
		return hi(t === "R" ? 4 : t.length, e);
	}
	set(e, t, n) {
		let r = vn(e, 0);
		return r.setFullYear(n, 0, 4), r.setHours(0, 0, 0, 0), Tn(r);
	}
	incompatibleTokens = [
		"G",
		"y",
		"Y",
		"u",
		"Q",
		"q",
		"M",
		"L",
		"w",
		"d",
		"D",
		"e",
		"c",
		"t",
		"T"
	];
}, Si = class extends oi {
	priority = 130;
	parse(e, t) {
		return hi(t === "u" ? 4 : t.length, e);
	}
	set(e, t, n) {
		return e.setFullYear(n, 0, 1), e.setHours(0, 0, 0, 0), e;
	}
	incompatibleTokens = [
		"G",
		"y",
		"Y",
		"R",
		"w",
		"I",
		"i",
		"e",
		"c",
		"t",
		"T"
	];
}, Ci = class extends oi {
	priority = 120;
	parse(e, t, n) {
		switch (t) {
			case "Q":
			case "QQ": return mi(t.length, e);
			case "Qo": return n.ordinalNumber(e, { unit: "quarter" });
			case "QQQ": return n.quarter(e, {
				width: "abbreviated",
				context: "formatting"
			}) || n.quarter(e, {
				width: "narrow",
				context: "formatting"
			});
			case "QQQQQ": return n.quarter(e, {
				width: "narrow",
				context: "formatting"
			});
			default: return n.quarter(e, {
				width: "wide",
				context: "formatting"
			}) || n.quarter(e, {
				width: "abbreviated",
				context: "formatting"
			}) || n.quarter(e, {
				width: "narrow",
				context: "formatting"
			});
		}
	}
	validate(e, t) {
		return t >= 1 && t <= 4;
	}
	set(e, t, n) {
		return e.setMonth((n - 1) * 3, 1), e.setHours(0, 0, 0, 0), e;
	}
	incompatibleTokens = [
		"Y",
		"R",
		"q",
		"M",
		"L",
		"w",
		"I",
		"d",
		"D",
		"i",
		"e",
		"c",
		"t",
		"T"
	];
}, wi = class extends oi {
	priority = 120;
	parse(e, t, n) {
		switch (t) {
			case "q":
			case "qq": return mi(t.length, e);
			case "qo": return n.ordinalNumber(e, { unit: "quarter" });
			case "qqq": return n.quarter(e, {
				width: "abbreviated",
				context: "standalone"
			}) || n.quarter(e, {
				width: "narrow",
				context: "standalone"
			});
			case "qqqqq": return n.quarter(e, {
				width: "narrow",
				context: "standalone"
			});
			default: return n.quarter(e, {
				width: "wide",
				context: "standalone"
			}) || n.quarter(e, {
				width: "abbreviated",
				context: "standalone"
			}) || n.quarter(e, {
				width: "narrow",
				context: "standalone"
			});
		}
	}
	validate(e, t) {
		return t >= 1 && t <= 4;
	}
	set(e, t, n) {
		return e.setMonth((n - 1) * 3, 1), e.setHours(0, 0, 0, 0), e;
	}
	incompatibleTokens = [
		"Y",
		"R",
		"Q",
		"M",
		"L",
		"w",
		"I",
		"d",
		"D",
		"i",
		"e",
		"c",
		"t",
		"T"
	];
}, Ti = class extends oi {
	incompatibleTokens = [
		"Y",
		"R",
		"q",
		"Q",
		"L",
		"w",
		"I",
		"D",
		"i",
		"e",
		"c",
		"t",
		"T"
	];
	priority = 110;
	parse(e, t, n) {
		let r = (e) => e - 1;
		switch (t) {
			case "M": return ui(di(ci.month, e), r);
			case "MM": return ui(mi(2, e), r);
			case "Mo": return ui(n.ordinalNumber(e, { unit: "month" }), r);
			case "MMM": return n.month(e, {
				width: "abbreviated",
				context: "formatting"
			}) || n.month(e, {
				width: "narrow",
				context: "formatting"
			});
			case "MMMMM": return n.month(e, {
				width: "narrow",
				context: "formatting"
			});
			default: return n.month(e, {
				width: "wide",
				context: "formatting"
			}) || n.month(e, {
				width: "abbreviated",
				context: "formatting"
			}) || n.month(e, {
				width: "narrow",
				context: "formatting"
			});
		}
	}
	validate(e, t) {
		return t >= 0 && t <= 11;
	}
	set(e, t, n) {
		return e.setMonth(n, 1), e.setHours(0, 0, 0, 0), e;
	}
}, Ei = class extends oi {
	priority = 110;
	parse(e, t, n) {
		let r = (e) => e - 1;
		switch (t) {
			case "L": return ui(di(ci.month, e), r);
			case "LL": return ui(mi(2, e), r);
			case "Lo": return ui(n.ordinalNumber(e, { unit: "month" }), r);
			case "LLL": return n.month(e, {
				width: "abbreviated",
				context: "standalone"
			}) || n.month(e, {
				width: "narrow",
				context: "standalone"
			});
			case "LLLLL": return n.month(e, {
				width: "narrow",
				context: "standalone"
			});
			default: return n.month(e, {
				width: "wide",
				context: "standalone"
			}) || n.month(e, {
				width: "abbreviated",
				context: "standalone"
			}) || n.month(e, {
				width: "narrow",
				context: "standalone"
			});
		}
	}
	validate(e, t) {
		return t >= 0 && t <= 11;
	}
	set(e, t, n) {
		return e.setMonth(n, 1), e.setHours(0, 0, 0, 0), e;
	}
	incompatibleTokens = [
		"Y",
		"R",
		"q",
		"Q",
		"M",
		"w",
		"I",
		"D",
		"i",
		"e",
		"c",
		"t",
		"T"
	];
};
// node_modules/date-fns/setWeek.js
function Di(e, t, n) {
	let r = Y(e, n?.in), i = yr(r, n) - t;
	return r.setDate(r.getDate() - i * 7), Y(r, n?.in);
}
// node_modules/date-fns/parse/_lib/parsers/LocalWeekParser.js
var Oi = class extends oi {
	priority = 100;
	parse(e, t, n) {
		switch (t) {
			case "w": return di(ci.week, e);
			case "wo": return n.ordinalNumber(e, { unit: "week" });
			default: return mi(t.length, e);
		}
	}
	validate(e, t) {
		return t >= 1 && t <= 53;
	}
	set(e, t, n, r) {
		return wn(Di(e, n, r), r);
	}
	incompatibleTokens = [
		"y",
		"R",
		"u",
		"q",
		"Q",
		"M",
		"L",
		"I",
		"d",
		"D",
		"i",
		"t",
		"T"
	];
};
// node_modules/date-fns/setISOWeek.js
function ki(e, t, n) {
	let r = Y(e, n?.in), i = gr(r, n) - t;
	return r.setDate(r.getDate() - i * 7), r;
}
// node_modules/date-fns/parse/_lib/parsers/ISOWeekParser.js
var Ai = class extends oi {
	priority = 100;
	parse(e, t, n) {
		switch (t) {
			case "I": return di(ci.week, e);
			case "Io": return n.ordinalNumber(e, { unit: "week" });
			default: return mi(t.length, e);
		}
	}
	validate(e, t) {
		return t >= 1 && t <= 53;
	}
	set(e, t, n) {
		return Tn(ki(e, n));
	}
	incompatibleTokens = [
		"y",
		"Y",
		"u",
		"q",
		"Q",
		"M",
		"L",
		"w",
		"d",
		"D",
		"e",
		"c",
		"t",
		"T"
	];
}, ji = [
	31,
	28,
	31,
	30,
	31,
	30,
	31,
	31,
	30,
	31,
	30,
	31
], Mi = [
	31,
	29,
	31,
	30,
	31,
	30,
	31,
	31,
	30,
	31,
	30,
	31
], Ni = class extends oi {
	priority = 90;
	subPriority = 1;
	parse(e, t, n) {
		switch (t) {
			case "d": return di(ci.date, e);
			case "do": return n.ordinalNumber(e, { unit: "date" });
			default: return mi(t.length, e);
		}
	}
	validate(e, t) {
		let n = vi(e.getFullYear()), r = e.getMonth();
		return n ? t >= 1 && t <= Mi[r] : t >= 1 && t <= ji[r];
	}
	set(e, t, n) {
		return e.setDate(n), e.setHours(0, 0, 0, 0), e;
	}
	incompatibleTokens = [
		"Y",
		"R",
		"q",
		"Q",
		"w",
		"I",
		"D",
		"i",
		"e",
		"c",
		"t",
		"T"
	];
}, Pi = class extends oi {
	priority = 90;
	subpriority = 1;
	parse(e, t, n) {
		switch (t) {
			case "D":
			case "DD": return di(ci.dayOfYear, e);
			case "Do": return n.ordinalNumber(e, { unit: "date" });
			default: return mi(t.length, e);
		}
	}
	validate(e, t) {
		return vi(e.getFullYear()) ? t >= 1 && t <= 366 : t >= 1 && t <= 365;
	}
	set(e, t, n) {
		return e.setMonth(0, n), e.setHours(0, 0, 0, 0), e;
	}
	incompatibleTokens = [
		"Y",
		"R",
		"q",
		"Q",
		"M",
		"L",
		"w",
		"I",
		"d",
		"E",
		"i",
		"e",
		"c",
		"t",
		"T"
	];
};
// node_modules/date-fns/setDay.js
function Fi(e, t, n) {
	let r = Cn(), i = n?.weekStartsOn ?? n?.locale?.options?.weekStartsOn ?? r.weekStartsOn ?? r.locale?.options?.weekStartsOn ?? 0, a = Y(e, n?.in), o = a.getDay(), s = (t % 7 + 7) % 7, c = 7 - i;
	return yn(a, t < 0 || t > 6 ? t - (o + c) % 7 : (s + c) % 7 - (o + c) % 7, n);
}
// node_modules/date-fns/parse/_lib/parsers/DayParser.js
var Ii = class extends oi {
	priority = 90;
	parse(e, t, n) {
		switch (t) {
			case "E":
			case "EE":
			case "EEE": return n.day(e, {
				width: "abbreviated",
				context: "formatting"
			}) || n.day(e, {
				width: "short",
				context: "formatting"
			}) || n.day(e, {
				width: "narrow",
				context: "formatting"
			});
			case "EEEEE": return n.day(e, {
				width: "narrow",
				context: "formatting"
			});
			case "EEEEEE": return n.day(e, {
				width: "short",
				context: "formatting"
			}) || n.day(e, {
				width: "narrow",
				context: "formatting"
			});
			default: return n.day(e, {
				width: "wide",
				context: "formatting"
			}) || n.day(e, {
				width: "abbreviated",
				context: "formatting"
			}) || n.day(e, {
				width: "short",
				context: "formatting"
			}) || n.day(e, {
				width: "narrow",
				context: "formatting"
			});
		}
	}
	validate(e, t) {
		return t >= 0 && t <= 6;
	}
	set(e, t, n, r) {
		return e = Fi(e, n, r), e.setHours(0, 0, 0, 0), e;
	}
	incompatibleTokens = [
		"D",
		"i",
		"e",
		"c",
		"t",
		"T"
	];
}, Li = class extends oi {
	priority = 90;
	parse(e, t, n, r) {
		let i = (e) => {
			let t = Math.floor((e - 1) / 7) * 7;
			return (e + r.weekStartsOn + 6) % 7 + t;
		};
		switch (t) {
			case "e":
			case "ee": return ui(mi(t.length, e), i);
			case "eo": return ui(n.ordinalNumber(e, { unit: "day" }), i);
			case "eee": return n.day(e, {
				width: "abbreviated",
				context: "formatting"
			}) || n.day(e, {
				width: "short",
				context: "formatting"
			}) || n.day(e, {
				width: "narrow",
				context: "formatting"
			});
			case "eeeee": return n.day(e, {
				width: "narrow",
				context: "formatting"
			});
			case "eeeeee": return n.day(e, {
				width: "short",
				context: "formatting"
			}) || n.day(e, {
				width: "narrow",
				context: "formatting"
			});
			default: return n.day(e, {
				width: "wide",
				context: "formatting"
			}) || n.day(e, {
				width: "abbreviated",
				context: "formatting"
			}) || n.day(e, {
				width: "short",
				context: "formatting"
			}) || n.day(e, {
				width: "narrow",
				context: "formatting"
			});
		}
	}
	validate(e, t) {
		return t >= 0 && t <= 6;
	}
	set(e, t, n, r) {
		return e = Fi(e, n, r), e.setHours(0, 0, 0, 0), e;
	}
	incompatibleTokens = [
		"y",
		"R",
		"u",
		"q",
		"Q",
		"M",
		"L",
		"I",
		"d",
		"D",
		"E",
		"i",
		"c",
		"t",
		"T"
	];
}, Ri = class extends oi {
	priority = 90;
	parse(e, t, n, r) {
		let i = (e) => {
			let t = Math.floor((e - 1) / 7) * 7;
			return (e + r.weekStartsOn + 6) % 7 + t;
		};
		switch (t) {
			case "c":
			case "cc": return ui(mi(t.length, e), i);
			case "co": return ui(n.ordinalNumber(e, { unit: "day" }), i);
			case "ccc": return n.day(e, {
				width: "abbreviated",
				context: "standalone"
			}) || n.day(e, {
				width: "short",
				context: "standalone"
			}) || n.day(e, {
				width: "narrow",
				context: "standalone"
			});
			case "ccccc": return n.day(e, {
				width: "narrow",
				context: "standalone"
			});
			case "cccccc": return n.day(e, {
				width: "short",
				context: "standalone"
			}) || n.day(e, {
				width: "narrow",
				context: "standalone"
			});
			default: return n.day(e, {
				width: "wide",
				context: "standalone"
			}) || n.day(e, {
				width: "abbreviated",
				context: "standalone"
			}) || n.day(e, {
				width: "short",
				context: "standalone"
			}) || n.day(e, {
				width: "narrow",
				context: "standalone"
			});
		}
	}
	validate(e, t) {
		return t >= 0 && t <= 6;
	}
	set(e, t, n, r) {
		return e = Fi(e, n, r), e.setHours(0, 0, 0, 0), e;
	}
	incompatibleTokens = [
		"y",
		"R",
		"u",
		"q",
		"Q",
		"M",
		"L",
		"I",
		"d",
		"D",
		"E",
		"i",
		"e",
		"t",
		"T"
	];
};
// node_modules/date-fns/setISODay.js
function zi(e, t, n) {
	let r = Y(e, n?.in);
	return yn(r, t - Jr(r, n), n);
}
// node_modules/date-fns/parse/_lib/parsers/ISODayParser.js
var Bi = class extends oi {
	priority = 90;
	parse(e, t, n) {
		let r = (e) => e === 0 ? 7 : e;
		switch (t) {
			case "i":
			case "ii": return mi(t.length, e);
			case "io": return n.ordinalNumber(e, { unit: "day" });
			case "iii": return ui(n.day(e, {
				width: "abbreviated",
				context: "formatting"
			}) || n.day(e, {
				width: "short",
				context: "formatting"
			}) || n.day(e, {
				width: "narrow",
				context: "formatting"
			}), r);
			case "iiiii": return ui(n.day(e, {
				width: "narrow",
				context: "formatting"
			}), r);
			case "iiiiii": return ui(n.day(e, {
				width: "short",
				context: "formatting"
			}) || n.day(e, {
				width: "narrow",
				context: "formatting"
			}), r);
			default: return ui(n.day(e, {
				width: "wide",
				context: "formatting"
			}) || n.day(e, {
				width: "abbreviated",
				context: "formatting"
			}) || n.day(e, {
				width: "short",
				context: "formatting"
			}) || n.day(e, {
				width: "narrow",
				context: "formatting"
			}), r);
		}
	}
	validate(e, t) {
		return t >= 1 && t <= 7;
	}
	set(e, t, n) {
		return e = zi(e, n), e.setHours(0, 0, 0, 0), e;
	}
	incompatibleTokens = [
		"y",
		"Y",
		"u",
		"q",
		"Q",
		"M",
		"L",
		"w",
		"d",
		"D",
		"E",
		"e",
		"c",
		"t",
		"T"
	];
}, Vi = class extends oi {
	priority = 80;
	parse(e, t, n) {
		switch (t) {
			case "a":
			case "aa":
			case "aaa": return n.dayPeriod(e, {
				width: "abbreviated",
				context: "formatting"
			}) || n.dayPeriod(e, {
				width: "narrow",
				context: "formatting"
			});
			case "aaaaa": return n.dayPeriod(e, {
				width: "narrow",
				context: "formatting"
			});
			default: return n.dayPeriod(e, {
				width: "wide",
				context: "formatting"
			}) || n.dayPeriod(e, {
				width: "abbreviated",
				context: "formatting"
			}) || n.dayPeriod(e, {
				width: "narrow",
				context: "formatting"
			});
		}
	}
	set(e, t, n) {
		return e.setHours(gi(n), 0, 0, 0), e;
	}
	incompatibleTokens = [
		"b",
		"B",
		"H",
		"k",
		"t",
		"T"
	];
}, Hi = class extends oi {
	priority = 80;
	parse(e, t, n) {
		switch (t) {
			case "b":
			case "bb":
			case "bbb": return n.dayPeriod(e, {
				width: "abbreviated",
				context: "formatting"
			}) || n.dayPeriod(e, {
				width: "narrow",
				context: "formatting"
			});
			case "bbbbb": return n.dayPeriod(e, {
				width: "narrow",
				context: "formatting"
			});
			default: return n.dayPeriod(e, {
				width: "wide",
				context: "formatting"
			}) || n.dayPeriod(e, {
				width: "abbreviated",
				context: "formatting"
			}) || n.dayPeriod(e, {
				width: "narrow",
				context: "formatting"
			});
		}
	}
	set(e, t, n) {
		return e.setHours(gi(n), 0, 0, 0), e;
	}
	incompatibleTokens = [
		"a",
		"B",
		"H",
		"k",
		"t",
		"T"
	];
}, Ui = class extends oi {
	priority = 80;
	parse(e, t, n) {
		switch (t) {
			case "B":
			case "BB":
			case "BBB": return n.dayPeriod(e, {
				width: "abbreviated",
				context: "formatting"
			}) || n.dayPeriod(e, {
				width: "narrow",
				context: "formatting"
			});
			case "BBBBB": return n.dayPeriod(e, {
				width: "narrow",
				context: "formatting"
			});
			default: return n.dayPeriod(e, {
				width: "wide",
				context: "formatting"
			}) || n.dayPeriod(e, {
				width: "abbreviated",
				context: "formatting"
			}) || n.dayPeriod(e, {
				width: "narrow",
				context: "formatting"
			});
		}
	}
	set(e, t, n) {
		return e.setHours(gi(n), 0, 0, 0), e;
	}
	incompatibleTokens = [
		"a",
		"b",
		"t",
		"T"
	];
}, Wi = class extends oi {
	priority = 70;
	parse(e, t, n) {
		switch (t) {
			case "h": return di(ci.hour12h, e);
			case "ho": return n.ordinalNumber(e, { unit: "hour" });
			default: return mi(t.length, e);
		}
	}
	validate(e, t) {
		return t >= 1 && t <= 12;
	}
	set(e, t, n) {
		let r = e.getHours() >= 12;
		return r && n < 12 ? e.setHours(n + 12, 0, 0, 0) : !r && n === 12 ? e.setHours(0, 0, 0, 0) : e.setHours(n, 0, 0, 0), e;
	}
	incompatibleTokens = [
		"H",
		"K",
		"k",
		"t",
		"T"
	];
}, Gi = class extends oi {
	priority = 70;
	parse(e, t, n) {
		switch (t) {
			case "H": return di(ci.hour23h, e);
			case "Ho": return n.ordinalNumber(e, { unit: "hour" });
			default: return mi(t.length, e);
		}
	}
	validate(e, t) {
		return t >= 0 && t <= 23;
	}
	set(e, t, n) {
		return e.setHours(n, 0, 0, 0), e;
	}
	incompatibleTokens = [
		"a",
		"b",
		"h",
		"K",
		"k",
		"t",
		"T"
	];
}, Ki = class extends oi {
	priority = 70;
	parse(e, t, n) {
		switch (t) {
			case "K": return di(ci.hour11h, e);
			case "Ko": return n.ordinalNumber(e, { unit: "hour" });
			default: return mi(t.length, e);
		}
	}
	validate(e, t) {
		return t >= 0 && t <= 11;
	}
	set(e, t, n) {
		return e.getHours() >= 12 && n < 12 ? e.setHours(n + 12, 0, 0, 0) : e.setHours(n, 0, 0, 0), e;
	}
	incompatibleTokens = [
		"h",
		"H",
		"k",
		"t",
		"T"
	];
}, qi = class extends oi {
	priority = 70;
	parse(e, t, n) {
		switch (t) {
			case "k": return di(ci.hour24h, e);
			case "ko": return n.ordinalNumber(e, { unit: "hour" });
			default: return mi(t.length, e);
		}
	}
	validate(e, t) {
		return t >= 1 && t <= 24;
	}
	set(e, t, n) {
		let r = n <= 24 ? n % 24 : n;
		return e.setHours(r, 0, 0, 0), e;
	}
	incompatibleTokens = [
		"a",
		"b",
		"h",
		"H",
		"K",
		"t",
		"T"
	];
}, Ji = class extends oi {
	priority = 60;
	parse(e, t, n) {
		switch (t) {
			case "m": return di(ci.minute, e);
			case "mo": return n.ordinalNumber(e, { unit: "minute" });
			default: return mi(t.length, e);
		}
	}
	validate(e, t) {
		return t >= 0 && t <= 59;
	}
	set(e, t, n) {
		return e.setMinutes(n, 0, 0), e;
	}
	incompatibleTokens = ["t", "T"];
}, Yi = class extends oi {
	priority = 50;
	parse(e, t, n) {
		switch (t) {
			case "s": return di(ci.second, e);
			case "so": return n.ordinalNumber(e, { unit: "second" });
			default: return mi(t.length, e);
		}
	}
	validate(e, t) {
		return t >= 0 && t <= 59;
	}
	set(e, t, n) {
		return e.setSeconds(n, 0), e;
	}
	incompatibleTokens = ["t", "T"];
}, Xi = class extends oi {
	priority = 30;
	parse(e, t) {
		return ui(mi(t.length, e), (e) => Math.trunc(e * 10 ** (-t.length + 3)));
	}
	set(e, t, n) {
		return e.setMilliseconds(n), e;
	}
	incompatibleTokens = ["t", "T"];
}, Zi = class extends oi {
	priority = 10;
	parse(e, t) {
		switch (t) {
			case "X": return fi(li.basicOptionalMinutes, e);
			case "XX": return fi(li.basic, e);
			case "XXXX": return fi(li.basicOptionalSeconds, e);
			case "XXXXX": return fi(li.extendedOptionalSeconds, e);
			default: return fi(li.extended, e);
		}
	}
	set(e, t, n) {
		return t.timestampIsSet ? e : vn(e, e.getTime() - Dn(e) - n);
	}
	incompatibleTokens = [
		"t",
		"T",
		"x"
	];
}, Qi = class extends oi {
	priority = 10;
	parse(e, t) {
		switch (t) {
			case "x": return fi(li.basicOptionalMinutes, e);
			case "xx": return fi(li.basic, e);
			case "xxxx": return fi(li.basicOptionalSeconds, e);
			case "xxxxx": return fi(li.extendedOptionalSeconds, e);
			default: return fi(li.extended, e);
		}
	}
	set(e, t, n) {
		return t.timestampIsSet ? e : vn(e, e.getTime() - Dn(e) - n);
	}
	incompatibleTokens = [
		"t",
		"T",
		"X"
	];
}, $i = class extends oi {
	priority = 40;
	parse(e) {
		return pi(e);
	}
	set(e, t, n) {
		return [vn(e, n * 1e3), { timestampIsSet: !0 }];
	}
	incompatibleTokens = "*";
}, ea = class extends oi {
	priority = 20;
	parse(e) {
		return pi(e);
	}
	set(e, t, n) {
		return [vn(e, n), { timestampIsSet: !0 }];
	}
	incompatibleTokens = "*";
}, ta = {
	G: new si(),
	y: new yi(),
	Y: new bi(),
	R: new xi(),
	u: new Si(),
	Q: new Ci(),
	q: new wi(),
	M: new Ti(),
	L: new Ei(),
	w: new Oi(),
	I: new Ai(),
	d: new Ni(),
	D: new Pi(),
	E: new Ii(),
	e: new Li(),
	c: new Ri(),
	i: new Bi(),
	a: new Vi(),
	b: new Hi(),
	B: new Ui(),
	h: new Wi(),
	H: new Gi(),
	K: new Ki(),
	k: new qi(),
	m: new Ji(),
	s: new Yi(),
	S: new Xi(),
	X: new Zi(),
	x: new Qi(),
	t: new $i(),
	T: new ea()
}, na = /[yYQqMLwIdDecihHKkms]o|(\w)\1*|''|'(''|[^'])+('|$)|./g, ra = /P+p+|P+|p+|''|'(''|[^'])+('|$)|./g, ia = /^'([^]*?)'?$/, aa = /''/g, oa = /\S/, sa = /[a-zA-Z]/;
function ca(e, t, n, r) {
	let i = () => vn(r?.in || n, NaN), a = Kr(), o = r?.locale ?? a.locale ?? mr, s = r?.firstWeekContainsDate ?? r?.locale?.options?.firstWeekContainsDate ?? a.firstWeekContainsDate ?? a.locale?.options?.firstWeekContainsDate ?? 1, c = r?.weekStartsOn ?? r?.locale?.options?.weekStartsOn ?? a.weekStartsOn ?? a.locale?.options?.weekStartsOn ?? 0;
	if (!t) return e ? i() : Y(n, r?.in);
	let l = {
		firstWeekContainsDate: s,
		weekStartsOn: c,
		locale: o
	}, u = [new ai(r?.in, n)], d = t.match(ra).map((e) => {
		let t = e[0];
		return t in kr ? (0, kr[t])(e, o.formatLong) : e;
	}).join("").match(na), f = [];
	for (let n of d) {
		!r?.useAdditionalWeekYearTokens && Pr(n) && Fr(n, t, e), !r?.useAdditionalDayOfYearTokens && Nr(n) && Fr(n, t, e);
		let a = n[0], s = ta[a];
		if (s) {
			let { incompatibleTokens: t } = s;
			if (Array.isArray(t)) {
				let e = f.find((e) => t.includes(e.token) || e.token === a);
				if (e) throw RangeError(`The format string mustn't contain \`${e.fullToken}\` and \`${n}\` at the same time`);
			} else if (s.incompatibleTokens === "*" && f.length > 0) throw RangeError(`The format string mustn't contain \`${n}\` and any other token at the same time`);
			f.push({
				token: a,
				fullToken: n
			});
			let r = s.run(e, n, o.match, l);
			if (!r) return i();
			u.push(r.setter), e = r.rest;
		} else {
			if (a.match(sa)) throw RangeError("Format string contains an unescaped latin alphabet character `" + a + "`");
			if (n === "''" ? n = "'" : a === "'" && (n = la(n)), e.indexOf(n) === 0) e = e.slice(n.length);
			else return i();
		}
	}
	if (e.length > 0 && oa.test(e)) return i();
	let p = u.map((e) => e.priority).sort((e, t) => t - e).filter((e, t, n) => n.indexOf(e) === t).map((e) => u.filter((t) => t.priority === e).sort((e, t) => t.subPriority - e.subPriority)).map((e) => e[0]), m = Y(n, r?.in);
	if (isNaN(+m)) return i();
	let h = {};
	for (let e of p) {
		if (!e.validate(m, l)) return i();
		let t = e.set(m, h, l);
		Array.isArray(t) ? (m = t[0], Object.assign(h, t[1])) : m = t;
	}
	return m;
}
function la(e) {
	return e.match(ia)[1].replace(aa, "'");
}
// node_modules/date-fns/isSameWeek.js
function ua(e, t, n) {
	let [r, i] = On(n?.in, e, t);
	return +wn(r, n) == +wn(i, n);
}
// node_modules/date-fns/isSameQuarter.js
function da(e, t, n) {
	let [r, i] = On(n?.in, e, t);
	return +Yn(r) == +Yn(i);
}
// node_modules/date-fns/subDays.js
function fa(e, t, n) {
	return yn(e, -t, n);
}
// node_modules/date-fns/roundToNearestMinutes.js
function pa(e, t) {
	let n = t?.nearestTo ?? 1;
	if (n < 1 || n > 30) return vn(e, NaN);
	let r = Y(e, t?.in), i = r.getSeconds() / 60, a = r.getMilliseconds() / 1e3 / 60, o = r.getMinutes() + i + a, s = Vn(t?.roundingMethod ?? "round")(o / n) * n;
	return r.setMinutes(s, 0, 0), r;
}
// node_modules/date-fns/setMonth.js
function ma(e, t, n) {
	let r = Y(e, n?.in), i = r.getFullYear(), a = r.getDate(), o = vn(n?.in || e, 0);
	o.setFullYear(i, t, 15), o.setHours(0, 0, 0, 0);
	let s = Gr(o);
	return r.setMonth(t, Math.min(a, s)), r;
}
// node_modules/date-fns/set.js
function Q(e, t, n) {
	let r = Y(e, n?.in);
	return isNaN(+r) ? vn(n?.in || e, NaN) : (t.year != null && r.setFullYear(t.year), t.month != null && (r = ma(r, t.month)), t.date != null && r.setDate(t.date), t.hours != null && r.setHours(t.hours), t.minutes != null && r.setMinutes(t.minutes), t.seconds != null && r.setSeconds(t.seconds), t.milliseconds != null && r.setMilliseconds(t.milliseconds), r);
}
// node_modules/date-fns/setMilliseconds.js
function ha(e, t, n) {
	let r = Y(e, n?.in);
	return r.setMilliseconds(t), r;
}
// node_modules/date-fns/setSeconds.js
function ga(e, t, n) {
	let r = Y(e, n?.in);
	return r.setSeconds(t), r;
}
// node_modules/date-fns/setYear.js
function _a(e, t, n) {
	let r = Y(e, n?.in);
	return isNaN(+r) ? vn(n?.in || e, NaN) : (r.setFullYear(t), r);
}
// node_modules/date-fns/subMonths.js
function va(e, t, n) {
	return bn(e, -t, n);
}
// node_modules/date-fns/sub.js
function ya(e, t, n) {
	let { years: r = 0, months: i = 0, weeks: a = 0, days: o = 0, hours: s = 0, minutes: c = 0, seconds: l = 0 } = t, u = fa(va(e, i + r * 12, n), o + a * 7, n), d = (l + (c + s * 60) * 60) * 1e3;
	return vn(n?.in || e, +u - d);
}
// node_modules/date-fns/subYears.js
function ba(e, t, n) {
	return Nn(e, -t, n);
}
// node_modules/@date-fns/tz/tzName/index.js
function xa(e, t, n = "long") {
	return new Intl.DateTimeFormat("en-US", {
		hour: "numeric",
		timeZone: e,
		timeZoneName: n
	}).format(t).split(/\s/g).slice(2).join(" ");
}
// node_modules/@date-fns/tz/tzOffset/index.js
var Sa = {}, Ca = {};
function wa(e, t) {
	try {
		let n = (Sa[e] ||= new Intl.DateTimeFormat("en-US", {
			timeZone: e,
			timeZoneName: "longOffset"
		}).format)(t).split("GMT")[1];
		return n in Ca ? Ca[n] : Ea(n, n.split(":"));
	} catch {
		if (e in Ca) return Ca[e];
		let t = e?.match(Ta);
		return t ? Ea(e, t.slice(1)) : NaN;
	}
}
var Ta = /([+-]\d\d):?(\d\d)?/;
function Ea(e, t) {
	let n = +(t[0] || 0), r = +(t[1] || 0), i = (t[2] || 0) / 60;
	return Ca[e] = n * 60 + r > 0 ? n * 60 + r + i : n * 60 - r - i;
}
// node_modules/@date-fns/tz/date/mini.js
var Da = class e extends Date {
	constructor(...e) {
		super(), e.length > 1 && typeof e[e.length - 1] == "string" && (this.timeZone = e.pop()), this.internal = /* @__PURE__ */ new Date(), isNaN(wa(this.timeZone, this)) ? this.setTime(NaN) : e.length ? typeof e[0] == "number" && (e.length === 1 || e.length === 2 && typeof e[1] != "number") ? this.setTime(e[0]) : typeof e[0] == "string" ? this.setTime(+new Date(e[0])) : e[0] instanceof Date ? this.setTime(+e[0]) : (this.setTime(+new Date(...e)), ja(this, e)) : this.setTime(Date.now());
	}
	static tz(t, ...n) {
		return n.length ? new e(...n, t) : new e(Date.now(), t);
	}
	withTimeZone(t) {
		return new e(+this, t);
	}
	getTimezoneOffset() {
		let e = -wa(this.timeZone, this);
		return e > 0 ? Math.floor(e) : Math.ceil(e);
	}
	setTime(e) {
		return Date.prototype.setTime.apply(this, arguments), ka(this), +this;
	}
	[Symbol.for("constructDateFrom")](t) {
		return new e(+new Date(t), this.timeZone);
	}
}, Oa = /^(get|set)(?!UTC)/;
Object.getOwnPropertyNames(Date.prototype).forEach((e) => {
	if (!Oa.test(e)) return;
	let t = e.replace(Oa, "$1UTC");
	Da.prototype[t] && (e.startsWith("get") ? Da.prototype[e] = function() {
		return this.internal[t]();
	} : (Da.prototype[e] = function() {
		return Date.prototype[t].apply(this.internal, arguments), Aa(this), +this;
	}, Da.prototype[t] = function() {
		return Date.prototype[t].apply(this, arguments), ka(this), +this;
	}));
});
function ka(e) {
	e.internal.setTime(+e), e.internal.setUTCSeconds(e.internal.getUTCSeconds() - Math.round(-wa(e.timeZone, e) * 60));
}
function Aa(e) {
	Date.prototype.setFullYear.call(e, e.internal.getUTCFullYear(), e.internal.getUTCMonth(), e.internal.getUTCDate()), Date.prototype.setHours.call(e, e.internal.getUTCHours(), e.internal.getUTCMinutes(), e.internal.getUTCSeconds(), e.internal.getUTCMilliseconds()), ja(e);
}
function ja(e, t) {
	let n = Array.isArray(t) ? Ma(t) : +e.internal, r = wa(e.timeZone, e), i = r > 0 ? Math.floor(r) : Math.ceil(r), a = /* @__PURE__ */ new Date(+e);
	a.setUTCHours(a.getUTCHours() - 1);
	let o = -(/* @__PURE__ */ new Date(+e)).getTimezoneOffset(), s = -(/* @__PURE__ */ new Date(+a)).getTimezoneOffset(), c = o - s, l = o;
	if (c && o !== i && Date.prototype.getHours.apply(e) !== (Array.isArray(t) ? t[3] || 0 : e.internal.getUTCHours())) {
		let t = /* @__PURE__ */ new Date(+e), n = o - i;
		n && t.setUTCMinutes(t.getUTCMinutes() + n);
		let r = wa(e.timeZone, t);
		(r > 0 ? Math.floor(r) : Math.ceil(r)) === i && (l = s);
	}
	let u = l - i;
	u && Date.prototype.setUTCMinutes.call(e, Date.prototype.getUTCMinutes.call(e) + u);
	let d = /* @__PURE__ */ new Date(+e);
	d.setUTCSeconds(0);
	let f = o > 0 ? d.getSeconds() : (d.getSeconds() - 60) % 60, p = Math.round(-(wa(e.timeZone, e) * 60)) % 60;
	(p || f) && Date.prototype.setUTCSeconds.call(e, Date.prototype.getUTCSeconds.call(e) + p + f);
	let m = wa(e.timeZone, e), h = m > 0 ? Math.floor(m) : Math.ceil(m), g = -(/* @__PURE__ */ new Date(+e)).getTimezoneOffset() - h, _ = h !== i, v = g - u, y = h - i, b = n - h * 60 * 1e3, x = y > 0 && Na(e) - n === y * 60 * 1e3 && Na(e, b) !== n;
	if (_ && v && !x) {
		Date.prototype.setUTCMinutes.call(e, Date.prototype.getUTCMinutes.call(e) + v);
		let t = wa(e.timeZone, e), n = h - (t > 0 ? Math.floor(t) : Math.ceil(t));
		n && v < 0 && Date.prototype.setUTCMinutes.call(e, Date.prototype.getUTCMinutes.call(e) + n);
	}
	ka(e);
	let S = (t ? n : n + p * 1e3) - +e.internal;
	S && Math.abs(S) < 18e5 && (Date.prototype.setTime.call(e, +e + S), ka(e));
}
function Ma(e) {
	return Date.UTC(e[0], e.length > 1 ? e[1] : 0, e.length > 2 ? e[2] : 1, ...e.slice(3));
}
function Na(e, t) {
	let n = new Date(t ?? +e);
	return n.setUTCSeconds(n.getUTCSeconds() - Math.round(-wa(e.timeZone, n) * 60)), +n;
}
// node_modules/@date-fns/tz/date/index.js
var Pa = class e extends Da {
	static tz(t, ...n) {
		return n.length ? new e(...n, t) : new e(Date.now(), t);
	}
	toISOString() {
		let [e, t, n] = this.tzComponents(), r = `${e}${t}:${n}`;
		return this.internal.toISOString().slice(0, -1) + r;
	}
	toString() {
		return `${this.toDateString()} ${this.toTimeString()}`;
	}
	toDateString() {
		let [e, t, n, r] = this.internal.toUTCString().split(" ");
		return `${e?.slice(0, -1)} ${n} ${t} ${r}`;
	}
	toTimeString() {
		let e = this.internal.toUTCString().split(" ")[4], [t, n, r] = this.tzComponents();
		return `${e} GMT${t}${n}${r} (${xa(this.timeZone, this)})`;
	}
	toLocaleString(e, t) {
		return Date.prototype.toLocaleString.call(this, e, {
			...t,
			timeZone: t?.timeZone || this.timeZone
		});
	}
	toLocaleDateString(e, t) {
		return Date.prototype.toLocaleDateString.call(this, e, {
			...t,
			timeZone: t?.timeZone || this.timeZone
		});
	}
	toLocaleTimeString(e, t) {
		return Date.prototype.toLocaleTimeString.call(this, e, {
			...t,
			timeZone: t?.timeZone || this.timeZone
		});
	}
	tzComponents() {
		let e = this.getTimezoneOffset();
		return [
			e > 0 ? "-" : "+",
			String(Math.floor(Math.abs(e) / 60)).padStart(2, "0"),
			String(Math.abs(e) % 60).padStart(2, "0")
		];
	}
	withTimeZone(t) {
		return new e(+this, t);
	}
	[Symbol.for("constructDateFrom")](t) {
		return new e(+new Date(t), this.timeZone);
	}
};
// node_modules/@vuepic/vue-datepicker/dist/vue-datepicker.js
function Fa() {
	return m("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		viewBox: "0 0 32 32",
		fill: "currentColor",
		"aria-hidden": "true",
		class: "dp--icon",
		role: "img"
	}, [
		m("path", { d: "M29.333 8c0-2.208-1.792-4-4-4h-18.667c-2.208 0-4 1.792-4 4v18.667c0 2.208 1.792 4 4 4h18.667c2.208 0 4-1.792 4-4v-18.667zM26.667 8v18.667c0 0.736-0.597 1.333-1.333 1.333 0 0-18.667 0-18.667 0-0.736 0-1.333-0.597-1.333-1.333 0 0 0-18.667 0-18.667 0-0.736 0.597-1.333 1.333-1.333 0 0 18.667 0 18.667 0 0.736 0 1.333 0.597 1.333 1.333z" }),
		m("path", { d: "M20 2.667v5.333c0 0.736 0.597 1.333 1.333 1.333s1.333-0.597 1.333-1.333v-5.333c0-0.736-0.597-1.333-1.333-1.333s-1.333 0.597-1.333 1.333z" }),
		m("path", { d: "M9.333 2.667v5.333c0 0.736 0.597 1.333 1.333 1.333s1.333-0.597 1.333-1.333v-5.333c0-0.736-0.597-1.333-1.333-1.333s-1.333 0.597-1.333 1.333z" }),
		m("path", { d: "M4 14.667h24c0.736 0 1.333-0.597 1.333-1.333s-0.597-1.333-1.333-1.333h-24c-0.736 0-1.333 0.597-1.333 1.333s0.597 1.333 1.333 1.333z" })
	]);
}
function Ia() {
	return m("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		viewBox: "0 0 32 32",
		fill: "currentColor",
		"aria-hidden": "true",
		class: "dp--icon",
		role: "img"
	}, [m("path", { d: "M23.057 7.057l-16 16c-0.52 0.52-0.52 1.365 0 1.885s1.365 0.52 1.885 0l16-16c0.52-0.52 0.52-1.365 0-1.885s-1.365-0.52-1.885 0z" }), m("path", { d: "M7.057 8.943l16 16c0.52 0.52 1.365 0.52 1.885 0s0.52-1.365 0-1.885l-16-16c-0.52-0.52-1.365-0.52-1.885 0s-0.52 1.365 0 1.885z" })]);
}
function La() {
	return m("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		viewBox: "0 0 32 32",
		fill: "currentColor",
		"aria-hidden": "true",
		class: "dp--icon",
		role: "img"
	}, [m("path", { d: "M20.943 23.057l-7.057-7.057c0 0 7.057-7.057 7.057-7.057 0.52-0.52 0.52-1.365 0-1.885s-1.365-0.52-1.885 0l-8 8c-0.521 0.521-0.521 1.365 0 1.885l8 8c0.52 0.52 1.365 0.52 1.885 0s0.52-1.365 0-1.885z" })]);
}
function Ra() {
	return m("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		viewBox: "0 0 32 32",
		fill: "currentColor",
		"aria-hidden": "true",
		class: "dp--icon",
		role: "img"
	}, [m("path", { d: "M12.943 24.943l8-8c0.521-0.521 0.521-1.365 0-1.885l-8-8c-0.52-0.52-1.365-0.52-1.885 0s-0.52 1.365 0 1.885l7.057 7.057c0 0-7.057 7.057-7.057 7.057-0.52 0.52-0.52 1.365 0 1.885s1.365 0.52 1.885 0z" })]);
}
function za() {
	return m("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		viewBox: "0 0 32 32",
		fill: "currentColor",
		"aria-hidden": "true",
		class: "dp--icon",
		role: "img"
	}, [m("path", { d: "M16 1.333c-8.095 0-14.667 6.572-14.667 14.667s6.572 14.667 14.667 14.667c8.095 0 14.667-6.572 14.667-14.667s-6.572-14.667-14.667-14.667zM16 4c6.623 0 12 5.377 12 12s-5.377 12-12 12c-6.623 0-12-5.377-12-12s5.377-12 12-12z" }), m("path", { d: "M14.667 8v8c0 0.505 0.285 0.967 0.737 1.193l5.333 2.667c0.658 0.329 1.46 0.062 1.789-0.596s0.062-1.46-0.596-1.789l-4.596-2.298c0 0 0-7.176 0-7.176 0-0.736-0.597-1.333-1.333-1.333s-1.333 0.597-1.333 1.333z" })]);
}
function Ba() {
	return m("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		viewBox: "0 0 32 32",
		fill: "currentColor",
		"aria-hidden": "true",
		class: "dp--icon",
		role: "img"
	}, [m("path", { d: "M24.943 19.057l-8-8c-0.521-0.521-1.365-0.521-1.885 0l-8 8c-0.52 0.52-0.52 1.365 0 1.885s1.365 0.52 1.885 0l7.057-7.057c0 0 7.057 7.057 7.057 7.057 0.52 0.52 1.365 0.52 1.885 0s0.52-1.365 0-1.885z" })]);
}
function Va() {
	return m("svg", {
		xmlns: "http://www.w3.org/2000/svg",
		viewBox: "0 0 32 32",
		fill: "currentColor",
		"aria-hidden": "true",
		class: "dp--icon",
		role: "img"
	}, [m("path", { d: "M7.057 12.943l8 8c0.521 0.521 1.365 0.521 1.885 0l8-8c0.52-0.52 0.52-1.365 0-1.885s-1.365-0.52-1.885 0l-7.057 7.057c0 0-7.057-7.057-7.057-7.057-0.52-0.52-1.365-0.52-1.885 0s-0.52 1.365 0 1.885z" })]);
}
var Ha = Symbol("ContextKey"), Ua = (e, t) => {
	let { setTimeModelValue: n } = Po(), i = No(e), a = A(null), o = O({
		menuFocused: !1,
		shiftKeyInMenu: !1,
		isInputFocused: !1,
		isTextInputDate: !1,
		arrowNavigationLevel: 0,
		actionInMenu: !1
	}), s = i.getDate(/* @__PURE__ */ new Date()), c = A(""), l = A([{
		month: X(s),
		year: Z(s)
	}]), u = O({
		hours: 0,
		minutes: 0,
		seconds: 0
	});
	n(u, null, s, i.range.value.enabled);
	let d = r({
		get: () => a.value,
		set: (e) => {
			a.value = e;
		}
	}), f = r(() => (e) => l.value[e] ? l.value[e].month : 0), p = r(() => (e) => l.value[e] ? l.value[e].year : 0);
	D(Ha, {
		rootProps: e,
		defaults: i,
		modelValue: d,
		state: k(o),
		rootEmit: t,
		calendars: l,
		month: f,
		year: p,
		time: u,
		today: s,
		inputValue: c,
		setState: (e, t) => {
			o[e] = t;
		},
		updateTime: () => {
			n(u, d.value, s, i.range.value.enabled);
		},
		getDate: i.getDate,
		getDateFromParts: i.getDateFromParts
	});
}, Wa = /* @__PURE__ */ function(e) {
	return e.month = "month", e.year = "year", e;
}({}), Ga = /* @__PURE__ */ function(e) {
	return e.header = "header", e.calendar = "calendar", e.timePicker = "timePicker", e;
}({}), Ka = /* @__PURE__ */ function(e) {
	return e.month = "month", e.year = "year", e.calendar = "calendar", e.time = "time", e.minutes = "minutes", e.hours = "hours", e.seconds = "seconds", e;
}({}), qa = [
	"timestamp",
	"date",
	"iso"
], Ja = /* @__PURE__ */ function(e) {
	return e.up = "up", e.down = "down", e.left = "left", e.right = "right", e;
}({}), Ya = /* @__PURE__ */ function(e) {
	return e.arrowUp = "ArrowUp", e.arrowDown = "ArrowDown", e.arrowLeft = "ArrowLeft", e.arrowRight = "ArrowRight", e.enter = "Enter", e.space = " ", e.esc = "Escape", e.tab = "Tab", e.home = "Home", e.end = "End", e.pageUp = "PageUp", e.pageDown = "PageDown", e;
}({}), Xa = /* @__PURE__ */ function(e) {
	return e.MONTH_AND_YEAR = "MM-yyyy", e.YEAR = "yyyy", e.DATE = "dd-MM-yyyy", e;
}({}), Za = Symbol("FlowKey"), Qa = (e, t) => {
	let { rootEmit: n, rootProps: i, defaults: { timeConfig: a, flow: o } } = $(), s = A(), c = O({
		[Ga.timePicker]: !a.value.enableTimePicker || i.timePicker || i.monthPicker || i.quarterPicker,
		[Ga.calendar]: !1,
		[Ga.header]: !1
	}), l = r(() => i.monthPicker || i.timePicker || i.quarterPicker), u = (e) => {
		let t = o.value?.steps.at(0);
		if (o.value?.steps?.length) {
			if (!e && l.value) return p(t);
			e && (c[e] = !0), Object.keys(c).filter((e) => !c[e]).length || p(t);
		}
	}, d = (e, r = !1) => {
		if (o.value?.steps?.length && s.value === e) {
			let e = o.value.steps.at(o.value.steps.indexOf(s.value) + 1);
			e ? (s.value = e, n("flow-step", s.value), p()) : i.autoApply && !r && v().then(() => t("auto-apply"));
		}
	}, f = (t, n, ...r) => {
		s.value === t && e.value && e.value[n]?.(...r);
	}, p = (e) => {
		e && (s.value = e), f(Ka.month, "toggleMonthPicker", !0), f(Ka.year, "toggleYearPicker", !0), f(Ka.calendar, "toggleTimePicker", !1), f(Ka.time, "toggleTimePicker", !0), (s.value === Ka.hours || s.value === Ka.minutes || s.value === Ka.seconds) && f(s.value, "toggleTimePicker", !0, s.value);
	};
	return D(Za, {
		childMount: u,
		updateFlowStep: d,
		flowStep: k(s)
	}), { executeFlow: p };
}, $ = () => {
	let e = h(Ha);
	if (!e) throw Error("Can't use context");
	return e;
}, $a = () => {
	let e = h(Za);
	if (!e) throw Error("Can't use flow");
	return e;
}, eo = () => {
	let { rootProps: e, state: t, defaults: { textInput: n } } = $(), i = r(() => t.arrowNavigationLevel), a = A(-1), o = A(-1);
	H(i, (e, t) => {
		b(n.value.enabled && n.value.selectOnFocus ? !0 : e === 0 && t > 0);
	});
	let s = A([]), c = A(/* @__PURE__ */ new Map()), l = () => {
		let e = Array.from(document.querySelectorAll(`[data-dp-action-element="${i.value}"]`)), t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map();
		for (let r of e) {
			let e = r.getBoundingClientRect(), i = e.top, a = e.left;
			t.has(i) || t.set(i, []), t.get(i).push(r), n.set(r, {
				row: i,
				col: a
			});
		}
		s.value = Array.from(t.entries()).sort((e, t) => e[0] - t[0]).map(([e, t]) => u(t, n)), c.value = n;
	}, u = (e, t) => e.sort((e, n) => {
		let r = t.get(e), i = t.get(n);
		return r.col - i.col;
	}), d = (e, t) => {
		i.value === 0 && (a.value = e, o.value = t);
	}, f = (e) => {
		if (![
			Ya.arrowUp,
			Ya.arrowDown,
			Ya.arrowLeft,
			Ya.arrowRight
		].includes(e.key)) return;
		let t = document.activeElement;
		if (!t?.hasAttribute("data-dp-action-element")) return;
		l(), e.preventDefault();
		let n = -1, r = -1;
		for (let e = 0; e < s.value.length; e++) {
			let i = s.value[e].indexOf(t);
			if (i !== -1) {
				n = e, r = i;
				break;
			}
		}
		if (n !== -1) switch (e.key) {
			case Ya.arrowLeft: return p(n, r);
			case Ya.arrowRight: return m(n, r);
			case Ya.arrowUp: return h(n, r);
			case Ya.arrowDown: return g(n, r);
			default: return;
		}
	}, p = (e, t) => {
		if (t > 0) {
			let n = s.value[e][t - 1];
			d(e, t - 1), n && n.focus();
		}
	}, m = (e, t) => {
		if (t < s.value[e].length - 1) {
			let n = s.value[e][t + 1];
			d(e, t + 1), n && n.focus();
		}
	}, h = (e, t) => {
		if (e > 0) {
			let n = s.value[e - 1], r = Math.min(t, n.length - 1), i = n[r];
			d(e - 1, r), i && i.focus();
		}
	}, g = (e, t) => {
		if (e < s.value.length - 1) {
			let n = s.value[e + 1], r = Math.min(t, n.length - 1), i = n[r];
			d(e + 1, r), i && i.focus();
		}
	}, _ = () => {
		v().then(() => {
			l();
			let e = s.value[a.value]?.[o.value];
			e && y(e);
		});
	}, y = (e) => {
		requestAnimationFrame(() => {
			requestAnimationFrame(() => {
				e.focus({ preventScroll: !0 });
			});
		});
	}, b = (e) => {
		if (e) return _();
		let t = document.querySelector(`[data-dp-element-active="${i.value}"]`);
		if (t && !e) y(t);
		else {
			let e = document.querySelector(`[data-dp-focus-target="true"][data-dp-action-element="${i.value}"]`) ?? document.querySelector(`[data-dp-action-element="${i.value}"]`);
			e && y(e);
		}
	}, x = () => n.value.enabled && document.activeElement?.getAttribute("data-test-id") === "dp-input";
	C(() => {
		e.arrowNavigation && (x() || b(!1), document.addEventListener("keydown", f));
	}), T(() => {
		e.arrowNavigation && document.removeEventListener("keydown", f);
	});
}, to = () => {
	let { checkPartialRangeValue: e, checkRangeEnabled: t, isValidDate: n } = io(), { convertType: r, errorMapper: i } = Po(), { getDate: a, rootEmit: o, state: s, rootProps: c, inputValue: l, defaults: { textInput: u, range: d, multiDates: f, timeConfig: p, formats: m, weekStart: h }, modelValue: g, updateTime: _ } = $(), { setTime: v, getWeekFromDate: y } = Fo(), { formatSelectedDate: b, formatForTextInput: x } = Lo();
	H(g, (e, t) => {
		o("internal-model-change", g.value), JSON.stringify(t ?? {}) !== JSON.stringify(e ?? {}) && _();
	}, { deep: !0 }), H(d, (e, t) => {
		e.enabled !== t.enabled && (g.value = null, _());
	}), H(() => m.value.input, () => {
		R();
	}), H(() => c.locale, () => {
		R();
	});
	let S = (e) => e ? c.modelType ? B(e) : {
		hours: qr(e),
		minutes: Yr(e),
		seconds: p.value.enableSeconds ? Xr(e) : 0
	} : null, C = (e) => c.modelType ? B(e) : {
		month: X(e),
		year: Z(e)
	}, w = (n) => Array.isArray(n) ? f.value.enabled ? n.map((e) => T(e, _a(a(), e))) : t(() => [_a(a(), n[0]), n[1] ? _a(a(), n[1]) : e(d.value.partialRange)], d.value.enabled) : _a(a(), +n), T = (e, t) => (typeof e == "string" || typeof e == "number") && c.modelType ? z(e) : t, E = (e) => Array.isArray(e) ? [T(e[0], v(e[0])), T(e[1], v(e[1]))] : T(e, v(e)), D = (n) => {
		let r = Q(a(), { date: 1 });
		return Array.isArray(n) ? f.value.enabled ? n.map((e) => T(e, Q(r, {
			month: +e.month,
			year: +e.year
		}))) : t(() => [T(n[0], Q(r, {
			month: +n[0].month,
			year: +n[0].year
		})), T(n[1], n[1] ? Q(r, {
			month: +n[1].month,
			year: +n[1].year
		}) : e(d.value.partialRange))], d.value.enabled) : T(n, Q(r, {
			month: +n.month,
			year: +n.year
		}));
	}, O = (e) => {
		if (Array.isArray(e)) return e.map((e) => z(e));
		throw Error(i.dateArr("multi-dates"));
	}, k = (e) => {
		if (Array.isArray(e) && d.value.enabled) {
			let t = e[0], n = e[1];
			return [a(Array.isArray(t) ? t[0] : null), Array.isArray(n) && n.length ? a(n[0]) : null];
		}
		return a(e[0]);
	}, A = (n) => c.modelAuto ? Array.isArray(n) ? [z(n[0]), z(n[1])] : c.autoApply ? [z(n)] : [z(n), null] : Array.isArray(n) ? t(() => n[1] ? [z(n[0]), n[1] ? z(n[1]) : e(d.value.partialRange)] : [z(n[0])], d.value.enabled) : z(n), j = () => {
		Array.isArray(g.value) && d.value.enabled && g.value.length === 1 && g.value.push(e(d.value.partialRange));
	}, M = () => {
		let t = g.value;
		return [B(t[0]), t[1] ? B(t[1]) : e(d.value.partialRange)];
	}, N = () => Array.isArray(g.value) ? g.value[1] ? M() : B(r(g.value[0])) : [], P = () => (g.value || []).map((e) => B(e)), F = (e = !1) => (e || j(), c.modelAuto ? N() : f.value.enabled ? P() : Array.isArray(g.value) ? t(() => M(), d.value.enabled) : B(r(g.value))), I = (e) => !e || Array.isArray(e) && !e.length ? null : c.timePicker ? E(r(e)) : c.monthPicker ? D(r(e)) : c.yearPicker ? w(r(e)) : f.value.enabled ? O(r(e)) : c.weekPicker ? k(r(e)) : A(r(e)), ee = (e) => {
		if (s.isTextInputDate) return;
		let t = I(e);
		n(r(t)) ? (g.value = r(t), R()) : (g.value = null, l.value = "");
	}, L = () => g.value ? f.value.enabled ? g.value.map((e) => b(e)).join("; ") : u.value.enabled ? x() : b(g.value) : "", R = () => {
		l.value = L();
	}, z = (e) => c.modelType ? qa.includes(c.modelType) ? a(e) : c.modelType === "format" && typeof m.value.input == "string" ? ca(e, m.value.input, a(), { locale: c.locale }) : ca(e, c.modelType, a(), { locale: c.locale }) : a(e), B = (e) => e ? c.modelType ? c.modelType === "timestamp" ? +e : c.modelType === "iso" ? e.toISOString() : c.modelType === "format" && typeof m.value.input == "string" ? b(e) : b(e, c.modelType) : e : null, V = (e) => {
		o("update:model-value", e);
	}, te = (e) => Array.isArray(g.value) ? f.value.enabled ? g.value.map((t) => e(t)) : [e(g.value[0]), g.value[1] ? e(g.value[1]) : null] : e(r(g.value)), U = () => {
		if (Array.isArray(g.value)) {
			let e = y(g.value[0], h.value), t = g.value[1] ? y(g.value[1], h.value) : [];
			return [e.map((e) => a(e)), t.map((e) => a(e))];
		}
		return y(g.value, h.value).map((e) => a(e));
	}, W = (e) => V(r(te(e))), G = () => o("update:model-value", U());
	return {
		checkBeforeEmit: () => g.value ? d.value.enabled ? d.value.partialRange ? g.value.length >= 1 : g.value.length === 2 : !!g.value : !1,
		parseExternalModelValue: ee,
		formatInputValue: R,
		emitModelValue: () => (R(), c.monthPicker ? W(C) : c.timePicker ? W(S) : c.yearPicker ? W(Z) : c.weekPicker ? G() : V(F()))
	};
}, no = () => {
	let { defaults: { transitions: e } } = $(), t = r(() => (t) => e.value ? t ? e.value.open : e.value.close : ""), n = r(() => (t) => e.value ? t ? e.value.menuAppearTop : e.value.menuAppearBottom : "");
	return {
		transitionName: t,
		showTransition: !!e.value,
		menuTransition: n
	};
}, ro = (e) => {
	let { modelValue: t } = $();
	H(t, (t, n) => {
		e && JSON.stringify(t ?? {}) !== JSON.stringify(n ?? {}) && e();
	}, { deep: !0 });
}, io = () => {
	let { defaults: { safeDates: e, range: t, multiDates: n, filters: i, timeConfig: a }, rootProps: o, getDate: s } = $(), { getMapKeyType: c, getMapDate: l, errorMapper: u, convertType: d } = Po(), { isDateBefore: f, isDateAfter: p, isDateEqual: m, resetDate: h, getDaysInBetween: g, setTimeValue: _, getTimeObj: v, setTime: y } = Fo(), b = (t) => e.value.disabledDates ? typeof e.value.disabledDates == "function" ? e.value.disabledDates(s(t)) : !!l(t, e.value.disabledDates) : !1, x = (t) => e.value.maxDate ? o.yearPicker ? Z(t) > Z(e.value.maxDate) : p(t, e.value.maxDate) : !1, S = (t) => e.value.minDate ? o.yearPicker ? Z(t) < Z(e.value.minDate) : f(t, e.value.minDate) : !1, C = (e) => {
		if (!e) return !1;
		let t = x(e), n = S(e), r = b(e), a = i.value.months.map((e) => +e).includes(X(e)), s = i.value.weekDays?.length ? i.value.weekDays.some((t) => +t === Wr(e)) : !1, c = O(e), l = Z(e), u = l < +o.yearRange[0] || l > +o.yearRange[1];
		return !(t || n || r || a || u || s || c);
	}, w = (t, n) => f(...W(e.value.minDate, t, n)) || m(...W(e.value.minDate, t, n)), T = (t, n) => p(...W(e.value.maxDate, t, n)) || m(...W(e.value.maxDate, t, n)), E = (t, n, r) => {
		let i = !1;
		return e.value.maxDate && r && T(t, n) && (i = !0), e.value.minDate && !r && w(t, n) && (i = !0), i;
	}, D = (t, n, r, i) => {
		let a = !1;
		return i && (e.value.minDate || e.value.maxDate) ? e.value.minDate && e.value.maxDate ? a = E(t, n, r) : (e.value.minDate && w(t, n) || e.value.maxDate && T(t, n)) && (a = !0) : a = !0, a;
	}, O = (t) => Array.isArray(e.value.allowedDates) && !e.value.allowedDates.length ? !0 : e.value.allowedDates ? !l(t, e.value.allowedDates, c(o.monthPicker, o.yearPicker)) : !1, k = (e) => !C(e), A = (e) => !t.value.noDisabledRange || !Jn({
		start: e[0],
		end: e[1]
	}).some((e) => k(e)), j = (e) => {
		if (e) {
			let t = Z(e);
			return t >= +o.yearRange[0] && t <= o.yearRange[1];
		}
		return !0;
	}, M = (e, n) => !!(Array.isArray(e) && e[n] && (t.value.maxRange || t.value.minRange) && j(e[n])), N = (e, n, r = 0) => {
		if (M(n, r) && j(e)) {
			let i = An(e, n[r]), a = g(n[r], e), o = a.length === 1 ? 0 : a.filter((e) => k(e)).length, s = Math.abs(i) - (t.value.minMaxRawRange ? 0 : o);
			if (t.value.minRange && t.value.maxRange) return s >= +t.value.minRange && s <= +t.value.maxRange;
			if (t.value.minRange) return s >= +t.value.minRange;
			if (t.value.maxRange) return s <= +t.value.maxRange;
		}
		return !0;
	}, P = () => !a.value.enableTimePicker || o.monthPicker || o.yearPicker || a.value.ignoreTimeValidation, F = (e) => Array.isArray(e) ? [e[0] ? _(e[0]) : null, e[1] ? _(e[1]) : null] : _(e), I = (e, t, n) => t ? e.find((e) => +e.hours === qr(t) && e.minutes === "*" || +e.minutes === Yr(t) && +e.hours === qr(t)) && n : !1, ee = (e, t, n) => {
		let [r, i] = e, [a, o] = t;
		return !I(r, a, n) && !I(i, o, n) && n;
	}, L = (e, t) => {
		let n = Array.isArray(t) ? t : [t];
		return Array.isArray(o.disabledTimes) ? Array.isArray(o.disabledTimes[0]) ? ee(o.disabledTimes, n, e) : !n.some((t) => I(o.disabledTimes, t, e)) : e;
	}, R = (e, t) => {
		let n = Array.isArray(t) ? [v(t[0]), t[1] ? v(t[1]) : void 0] : v(t), r = !o.disabledTimes(n);
		return e && r;
	}, z = (e, t) => o.disabledTimes ? Array.isArray(o.disabledTimes) ? L(t, e) : R(t, e) : t, B = (t) => {
		let n = !0;
		if (!t || P()) return !0;
		let r = !e.value.minDate && !e.value.maxDate ? F(t) : t;
		return (o.maxTime || e.value.maxDate) && (n = K(o.maxTime, e.value.maxDate, "max", d(r), n)), (o.minTime || e.value.minDate) && (n = K(o.minTime, e.value.minDate, "min", d(r), n)), z(t, n);
	}, V = (t) => {
		if (!o.monthPicker) return !0;
		let n = !0, r = s(h(t));
		if (e.value.minDate && e.value.maxDate) {
			let t = s(h(e.value.minDate)), n = s(h(e.value.maxDate));
			return p(r, t) && f(r, n) || m(r, t) || m(r, n);
		}
		if (e.value.minDate) {
			let t = s(h(e.value.minDate));
			n = p(r, t) || m(r, t);
		}
		if (e.value.maxDate) {
			let t = s(h(e.value.maxDate));
			n = f(r, t) || m(r, t);
		}
		return n;
	}, te = r(() => (e) => !a.value.enableTimePicker || a.value.ignoreTimeValidation ? !0 : B(e)), H = r(() => (e) => o.monthPicker ? Array.isArray(e) && (t.value.enabled || n.value.enabled) ? !e.filter((e) => !V(e)).length : V(e) : !0), U = (t, n, r) => {
		if (!n || r && !e.value.maxDate || !r && !e.value.minDate) return !1;
		let i = r ? bn(t, 1) : va(t, 1), a = [X(i), Z(i)];
		return r ? !T(...a) : !w(...a);
	}, W = (e, t, n) => [Q(s(e), { date: 1 }), Q(s(), {
		month: t,
		year: n,
		date: 1
	})], G = (e, t, n, r) => {
		if (!e) return !0;
		if (r) {
			let r = n === "max" ? Qr(e, t) : Zr(e, t), i = {
				seconds: 0,
				milliseconds: 0
			};
			return r || $r(Q(e, i), Q(t, i));
		}
		return n === "max" ? e.getTime() <= t.getTime() : e.getTime() >= t.getTime();
	}, K = (e, t, n, r, i) => {
		if (Array.isArray(r)) {
			let a = ne(e, r[0], t), o = ne(e, r[1], t);
			return G(r[0], a, n, !!t) && G(r[1], o, n, !!t) && i;
		}
		let a = ne(e, r, t);
		return G(r, a, n, !!t) && i;
	}, ne = (e, t, n) => e ? y(e, t) : s(n ?? t);
	return {
		isDisabled: k,
		validateDate: C,
		validateMonthYearInRange: D,
		isDateRangeAllowed: A,
		checkMinMaxRange: N,
		isValidTime: B,
		validateMonthYear: U,
		validateMinDate: w,
		validateMaxDate: T,
		isValidDate: (e) => Array.isArray(e) ? Ln(e[0]) && (!e[1] || Ln(e[1])) : e ? Ln(e) : !1,
		checkPartialRangeValue: (e) => {
			if (e) return null;
			throw Error(u.prop("partial-range"));
		},
		checkRangeEnabled: (e, t) => {
			if (t) return e();
			throw Error(u.prop("range"));
		},
		checkMinMaxValue: (e, t, n) => {
			let r = n != null, i = t != null;
			if (!r && !i) return !1;
			let a = +n, o = +t;
			return r && i ? +e > a || +e < o : r ? +e > a : i ? +e < o : !1;
		},
		isTimeValid: te,
		isMonthValid: H
	};
};
function ao(e) {
	return (t = {}) => {
		let n = t.width ? String(t.width) : e.defaultWidth;
		return e.formats[n] || e.formats[e.defaultWidth];
	};
}
function oo(e) {
	return (t, n) => {
		let r = n?.context ? String(n.context) : "standalone", i;
		if (r === "formatting" && e.formattingValues) {
			let t = e.defaultFormattingWidth || e.defaultWidth, r = n?.width ? String(n.width) : t;
			i = e.formattingValues[r] || e.formattingValues[t];
		} else {
			let t = e.defaultWidth, r = n?.width ? String(n.width) : e.defaultWidth;
			i = e.values[r] || e.values[t];
		}
		let a = e.argumentCallback ? e.argumentCallback(t) : t;
		return i[a];
	};
}
function so(e) {
	return (t, n = {}) => {
		let r = n.width, i = r && e.matchPatterns[r] || e.matchPatterns[e.defaultMatchWidth], a = t.match(i);
		if (!a) return null;
		let o = a[0], s = r && e.parsePatterns[r] || e.parsePatterns[e.defaultParseWidth], c = Array.isArray(s) ? lo(s, (e) => e.test(o)) : co(s, (e) => e.test(o)), l;
		l = e.valueCallback ? e.valueCallback(c) : c, l = n.valueCallback ? n.valueCallback(l) : l;
		let u = t.slice(o.length);
		return {
			value: l,
			rest: u
		};
	};
}
function co(e, t) {
	for (let n in e) if (Object.prototype.hasOwnProperty.call(e, n) && t(e[n])) return n;
}
function lo(e, t) {
	for (let n = 0; n < e.length; n++) if (t(e[n])) return n;
}
function uo(e) {
	return (t, n = {}) => {
		let r = t.match(e.matchPattern);
		if (!r) return null;
		let i = r[0], a = t.match(e.parsePattern);
		if (!a) return null;
		let o = e.valueCallback ? e.valueCallback(a[0]) : a[0];
		o = n.valueCallback ? n.valueCallback(o) : o;
		let s = t.slice(i.length);
		return {
			value: o,
			rest: s
		};
	};
}
var fo = {
	lessThanXSeconds: {
		one: "less than a second",
		other: "less than {{count}} seconds"
	},
	xSeconds: {
		one: "1 second",
		other: "{{count}} seconds"
	},
	halfAMinute: "half a minute",
	lessThanXMinutes: {
		one: "less than a minute",
		other: "less than {{count}} minutes"
	},
	xMinutes: {
		one: "1 minute",
		other: "{{count}} minutes"
	},
	aboutXHours: {
		one: "about 1 hour",
		other: "about {{count}} hours"
	},
	xHours: {
		one: "1 hour",
		other: "{{count}} hours"
	},
	xDays: {
		one: "1 day",
		other: "{{count}} days"
	},
	aboutXWeeks: {
		one: "about 1 week",
		other: "about {{count}} weeks"
	},
	xWeeks: {
		one: "1 week",
		other: "{{count}} weeks"
	},
	aboutXMonths: {
		one: "about 1 month",
		other: "about {{count}} months"
	},
	xMonths: {
		one: "1 month",
		other: "{{count}} months"
	},
	aboutXYears: {
		one: "about 1 year",
		other: "about {{count}} years"
	},
	xYears: {
		one: "1 year",
		other: "{{count}} years"
	},
	overXYears: {
		one: "over 1 year",
		other: "over {{count}} years"
	},
	almostXYears: {
		one: "almost 1 year",
		other: "almost {{count}} years"
	}
}, po = (e, t, n) => {
	let r, i = fo[e];
	return r = typeof i == "string" ? i : t === 1 ? i.one : i.other.replace("{{count}}", t.toString()), n?.addSuffix ? n.comparison && n.comparison > 0 ? "in " + r : r + " ago" : r;
}, mo = {
	lastWeek: "'last' eeee 'at' p",
	yesterday: "'yesterday at' p",
	today: "'today at' p",
	tomorrow: "'tomorrow at' p",
	nextWeek: "eeee 'at' p",
	other: "P"
}, ho = (e, t, n, r) => mo[e], go = {
	ordinalNumber: (e, t) => {
		let n = Number(e), r = n % 100;
		if (r > 20 || r < 10) switch (r % 10) {
			case 1: return n + "st";
			case 2: return n + "nd";
			case 3: return n + "rd";
		}
		return n + "th";
	},
	era: oo({
		values: {
			narrow: ["B", "A"],
			abbreviated: ["BC", "AD"],
			wide: ["Before Christ", "Anno Domini"]
		},
		defaultWidth: "wide"
	}),
	quarter: oo({
		values: {
			narrow: [
				"1",
				"2",
				"3",
				"4"
			],
			abbreviated: [
				"Q1",
				"Q2",
				"Q3",
				"Q4"
			],
			wide: [
				"1st quarter",
				"2nd quarter",
				"3rd quarter",
				"4th quarter"
			]
		},
		defaultWidth: "wide",
		argumentCallback: (e) => e - 1
	}),
	month: oo({
		values: {
			narrow: [
				"J",
				"F",
				"M",
				"A",
				"M",
				"J",
				"J",
				"A",
				"S",
				"O",
				"N",
				"D"
			],
			abbreviated: [
				"Jan",
				"Feb",
				"Mar",
				"Apr",
				"May",
				"Jun",
				"Jul",
				"Aug",
				"Sep",
				"Oct",
				"Nov",
				"Dec"
			],
			wide: [
				"January",
				"February",
				"March",
				"April",
				"May",
				"June",
				"July",
				"August",
				"September",
				"October",
				"November",
				"December"
			]
		},
		defaultWidth: "wide"
	}),
	day: oo({
		values: {
			narrow: [
				"S",
				"M",
				"T",
				"W",
				"T",
				"F",
				"S"
			],
			short: [
				"Su",
				"Mo",
				"Tu",
				"We",
				"Th",
				"Fr",
				"Sa"
			],
			abbreviated: [
				"Sun",
				"Mon",
				"Tue",
				"Wed",
				"Thu",
				"Fri",
				"Sat"
			],
			wide: [
				"Sunday",
				"Monday",
				"Tuesday",
				"Wednesday",
				"Thursday",
				"Friday",
				"Saturday"
			]
		},
		defaultWidth: "wide"
	}),
	dayPeriod: oo({
		values: {
			narrow: {
				am: "a",
				pm: "p",
				midnight: "mi",
				noon: "n",
				morning: "morning",
				afternoon: "afternoon",
				evening: "evening",
				night: "night"
			},
			abbreviated: {
				am: "AM",
				pm: "PM",
				midnight: "midnight",
				noon: "noon",
				morning: "morning",
				afternoon: "afternoon",
				evening: "evening",
				night: "night"
			},
			wide: {
				am: "a.m.",
				pm: "p.m.",
				midnight: "midnight",
				noon: "noon",
				morning: "morning",
				afternoon: "afternoon",
				evening: "evening",
				night: "night"
			}
		},
		defaultWidth: "wide",
		formattingValues: {
			narrow: {
				am: "a",
				pm: "p",
				midnight: "mi",
				noon: "n",
				morning: "in the morning",
				afternoon: "in the afternoon",
				evening: "in the evening",
				night: "at night"
			},
			abbreviated: {
				am: "AM",
				pm: "PM",
				midnight: "midnight",
				noon: "noon",
				morning: "in the morning",
				afternoon: "in the afternoon",
				evening: "in the evening",
				night: "at night"
			},
			wide: {
				am: "a.m.",
				pm: "p.m.",
				midnight: "midnight",
				noon: "noon",
				morning: "in the morning",
				afternoon: "in the afternoon",
				evening: "in the evening",
				night: "at night"
			}
		},
		defaultFormattingWidth: "wide"
	})
}, _o = {
	ordinalNumber: uo({
		matchPattern: /^(\d+)(th|st|nd|rd)?/i,
		parsePattern: /\d+/i,
		valueCallback: (e) => parseInt(e, 10)
	}),
	era: so({
		matchPatterns: {
			narrow: /^(b|a)/i,
			abbreviated: /^(b\.?\s?c\.?|b\.?\s?c\.?\s?e\.?|a\.?\s?d\.?|c\.?\s?e\.?)/i,
			wide: /^(before christ|before common era|anno domini|common era)/i
		},
		defaultMatchWidth: "wide",
		parsePatterns: { any: [/^b/i, /^(a|c)/i] },
		defaultParseWidth: "any"
	}),
	quarter: so({
		matchPatterns: {
			narrow: /^[1234]/i,
			abbreviated: /^q[1234]/i,
			wide: /^[1234](th|st|nd|rd)? quarter/i
		},
		defaultMatchWidth: "wide",
		parsePatterns: { any: [
			/1/i,
			/2/i,
			/3/i,
			/4/i
		] },
		defaultParseWidth: "any",
		valueCallback: (e) => e + 1
	}),
	month: so({
		matchPatterns: {
			narrow: /^[jfmasond]/i,
			abbreviated: /^(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/i,
			wide: /^(january|february|march|april|may|june|july|august|september|october|november|december)/i
		},
		defaultMatchWidth: "wide",
		parsePatterns: {
			narrow: [
				/^j/i,
				/^f/i,
				/^m/i,
				/^a/i,
				/^m/i,
				/^j/i,
				/^j/i,
				/^a/i,
				/^s/i,
				/^o/i,
				/^n/i,
				/^d/i
			],
			any: [
				/^ja/i,
				/^f/i,
				/^mar/i,
				/^ap/i,
				/^may/i,
				/^jun/i,
				/^jul/i,
				/^au/i,
				/^s/i,
				/^o/i,
				/^n/i,
				/^d/i
			]
		},
		defaultParseWidth: "any"
	}),
	day: so({
		matchPatterns: {
			narrow: /^[smtwf]/i,
			short: /^(su|mo|tu|we|th|fr|sa)/i,
			abbreviated: /^(sun|mon|tue|wed|thu|fri|sat)/i,
			wide: /^(sunday|monday|tuesday|wednesday|thursday|friday|saturday)/i
		},
		defaultMatchWidth: "wide",
		parsePatterns: {
			narrow: [
				/^s/i,
				/^m/i,
				/^t/i,
				/^w/i,
				/^t/i,
				/^f/i,
				/^s/i
			],
			any: [
				/^su/i,
				/^m/i,
				/^tu/i,
				/^w/i,
				/^th/i,
				/^f/i,
				/^sa/i
			]
		},
		defaultParseWidth: "any"
	}),
	dayPeriod: so({
		matchPatterns: {
			narrow: /^(a|p|mi|n|(in the|at) (morning|afternoon|evening|night))/i,
			any: /^([ap]\.?\s?m\.?|midnight|noon|(in the|at) (morning|afternoon|evening|night))/i
		},
		defaultMatchWidth: "any",
		parsePatterns: { any: {
			am: /^a/i,
			pm: /^p/i,
			midnight: /^mi/i,
			noon: /^no/i,
			morning: /morning/i,
			afternoon: /afternoon/i,
			evening: /evening/i,
			night: /night/i
		} },
		defaultParseWidth: "any"
	})
}, vo = {
	code: "en-US",
	formatDistance: po,
	formatLong: {
		date: ao({
			formats: {
				full: "EEEE, MMMM do, y",
				long: "MMMM do, y",
				medium: "MMM d, y",
				short: "MM/dd/yyyy"
			},
			defaultWidth: "full"
		}),
		time: ao({
			formats: {
				full: "h:mm:ss a zzzz",
				long: "h:mm:ss a z",
				medium: "h:mm:ss a",
				short: "h:mm a"
			},
			defaultWidth: "full"
		}),
		dateTime: ao({
			formats: {
				full: "{{date}} 'at' {{time}}",
				long: "{{date}} 'at' {{time}}",
				medium: "{{date}}, {{time}}",
				short: "{{date}}, {{time}}"
			},
			defaultWidth: "full"
		})
	},
	formatRelative: ho,
	localize: go,
	match: _o,
	options: {
		weekStartsOn: 0,
		firstWeekContainsDate: 1
	}
}, yo = {
	noDisabledRange: !1,
	showLastInRange: !0,
	minMaxRawRange: !1,
	partialRange: !0,
	disableTimeRangeValidation: !1,
	maxRange: void 0,
	minRange: void 0,
	autoRange: void 0,
	fixedStart: !1,
	fixedEnd: !1,
	autoSwitchStartEnd: !0,
	requireEndTime: !1
}, bo = {
	allowStopPropagation: !0,
	closeOnScroll: !1,
	modeHeight: 255,
	allowPreventDefault: !1,
	closeOnClearValue: !0,
	closeOnAutoApply: !0,
	noSwipe: !1,
	keepActionRow: !1,
	onClickOutside: void 0,
	onInternalKeydown: void 0,
	tabOutClosesMenu: !0,
	arrowLeft: void 0,
	keepViewOnOffsetClick: !1,
	timeArrowHoldThreshold: 0,
	shadowDom: !1,
	mobileBreakpoint: 600,
	setDateOnMenuClose: !1,
	escClose: !0,
	spaceConfirm: !0,
	monthChangeOnArrows: !0,
	monthChangeOnScroll: !0
}, xo = {
	enterSubmit: !0,
	tabSubmit: !0,
	openMenu: "open",
	selectOnFocus: !1,
	rangeSeparator: " - ",
	escClose: !0,
	format: void 0,
	maskFormat: void 0,
	applyOnBlur: !1,
	separators: void 0
}, So = {
	dates: [],
	years: [],
	months: [],
	quarters: [],
	weeks: [],
	weekdays: [],
	options: { highlightDisabled: !1 }
}, Co = {
	showSelect: !0,
	showCancel: !0,
	showNow: !1,
	showPreview: !0,
	selectBtnLabel: "Select",
	cancelBtnLabel: "Cancel",
	nowBtnLabel: "Now",
	nowBtnRound: void 0
}, wo = {
	toggleOverlay: "Toggle overlay",
	menu: "Datepicker menu",
	input: "Datepicker input",
	openTimePicker: "Open time picker",
	closeTimePicker: "Close time Picker",
	incrementValue: (e) => `Increment ${e}`,
	decrementValue: (e) => `Decrement ${e}`,
	openTpOverlay: (e) => `Open ${e} overlay`,
	amPmButton: "Switch AM/PM mode",
	openYearsOverlay: "Open years overlay",
	openMonthsOverlay: "Open months overlay",
	nextMonth: "Next month",
	prevMonth: "Previous month",
	nextYear: "Next year",
	prevYear: "Previous year",
	day: void 0,
	weekDay: void 0,
	clearInput: "Clear value",
	calendarIcon: "Calendar icon",
	timePicker: "Time picker",
	monthPicker: (e) => `Month picker${e ? " overlay" : ""}`,
	yearPicker: (e) => `Year picker${e ? " overlay" : ""}`,
	timeOverlay: (e) => `${e} overlay`
}, To = {
	menuAppearTop: "dp-menu-appear-top",
	menuAppearBottom: "dp-menu-appear-bottom",
	open: "dp-slide-down",
	close: "dp-slide-up",
	next: "calendar-next",
	previous: "calendar-prev",
	vNext: "dp-slide-up",
	vPrevious: "dp-slide-down"
}, Eo = {
	weekDays: [],
	months: [],
	years: [],
	times: {
		hours: [],
		minutes: [],
		seconds: []
	}
}, Do = {
	month: "LLL",
	year: "yyyy",
	weekDay: "EEEEEE",
	quarter: "MMMM",
	day: "d",
	input: void 0,
	preview: void 0
}, Oo = {
	enableTimePicker: !0,
	ignoreTimeValidation: !1,
	enableSeconds: !1,
	enableMinutes: !0,
	is24: !0,
	noHoursOverlay: !1,
	noMinutesOverlay: !1,
	noSecondsOverlay: !1,
	hoursGridIncrement: 1,
	minutesGridIncrement: 5,
	secondsGridIncrement: 5,
	hoursIncrement: 1,
	minutesIncrement: 1,
	secondsIncrement: 1,
	timePickerInline: !1,
	startTime: void 0
}, ko = {
	menuWrapRef: null,
	collapse: !1
}, Ao = {
	yearRange: () => [1900, 2100],
	ui: () => ({}),
	locale: () => vo,
	dark: !1,
	transitions: !0,
	hideNavigation: () => [],
	vertical: !1,
	hideMonthYearSelect: !1,
	disableYearSelect: !1,
	autoApply: !1,
	disabledDates: () => [],
	hideOffsetDates: !1,
	noToday: !1,
	markers: () => [],
	presetDates: () => [],
	preventMinMaxNavigation: !1,
	reverseYears: !1,
	weekPicker: !1,
	arrowNavigation: !1,
	monthPicker: !1,
	yearPicker: !1,
	quarterPicker: !1,
	timePicker: !1,
	modelAuto: !1,
	multiDates: !1,
	range: !1,
	inline: !1,
	sixWeeks: !1,
	focusStartDate: !1,
	yearFirst: !1,
	loading: !1,
	centered: !1
}, jo = {
	name: void 0,
	required: !1,
	autocomplete: "off",
	state: void 0,
	clearable: !0,
	alwaysClearable: !1,
	hideInputIcon: !1,
	id: void 0,
	inputmode: "none"
}, Mo = {
	type: "local",
	hideOnOffsetDates: !1,
	label: "W"
}, No = (e) => {
	let { getMapKey: t, getMapKeyType: n, getTimeObjFromCurrent: i } = Po();
	function a(t, n) {
		let r;
		return r = e.timezone ? new Pa(t ?? /* @__PURE__ */ new Date(), e.timezone) : t ? new Date(t) : /* @__PURE__ */ new Date(), n ? Q(r, {
			hours: 0,
			minutes: 0,
			seconds: 0,
			milliseconds: 0
		}) : r;
	}
	let o = (t, n, r = 1) => e.timezone ? new Pa(t, n, r, e.timezone) : new Date(t, n, r), s = () => {
		let e = j.value.enableSeconds ? ":ss" : "", t = j.value.enableMinutes ? ":mm" : "";
		return j.value.is24 ? `HH${t}${e}` : `hh${t}${e} aa`;
	}, c = () => e.monthPicker ? "MM/yyyy" : e.timePicker ? s() : e.weekPicker ? `${w.value?.type === "iso" ? "II" : "ww"}-RR` : e.yearPicker ? "yyyy" : e.quarterPicker ? "QQQ/yyyy" : j.value.enableTimePicker ? `MM/dd/yyyy, ${s()}` : "MM/dd/yyyy", l = (e) => i(a(), e, j.value.enableSeconds), u = () => D.value.enabled ? j.value.startTime && Array.isArray(j.value.startTime) ? [l(j.value.startTime[0]), l(j.value.startTime[1])] : null : j.value.startTime && !Array.isArray(j.value.startTime) ? l(j.value.startTime) : null, d = (e) => e ? typeof e == "boolean" ? e ? 2 : 0 : Math.max(+e, 2) : 0, f = (r) => {
		let i = n(e.monthPicker, e.yearPicker);
		return new Map(r.map((e) => {
			let n = a(e, p.value);
			return [t(n, i), n];
		}));
	}, p = r(() => e.monthPicker || e.yearPicker || e.quarterPicker), m = r(() => {
		let t = typeof e.multiCalendars == "object" && e.multiCalendars, n = {
			static: !0,
			solo: !1
		};
		if (!e.multiCalendars) return {
			...n,
			count: d(!1)
		};
		let r = t ? e.multiCalendars : {}, i = t ? r.count ?? !0 : e.multiCalendars, a = d(i);
		return Object.assign(n, r, { count: a });
	}), h = r(() => u()), g = r(() => ({
		...wo,
		...e.ariaLabels
	})), _ = r(() => ({
		...Eo,
		...e.filters
	})), v = r(() => typeof e.transitions == "boolean" ? e.transitions ? To : !1 : {
		...To,
		...e.transitions
	}), y = r(() => ({
		...Co,
		...e.actionRow
	})), b = r(() => typeof e.textInput == "object" ? {
		...xo,
		...e.textInput,
		format: typeof e.textInput.format == "string" ? e.textInput.format : k.value.input,
		pattern: e.textInput.format ?? k.value.input,
		enabled: !0
	} : {
		...xo,
		format: k.value.input,
		pattern: k.value.input,
		enabled: e.textInput
	}), x = r(() => {
		let t = { input: !1 };
		return typeof e.inline == "object" ? {
			...t,
			...e.inline,
			enabled: !0
		} : {
			enabled: e.inline,
			...t
		};
	}), S = r(() => ({
		...bo,
		...e.config
	})), C = r(() => typeof e.highlight == "function" ? e.highlight : {
		...So,
		...e.highlight
	}), w = r(() => typeof e.weekNumbers == "object" ? {
		type: e.weekNumbers?.type ?? Mo.type,
		hideOnOffsetDates: e.weekNumbers?.hideOnOffsetDates ?? Mo.hideOnOffsetDates,
		label: e.weekNumbers.label ?? Mo.label
	} : e.weekNumbers ? Mo : void 0), T = r(() => typeof e.multiDates == "boolean" ? {
		enabled: e.multiDates,
		dragSelect: !0,
		limit: null
	} : {
		enabled: !!e.multiDates,
		limit: e.multiDates?.limit ? +e.multiDates.limit : null,
		dragSelect: e.multiDates?.dragSelect ?? !0
	}), E = r(() => ({
		minDate: e.minDate ? a(e.minDate) : null,
		maxDate: e.maxDate ? a(e.maxDate) : null,
		disabledDates: Array.isArray(e.disabledDates) ? f(e.disabledDates) : e.disabledDates,
		allowedDates: Array.isArray(e.allowedDates) ? f(e.allowedDates) : null,
		highlight: typeof C.value == "object" && Array.isArray(C.value.dates) ? f(C.value.dates) : C.value,
		markers: e.markers?.length ? new Map(e.markers.map((e) => {
			let n = a(e.date);
			return [t(n, Xa.DATE), ee(e)];
		})) : null
	})), D = r(() => typeof e.range == "object" ? {
		enabled: !0,
		...yo,
		...e.range
	} : {
		enabled: e.range,
		...yo
	}), O = r(() => Object.fromEntries(Object.keys(e.ui).map((t) => {
		let n = t, r = e.ui[n];
		return n === "dayClass" ? [n, e.ui[n]] : [t, typeof e.ui[n] == "string" ? { [r]: !0 } : Object.fromEntries(r.map((e) => [e, !0]))];
	}))), k = r(() => ({
		...Do,
		...e.formats,
		input: e.formats?.input ?? c(),
		preview: e.formats?.preview ?? e.formats?.input ?? c()
	})), A = r(() => {
		if (e.teleport) return typeof e.teleport == "string" ? e.teleport : typeof e.teleport == "boolean" ? "body" : e.teleport;
	}), j = r(() => ({
		...Oo,
		...e.timeConfig
	}));
	return {
		transitions: v,
		multiCalendars: m,
		startTime: h,
		ariaLabels: g,
		filters: _,
		actionRow: y,
		textInput: b,
		inline: x,
		config: S,
		highlight: C,
		weekNumbers: w,
		range: D,
		safeDates: E,
		multiDates: T,
		ui: O,
		formats: k,
		teleport: A,
		timeConfig: j,
		flow: r(() => {
			if (e.flow) return {
				steps: [],
				partial: !1,
				...e.flow
			};
		}),
		inputAttrs: r(() => {
			let t = b.value.enabled ? "text" : "none";
			return e.inputAttrs ? {
				...jo,
				inputmode: t,
				...e.inputAttrs
			} : {
				...jo,
				inputmode: t
			};
		}),
		floatingConfig: r(() => ({
			offset: e.floating?.offset ?? 10,
			arrow: e.floating?.arrow ?? !0,
			strategy: e.floating?.strategy ?? void 0,
			placement: e.floating?.placement ?? void 0,
			flip: e.floating?.flip ?? !0,
			shift: e.floating?.shift ?? !0
		})),
		weekStart: r(() => e.weekStart || e.weekStart === 0 || e.weekStart === "0" ? +e.weekStart : Wr(wn(a(), { locale: e.locale }))),
		getDate: a,
		getDateFromParts: o
	};
}, Po = () => {
	let e = (e, t) => Hr(e, t ?? Xa.DATE), t = (e, t) => e ? Xa.MONTH_AND_YEAR : t ? Xa.YEAR : Xa.DATE, n = (t, n, r) => n.get(e(t, r)), r = (e) => e, i = (e) => e === 0 ? e : !e || Number.isNaN(+e) ? null : +e, a = () => "a[href], area[href], input:not([disabled]):not([type='hidden']), select:not([disabled]), textarea:not([disabled]), button:not([disabled]), [tabindex]:not([tabindex='-1']), [data-datepicker-instance]", o = (e, t) => {
		let n = [...document.querySelectorAll(a())];
		n = n.filter((t) => !e.contains(t) || "datepicker-instance" in t.dataset);
		let r = n.indexOf(e);
		if (r >= 0 && (t ? r - 1 >= 0 : r + 1 <= n.length)) return n[r + (t ? -1 : 1)];
	}, s = (e) => String(e).padStart(2, "0"), c = (e, t) => e?.querySelector(`[data-dp-element="${t}"]`), l = (e, t, n = !1) => {
		e && t.allowStopPropagation && (n && e.stopImmediatePropagation(), e.stopPropagation());
	}, u = (e, t, n = !1, r = !0, i) => {
		if (e.key === Ya.enter || e.key === Ya.space && r) return n && e.preventDefault(), t();
		if (i) return i(e);
	}, d = (e, t) => {
		t.allowStopPropagation && e.stopPropagation(), t.allowPreventDefault && e.preventDefault();
	}, f = (e) => {
		if (e) return [...e.querySelectorAll("input, button, select, textarea, a[href]")][0];
	}, p = () => "ontouchstart" in globalThis || navigator.maxTouchPoints > 0, m = (e) => [
		12,
		1,
		2,
		3,
		4,
		5,
		6,
		7,
		8,
		9,
		10,
		11,
		12,
		1,
		2,
		3,
		4,
		5,
		6,
		7,
		8,
		9,
		10,
		11
	][e], h = (e) => {
		let t = [], n = (e) => e.filter((e) => !!e);
		for (let r = 0; r < e.length; r += 3) {
			let i = [
				e[r],
				e[r + 1],
				e[r + 2]
			];
			t.push(n(i));
		}
		return t;
	}, g = {
		prop: (e) => `"${e}" prop must be enabled!`,
		dateArr: (e) => `You need to use array as "model-value" binding in order to support "${e}"`
	}, _ = (e, t, n, r, i) => {
		let a = {
			hours: qr,
			minutes: Yr,
			seconds: Xr
		};
		if (!t) return r ? [a[e](n), a[e](n)] : a[e](n);
		if (Array.isArray(t) && r) {
			let r = t[0] ?? n, o = t[1];
			return [a[e](r), o ? a[e](o) : i[e][1] ?? a[e](n)];
		}
		return Array.isArray(t) && !r ? a[e](t.at(-1) ?? n) : a[e](t);
	};
	return {
		getMapKey: e,
		getMapKeyType: t,
		getMapDate: n,
		convertType: r,
		getNumVal: i,
		findNextFocusableElement: o,
		padZero: s,
		getElWithin: c,
		checkStopPropagation: l,
		checkKeyDown: u,
		handleEventPropagation: d,
		findFocusableEl: f,
		isTouchDevice: p,
		hoursToAmPmHours: m,
		getGroupedList: h,
		setTimeModelValue: (e, t, n, r) => {
			e.hours = _("hours", t, n, r, e), e.minutes = _("minutes", t, n, r, e), e.seconds = _("seconds", t, n, r, e);
		},
		getTimeObjFromCurrent: (e, t, n) => {
			let r = {
				hours: qr(e),
				minutes: Yr(e),
				seconds: n ? Xr(e) : 0
			};
			return Object.assign(r, t);
		},
		errorMapper: g
	};
}, Fo = () => {
	let { getDate: e } = $(), { getMapDate: t, getGroupedList: n } = Po(), r = (t, n) => {
		if (!t) return e();
		let r = Q(e(t), {
			hours: 0,
			minutes: 0,
			seconds: 0,
			milliseconds: 0
		});
		return n ? Zn(r) : r;
	}, i = (t, n) => {
		let r = e(n);
		return Q(r, {
			hours: +(t.hours ?? qr(r)),
			minutes: +(t.minutes ?? Yr(r)),
			seconds: +(t.seconds ?? Xr(r)),
			milliseconds: 0
		});
	}, a = (e, t) => [wn(e, { weekStartsOn: +t }), er(e, { weekStartsOn: +t })], o = (e, t) => !e || !t ? !1 : Qr(r(e), r(t)), s = (e, t) => !e || !t ? !1 : $r(r(e), r(t)), c = (e, t) => !e || !t ? !1 : Zr(r(e), r(t)), l = (e, t, n) => e?.[0] && e?.[1] ? c(n, e[0]) && o(n, e[1]) : e?.[0] && t ? c(n, e[0]) && o(n, t) || o(n, e[0]) && c(n, t) : !1, u = (e, t) => Jn({
		start: c(e, t) ? t : e,
		end: c(t, e) ? t : e
	}), d = (e) => `dp-${Hr(e, "yyyy-MM-dd")}`, f = (t) => r(Q(e(t), { date: 1 })), p = (t, n) => {
		if (n) {
			let r = Z(e(n));
			if (r > t) return 12;
			if (r === t) return X(e(n));
		}
	}, m = (t, n) => {
		if (n) {
			let r = Z(e(n));
			return r < t ? -1 : r === t ? X(e(n)) : void 0;
		}
	}, h = (t) => {
		if (t) return Z(e(t));
	}, g = (e) => ({
		hours: qr(e),
		minutes: Yr(e),
		seconds: Xr(e)
	});
	return {
		resetDateTime: r,
		groupListAndMap: (e, t) => n(e).map((e) => e.map((e) => {
			let { active: n, disabled: r, isBetween: i, highlighted: a } = t(e);
			return {
				...e,
				active: n,
				disabled: r,
				className: {
					"dp--active dp--overlay-cell-active": n,
					"dp--overlay-cell": !n,
					"dp--overlay-cell-disabled": r,
					"dp--overlay-cell-pad": !0,
					"dp--overlay-cell-active-disabled": r && n,
					"dp--cell-in-between": i,
					"dp--highlighted": a
				}
			};
		})),
		setTime: i,
		getWeekFromDate: a,
		isDateAfter: c,
		isDateBefore: o,
		isDateBetween: l,
		isDateEqual: s,
		getDaysInBetween: u,
		getCellId: d,
		resetDate: f,
		getMinMonth: p,
		getMaxMonth: m,
		getYearFromDate: h,
		getTimeObj: g,
		setTimeValue: (t) => Q(e(), g(t)),
		sanitizeTime: (e, t, n) => t && (n || n === 0) ? Object.fromEntries([
			"hours",
			"minutes",
			"seconds"
		].map((r) => r === t ? [r, n] : [r, Number.isNaN(+e[r]) ? void 0 : +e[r]])) : {
			hours: Number.isNaN(+e.hours) ? void 0 : +e.hours,
			minutes: Number.isNaN(+e.minutes) ? void 0 : +e.minutes,
			seconds: Number.isNaN(+(e.seconds ?? "")) ? void 0 : +e.seconds
		},
		getBeforeAndAfterInRange: (e, t) => ({
			before: fa(r(t), e),
			after: yn(r(t), e)
		}),
		isModelAuto: (e) => Array.isArray(e) ? !!e[0] && !!e[1] : !1,
		matchDate: (n, r) => n ? r ? r instanceof Map ? !!t(n, r) : r(e(n)) : !1 : !0,
		checkHighlightMonth: (e, t, n) => typeof e == "function" ? e({
			month: t,
			year: n
		}) : e.months.some((e) => e.month === t && e.year === n),
		checkHighlightYear: (e, t) => typeof e == "function" ? e(t) : e.years.includes(t)
	};
}, Io = () => {
	let { defaults: { config: e } } = $(), t = A(0);
	C(() => {
		n(), globalThis.addEventListener("resize", n, { passive: !0 });
	}), T(() => {
		globalThis.removeEventListener("resize", n);
	});
	let n = () => {
		t.value = globalThis.document.documentElement.clientWidth;
	};
	return { isMobile: r(() => t.value <= e.value.mobileBreakpoint || void 0) };
}, Lo = () => {
	let { getDate: e, state: t, modelValue: n, rootProps: r, defaults: { formats: i, textInput: a } } = $(), o = (t) => Hr(_a(e(), t), i.value.year, { locale: r.locale }), s = (t) => Hr(ma(e(), t), i.value.month, { locale: r.locale }), c = (e) => Hr(e, i.value.weekDay, { locale: r.locale }), l = (e) => Hr(e, i.value.quarter, { locale: r.locale }), u = (e, t) => [e, t].map((e) => l(e)).join("-"), d = (e) => Hr(e, i.value.day, { locale: r.locale }), f = (e, t, n) => {
		let o = n ? i.value.preview : i.value.input;
		if (!e) return "";
		if (typeof o == "function") return o(e);
		let s = t ?? o, c = { locale: r.locale };
		return Array.isArray(e) ? `${Hr(e[0], s, c)}${r.modelAuto && !e[1] ? "" : a.value.rangeSeparator}${e[1] ? Hr(e[1], s, c) : ""}` : Hr(e, s, c);
	}, p = () => {
		let e = (e) => Hr(e, a.value.format, { locale: r.locale });
		return Array.isArray(n.value) ? `${e(n.value[0])}${a.value.rangeSeparator}${n.value[1] ? e(n.value[1]) : ""}` : "";
	};
	return {
		formatYear: o,
		formatMonth: s,
		formatWeekDay: c,
		formatQuarter: l,
		formatSelectedDate: f,
		formatForTextInput: () => t.isInputFocused && n.value ? Array.isArray(n.value) ? p() : typeof a.value.format == "function" ? a.value.format(n.value) : Hr(n.value, a.value.format, { locale: r.locale }) : f(n.value),
		formatPreview: (e) => f(e, void 0, !0),
		formatQuarterText: u,
		formatDay: d
	};
}, Ro = () => {
	let { rootProps: e } = $(), { formatYear: t, formatMonth: n } = Lo();
	return {
		getMonths: () => [
			0,
			1,
			2,
			3,
			4,
			5,
			6,
			7,
			8,
			9,
			10,
			11
		].map((e) => ({
			text: n(e),
			value: e
		})),
		getYears: () => {
			let n = [];
			for (let r = +e.yearRange[0]; r <= +e.yearRange[1]; r++) n.push({
				value: +r,
				text: t(r)
			});
			return e.reverseYears ? n.reverse() : n;
		},
		isOutOfYearRange: (t) => t < +e.yearRange[0] || t > +e.yearRange[1]
	};
}, zo = (e) => ({
	openMenu: () => e.value?.openMenu(),
	closeMenu: () => e.value?.closeMenu(),
	selectDate: () => e.value?.selectDate(),
	clearValue: () => e.value?.clearValue(),
	formatInputValue: () => e.value?.formatInputValue(),
	updateInternalModelValue: (t) => e.value?.updateInternalModelValue(t),
	setMonthYear: (t, n) => e.value?.setMonthYear(t, n),
	parseModel: () => e.value?.parseModel(),
	switchView: (t, n) => e.value?.switchView(t, n),
	executeFlow: (t) => e.value?.executeFlow(t),
	toggleMenu: () => e.value?.toggleMenu(),
	dpMenuRef: () => e.value?.dpMenuRef(),
	dpWrapMenuRef: () => e.value?.dpWrapMenuRef(),
	inputRef: () => e.value?.inputRef()
}), Bo = () => ({ boolHtmlAttribute: (e) => e ? !0 : void 0 }), Vo = () => {
	let { getDate: e, rootProps: t, defaults: { textInput: n, startTime: i, timeConfig: a } } = $(), { getTimeObjFromCurrent: o } = Po(), s = A(!1), c = r(() => Array.isArray(i.value) ? i.value[0] : i.value ?? o(e(), {}, a.value.enableSeconds)), l = (e, t) => {
		let n = /[^a-zA-Z0-9]+/g, r = t.split(n), i = e.split(n), a = e.match(n) || [], o = t.match(n) || [], s = "";
		for (let e = 0; e < r.length && e < i.length; e++) {
			e > 0 && o[e - 1] && (s += a[e - 1] || o[e - 1]);
			let t = r[e]?.length;
			s += i[e]?.slice(0, t);
		}
		return s;
	}, u = (n, r, i) => {
		let a = ca(n, l(r, n), e(), { locale: t.locale });
		return Ln(a) && In(a) ? i || s.value || t.timePicker ? a : Q(a, {
			hours: +c.value.hours,
			minutes: +c.value.minutes,
			seconds: +(c.value.seconds ?? 0),
			milliseconds: 0
		}) : null;
	};
	return {
		textPasted: s,
		parseFreeInput: (e, t) => {
			if (typeof n.value.pattern == "string") return u(e, n.value.pattern, t);
			if (Array.isArray(n.value.pattern)) {
				let r = null;
				for (let i of n.value.pattern) if (r = u(e, i, t), r) break;
				return r;
			}
			return typeof n.value.pattern == "function" ? n.value.pattern(e) : null;
		},
		applyMaxValues: (e, t) => {
			let n = {
				MM: 12,
				DD: 31,
				hh: 23,
				mm: 59,
				ss: 59
			}, r = "", i = 0;
			for (let a = 0; a < t.length; a++) {
				let o = t[a], s = o.length, c = e.slice(i, i + s);
				if (!c) break;
				if (c.length < s) r += c;
				else {
					let e = Number.parseInt(c, 10);
					n[o] && e > n[o] && (e = n[o]), r += e.toString().padStart(s, "0").slice(0, s);
				}
				i += s;
			}
			return r;
		},
		createMaskedValue: (e, t, n) => {
			let r = /(YYYY|MM|DD|hh|mm|ss)/g, i = [...t.matchAll(r)].map((e) => e[0]), a = t.replace(r, "|").split("|").filter(Boolean), o = i.map((e) => e.length), s = "", c = 0;
			for (let t = 0; t < i.length; t++) {
				let r = o[t], i = e.slice(c, c + r);
				if (!i) break;
				if (s += i, i.length === r && a[t]) {
					let i = e.length > c + r, o = s.length, l = n?.charAt(o) === a[t];
					(i || l) && (s += a[t]);
				}
				c += r;
			}
			return s;
		}
	};
}, Ho = /* @__PURE__ */ function(e) {
	return e.Input = "input", e.DatePicker = "date-picker", e.Calendar = "calendar", e.DatePickerHeader = "date-picker-header", e.Menu = "menu", e.ActionRow = "action-row", e.TimePicker = "time-picker", e.TimeInput = "time-input", e.PassTrough = "pass-trough", e.MonthPicker = "month-picker", e.YearMode = "year-mode", e.QuarterPicker = "quarter-picker", e.YearPicker = "year-picker", e;
}({}), Uo = [
	"time-input",
	"time-picker",
	"pass-trough"
], Wo = [
	{
		name: "trigger",
		use: ["input"]
	},
	{
		name: "input-icon",
		use: ["input"]
	},
	{
		name: "clear-icon",
		use: ["input"]
	},
	{
		name: "dp-input",
		use: ["input"]
	},
	{
		name: "clock-icon",
		use: [
			"time-picker",
			"time-input",
			"pass-trough"
		]
	},
	{
		name: "arrow-left",
		use: [
			"date-picker-header",
			"pass-trough",
			"year-mode"
		]
	},
	{
		name: "arrow-right",
		use: [
			"date-picker-header",
			"pass-trough",
			"year-mode"
		]
	},
	{
		name: "arrow-up",
		use: [
			"time-picker",
			"time-input",
			"date-picker-header",
			"pass-trough"
		]
	},
	{
		name: "arrow-down",
		use: [
			"time-picker",
			"time-input",
			"date-picker-header",
			"pass-trough"
		]
	},
	{
		name: "calendar-icon",
		use: [
			"date-picker-header",
			"time-picker",
			"pass-trough",
			"year-mode"
		]
	},
	{
		name: "day",
		use: ["calendar", "pass-trough"]
	},
	{
		name: "month-overlay-value",
		use: [
			"date-picker-header",
			"pass-trough",
			"month-picker"
		]
	},
	{
		name: "year-overlay-value",
		use: [
			"date-picker-header",
			"pass-trough",
			"year-mode",
			"year-picker"
		]
	},
	{
		name: "year-overlay",
		use: ["date-picker-header", "pass-trough"]
	},
	{
		name: "month-overlay",
		use: ["date-picker-header", "pass-trough"]
	},
	{
		name: "month-overlay-header",
		use: ["date-picker-header", "pass-trough"]
	},
	{
		name: "year-overlay-header",
		use: ["date-picker-header", "pass-trough"]
	},
	{
		name: "hours-overlay-value",
		use: Uo
	},
	{
		name: "hours-overlay-header",
		use: Uo
	},
	{
		name: "minutes-overlay-value",
		use: Uo
	},
	{
		name: "minutes-overlay-header",
		use: Uo
	},
	{
		name: "seconds-overlay-value",
		use: Uo
	},
	{
		name: "seconds-overlay-header",
		use: Uo
	},
	{
		name: "hours",
		use: [
			"time-input",
			"time-picker",
			"pass-trough"
		]
	},
	{
		name: "minutes",
		use: [
			"time-input",
			"time-picker",
			"pass-trough"
		]
	},
	{
		name: "seconds",
		use: [
			"time-input",
			"time-picker",
			"pass-trough"
		]
	},
	{
		name: "month",
		use: [
			"date-picker-header",
			"time-picker",
			"pass-trough"
		]
	},
	{
		name: "year",
		use: [
			"date-picker-header",
			"time-picker",
			"pass-trough",
			"year-mode"
		]
	},
	{
		name: "action-buttons",
		use: ["action-row"]
	},
	{
		name: "action-preview",
		use: ["action-row"]
	},
	{
		name: "calendar-header",
		use: ["calendar", "pass-trough"]
	},
	{
		name: "marker-tooltip",
		use: ["calendar", "pass-trough"]
	},
	{
		name: "action-extra",
		use: ["menu"]
	},
	{
		name: "time-picker-overlay",
		use: [
			"time-picker",
			"time-picker",
			"pass-trough"
		]
	},
	{
		name: "am-pm-button",
		use: [
			"time-picker",
			"time-input",
			"pass-trough"
		]
	},
	{
		name: "left-sidebar",
		use: ["menu"]
	},
	{
		name: "right-sidebar",
		use: ["menu"]
	},
	{
		name: "month-year",
		use: [
			"date-picker-header",
			"pass-trough",
			"month-picker",
			"year-picker"
		]
	},
	{
		name: "time-picker",
		use: ["date-picker", "pass-trough"]
	},
	{
		name: "action-row",
		use: ["action-row"]
	},
	{
		name: "marker",
		use: ["calendar", "pass-trough"]
	},
	{
		name: "quarter",
		use: ["quarter-picker", "pass-trough"]
	},
	{
		name: "top-extra",
		use: [
			"date-picker-header",
			"pass-trough",
			"month-picker",
			"quarter-picker",
			"year-picker"
		]
	},
	{
		name: "tp-inline-arrow-up",
		use: [
			"date-picker",
			"time-input",
			"time-picker",
			"pass-trough"
		]
	},
	{
		name: "tp-inline-arrow-down",
		use: [
			"date-picker",
			"time-input",
			"time-picker",
			"pass-trough"
		]
	},
	{
		name: "arrow",
		use: ["menu"]
	},
	{
		name: "menu-header",
		use: ["menu"]
	}
], Go = (e, t) => Wo.filter((n) => e[n.name] && n.use.includes(t)).map((e) => e.name), Ko = (e, t) => Wo.map((e) => e.name).concat(t?.filter((e) => e.slot).map((e) => e.slot) ?? []).filter((t) => !!e[t]), qo = {
	key: 1,
	class: "dp--input-wrap"
}, Jo = [
	"id",
	"name",
	"inputmode",
	"placeholder",
	"disabled",
	"readonly",
	"required",
	"value",
	"autocomplete",
	"aria-label",
	"aria-disabled",
	"aria-invalid",
	"aria-expanded",
	"aria-controls"
], Yo = {
	key: 1,
	class: "dp--clear-btn"
}, Xo = ["aria-label"], Zo = /* @__PURE__ */ d({
	__name: "DatepickerInput",
	props: { isMenuOpen: {
		type: Boolean,
		default: !1
	} },
	emits: [
		"clear",
		"open",
		"set-input-date",
		"close",
		"select-date",
		"set-empty-date",
		"toggle",
		"focus",
		"blur",
		"real-blur"
	],
	setup(e, { expose: t, emit: n }) {
		let c = n, l = e, { rootEmit: d, state: f, inputValue: p, rootProps: m, defaults: { textInput: h, ariaLabels: g, inline: _, config: b, range: x, multiDates: S, ui: C, inputAttrs: w } } = $(), { checkMinMaxRange: T, isValidDate: D } = io(), { parseFreeInput: O, textPasted: k, createMaskedValue: j, applyMaxValues: N } = Vo(), { checkKeyDown: P, checkStopPropagation: F } = Po(), { boolHtmlAttribute: I } = Bo(), ee = V("dp-input"), L = A(null), R = A(!1), B = A(!1), te = r(() => ({
			"dp--pointer": !m.disabled && !m.readonly && !h.value.enabled,
			"dp--disabled": m.disabled,
			"dp--input-readonly": !h.value.enabled,
			"dp--input": !0,
			"dp--input-not-clearable": !w.value.clearable,
			"dp--input-icon-pad": !w.value.hideInputIcon,
			"dp--input-valid": typeof w.value.state == "boolean" && w.value.state,
			"dp--input-invalid": typeof w.value.state == "boolean" && !w.value.state,
			"dp--input-focus": R.value || l.isMenuOpen,
			"dp--input-reg": !h.value.enabled,
			...C.value.input
		})), H = () => {
			c("set-input-date", null), w && m.autoApply && (c("set-empty-date"), L.value = null);
		}, U = (e) => {
			if (h.value.separators?.length) {
				let t = new RegExp(h.value.separators.map((e) => e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|"));
				return e.split(t);
			}
			return e.split(h.value.rangeSeparator);
		}, W = (e) => {
			let [t, n] = U(e);
			if (t) {
				let e = O(t.trim(), p.value), r = n ? O(n.trim(), p.value) : void 0;
				if (Zr(e, r)) return;
				let i = e && r ? [e, r] : [e];
				T(r, i, 0) && (L.value = e ? i : null);
			}
		}, G = () => {
			k.value = !0;
		}, ne = (e) => {
			if (x.value.enabled) W(e);
			else if (S.value.enabled) {
				let t = e.split(";");
				L.value = t.map((e) => O(e.trim())).filter((e) => !!e);
			} else L.value = O(e, p.value);
		}, re = (e) => {
			B.value = !0;
			let t = typeof e == "string" ? e : e.target?.value, n = h?.value?.maskFormat, r = t;
			if (typeof n == "string") {
				let e = [...n.matchAll(/(YYYY|MM|DD|hh|mm|ss)/g)].map((e) => e[0]), i = t.replace(/\D/g, ""), a = N(i, e);
				r = j(a, n, t);
			}
			r === "" ? H() : (h.value.openMenu && !l.isMenuOpen && c("open"), ne(r), c("set-input-date", L.value)), k.value = !1, p.value = r, d("text-input", e, L.value);
		}, q = (e) => {
			h.value.enabled ? (ne(e.target.value), h.value.enterSubmit && D(L.value) && p.value !== "" ? (c("set-input-date", L.value, !0), L.value = null) : h.value.enterSubmit && p.value === "" && (L.value = null, c("clear"))) : ae(e);
		}, ie = (e, t) => {
			h.value.enabled && h.value.tabSubmit && !t && ne(e.target.value), h.value.enabled && h.value.tabSubmit && D(L.value) && p.value !== "" ? (c("set-input-date", L.value, !0, !0), L.value = null) : h.value.enabled && h.value.tabSubmit && p.value === "" && (L.value = null, c("clear"));
		}, J = () => {
			R.value = !0, c("focus"), v().then(() => {
				if (h.value.enabled && h.value.selectOnFocus) ee.value?.select();
				else {
					let e = p.value.length;
					ee.value?.setSelectionRange(e, e);
				}
			});
		}, ae = (e) => {
			if (F(e, b.value, !0), h.value.enabled && h.value.openMenu && !_.value.input) {
				if (h.value.openMenu === "open" && !l.isMenuOpen) return c("open");
				if (h.value.openMenu === "toggle") return c("toggle");
			} else h.value.enabled || c("toggle");
		}, oe = () => {
			c("real-blur"), R.value = !1, (!l.isMenuOpen || _.value.enabled && _.value.input) && c("blur"), (m.autoApply && h.value.enabled && L.value && !l.isMenuOpen || h.value.applyOnBlur && !f.actionInMenu) && (B.value && (ne(p.value), c("set-input-date", L.value), c("select-date")), B.value = !1, L.value = null);
		}, se = (e) => {
			F(e, b.value, !0), c("clear");
		}, ce = () => {
			c("close");
		}, le = (e) => {
			if (e.key === "Tab" && ie(e), e.key === "Enter" && (q(e), b.value.allowPreventDefault && (e.preventDefault(), F(e, b.value, !0))), e.key === "Escape" && h.value.escClose && ce(), !h.value.enabled) {
				if (e.code === "Tab") return;
				e.preventDefault();
			}
		}, ue = () => {
			ee.value?.focus({ preventScroll: !0 });
		}, de = (e) => {
			L.value = e;
		}, fe = (e) => {
			e.key === Ya.tab && ie(e, !0);
		};
		return t({
			focusInput: ue,
			setParsedDate: de
		}), (t, n) => (E(), o("div", { onClick: ae }, [!t.$slots["dp-input"] && !z(_).enabled ? M(t.$slots, "trigger", {}, void 0, void 0, 0) : a("", !0), !t.$slots.trigger && (!z(_).enabled || z(_).input) ? (E(), o("div", qo, [
			!t.$slots.trigger && (!z(_).enabled || z(_).enabled && z(_).input) ? M(t.$slots, "dp-input", {
				value: z(p),
				isMenuOpen: e.isMenuOpen,
				onInput: re,
				onEnter: q,
				onTab: ie,
				onClear: se,
				onBlur: oe,
				onKeypress: le,
				onPaste: G,
				onFocus: J,
				openMenu: () => t.$emit("open"),
				closeMenu: () => t.$emit("close"),
				toggleMenu: () => t.$emit("toggle")
			}, () => [s("input", {
				id: z(w).id,
				ref: "dp-input",
				"data-test-id": "dp-input",
				name: z(w).name,
				class: y(te.value),
				inputmode: z(w).inputmode,
				placeholder: z(m).placeholder,
				disabled: z(I)(z(m).disabled),
				readonly: z(I)(z(m).readonly),
				required: z(I)(z(w).required),
				value: z(p),
				autocomplete: z(w).autocomplete,
				"aria-label": z(g).input,
				"aria-disabled": z(m).disabled || void 0,
				"aria-invalid": z(w).state === !1 || void 0,
				role: "combobox",
				"aria-haspopup": "dialog",
				"aria-expanded": e.isMenuOpen,
				"aria-controls": z(m).menuId,
				onInput: re,
				onBlur: oe,
				onFocus: J,
				onKeypress: le,
				onKeydown: n[0] ||= (e) => le(e),
				onPaste: G,
				onInvalid: n[1] ||= (e) => z(d)("invalid", e)
			}, null, 42, Jo)], void 0, 0) : a("", !0),
			s("div", { onClick: n[4] ||= (e) => c("toggle") }, [t.$slots["input-icon"] && !z(w).hideInputIcon ? (E(), o("span", {
				key: 0,
				class: "dp--input-icon",
				onClick: n[2] ||= (e) => c("toggle")
			}, [M(t.$slots, "input-icon")])) : a("", !0), !t.$slots["input-icon"] && !z(w).hideInputIcon && !t.$slots["dp-input"] ? (E(), i(z(Fa), {
				key: 1,
				"aria-label": z(g)?.calendarIcon,
				class: "dp--input-icon dp--input-icons",
				onClick: n[3] ||= (e) => c("toggle")
			}, null, 8, ["aria-label"])) : a("", !0)]),
			t.$slots["clear-icon"] && (z(w).alwaysClearable || z(p) && z(w).clearable && !z(m).disabled && !z(m).readonly) ? (E(), o("span", Yo, [M(t.$slots, "clear-icon", { clear: se })])) : a("", !0),
			!t.$slots["clear-icon"] && (z(w).alwaysClearable || z(w).clearable && z(p) && !z(m).disabled && !z(m).readonly) ? (E(), o("button", {
				key: 2,
				"aria-label": z(g)?.clearInput,
				class: "dp--clear-btn",
				type: "button",
				"data-test-id": "clear-input-value-btn",
				onKeydown: n[5] ||= (e) => z(P)(e, () => se(e), !0, z(b).spaceConfirm, fe),
				onClick: n[6] ||= K((e) => se(e), ["prevent"])
			}, [u(z(Ia), { class: "dp--input-icons" })], 40, Xo)) : a("", !0)
		])) : a("", !0)]));
	}
}), Qo = (e) => {
	let { rootProps: t, modelValue: n, getDate: r, defaults: { range: i, multiDates: a } } = $(), { isDateBefore: o } = Fo(), s = () => {
		let e = r();
		return t.actionRow?.nowBtnRound && (e = pa(e, {
			roundingMethod: t.actionRow.nowBtnRound.rounding ?? "ceil",
			nearestTo: t.actionRow.nowBtnRound.roundTo ?? 15
		})), e;
	}, c = () => {
		let e = s();
		!i.value.enabled && !a.value.enabled ? n.value = e : n.value && Array.isArray(n.value) && n.value[0] ? a.value.enabled ? n.value = [...n.value, e] : n.value = o(e, n.value[0]) ? [e, n.value[0]] : [n.value[0], e] : n.value = [e], l();
	}, l = () => {
		t.autoApply && e && e("select-date");
	};
	return {
		selectCurrentDate: c,
		selectOnAutoApply: l
	};
}, $o = {
	ref: "action-row",
	class: "dp--action-row"
}, es = ["title"], ts = {
	ref: "action-buttons-container",
	class: "dp--action-buttons",
	"data-dp-element": "action-row"
}, ns = ["disabled"], rs = /* @__PURE__ */ d({
	__name: "ActionRow",
	props: {
		menuMount: {
			type: Boolean,
			default: !1
		},
		calendarWidth: { default: 0 }
	},
	emits: [
		"close-picker",
		"select-date",
		"select-now"
	],
	setup(t, { emit: n }) {
		let i = n, c = t, { rootEmit: u, rootProps: d, modelValue: f, defaults: { actionRow: p, multiCalendars: m, inline: h, range: g, multiDates: _, formats: v } } = $(), { selectCurrentDate: y } = Qo(i), { isTimeValid: b, isMonthValid: S } = io(), { formatPreview: w } = Lo(), { checkKeyDown: D, convertType: O } = Po(), { boolHtmlAttribute: k } = Bo(), j = V("action-buttons-container"), N = V("action-row"), P = A(!1), F = A({});
		C(() => {
			ee(), globalThis.addEventListener("resize", ee);
		}), T(() => {
			globalThis.removeEventListener("resize", ee);
		});
		let ee = () => {
			P.value = !1, setTimeout(() => {
				let e = j.value?.getBoundingClientRect(), t = N.value?.getBoundingClientRect();
				e && t && (F.value.maxWidth = `${t.width - e.width - 20}px`), P.value = !0;
			}, 0);
		}, L = r(() => g.value.enabled && !g.value.partialRange && f.value ? f.value.length === 2 : !0), R = r(() => !b.value(f.value) || !S.value(f.value) || !L.value), B = () => {
			let e = v.value.preview;
			return d.timePicker || d.monthPicker, e(O(f.value));
		}, te = () => {
			let e = f.value;
			return m.value.count > 0 ? `${w(e[0])} - ${w(e[1])}` : [w(e[0]), w(e[1])];
		}, H = r(() => !f.value || !c.menuMount ? "" : typeof v.value.preview == "string" ? Array.isArray(f.value) ? f.value.length === 2 && f.value[1] ? te() : _.value.enabled ? f.value.map((e) => `${w(e)}`) : d.modelAuto ? `${w(f.value[0])}` : `${w(f.value[0])} -` : w(f.value) : B()), U = () => _.value.enabled ? "; " : " - ", W = r(() => Array.isArray(H.value) ? H.value.join(U()) : H.value), G = () => {
			b.value(f.value) && S.value(f.value) && L.value ? i("select-date") : u("invalid-select");
		};
		return (t, n) => (E(), o("div", $o, [t.$slots["action-row"] ? M(t.$slots, "action-row", {
			modelValue: z(f),
			disabled: R.value,
			selectDate: () => t.$emit("select-date"),
			closePicker: () => t.$emit("close-picker")
		}, void 0, void 0, 0) : (E(), o(e, { key: 1 }, [z(p).showPreview ? (E(), o("div", {
			key: 0,
			class: "dp--selection-preview",
			title: W.value || void 0,
			style: x(F.value)
		}, [t.$slots["action-preview"] && P.value ? M(t.$slots, "action-preview", {
			value: z(f),
			formatValue: W.value
		}, void 0, void 0, 0) : a("", !0), !t.$slots["action-preview"] && P.value ? (E(), o(e, { key: 1 }, [l(I(W.value), 1)], 64)) : a("", !0)], 12, es)) : a("", !0), s("div", ts, [t.$slots["action-buttons"] ? M(t.$slots, "action-buttons", {
			value: z(f),
			selectDate: G,
			selectionDisabled: R.value
		}, void 0, void 0, 0) : a("", !0), t.$slots["action-buttons"] ? a("", !0) : (E(), o(e, { key: 1 }, [
			!z(h).enabled && z(p).showCancel ? (E(), o("button", {
				key: 0,
				ref: "cancel-btn",
				type: "button",
				"data-dp-action-element": "0",
				class: "dp--action-button dp--action-cancel",
				onClick: n[0] ||= (e) => t.$emit("close-picker"),
				onKeydown: n[1] ||= (e) => z(D)(e, () => t.$emit("close-picker"))
			}, I(z(p).cancelBtnLabel), 545)) : a("", !0),
			z(p).showNow ? (E(), o("button", {
				key: 1,
				type: "button",
				"data-dp-action-element": "0",
				class: "dp--action-button dp--action-cancel",
				onClick: n[2] ||= (...e) => z(y) && z(y)(...e),
				onKeydown: n[3] ||= (e) => z(D)(e, () => z(y)())
			}, I(z(p).nowBtnLabel), 33)) : a("", !0),
			z(p).showSelect ? (E(), o("button", {
				key: 2,
				ref: "select-btn",
				type: "button",
				"data-dp-action-element": "0",
				class: "dp--action-button dp--action-select",
				disabled: z(k)(R.value),
				"data-test-id": "select-button",
				onKeydown: n[4] ||= (e) => z(D)(e, () => G()),
				onClick: G
			}, I(z(p).selectBtnLabel), 41, ns)) : a("", !0)
		], 64))], 512)], 64))], 512));
	}
}), is = () => {
	let { rootProps: e, defaults: { multiCalendars: t } } = $();
	return {
		hideNavigationButtons: r(() => (t) => e.hideNavigation?.includes(t)),
		showLeftIcon: r(() => (e) => t.value.count ? t.value.solo ? !0 : e === 0 : !0),
		showRightIcon: r(() => (e) => t.value.count ? t.value.solo ? !0 : e === t.value.count - 1 : !0)
	};
}, as = ["role", "tabindex"], os = {
	ref: "header",
	class: "dp--selection-grid-header"
}, ss = ["aria-label"], cs = [
	"aria-label",
	"aria-selected",
	"aria-disabled",
	"data-dp-action-element",
	"data-dp-element-active",
	"data-dp-focus-value",
	"data-dp-focus-target",
	"data-test-id",
	"onClick",
	"onKeydown",
	"onMouseover"
], ls = ["aria-label", "data-dp-action-element"], us = /* @__PURE__ */ d({
	__name: "SelectionOverlay",
	props: {
		items: {},
		type: {},
		useRelative: { type: Boolean },
		height: {},
		overlayLabel: {},
		isLast: { type: Boolean },
		level: {},
		focusValue: {},
		noOverlayFocus: { type: Boolean }
	},
	emits: [
		"selected",
		"toggle",
		"hover-value"
	],
	setup(t, { emit: n }) {
		let i = n, c = t, { setState: u, defaults: { ariaLabels: d, config: f } } = $(), { hideNavigationButtons: p } = is(), { handleEventPropagation: m, checkKeyDown: h } = Po(), g = V("toggle-button"), _ = V("header"), b = V("overlay-container"), w = V("grid-wrap"), D = /* @__PURE__ */ ge(), O = A(!1), k = A(null), N = A(), P = A(0);
		S(() => {
			k.value = null;
		}), C(async () => {
			await v(), U(), u("arrowNavigationLevel", c.level ?? 1);
		}), T(() => {
			u("arrowNavigationLevel", (c.level ?? 1) - 1);
		});
		let F = r(() => ({
			"dp--overlay": !0,
			"dp--overlay-absolute": !c.useRelative,
			"dp--overlay-relative": c.useRelative
		})), ee = r(() => c.useRelative ? {
			height: `${c.height}px`,
			width: "var(--dp-menu-min-width)"
		} : void 0), L = r(() => ({ "dp--overlay-col": !0 })), R = r(() => ({
			"dp--btn-base dp--bg-none": !0,
			"dp--button": !0,
			"dp--overlay-action": !0,
			"dp--over-action-scroll": O.value,
			"dp--button-bottom": c.isLast
		})), B = r(() => ({
			"dp--overlay-container": !0,
			"dp--container-flex": c.items?.length <= 6,
			"dp--container-block": c.items?.length > 6
		}));
		H(() => c.items, () => U(!1), { deep: !0 });
		let U = (e = !0) => {
			v().then(() => {
				let t = de(w), n = de(g), r = de(b), i = de(_), a = n ? n.getBoundingClientRect().height : 0;
				t && (t.getBoundingClientRect().height ? P.value = t.getBoundingClientRect().height - a - (i?.getBoundingClientRect().height ?? 0) : P.value = f.value.modeHeight - a - (i?.getBoundingClientRect().height ?? 0));
				let o = D.value?.find((e) => {
					let { dpElementActive: t } = e.dataset;
					return t === `${c.level ?? 1}`;
				}), s = c.focusValue !== void 0 && c.focusValue !== null ? D.value?.find((e) => Number(e.dataset.dpFocusValue) === c.focusValue) : void 0, l = o ?? s;
				l && r && e && (r.scrollTop = l.offsetTop - r.offsetTop - (P.value / 2 - l.getBoundingClientRect().height) - a), l && e && !c.noOverlayFocus && l.focus({ preventScroll: !0 });
			});
		}, G = (e) => {
			e.disabled || i("selected", e.value);
		}, ne = () => {
			i("toggle");
		}, re = (e) => {
			f.value.escClose && (ne(), m(e, f.value));
		}, q = (e) => {
			N.value = e, i("hover-value", e);
		}, ie = (e) => {
			if (e.key === Ya.esc) return re(e);
		}, J = (e) => {
			if (e.key === Ya.enter) return ne();
		};
		return (n, r) => (E(), o("div", {
			ref: "grid-wrap",
			class: y(F.value),
			style: x(ee.value),
			role: t.useRelative ? void 0 : "presentation",
			tabindex: t.useRelative ? void 0 : "0",
			onKeydown: ie,
			onClick: r[0] ||= K(() => {}, ["prevent"])
		}, [
			s("div", os, [M(n.$slots, "header")], 512),
			s("div", {
				ref: "overlay-container",
				"aria-label": t.overlayLabel,
				class: y(B.value),
				style: x({ "--dp-overlay-height": `${P.value}px` }),
				role: "listbox"
			}, [M(n.$slots, "overlay", {}, () => [(E(!0), o(e, null, j(t.items, (r, i) => (E(), o("div", {
				key: i,
				class: y(["dp--overlay-row", { "dp--flex-row": t.items.length >= 3 }]),
				role: "presentation"
			}, [(E(!0), o(e, null, j(r, (e) => (E(), o("div", {
				key: e.value,
				ref_for: !0,
				ref_key: "colRefs",
				ref: D,
				role: "option",
				class: y(L.value),
				"aria-label": e.ariaLabel ?? e.text,
				"aria-selected": e.active || void 0,
				"aria-disabled": e.disabled || void 0,
				"data-dp-action-element": t.level ?? 1,
				"data-dp-element-active": e.active ? t.level ?? 1 : void 0,
				"data-dp-focus-value": e.value,
				"data-dp-focus-target": t.focusValue !== void 0 && t.focusValue !== null && e.value === t.focusValue || void 0,
				tabindex: "0",
				"data-test-id": e.text,
				onClick: K((t) => G(e), ["prevent"]),
				onKeydown: (t) => z(h)(t, () => G(e), !0),
				onMouseover: (t) => q(e.value)
			}, [s("div", { class: y(e.className) }, [M(n.$slots, "item", { item: e }, () => [l(I(e.text), 1)])], 2)], 42, cs))), 128))], 2))), 128))])], 14, ss),
			n.$slots["button-icon"] ? W((E(), o("button", {
				key: 0,
				ref: "toggle-button",
				type: "button",
				"aria-label": z(d)?.toggleOverlay,
				class: y(R.value),
				tabindex: "0",
				"data-dp-action-element": t.level ?? 1,
				onClick: ne,
				onKeydown: J
			}, [M(n.$slots, "button-icon")], 42, ls)), [[te, !z(p)(t.type)]]) : a("", !0)
		], 46, as));
	}
}), ds = ["data-dp-mobile"], fs = /* @__PURE__ */ d({
	__name: "InstanceWrap",
	props: {
		stretch: { type: Boolean },
		collapse: { type: Boolean }
	},
	setup(e) {
		let { defaults: { multiCalendars: t } } = $(), { isMobile: n } = Io(), i = r(() => t.value.count > 0 ? [...Array.from({ length: t.value.count }).keys()] : [0]);
		return (r, a) => (E(), o("div", {
			class: y({
				"dp--menu-inner": !e.stretch,
				"dp--menu--inner-stretched": e.stretch,
				"dp--flex-display": z(t).count > 0,
				"dp--flex-display-collapsed": e.collapse
			}),
			"data-dp-mobile": z(n)
		}, [M(r.$slots, "default", {
			instances: i.value,
			wrapClass: { "dp--instance-calendar": z(t).count > 0 }
		})], 10, ds));
	}
}), ps = [
	"data-dp-element",
	"tabindex",
	"inert",
	"aria-hidden",
	"disabled",
	"aria-label",
	"aria-disabled"
], ms = /* @__PURE__ */ d({
	__name: "ArrowBtn",
	props: {
		ariaLabel: {},
		elName: {},
		disabled: { type: Boolean },
		inactive: { type: Boolean }
	},
	emits: ["activate", "set-ref"],
	setup(e, { emit: t }) {
		let { boolHtmlAttribute: n } = Bo(), { checkKeyDown: r } = Po(), i = t;
		return (t, a) => (E(), o("button", {
			ref: "arrow-btn",
			type: "button",
			"data-dp-element": e.elName,
			"data-dp-action-element": "0",
			class: "dp--btn-base dp--bg-none dp--arrow-btn-nav",
			tabindex: e.inactive ? -1 : 0,
			inert: e.inactive || void 0,
			"aria-hidden": e.inactive || void 0,
			disabled: z(n)(e.disabled),
			"aria-label": e.ariaLabel,
			"aria-disabled": z(n)(e.disabled),
			onClick: a[0] ||= (e) => i("activate"),
			onKeydown: a[1] ||= (e) => z(r)(e, () => i("activate"), !0)
		}, [s("span", { class: y(["dp--inner-nav", { "dp--inner-nav-disabled": e.disabled }]) }, [M(t.$slots, "default")], 2)], 40, ps));
	}
}), hs = [
	"aria-label",
	"data-test-id",
	"aria-expanded"
], gs = /* @__PURE__ */ d({
	__name: "YearModePicker",
	props: {
		items: {},
		instance: {},
		year: {},
		showYearPicker: {
			type: Boolean,
			default: !1
		},
		isDisabled: {}
	},
	emits: [
		"handle-year",
		"year-select",
		"toggle-year-picker"
	],
	setup(t, { emit: d }) {
		let f = d, p = t, { showRightIcon: m, showLeftIcon: h } = is(), { rootProps: g, defaults: { config: _, ariaLabels: v, ui: b } } = $(), { showTransition: x, transitionName: S } = no(), { formatYear: C } = Lo(), { boolHtmlAttribute: w } = Bo(), T = A(!1), D = r(() => C(p.year)), O = (e) => {
			T.value = !T.value, f("toggle-year-picker", { show: e });
		}, k = (e) => {
			T.value = !1, f("year-select", e);
		}, j = (e = !1) => {
			f("handle-year", e);
		};
		return (r, d) => (E(), o(e, null, [s("div", { class: y(["dp--year-mode-picker", { "dp--hidden-el": T.value }]) }, [
			z(h)(t.instance) ? (E(), i(ms, {
				key: 0,
				ref: "mpPrevIconRef",
				"aria-label": z(v)?.prevYear,
				disabled: z(w)(t.isDisabled(!1)),
				class: y(z(b)?.navBtnPrev),
				onActivate: d[0] ||= (e) => j(!1)
			}, {
				default: U(() => [r.$slots["arrow-left"] ? M(r.$slots, "arrow-left", {}, void 0, void 0, 0) : a("", !0), r.$slots["arrow-left"] ? a("", !0) : (E(), i(z(La), { key: 1 }))]),
				_: 3
			}, 8, [
				"aria-label",
				"disabled",
				"class"
			])) : a("", !0),
			s("button", {
				ref: "mpYearButtonRef",
				class: "dp--btn-base dp--bg-none dp--month-year-select-base dp--year-select",
				type: "button",
				"aria-label": `${t.year}-${z(v)?.openYearsOverlay}`,
				"data-test-id": `year-mode-btn-${t.instance}`,
				"aria-haspopup": "dialog",
				"aria-expanded": t.showYearPicker,
				"data-dp-action-element": "0",
				onClick: d[1] ||= () => O(),
				onKeydown: d[2] ||= G(K(() => O(), ["prevent"]), ["enter"])
			}, [r.$slots.year ? M(r.$slots, "year", {
				text: D.value,
				value: t.year
			}, void 0, void 0, 0) : a("", !0), r.$slots.year ? a("", !0) : (E(), o(e, { key: 1 }, [l(I(t.year), 1)], 64))], 40, hs),
			z(m)(t.instance) ? (E(), i(ms, {
				key: 1,
				ref: "mpNextIconRef",
				"aria-label": z(v)?.nextYear,
				disabled: z(w)(t.isDisabled(!0)),
				class: y(z(b)?.navBtnNext),
				onActivate: d[3] ||= (e) => j(!0)
			}, {
				default: U(() => [r.$slots["arrow-right"] ? M(r.$slots, "arrow-right", {}, void 0, void 0, 0) : a("", !0), r.$slots["arrow-right"] ? a("", !0) : (E(), i(z(Ra), { key: 1 }))]),
				_: 3
			}, 8, [
				"aria-label",
				"disabled",
				"class"
			])) : a("", !0)
		], 2), u(n, {
			name: z(S)(t.showYearPicker),
			css: z(x)
		}, {
			default: U(() => [t.showYearPicker ? (E(), i(us, {
				key: 0,
				items: t.items,
				"is-last": z(g).autoApply && !z(_).keepActionRow,
				"overlay-label": z(v)?.yearPicker?.(!0),
				type: "year",
				onToggle: O,
				onSelected: d[4] ||= (e) => k(e)
			}, c({
				"button-icon": U(() => [r.$slots["calendar-icon"] ? M(r.$slots, "calendar-icon", {}, void 0, void 0, 0) : a("", !0), r.$slots["calendar-icon"] ? a("", !0) : (E(), i(z(Fa), { key: 1 }))]),
				_: 2
			}, [r.$slots["year-overlay-value"] ? {
				name: "item",
				fn: U(({ item: e }) => [M(r.$slots, "year-overlay-value", {
					text: e.text,
					value: e.value
				})]),
				key: "0"
			} : void 0]), 1032, [
				"items",
				"is-last",
				"overlay-label"
			])) : a("", !0)]),
			_: 3
		}, 8, ["name", "css"])], 64));
	}
}), _s = () => {
	let { getDate: e, rootEmit: t, state: n, month: i, year: a, modelValue: o, calendars: s, rootProps: c, defaults: { multiCalendars: l, range: u, safeDates: d, filters: f, highlight: p } } = $(), { resetDate: m, getYearFromDate: h, checkHighlightYear: g, groupListAndMap: _ } = Fo(), { getYears: v } = Ro(), { validateMonthYear: y, checkMinMaxValue: b } = io(), x = A([!1]), S = r(() => v()), w = r(() => (t, n) => {
		let r = Q(m(e()), {
			month: i.value(t),
			year: a.value(t)
		}), o = n ? Qn(r) : $n(r);
		return y(o, c.preventMinMaxNavigation, n);
	}), T = () => Array.isArray(o.value) && l.value.solo && o.value[1], E = () => {
		for (let t = 0; t < l.value.count; t++) if (t === 0) s.value[t] = s.value[0];
		else if (t === l.value.count - 1 && T()) s.value[t] = {
			month: X(o.value[1]),
			year: Z(o.value[1])
		};
		else {
			let n = Q(e(), s.value[t - 1]);
			s.value[t] = {
				month: X(n),
				year: Z(Nn(n, 1))
			};
		}
	}, D = (t) => {
		if (!t) return E();
		let n = Q(e(), s.value[t]);
		return s.value[0].year = Z(ba(n, l.value.count - 1)), E();
	}, O = (e, t) => {
		let n = Kn(t, e);
		return u.value.showLastInRange && n > 1 ? t : e;
	}, k = (e) => c.focusStartDate || l.value.solo ? e[0] : e[1] ? O(e[0], e[1]) : e[0], j = () => {
		if (o.value) {
			let e = Array.isArray(o.value) ? k(o.value) : o.value;
			s.value[0] = {
				month: X(e),
				year: Z(e)
			};
		}
	}, M = () => {
		j(), l.value.count && E();
	};
	H(o, (e, t) => {
		n.isTextInputDate && JSON.stringify(e ?? {}) !== JSON.stringify(t ?? {}) && M();
	}), C(() => {
		M();
	});
	let N = (e, n) => {
		s.value[n].year = e, t("update-month-year", {
			instance: n,
			year: e,
			month: s.value[n].month
		}), l.value.count && !l.value.solo && D(n);
	}, P = r(() => (e) => _(S.value, (t) => ({
		active: a.value(e) === t.value,
		disabled: b(t.value, h(d.value.minDate), h(d.value.maxDate)) || f.value.years?.includes(t.value),
		highlighted: g(p.value, t.value)
	}))), F = (e, t) => {
		N(e, t), ee(t);
	}, I = (e, t = !1) => {
		if (!w.value(e, t)) {
			let n = t ? a.value(e) + 1 : a.value(e) - 1;
			N(n, e);
		}
	}, ee = (e, n) => {
		n === void 0 ? x.value[e] = !x.value[e] : x.value[e] = n, x.value[e] ? t("overlay-toggle", {
			open: !0,
			overlay: Ka.year
		}) : t("overlay-toggle", {
			open: !1,
			overlay: Ka.year
		});
	};
	return {
		isDisabled: w,
		groupedYears: P,
		showYearPicker: x,
		selectYear: N,
		setStartDate: () => {
			c.startDate && (o.value && c.focusStartDate || !o.value) && N(Z(e(c.startDate)), 0);
		},
		toggleYearPicker: ee,
		handleYearSelect: F,
		handleYear: I
	};
}, vs = () => {
	let { isDateAfter: e, isDateBefore: t, isDateEqual: n } = Fo(), { getDate: r, rootEmit: i, rootProps: a, modelValue: o, defaults: { range: s } } = $();
	return {
		getRangeWithFixedDate: (r) => Array.isArray(o.value) && (o.value.length === 2 || o.value.length === 1 && s.value.partialRange) ? s.value.fixedStart && (e(r, o.value[0]) || n(r, o.value[0])) ? [o.value[0], r] : s.value.fixedEnd && (t(r, o.value[1]) || n(r, o.value[1])) ? [r, o.value[1]] : (i("invalid-fixed-range", r), o.value) : [],
		setPresetDate: (e) => {
			Array.isArray(e.value) && e.value.length <= 2 && s.value.enabled ? o.value = e.value.map((e) => r(e)) : Array.isArray(e.value) || (o.value = r(e.value));
		},
		checkRangeAutoApply: (e, t, n) => {
			s && (e[0] && e[1] && a.autoApply && t("auto-apply", n), e[0] && !e[1] && (a.modelAuto || s.value.partialRange) && a.autoApply && t("auto-apply", n));
		},
		setMonthOrYearRange: (e) => {
			let n = o.value ? o.value.slice() : [];
			return n.length === 2 && n[1] !== null && (n = []), n.length ? (t(e, n[0]) ? n.unshift(e) : n[1] = e, i("range-end", e)) : (n = [e], i("range-start", e)), n;
		},
		handleMultiDatesSelect: (e, t) => {
			if (o.value && Array.isArray(o.value)) {
				if (o.value.some((t) => n(e, t))) {
					let t = o.value.filter((t) => !n(t, e));
					o.value = t.length ? t : null;
				} else (t && +t > o.value.length || !t) && o.value.push(e);
			} else o.value = [e];
		}
	};
}, ys = (e) => {
	let { getDate: t, rootEmit: n, state: i, calendars: a, year: o, modelValue: s, rootProps: c, defaults: { range: l, highlight: u, safeDates: d, filters: f, multiDates: p } } = $();
	ro(() => {
		i.isTextInputDate && B(Z(t(c.startDate)), 0);
	});
	let { checkMinMaxRange: m, checkMinMaxValue: h } = io(), { isDateBetween: g, resetDateTime: _, resetDate: y, getMinMonth: b, getMaxMonth: x, checkHighlightMonth: S, groupListAndMap: w } = Fo(), { checkRangeAutoApply: T, getRangeWithFixedDate: E, handleMultiDatesSelect: D, setMonthOrYearRange: O, setPresetDate: k } = vs(), { padZero: j } = Po(), { getMonths: M, isOutOfYearRange: N } = Ro(), { updateFlowStep: P, childMount: F } = $a(), I = r(() => M()), ee = A(null), { groupedYears: L, showYearPicker: R, isDisabled: z, selectYear: B, toggleYearPicker: V, handleYearSelect: te, handleYear: H, setStartDate: U } = _s();
	C(() => {
		F(), U();
	});
	let W = (e) => e ? {
		month: X(e),
		year: Z(e)
	} : {
		month: null,
		year: null
	}, G = () => s.value ? Array.isArray(s.value) ? s.value.map((e) => W(e)) : W(s.value) : W(), K = (e, t) => {
		let n = a.value[e], r = G();
		return Array.isArray(r) ? r.some((e) => e.year === n?.year && e.month === t) : n?.year === r.year && t === r.month;
	}, ne = (e, t, n) => {
		let r = G();
		return Array.isArray(r) ? o.value(t) === r[n]?.year && e === r[n]?.month : !1;
	}, re = (e, n) => {
		if (l.value.enabled) {
			let r = G();
			if (Array.isArray(s.value) && Array.isArray(r)) {
				let r = ne(e, n, 0) || ne(e, n, 1), i = Q(y(t()), {
					month: e,
					year: o.value(n)
				});
				return g(s.value, ee.value, i) && !r;
			}
			return !1;
		}
		return !1;
	}, q = r(() => (e) => w(I.value, (t) => {
		let n = K(e, t.value), r = Hr(ie(t.value, e), "MMMM", { locale: c.locale });
		return {
			active: n,
			disabled: h(t.value, b(o.value(e), d.value.minDate), x(o.value(e), d.value.maxDate)) || fe(d.value.disabledDates, o.value(e), t.value) || f.value.months?.includes(t.value) || !pe(d.value.allowedDates, o.value(e), t.value) || N(o.value(e)),
			isBetween: re(t.value, e),
			highlighted: S(u.value, t.value, o.value(e)),
			ariaLabel: r
		};
	})), ie = (e, n) => Q(y(t()), {
		month: e,
		year: o.value(n)
	}), J = (n, r) => {
		let i = s.value ? s.value : y(t());
		s.value = Q(i, {
			month: n,
			year: o.value(r)
		}), e("auto-apply"), P("month", !0);
	}, ae = (t, n) => {
		let r = ie(t, n);
		l.value.fixedEnd || l.value.fixedStart ? s.value = E(r) : s.value ? m(r, s.value) && (s.value = O(ie(t, n))) : s.value = [ie(t, n)], v().then(() => {
			T(s.value, e, s.value.length < 2);
		});
	}, oe = (t, n) => {
		D(ie(t, n), p.value.limit), e("auto-apply", !0);
	}, se = (e, t) => (a.value[t].month = e, le(t, a.value[t].year, e), p.value.enabled ? oe(e, t) : l.value.enabled ? ae(e, t) : J(e, t)), ce = (e, t) => {
		B(e, t), le(t, e, null);
	}, le = (e, t, r) => {
		let i = r;
		if (!i && i !== 0) {
			let t = G();
			i = Array.isArray(t) ? t[e].month : t.month;
		}
		n("update-month-year", {
			instance: e,
			year: t,
			month: i
		});
	}, ue = (e, t) => {
		ee.value = ie(e, t);
	}, de = (t) => {
		k({ value: t }), e("auto-apply");
	}, fe = (e, n, r) => {
		if (e instanceof Map) {
			let t = `${j(r + 1)}-${n}`;
			return e.size ? e.has(t) : !1;
		}
		return typeof e == "function" && e(_(Q(t(), {
			month: r,
			year: n
		}), !0));
	}, pe = (e, t, n) => {
		if (e instanceof Map) {
			let r = `${j(n + 1)}-${t}`;
			return !e.size || e.has(r);
		}
		return !0;
	};
	return {
		groupedMonths: q,
		groupedYears: L,
		year: o,
		isDisabled: z,
		showYearPicker: R,
		modelValue: s,
		toggleYearPicker: V,
		handleYearSelect: te,
		handleYear: H,
		presetDate: de,
		setHoverDate: ue,
		selectMonth: se,
		selectYear: ce,
		getModelMonthYear: G
	};
}, bs = /* @__PURE__ */ d({
	__name: "MonthPicker",
	props: {
		collapse: { type: Boolean },
		menuWrapRef: {},
		noOverlayFocus: { type: Boolean }
	},
	emits: ["auto-apply"],
	setup(t, { expose: n, emit: r }) {
		let s = r, l = B(), { rootProps: d, defaults: { config: f } } = $(), p = Go(l, Ho.YearMode), { groupedMonths: m, groupedYears: h, year: g, isDisabled: v, showYearPicker: b, modelValue: x, presetDate: S, setHoverDate: C, selectMonth: w, selectYear: T, toggleYearPicker: D, handleYearSelect: O, handleYear: k, getModelMonthYear: A } = ys(s);
		return n({
			getSidebarProps: () => ({
				modelValue: x,
				year: g,
				getModelMonthYear: A,
				selectMonth: w,
				selectYear: T,
				handleYear: k
			}),
			presetDate: S,
			toggleYearPicker: (e) => D(0, e)
		}), (n, r) => (E(), i(fs, {
			collapse: t.collapse,
			stretch: ""
		}, {
			default: U(({ instances: r, wrapClass: i }) => [(E(!0), o(e, null, j(r, (e) => (E(), o("div", {
				key: e,
				class: y(i)
			}, [n.$slots["top-extra"] ? M(n.$slots, "top-extra", { value: z(x) }, void 0, void 0, 0) : a("", !0), M(n.$slots, "month-year", _({ ref_for: !0 }, {
				mode: "month",
				year: z(g),
				months: z(m)(e),
				years: z(h)(e),
				selectMonth: z(w),
				selectYear: z(T),
				instance: e
			}), () => [u(us, {
				items: z(m)(e),
				"is-last": z(d).autoApply && !z(f).keepActionRow,
				height: z(f).modeHeight,
				"no-overlay-focus": !!(t.noOverlayFocus || z(d).textInput),
				"use-relative": "",
				level: 0,
				type: "month",
				onSelected: (t) => z(w)(t, e),
				onHoverValue: (t) => z(C)(t, e)
			}, c({
				header: U(() => [u(gs, {
					items: z(h)(e),
					instance: e,
					"show-year-picker": z(b)[e],
					year: z(g)(e),
					"is-disabled": (t) => z(v)(e, t),
					onHandleYear: (t) => z(k)(e, t),
					onYearSelect: (t) => z(O)(t, e),
					onToggleYearPicker: (t) => z(D)(e, t?.show)
				}, c({ _: 2 }, [j(z(p), (e) => ({
					name: e,
					fn: U((t) => [M(n.$slots, e, _({ ref_for: !0 }, t))])
				}))]), 1032, [
					"items",
					"instance",
					"show-year-picker",
					"year",
					"is-disabled",
					"onHandleYear",
					"onYearSelect",
					"onToggleYearPicker"
				])]),
				_: 2
			}, [n.$slots["month-overlay-value"] ? {
				name: "item",
				fn: U(({ item: e }) => [M(n.$slots, "month-overlay-value", {
					text: e.text,
					value: e.value
				})]),
				key: "0"
			} : void 0]), 1032, [
				"items",
				"is-last",
				"height",
				"no-overlay-focus",
				"onSelected",
				"onHoverValue"
			])])], 2))), 128))]),
			_: 3
		}, 8, ["collapse"]));
	}
}), xs = (e) => {
	let { rootEmit: t, getDate: n, state: i, modelValue: a, rootProps: o, defaults: { highlight: s, multiDates: c, filters: l, range: u, safeDates: d } } = $(), { getYears: f } = Ro(), { isDateBetween: p, resetDate: m, resetDateTime: h, getYearFromDate: g, checkHighlightYear: _, groupListAndMap: y } = Fo(), { checkRangeAutoApply: b, setMonthOrYearRange: x } = vs(), { checkMinMaxValue: S, checkMinMaxRange: w } = io();
	ro(() => {
		i.isTextInputDate && (E.value = Z(n(o.startDate)));
	});
	let T = A(null), E = A();
	C(() => {
		o.startDate && (a.value && o.focusStartDate || !a.value) && (E.value = Z(n(o.startDate)));
	});
	let D = (e) => Array.isArray(a.value) ? a.value.some((t) => Z(t) === e) : a.value ? Z(a.value) === e : !1, O = (e) => u.value.enabled && Array.isArray(a.value) ? p(a.value, T.value, N(e)) : !1, k = (e) => !d.value.allowedDates?.size || d.value.allowedDates.has(`${e}`), j = (e) => d.value.disabledDates instanceof Map ? d.value.disabledDates.size ? d.value.disabledDates.has(`${e}`) : !1 : typeof d.value.disabledDates != "function" || d.value.disabledDates(_a(h($n(n())), e)), M = r(() => y(f(), (e) => {
		let t = D(e.value);
		return {
			active: t,
			disabled: S(e.value, g(d.value.minDate), g(d.value.maxDate)) || l.value.years.includes(e.value) || !k(e.value) || j(e.value),
			isBetween: O(e.value) && !t,
			highlighted: _(s.value, e.value)
		};
	})), N = (e) => _a(m($n(n())), e);
	return {
		groupedYears: M,
		focusYear: E,
		setHoverValue: (e) => {
			T.value = _a(m(n()), e);
		},
		selectYear: (r) => {
			if (t("update-month-year", {
				instance: 0,
				year: r,
				month: NaN
			}), c.value.enabled) return a.value ? Array.isArray(a.value) && ((a.value?.map((e) => Z(e))).includes(r) ? a.value = a.value.filter((e) => Z(e) !== r) : a.value.push(_a(h(n()), r))) : a.value = [_a(h($n(n())), r)], e("auto-apply", !0);
			u.value.enabled ? w(N(r), a.value) && (a.value = x(N(r)), v().then(() => {
				b(a.value, e, a.value.length < 2);
			})) : (a.value = N(r), e("auto-apply"));
		}
	};
}, Ss = /* @__PURE__ */ d({
	__name: "YearPicker",
	props: {
		collapse: { type: Boolean },
		menuWrapRef: {},
		noOverlayFocus: { type: Boolean }
	},
	emits: ["auto-apply"],
	setup(e, { expose: t, emit: n }) {
		let r = n, { modelValue: s, defaults: { config: l }, rootProps: u } = $(), { groupedYears: d, focusYear: f, selectYear: m, setHoverValue: h } = xs(r);
		return t({ getSidebarProps: () => ({
			modelValue: s,
			selectYear: m
		}) }), (t, n) => (E(), o("div", null, [t.$slots["top-extra"] ? M(t.$slots, "top-extra", { value: z(s) }, void 0, void 0, 0) : a("", !0), t.$slots["month-year"] ? M(t.$slots, "month-year", b(p({
			mode: "year",
			years: z(d),
			selectYear: z(m)
		})), void 0, void 0, 1) : (E(), i(us, {
			key: 2,
			items: z(d),
			"is-last": z(u).autoApply && !z(l).keepActionRow,
			height: z(l).modeHeight,
			"no-overlay-focus": !!(e.noOverlayFocus || z(u).textInput),
			"focus-value": z(f),
			type: "year",
			"use-relative": "",
			onSelected: z(m),
			onHoverValue: z(h)
		}, c({ _: 2 }, [t.$slots["year-overlay-value"] ? {
			name: "item",
			fn: U(({ item: e }) => [M(t.$slots, "year-overlay-value", {
				text: e.text,
				value: e.value
			})]),
			key: "0"
		} : void 0]), 1032, [
			"items",
			"is-last",
			"height",
			"no-overlay-focus",
			"focus-value",
			"onSelected",
			"onHoverValue"
		]))]));
	}
}), Cs = {
	key: 0,
	class: "dp--time-input"
}, ws = ["data-compact", "data-collapsed"], Ts = [
	"data-test-id",
	"aria-label",
	"disabled",
	"data-dp-action-element",
	"onKeydown",
	"onClick",
	"onMousedown"
], Es = [
	"aria-label",
	"aria-expanded",
	"disabled",
	"data-dp-action-element",
	"data-test-id",
	"onKeydown",
	"onClick"
], Ds = [
	"data-test-id",
	"aria-label",
	"data-dp-action-element",
	"disabled",
	"onKeydown",
	"onClick",
	"onMousedown"
], Os = { key: 0 }, ks = [
	"aria-label",
	"disabled",
	"data-dp-action-element",
	"data-compact"
], As = /* @__PURE__ */ d({
	__name: "TimeInput",
	props: {
		hours: {},
		minutes: {},
		seconds: {},
		order: {},
		disabled: { type: Boolean },
		closeTimePickerBtn: {},
		disabledTimesConfig: {},
		validateTime: {}
	},
	emits: [
		"update:hours",
		"update:minutes",
		"update:seconds",
		"overlay-opened",
		"overlay-closed",
		"set-hours",
		"set-minutes",
		"mounted"
	],
	setup(t, { expose: d, emit: f }) {
		let p = f, m = t, { getDate: h, rootEmit: g, rootProps: _, defaults: { ariaLabels: v, filters: b, config: x, range: S, multiCalendars: w, timeConfig: T } } = $(), { checkKeyDown: D, hoursToAmPmHours: k } = Po(), { boolHtmlAttribute: P } = Bo(), { sanitizeTime: F, groupListAndMap: ee } = Fo(), { transitionName: L, showTransition: R } = no(), B = O({
			hours: !1,
			minutes: !1,
			seconds: !1
		}), V = A("AM"), te = A(null), H = A(), W = A(!1);
		C(() => {
			p("mounted");
		});
		let G = (e) => Q(h(), {
			hours: e.hours,
			minutes: e.minutes,
			seconds: T.value.enableSeconds ? e.seconds : 0,
			milliseconds: 0
		}), K = r(() => _.timePicker || T.value.timePickerInline ? 0 : 1), ne = r(() => (e) => pe(e, m[e]) || q(e, m[e]) || m.disabled), re = r(() => ({
			hours: m.hours,
			minutes: m.minutes,
			seconds: m.seconds
		})), q = (e, t) => S.value.enabled && !S.value.disableTimeRangeValidation ? !m.validateTime(e, t) : !1, ie = (e, t) => {
			if (S.value.enabled && !S.value.disableTimeRangeValidation) {
				let n = t ? +T.value[`${e}Increment`] : -+T.value[`${e}Increment`], r = m[e] + n;
				return !m.validateTime(e, r);
			}
			return !1;
		}, J = r(() => (e) => !ve(+m[e] + +T.value[`${e}Increment`], e) || ie(e, !0) || m.disabled), ae = r(() => (e) => !ve(+m[e] - T.value[`${e}Increment`], e) || ie(e, !1) || m.disabled), oe = (e, t) => xn(Q(h(), e), t), se = (e, t) => ya(Q(h(), e), t), ce = r(() => ({
			"dp--time-col": !0,
			"dp--time-col-block": !T.value.timePickerInline,
			"dp--time-col-reg-block": !T.value.enableSeconds && T.value.is24 && !T.value.timePickerInline,
			"dp--time-col-reg-inline": !T.value.enableSeconds && T.value.is24 && T.value.timePickerInline,
			"dp--time-col-reg-with-button": !T.value.enableSeconds && !T.value.is24,
			"dp--time-col-sec": T.value.enableSeconds && T.value.is24,
			"dp--time-col-sec-with-button": T.value.enableSeconds && !T.value.is24
		})), le = r(() => T.value.timePickerInline && S.value.enabled && !w.value.count), ue = r(() => {
			let e = [{ type: "hours" }];
			return T.value.enableMinutes && e.push({
				type: "",
				separator: !0
			}, { type: "minutes" }), T.value.enableSeconds && e.push({
				type: "",
				separator: !0
			}, { type: "seconds" }), e;
		}), de = r(() => ue.value.filter((e) => !e.separator)), fe = r(() => (e) => {
			if (e === "hours") {
				let e = we(+m.hours);
				return {
					text: e < 10 ? `0${e}` : `${e}`,
					value: e
				};
			}
			return {
				text: m[e] < 10 ? `0${m[e]}` : `${m[e]}`,
				value: m[e]
			};
		}), pe = (e, t) => {
			if (!m.disabledTimesConfig) return !1;
			let n = m.disabledTimesConfig(m.order, e === "hours" ? t : void 0);
			return !n[e] || !!n[e]?.includes(t);
		}, me = (e, t) => t === "hours" ? V.value === "AM" ? e : e + 12 : e, he = (e) => {
			let t = T.value.is24 ? 24 : 12, n = e === "hours" ? t : 60, r = +T.value[`${e}GridIncrement`], i = e === "hours" && !T.value.is24 ? r : 0, a = [];
			for (let t = i; t < n; t += r) a.push({
				value: T.value.is24 ? t : me(t, e),
				text: t < 10 ? `0${t}` : `${t}`
			});
			return e === "hours" && !T.value.is24 && a.unshift({
				value: V.value === "PM" ? 12 : 0,
				text: "12"
			}), ee(a, (t) => ({
				active: !1,
				disabled: b.value.times[e].includes(t.value) || !ve(t.value, e) || pe(e, t.value) || q(e, t.value)
			}));
		}, ge = (e) => e >= 0 ? e : 59, _e = (e) => e >= 0 ? e : 23, ve = (e, t) => {
			let n = _.minTime ? G(F(_.minTime)) : null, r = _.maxTime ? G(F(_.maxTime)) : null, i = G(F(re.value, t, t === "minutes" || t === "seconds" ? ge(e) : _e(e)));
			return n && r ? (Qr(i, r) || $r(i, r)) && (Zr(i, n) || $r(i, n)) : n ? Zr(i, n) || $r(i, n) : !r || Qr(i, r) || $r(i, r);
		}, ye = (e) => T.value[`no${e[0].toUpperCase() + e.slice(1)}Overlay`] || m.disabled, be = (e) => {
			ye(e) || (B[e] = !B[e], B[e] ? (W.value = !0, p("overlay-opened", e)) : (W.value = !1, p("overlay-closed", e)));
		}, xe = (e) => e === "hours" ? qr : e === "minutes" ? Yr : Xr, Se = () => {
			H.value && clearTimeout(H.value);
		}, Ce = (e, t = !0, n) => {
			let r = t ? oe : se, i = t ? +T.value[`${e}Increment`] : -+T.value[`${e}Increment`];
			ve(+m[e] + i, e) && p(`update:${e}`, xe(e)(r({ [e]: +m[e] }, { [e]: +T.value[`${e}Increment`] }))), !n?.keyboard && x.value.timeArrowHoldThreshold && (H.value = setTimeout(() => {
				Ce(e, t);
			}, x.value.timeArrowHoldThreshold));
		}, we = (e) => T.value.is24 ? e : (e >= 12 ? V.value = "PM" : V.value = "AM", k(e)), Te = () => {
			V.value === "PM" ? (V.value = "AM", p("update:hours", m.hours - 12)) : (V.value = "PM", p("update:hours", m.hours + 12)), g("am-pm-change", V.value);
		}, Ee = (e) => {
			B[e] = !0;
		}, De = (e, t) => (be(e), p(`update:${e}`, t));
		return d({ openChildCmp: Ee }), (r, d) => z(_).disabled ? a("", !0) : (E(), o("div", Cs, [
			(E(!0), o(e, null, j(ue.value, (n, i) => (E(), o("div", {
				key: i,
				class: y(ce.value),
				"data-compact": le.value && !z(T).enableSeconds,
				"data-collapsed": le.value && z(T).enableSeconds
			}, [n.separator ? (E(), o(e, { key: 0 }, [W.value ? a("", !0) : (E(), o(e, { key: 0 }, [l(":")], 64))], 64)) : (E(), o(e, { key: 1 }, [
				s("button", {
					type: "button",
					class: y({
						"dp--btn-base dp--bg-none": !0,
						"dp--inc-dec-button": !z(T).timePickerInline,
						"dp--inc-dec-button-inline": z(T).timePickerInline,
						"dp--tp-inline-btn-top": z(T).timePickerInline,
						"dp--inc-dec-button-disabled": J.value(n.type),
						"dp--hidden-el": W.value
					}),
					"data-test-id": `${n.type}-time-inc-btn-${m.order}`,
					"aria-label": z(v)?.incrementValue(n.type),
					tabindex: "0",
					disabled: z(P)(t.disabled),
					"data-dp-action-element": K.value,
					onKeydown: (e) => z(D)(e, () => Ce(n.type, !0, { keyboard: !0 }), !0),
					onClick: (e) => z(x).timeArrowHoldThreshold ? void 0 : Ce(n.type, !0),
					onMousedown: (e) => z(x).timeArrowHoldThreshold ? Ce(n.type, !0) : void 0,
					onMouseup: Se
				}, [z(T).timePickerInline ? M(r.$slots, "tp-inline-arrow-up", {}, () => [d[1] ||= s("span", { class: "dp--tp-inline-btn-bar dp--tp-btn-in-l" }, null, -1), d[2] ||= s("span", { class: "dp--tp-inline-btn-bar dp--tp-btn-in-r" }, null, -1)], void 0, 1) : M(r.$slots, "arrow-up", {}, () => [u(z(Ba))], void 0, 0)], 42, Ts),
				s("button", {
					type: "button",
					"aria-label": `${fe.value(n.type).text}-${z(v)?.openTpOverlay(n.type)}`,
					"aria-haspopup": "dialog",
					"aria-expanded": B[n.type],
					class: y({
						"dp--time-display": !0,
						"dp--time-display-block": !z(T).timePickerInline,
						"dp--time-display-inline": z(T).timePickerInline,
						"dp--btn-base dp--time-invalid": ne.value(n.type),
						"dp--btn-base dp--time-overlay-btn": !ne.value(n.type),
						"dp--hidden-el": W.value
					}),
					disabled: z(P)(ye(n.type)),
					tabindex: "0",
					"data-dp-action-element": K.value,
					"data-test-id": `${n.type}-toggle-overlay-btn-${m.order}`,
					onKeydown: (e) => z(D)(e, () => be(n.type), !0),
					onClick: (e) => be(n.type)
				}, [M(r.$slots, n.type, {
					text: fe.value(n.type).text,
					value: fe.value(n.type).value
				}, () => [l(I(fe.value(n.type).text), 1)])], 42, Es),
				s("button", {
					type: "button",
					class: y({
						"dp--btn-base dp--bg-none": !0,
						"dp--inc-dec-button": !z(T).timePickerInline,
						"dp--inc-dec-button-inline": z(T).timePickerInline,
						"dp--tp-inline-btn-bottom": z(T).timePickerInline,
						"dp--inc-dec-button-disabled": ae.value(n.type),
						"dp--hidden-el": W.value
					}),
					"data-test-id": `${n.type}-time-dec-btn-${m.order}`,
					"aria-label": z(v)?.decrementValue(n.type),
					tabindex: "0",
					"data-dp-action-element": K.value,
					disabled: z(P)(t.disabled),
					onKeydown: (e) => z(D)(e, () => Ce(n.type, !1, { keyboard: !0 }), !0),
					onClick: (e) => z(x).timeArrowHoldThreshold ? void 0 : Ce(n.type, !1),
					onMousedown: (e) => z(x).timeArrowHoldThreshold ? Ce(n.type, !1) : void 0,
					onMouseup: Se
				}, [z(T).timePickerInline ? M(r.$slots, "tp-inline-arrow-down", {}, () => [d[3] ||= s("span", { class: "dp--tp-inline-btn-bar dp--tp-btn-in-l" }, null, -1), d[4] ||= s("span", { class: "dp--tp-inline-btn-bar dp--tp-btn-in-r" }, null, -1)], void 0, 1) : M(r.$slots, "arrow-down", {}, () => [u(z(Va))], void 0, 0)], 42, Ds)
			], 64))], 10, ws))), 128)),
			z(T).is24 ? a("", !0) : (E(), o("div", Os, [M(r.$slots, "am-pm-button", {
				toggle: Te,
				value: V.value
			}, () => [s("button", {
				ref_key: "amPmButton",
				ref: te,
				type: "button",
				class: "dp--pm-am-button",
				"aria-label": z(v)?.amPmButton,
				tabindex: "0",
				disabled: z(P)(t.disabled),
				"data-dp-action-element": K.value,
				"data-compact": le.value,
				onClick: Te,
				onKeydown: d[0] ||= (e) => z(D)(e, () => Te(), !0)
			}, I(V.value), 41, ks)])])),
			(E(!0), o(e, null, j(de.value, (e) => (E(), i(n, {
				key: e.type,
				name: z(L)(B[e.type]),
				css: z(R)
			}, {
				default: U(() => [B[e.type] ? (E(), i(us, {
					key: 0,
					items: he(e.type),
					"is-last": z(_).autoApply && !z(x).keepActionRow,
					type: e.type,
					"aria-labels": z(v),
					level: z(T).timePickerInline || z(_).timePicker ? 1 : 2,
					"overlay-label": z(v).timeOverlay?.(e.type),
					onSelected: (t) => De(e.type, t),
					onToggle: (t) => be(e.type)
				}, c({
					"button-icon": U(() => [M(r.$slots, "clock-icon", {}, () => [r.$slots["clock-icon"] ? a("", !0) : (E(), i(N(z(T).timePickerInline ? z(Fa) : z(za)), { key: 0 }))])]),
					_: 2
				}, [r.$slots[`${e.type}-overlay-value`] ? {
					name: "item",
					fn: U(({ item: t }) => [M(r.$slots, `${e.type}-overlay-value`, {
						text: t.text,
						value: t.value
					})]),
					key: "0"
				} : void 0, r.$slots[`${e.type}-overlay-header`] ? {
					name: "header",
					fn: U(() => [M(r.$slots, `${e.type}-overlay-header`, { toggle: () => be(e.type) })]),
					key: "1"
				} : void 0]), 1032, [
					"items",
					"is-last",
					"type",
					"aria-labels",
					"level",
					"overlay-label",
					"onSelected",
					"onToggle"
				])) : a("", !0)]),
				_: 2
			}, 1032, ["name", "css"]))), 128))
		]));
	}
}), js = ["data-dp-mobile"], Ms = ["aria-label", "tabindex"], Ns = [
	"role",
	"aria-label",
	"tabindex"
], Ps = ["aria-label"], Fs = /* @__PURE__ */ d({
	__name: "TimePicker",
	props: {
		hours: {},
		minutes: {},
		seconds: {},
		disabledTimesConfig: { type: [Function, null] },
		noOverlayFocus: { type: Boolean },
		validateTime: { type: Function }
	},
	emits: [
		"update:hours",
		"update:minutes",
		"update:seconds"
	],
	setup(t, { expose: l, emit: d }) {
		let f = d, p = t, { rootEmit: m, setState: h, modelValue: g, rootProps: b, defaults: { ariaLabels: S, textInput: w, config: D, range: O, timeConfig: k } } = $(), { isModelAuto: N } = Fo(), { checkKeyDown: P, findFocusableEl: F } = Po(), { transitionName: I, showTransition: ee } = no(), { hideNavigationButtons: L } = is(), { isMobile: R } = Io(), { childMount: H } = $a(), G = B(), K = V("overlay"), ne = V("close-tp-btn"), re = V("tp-input"), q = A(!1);
		C(() => {
			H(b.timePicker ? void 0 : Ga.timePicker);
		}), T(() => {
			J.value && h("arrowNavigationLevel", 0);
		});
		let ie = r(() => O.value.enabled && b.modelAuto && !O.value.requireEndTime ? N(g.value) : !0), J = A(!1), ae = (e) => ({
			hours: Array.isArray(p.hours) ? p.hours[e] : p.hours,
			minutes: Array.isArray(p.minutes) ? p.minutes[e] : p.minutes,
			seconds: Array.isArray(p.seconds) ? p.seconds[e] : p.seconds
		}), oe = r(() => {
			let e = [];
			if (O.value.enabled) for (let t = 0; t < 2; t++) e.push(ae(t));
			else e.push(ae(0));
			return e;
		}), se = (e, t = "") => {
			let n = e !== J.value;
			J.value = e, h("arrowNavigationLevel", +!!e), n && m("overlay-toggle", {
				open: e,
				overlay: Ka.time
			}), v().then(() => {
				t !== "" && re.value?.[0] && re.value[0].openChildCmp(t);
			});
		}, ce = r(() => ({
			"dp--btn-base dp--bg-none": !0,
			"dp--button": !0,
			"dp--button-bottom": b.autoApply && !D.value.keepActionRow
		})), le = Go(G, Ho.TimeInput), ue = (e, t, n) => O.value.enabled ? t === 0 ? [e, oe.value[1][n]] : [oe.value[0][n], e] : e, de = (e) => {
			f("update:hours", e);
		}, fe = (e) => {
			f("update:minutes", e);
		}, pe = (e) => {
			f("update:seconds", e);
		}, me = () => {
			if (K.value && !w.value.enabled && !p.noOverlayFocus) {
				let e = F(K.value);
				e && e.focus({ preventScroll: !0 });
			}
		}, he = (e) => {
			q.value = !1, m("overlay-toggle", {
				open: !1,
				overlay: e
			});
		}, ge = (e) => {
			q.value = !0, m("overlay-toggle", {
				open: !0,
				overlay: e
			});
		};
		return l({ toggleTimePicker: se }), (r, l) => (E(), o("div", {
			class: "dp--tp-wrap",
			"data-dp-mobile": z(R)
		}, [!z(b).timePicker && !z(k).timePickerInline ? W((E(), o("button", {
			key: 0,
			ref: "open-tp-btn",
			type: "button",
			"data-dp-action-element": "0",
			class: y({
				...ce.value,
				"dp--hidden-el": J.value
			}),
			"aria-label": z(S)?.openTimePicker,
			tabindex: t.noOverlayFocus ? void 0 : 0,
			"data-test-id": "open-time-picker-btn",
			onKeydown: l[0] ||= (e) => z(P)(e, () => se(!0)),
			onClick: l[1] ||= (e) => se(!0)
		}, [M(r.$slots, "clock-icon", {}, () => [u(z(za))])], 42, Ms)), [[te, !z(L)("time")]]) : a("", !0), u(n, {
			name: z(I)(J.value),
			css: z(ee) && !z(k).timePickerInline
		}, {
			default: U(() => [J.value || z(b).timePicker || z(k).timePickerInline ? (E(), o("div", {
				key: 0,
				ref: "overlay",
				role: z(k).timePickerInline ? void 0 : "dialog",
				class: y({
					"dp--overlay": !z(k).timePickerInline,
					"dp--overlay-absolute": !z(b).timePicker && !z(k).timePickerInline,
					"dp--overlay-relative": z(b).timePicker
				}),
				style: x(z(b).timePicker ? { height: `${z(D).modeHeight}px` } : void 0),
				"aria-label": z(S)?.timePicker,
				tabindex: z(k).timePickerInline ? void 0 : 0
			}, [s("div", {
				class: y(z(k).timePickerInline ? "dp--time-picker-inline-container" : "dp--overlay-container dp--container-flex dp--time-picker-overlay-container"),
				style: { display: "flex" }
			}, [M(r.$slots, "time-picker-overlay", {
				hours: t.hours,
				minutes: t.minutes,
				seconds: t.seconds,
				setHours: de,
				setMinutes: fe,
				setSeconds: pe
			}, () => [s("div", { class: y(z(k).timePickerInline ? "dp--flex" : "dp--overlay-row dp--flex-row") }, [(E(!0), o(e, null, j(oe.value, (e, n) => W((E(), i(As, {
				key: n,
				ref_for: !0,
				ref: "tp-input",
				hours: e.hours,
				minutes: e.minutes,
				seconds: e.seconds,
				order: n,
				"close-time-picker-btn": ne.value,
				"disabled-times-config": t.disabledTimesConfig,
				disabled: n === 0 ? z(O).fixedStart : z(O).fixedEnd,
				"validate-time": (e, r) => t.validateTime(e, ue(r, n, e)),
				"onUpdate:hours": (e) => de(ue(e, n, "hours")),
				"onUpdate:minutes": (e) => fe(ue(e, n, "minutes")),
				"onUpdate:seconds": (e) => pe(ue(e, n, "seconds")),
				onMounted: me,
				onOverlayClosed: he,
				onOverlayOpened: ge
			}, c({ _: 2 }, [j(z(le), (e) => ({
				name: e,
				fn: U((t) => [M(r.$slots, e, _({ ref_for: !0 }, t))])
			}))]), 1032, [
				"hours",
				"minutes",
				"seconds",
				"order",
				"close-time-picker-btn",
				"disabled-times-config",
				"disabled",
				"validate-time",
				"onUpdate:hours",
				"onUpdate:minutes",
				"onUpdate:seconds"
			])), [[te, n === 0 || ie.value]])), 128))], 2)]), !z(b).timePicker && !z(k).timePickerInline ? W((E(), o("button", {
				key: 0,
				ref: "close-tp-btn",
				"data-dp-action-element": "1",
				type: "button",
				class: y({
					...ce.value,
					"dp--hidden-el": q.value
				}),
				"aria-label": z(S)?.closeTimePicker,
				tabindex: "0",
				onKeydown: l[2] ||= (e) => z(P)(e, () => se(!1)),
				onClick: l[3] ||= (e) => se(!1)
			}, [M(r.$slots, "calendar-icon", {}, () => [u(z(Fa))])], 42, Ps)), [[te, !z(L)("time")]]) : a("", !0)], 2)], 14, Ns)) : a("", !0)]),
			_: 3
		}, 8, ["name", "css"])], 8, js));
	}
}), Is = () => {
	let { getDate: e, modelValue: t, time: n, rootProps: i, defaults: { range: a, timeConfig: o, safeDates: s } } = $(), { updateFlowStep: c } = $a(), { isDateEqual: l, setTime: u } = Fo(), d = (e, t) => Array.isArray(n[e]) ? n[e][t] : n[e], f = (e) => o.value.enableSeconds ? Array.isArray(n.seconds) ? n.seconds[e] : n.seconds : 0, p = (t, r) => t ? u(r === void 0 ? {
		hours: n.hours,
		minutes: n.minutes,
		seconds: f()
	} : {
		hours: d("hours", r),
		minutes: d("minutes", r),
		seconds: f(r)
	}, t) : ga(e(), f(r)), m = (e, t) => {
		n[e] = t;
	}, h = r(() => i.modelAuto && a.value.enabled ? Array.isArray(t.value) ? t.value.length > 1 : !1 : a.value.enabled), g = (e, r) => {
		let i = Object.fromEntries(Object.keys(n).map((t) => t === e ? [t, r] : [t, n[t]].slice()));
		if (h.value && !a.value.disableTimeRangeValidation) {
			let e = (e) => t.value ? u({
				hours: i.hours[e],
				minutes: i.minutes[e],
				seconds: i.seconds[e]
			}, t.value[e]) : null, n = (e) => ha(t.value[e], 0);
			return !(l(e(0), e(1)) && (Zr(e(0), n(1)) || Qr(e(1), n(0))));
		}
		return !0;
	}, _ = (e, t) => {
		let r = n[e] === t ? void 0 : e;
		g(e, t) && (m(e, t), r && v().then(() => c(e)));
	}, y = (e) => {
		_("hours", e);
	}, b = (e) => {
		_("minutes", e);
	}, x = (e) => {
		_("seconds", e);
	}, S = (e, n) => {
		y(e.hours), b(e.minutes), x(e.seconds), t.value && n(t.value);
	}, C = (e) => {
		if (e) {
			let t = Array.isArray(e), n = t ? [+e[0].hours, +e[1].hours] : +e.hours, r = t ? [+e[0].minutes, +e[1].minutes] : +e.minutes, i = t ? [+(e[0].seconds ?? 0), +(e[1].seconds ?? 0)] : +(e.seconds ?? 0);
			m("hours", n), m("minutes", r), o.value.enableSeconds && m("seconds", i);
		}
	}, w = (e, t) => {
		let r = {
			hours: Array.isArray(n.hours) ? n.hours[e] : n.hours,
			disabledArr: []
		};
		return (t || t === 0) && (r.hours = t), Array.isArray(i.disabledTimes) && (r.disabledArr = a.value.enabled && Array.isArray(i.disabledTimes[e]) ? i.disabledTimes[e] : i.disabledTimes), r;
	}, T = r(() => (e, t) => {
		let n = E(e, t);
		if (Array.isArray(i.disabledTimes)) {
			let { disabledArr: r, hours: i } = w(e, t), a = r.filter((e) => +e.hours === i);
			return a[0]?.minutes === "*" ? {
				hours: [i],
				minutes: void 0,
				seconds: void 0
			} : {
				hours: n.hours,
				minutes: [...a?.map((e) => +e.minutes) ?? [], ...n.minutes],
				seconds: [...a?.map((e) => e.seconds ? +e.seconds : void 0) ?? [], ...n.seconds]
			};
		}
		return n;
	}), E = (e, n) => {
		let r = {
			hours: [],
			minutes: [],
			seconds: []
		}, i = (a.value.enabled ? t.value?.[e] : t.value) ?? null;
		if (!i) return r;
		let { hours: c } = w(e, n);
		if (s.value.minDate && Fn(i, s.value.minDate)) {
			let e = qr(s.value.minDate), t = Yr(s.value.minDate), n = Xr(s.value.minDate);
			for (let t = 0; t < e; t += 1) r.hours.push(t);
			if (c === e) {
				for (let e = 0; e < t; e += 1) r.minutes.push(e);
				if (o.value.enableSeconds) for (let e = 0; e < n; e += 1) r.seconds.push(e);
			}
		}
		if (s.value.maxDate && Fn(i, s.value.maxDate)) {
			let e = qr(s.value.maxDate), t = Yr(s.value.maxDate), n = Xr(s.value.maxDate);
			for (let t = e + 1; t < 24; t += 1) r.hours.push(t);
			if (c === e) {
				for (let e = t + 1; e < 60; e += 1) r.minutes.push(e);
				if (o.value.enableSeconds) for (let e = n + 1; e < 60; e += 1) r.seconds.push(e);
			}
		}
		return r;
	};
	return {
		assignTime: m,
		updateHours: y,
		updateMinutes: b,
		updateSeconds: x,
		getSetDateTime: p,
		updateTimeValues: S,
		getSecondsValue: f,
		assignStartTime: C,
		validateTime: g,
		disabledTimesConfig: T
	};
}, Ls = (e) => {
	let { getDate: t, time: n, modelValue: r, state: i, defaults: { startTime: a, range: o, timeConfig: s } } = $(), { getTimeObj: c } = Fo();
	ro(() => {
		i.isTextInputDate && b();
	});
	let { updateTimeValues: l, getSetDateTime: u, assignTime: d, assignStartTime: f, disabledTimesConfig: p, validateTime: m } = Is(), h = (e) => {
		let { hours: t, minutes: n, seconds: r } = e;
		return {
			hours: +t,
			minutes: +n,
			seconds: r ? +r : 0
		};
	}, g = () => {
		if (s.value.startTime) {
			if (Array.isArray(s.value.startTime)) {
				let e = h(s.value.startTime[0]), n = h(s.value.startTime[1]);
				return [Q(t(), e), Q(t(), n)];
			}
			let e = h(s.value.startTime);
			return Q(t(), e);
		}
		return o.value.enabled ? [null, null] : null;
	}, _ = () => {
		if (o.value.enabled) {
			let [e, t] = g();
			r.value = [u(e, 0), u(t, 1)];
		} else r.value = u(g());
	}, v = (e) => Array.isArray(e) ? [c(t(e[0])), c(t(e[1]))] : [c(e ?? t())], y = (e, t, n) => {
		d("hours", e), d("minutes", t), d("seconds", s.value.enableSeconds ? n : 0);
	}, b = () => {
		let [e, t] = v(r.value);
		return o.value.enabled ? y([e.hours, t.hours], [e.minutes, t.minutes], [e.seconds, t.seconds]) : y(e.hours, e.minutes, e.seconds);
	};
	C(() => (f(a.value), r.value ? b() : _()));
	let x = () => {
		Array.isArray(r.value) ? r.value = r.value.map((e, t) => e && u(e, t)) : r.value = u(r.value), e("time-update");
	};
	return {
		modelValue: r,
		time: n,
		disabledTimesConfig: p,
		validateTime: m,
		updateTime: (e) => {
			l(e, x);
		}
	};
}, Rs = /* @__PURE__ */ d({
	__name: "TimePickerSolo",
	props: {
		collapse: { type: Boolean },
		menuWrapRef: {},
		noOverlayFocus: { type: Boolean }
	},
	emits: [
		"time-update",
		"mount",
		"update-flow-step"
	],
	setup(e, { expose: t, emit: n }) {
		let r = n, a = Go(B(), Ho.TimePicker), o = V("time-input"), { time: l, modelValue: d, disabledTimesConfig: f, updateTime: m, validateTime: h } = Ls(r);
		return C(() => {
			r("mount");
		}), t({
			getSidebarProps: () => ({
				modelValue: d,
				time: l,
				updateTime: m
			}),
			toggleTimePicker: (e, t = "") => {
				o.value?.toggleTimePicker(e, t);
			}
		}), (e, t) => (E(), i(fs, {
			"multi-calendars": 0,
			stretch: ""
		}, {
			default: U(({ wrapClass: n }) => [s("div", { class: y(n) }, [u(Fs, _({ ref: "time-input" }, e.$props, {
				hours: z(l).hours,
				minutes: z(l).minutes,
				seconds: z(l).seconds,
				"disabled-times-config": z(f),
				"validate-time": z(h),
				"onUpdate:hours": t[0] ||= (e) => z(m)({
					hours: e,
					minutes: z(l).minutes,
					seconds: z(l).seconds
				}),
				"onUpdate:minutes": t[1] ||= (e) => z(m)({
					hours: z(l).hours,
					minutes: e,
					seconds: z(l).seconds
				}),
				"onUpdate:seconds": t[2] ||= (e) => z(m)({
					hours: z(l).hours,
					minutes: z(l).minutes,
					seconds: e
				})
			}), c({ _: 2 }, [j(z(a), (t, n) => ({
				name: t,
				fn: U((n) => [M(e.$slots, t, b(p(n)))])
			}))]), 1040, [
				"hours",
				"minutes",
				"seconds",
				"disabled-times-config",
				"validate-time"
			])], 2)]),
			_: 3
		}));
	}
}), zs = (e, t) => {
	let { getDate: n, rootProps: i, defaults: { filters: a } } = $(), { validateMonthYearInRange: o, validateMonthYear: s } = io(), c = (e, t) => {
		let n = e;
		return a.value.months.includes(X(n)) ? (n = t ? bn(e, 1) : va(e, 1), c(n, t)) : n;
	}, l = (e, t) => {
		let n = e;
		return a.value.years.includes(Z(n)) ? (n = t ? Nn(e, 1) : ba(e, 1), l(n, t)) : n;
	}, u = (t, r = !1) => {
		let s = Q(n(), {
			month: e.month,
			year: e.year
		}), u = t ? bn(s, 1) : va(s, 1);
		i.disableYearSelect && (u = _a(u, e.year));
		let f = X(u), p = Z(u);
		a.value.months.includes(f) && (u = c(u, t), f = X(u), p = Z(u)), a.value.years.includes(p) && (u = l(u, t), p = Z(u)), o(f, p, t, i.preventMinMaxNavigation) && d(f, p, r);
	}, d = (e, n, r = !1) => {
		t("update-month-year", {
			month: e,
			year: n,
			fromNav: r
		});
	};
	return {
		handleMonthYearChange: u,
		isDisabled: r(() => (t) => s(Q(n(), {
			month: e.month,
			year: e.year
		}), i.preventMinMaxNavigation, t)),
		updateMonthYear: d
	};
}, Bs = { class: "dp--header-wrap" }, Vs = {
	key: 0,
	class: "dp--month-year-wrap"
}, Hs = { key: 0 }, Us = { class: "dp--month-year-wrap" }, Ws = [
	"data-dp-element",
	"aria-label",
	"aria-expanded",
	"data-test-id",
	"onClick",
	"onKeydown"
], Gs = /* @__PURE__ */ d({
	__name: "DpHeader",
	props: {
		month: {},
		year: {},
		instance: {},
		years: {},
		months: {},
		menuWrapRef: {}
	},
	emits: ["update-month-year"],
	setup(t, { expose: d, emit: f }) {
		let m = f, h = t, { rootEmit: g, rootProps: v, modelValue: x, defaults: { ariaLabels: S, filters: w, config: T, highlight: D, safeDates: O, ui: k } } = $(), { transitionName: P, showTransition: F } = no(), { showLeftIcon: ee, showRightIcon: L } = is(), { handleMonthYearChange: R, isDisabled: B, updateMonthYear: V } = zs(h, m), { getMaxMonth: te, getMinMonth: H, getYearFromDate: W, groupListAndMap: G, checkHighlightYear: K, checkHighlightMonth: ne } = Fo(), { checkKeyDown: re } = Po(), { formatYear: q } = Lo(), { checkMinMaxValue: ie } = io(), { boolHtmlAttribute: J } = Bo(), { childMount: ae } = $a(), oe = A(!1), se = A(!1), ce = A(!1);
		C(() => {
			ae(Ga.header);
		});
		let le = (e) => ({
			get: () => h[e],
			set: (t) => {
				let n = e === Wa.month ? Wa.year : Wa.month;
				m("update-month-year", {
					[e]: t,
					[n]: h[n]
				}), e === Wa.month ? _e() : ve();
			}
		}), ue = r(le(Wa.month)), de = r(le(Wa.year)), fe = r(() => (e) => ({
			month: h.month,
			year: h.year,
			items: e === Wa.month ? h.months : h.years,
			instance: h.instance,
			updateMonthYear: V,
			toggle: e === Wa.month ? _e : ve
		})), pe = r(() => h.months.find((e) => e.value === h.month) || {
			text: "",
			value: 0
		}), me = r(() => G(h.months, (e) => ({
			active: h.month === e.value,
			disabled: ie(e.value, H(h.year, O.value.minDate), te(h.year, O.value.maxDate)) || w.value.months.includes(e.value),
			highlighted: ne(D.value, e.value, h.year)
		}))), he = r(() => G(h.years, (e) => ({
			active: h.year === e.value,
			disabled: ie(e.value, W(O.value.minDate), W(O.value.maxDate)) || w.value.years.includes(e.value),
			highlighted: K(D.value, e.value)
		}))), ge = (e, t, n) => {
			e.value = n === void 0 ? !e.value : n, e.value ? (ce.value = !0, g("overlay-toggle", {
				open: !0,
				overlay: t
			})) : (ce.value = !1, g("overlay-toggle", {
				open: !1,
				overlay: t
			}));
		}, _e = (e) => {
			ge(oe, Ka.month, e);
		}, ve = (e) => {
			ge(se, Ka.year, e);
		}, ye = r(() => [{
			type: Wa.month,
			index: 1,
			toggle: _e,
			modelValue: ue.value,
			updateModelValue: (e) => ue.value = e,
			text: pe.value.text,
			showSelectionGrid: oe.value,
			items: me.value,
			ariaLabel: S.value?.openMonthsOverlay,
			overlayLabel: S.value.monthPicker?.(!0) ?? void 0
		}, {
			type: Wa.year,
			index: 2,
			toggle: ve,
			modelValue: de.value,
			updateModelValue: (e) => de.value = e,
			text: q(h.year),
			showSelectionGrid: se.value,
			items: he.value,
			ariaLabel: S.value?.openYearsOverlay,
			overlayLabel: S.value.yearPicker?.(!0) ?? void 0
		}]), be = r(() => v.disableYearSelect ? [ye.value[0]] : v.yearFirst ? [...ye.value].reverse() : ye.value);
		return d({
			toggleMonthPicker: _e,
			toggleYearPicker: ve,
			handleMonthYearChange: R
		}), (r, d) => (E(), o("div", Bs, [r.$slots["month-year"] ? (E(), o("div", Vs, [M(r.$slots, "month-year", b(p({
			mode: "date",
			month: t.month,
			year: t.year,
			months: t.months,
			years: t.years,
			updateMonthYear: z(V),
			handleMonthYearChange: z(R),
			instance: t.instance,
			isDisabled: z(B)
		})))])) : (E(), o(e, { key: 1 }, [r.$slots["top-extra"] ? (E(), o("div", Hs, [M(r.$slots, "top-extra", { value: z(x) })])) : a("", !0), s("div", Us, [
			z(ee)(t.instance) && !z(v).vertical ? (E(), i(ms, {
				key: 0,
				"aria-label": z(S)?.prevMonth,
				disabled: z(J)(z(B)(!1)),
				inactive: ce.value,
				class: y(z(k)?.navBtnPrev),
				"el-name": "action-prev",
				onActivate: d[0] ||= (e) => z(R)(!1, !0)
			}, {
				default: U(() => [r.$slots["arrow-left"] ? M(r.$slots, "arrow-left", {}, void 0, void 0, 0) : a("", !0), r.$slots["arrow-left"] ? a("", !0) : (E(), i(z(La), { key: 1 }))]),
				_: 3
			}, 8, [
				"aria-label",
				"disabled",
				"inactive",
				"class"
			])) : a("", !0),
			s("div", { class: y(["dp--month-year-wrap", { "dp--year-disable-select": z(v).disableYearSelect }]) }, [(E(!0), o(e, null, j(be.value, (d) => (E(), o(e, { key: d.type }, [s("button", {
				type: "button",
				"data-dp-element": `overlay-${d.type}`,
				class: y(["dp--btn-base dp--bg-none dp--month-year-select-base dp--month-year-select", { "dp--hidden-el": ce.value }]),
				"aria-label": `${d.text}-${d.ariaLabel}`,
				"aria-haspopup": "dialog",
				"aria-expanded": d.showSelectionGrid,
				"data-test-id": `${d.type}-toggle-overlay-${t.instance}`,
				tabindex: "0",
				"data-dp-action-element": "0",
				onClick: (e) => d.toggle(),
				onKeydown: (e) => z(re)(e, () => d.toggle(), !0)
			}, [r.$slots[d.type] ? M(r.$slots, d.type, {
				text: d.text,
				value: h[d.type]
			}, void 0, void 0, 0) : a("", !0), r.$slots[d.type] ? a("", !0) : (E(), o(e, { key: 1 }, [l(I(d.text), 1)], 64))], 42, Ws), u(n, {
				name: z(P)(d.showSelectionGrid),
				css: z(F)
			}, {
				default: U(() => [d.showSelectionGrid ? (E(), i(us, {
					key: 0,
					items: d.items,
					"is-last": z(v).autoApply && !z(T).keepActionRow,
					"skip-button-ref": !1,
					type: d.type,
					"header-refs": [],
					"menu-wrap-ref": t.menuWrapRef,
					"overlay-label": d.overlayLabel,
					onSelected: d.updateModelValue,
					onToggle: d.toggle
				}, c({
					"button-icon": U(() => [r.$slots["calendar-icon"] ? M(r.$slots, "calendar-icon", {}, void 0, void 0, 0) : a("", !0), r.$slots["calendar-icon"] ? a("", !0) : (E(), i(z(Fa), { key: 1 }))]),
					_: 2
				}, [
					r.$slots[`${d.type}-overlay-value`] ? {
						name: "item",
						fn: U(({ item: e }) => [M(r.$slots, `${d.type}-overlay-value`, {
							text: e.text,
							value: e.value
						})]),
						key: "0"
					} : void 0,
					r.$slots[`${d.type}-overlay`] ? {
						name: "overlay",
						fn: U(() => [M(r.$slots, `${d.type}-overlay`, _({ ref_for: !0 }, fe.value(d.type)))]),
						key: "1"
					} : void 0,
					r.$slots[`${d.type}-overlay-header`] ? {
						name: "header",
						fn: U(() => [M(r.$slots, `${d.type}-overlay-header`, { toggle: d.toggle })]),
						key: "2"
					} : void 0
				]), 1032, [
					"items",
					"is-last",
					"type",
					"menu-wrap-ref",
					"overlay-label",
					"onSelected",
					"onToggle"
				])) : a("", !0)]),
				_: 2
			}, 1032, ["name", "css"])], 64))), 128))], 2),
			z(ee)(t.instance) && z(v).vertical ? (E(), i(ms, {
				key: 1,
				"aria-label": z(S)?.prevMonth,
				"el-name": "action-prev",
				disabled: z(J)(z(B)(!1)),
				inactive: ce.value,
				class: y(z(k)?.navBtnPrev),
				onActivate: d[1] ||= (e) => z(R)(!1, !0)
			}, {
				default: U(() => [r.$slots["arrow-up"] ? M(r.$slots, "arrow-up", {}, void 0, void 0, 0) : a("", !0), r.$slots["arrow-up"] ? a("", !0) : (E(), i(z(Ba), { key: 1 }))]),
				_: 3
			}, 8, [
				"aria-label",
				"disabled",
				"inactive",
				"class"
			])) : a("", !0),
			z(L)(t.instance) ? (E(), i(ms, {
				key: 2,
				ref: "rightIcon",
				"el-name": "action-next",
				disabled: z(J)(z(B)(!0)),
				"aria-label": z(S)?.nextMonth,
				inactive: ce.value,
				class: y(z(k)?.navBtnNext),
				onActivate: d[2] ||= (e) => z(R)(!0, !0)
			}, {
				default: U(() => [r.$slots[z(v).vertical ? "arrow-down" : "arrow-right"] ? M(r.$slots, z(v).vertical ? "arrow-down" : "arrow-right", {}, void 0, void 0, 0) : a("", !0), r.$slots[z(v).vertical ? "arrow-down" : "arrow-right"] ? a("", !0) : (E(), i(N(z(v).vertical ? z(Va) : z(Ra)), { key: 1 }))]),
				_: 3
			}, 8, [
				"disabled",
				"aria-label",
				"inactive",
				"class"
			])) : a("", !0)
		])], 64))]));
	}
}), Ks = ["inert", "aria-hidden"], qs = {
	class: "dp--calendar-header",
	role: "row"
}, Js = {
	key: 0,
	class: "dp--calendar-header-item",
	role: "gridcell"
}, Ys = ["aria-label"], Xs = {
	key: 0,
	class: "dp--calendar-item dp--week-num",
	role: "gridcell"
}, Zs = { class: "dp--cell-inner" }, Qs = [
	"id",
	"aria-selected",
	"aria-disabled",
	"aria-label",
	"tabindex",
	"data-test-id",
	"data-dp-element-active",
	"onClick",
	"onTouchend",
	"onKeydown",
	"onMouseenter",
	"onMouseleave",
	"onMousedown"
], $s = /* @__PURE__ */ d({
	__name: "DpCalendar",
	props: {
		instance: {},
		mappedDates: {},
		month: {},
		year: {}
	},
	emits: [
		"select-date",
		"set-hover-date",
		"handle-scroll",
		"handle-swipe"
	],
	setup(t, { expose: i, emit: c }) {
		let d = c, f = t, { getDate: p, rootEmit: m, rootProps: h, state: g, defaults: { transitions: _, config: b, ariaLabels: S, multiCalendars: w, weekNumbers: D, multiDates: O, ui: k, weekStart: N } } = $(), { isDateAfter: P, isDateEqual: F, resetDateTime: ee, getCellId: L } = Fo(), { checkKeyDown: R, checkStopPropagation: B, isTouchDevice: te } = Po(), { formatWeekDay: H } = Lo(), { childMount: W } = $a(), G = V("calendar-wrap"), ne = V("active-tooltip"), re = A([]), q = A(null), ie = A(!0), J = A(!1), ae = A(""), oe = A({
			bottom: "",
			left: "",
			transform: ""
		}), se = A({ left: "50%" });
		he(G, { onSwipeEnd: (e, t) => {
			b.value.noSwipe || (h.vertical ? (t === "up" || t === "down") && d("handle-swipe", t === "up" ? "left" : "right") : (t === "left" || t === "right") && d("handle-swipe", t === "right" ? "left" : "right"));
		} });
		let ce = r(() => h.calendar ? h.calendar(f.mappedDates) : f.mappedDates), le = r(() => h.dayNames ? Array.isArray(h.dayNames) ? h.dayNames : h.dayNames() : Me());
		C(() => {
			W(Ga.calendar), b.value.monthChangeOnScroll && G.value && G.value.addEventListener("wheel", Ee, { passive: !1 });
		}), T(() => {
			b.value.monthChangeOnScroll && G.value && G.value.removeEventListener("wheel", Ee);
		});
		let ue = (e) => e ? h.vertical ? "vNext" : "next" : h.vertical ? "vPrevious" : "previous", fe = (e, t) => {
			if (h.transitions) {
				let n = ee(Q(p(), {
					month: f.month,
					year: f.year
				}));
				ae.value = P(ee(Q(p(), {
					month: e,
					year: t
				})), n) ? _.value[ue(!0)] : _.value[ue(!1)], ie.value = !1, v().then(() => ie.value = !0);
			}
		}, pe = r(() => ({ ...k.value.calendar })), me = (e) => ({
			type: "dot",
			...e
		}), ge = r(() => (e) => {
			let t = me(e);
			return {
				"dp--marker-base": !0,
				"dp--marker-dot": t.type === "dot",
				"dp--marker-line": t.type === "line"
			};
		}), _e = r(() => (e) => F(e, q.value)), ve = r(() => ({
			"dp--calendar": !0,
			"dp--calendar-next": w.value.count > 0 && f.instance !== 0
		})), ye = r(() => g.arrowNavigationLevel > 0), be = r(() => (e) => !h.hideOffsetDates || e.current), xe = async (e, t) => {
			let { width: n, height: r } = e.getBoundingClientRect();
			q.value = t.value;
			let i = { left: `${n / 2}px` }, a = -50;
			if (await v(), ne.value?.[0]) {
				let { left: e, width: t } = ne.value[0].getBoundingClientRect();
				e < 0 && (i = { left: "0" }, a = 0, se.value.left = `${n / 2}px`), globalThis.innerWidth < e + t && (i = { right: "0" }, a = 0, se.value.left = `${t - n / 2}px`);
			}
			oe.value = {
				bottom: `${r}px`,
				...i,
				transform: `translateX(${a}%)`
			};
		}, Se = async (e, t, n) => {
			let r = de(re.value?.[t]?.[n]);
			r && (e.marker?.customPosition && e.marker?.tooltip?.length ? oe.value = e.marker.customPosition(r) : await xe(r, e), m("tooltip-open", e.marker));
		}, Ce = async (e, t, n) => {
			if (J.value && O.value.enabled && O.value.dragSelect) return d("select-date", e);
			if (d("set-hover-date", e), e.marker?.tooltip?.length) {
				if (h.hideOffsetDates && !e.current) return;
				await Se(e, t, n);
			}
		}, we = (e) => {
			q.value && (q.value = null, oe.value = structuredClone({
				bottom: "",
				left: "",
				transform: ""
			}), m("tooltip-close", e.marker));
		}, Te = (e, t, n) => {
			e && (Array.isArray(re.value[t]) ? re.value[t][n] = e : re.value[t] = [e]);
		}, Ee = (e) => {
			b.value.monthChangeOnScroll && (e.preventDefault(), d("handle-scroll", e));
		}, De = (e) => D.value ? D.value.type === "local" ? yr(e.value, {
			weekStartsOn: N.value,
			locale: h.locale
		}) : D.value.type === "iso" ? gr(e.value) : typeof D.value.type == "function" ? D.value.type(e.value) : "" : "", Oe = (e) => {
			let t = e[0];
			return D.value?.hideOnOffsetDates ? e.some((e) => e.current) ? De(t) : "" : De(t);
		}, ke = (e, t, n = !0) => {
			!n && te() || O.value.enabled && !b.value.allowPreventDefault || (B(e, b.value), d("select-date", t));
		}, Ae = (e) => {
			B(e, b.value);
		}, je = (e) => {
			O.value.enabled && O.value.dragSelect ? (J.value = !0, d("select-date", e)) : O.value.enabled && d("select-date", e);
		}, Me = () => {
			let e = p();
			return Jn({
				start: wn(e, {
					locale: h.locale,
					weekStartsOn: N.value
				}),
				end: er(e, {
					locale: h.locale,
					weekStartsOn: N.value
				})
			}).map((e) => H(e));
		}, Ne = (e) => S.value?.day?.(e) ?? Hr(e.value, "MMMM do, yyyy", { locale: h.locale });
		return i({ triggerTransition: fe }), (t, r) => (E(), o("div", {
			class: y(ve.value),
			inert: ye.value || void 0,
			"aria-hidden": ye.value || void 0
		}, [s("div", {
			ref: "calendar-wrap",
			class: y(pe.value),
			role: "grid"
		}, [
			s("div", qs, [z(D) ? (E(), o("div", Js, I(z(D).label), 1)) : a("", !0), (E(!0), o(e, null, j(le.value, (e, n) => (E(), o("div", {
				key: n,
				class: "dp--calendar-header-item",
				role: "gridcell",
				"data-test-id": "calendar-header",
				"aria-label": z(S)?.weekDay?.(n)
			}, [M(t.$slots, "calendar-header", {
				day: e,
				index: n
			}, () => [l(I(e), 1)])], 8, Ys))), 128))]),
			r[2] ||= s("div", { class: "dp--calendar-header-separator" }, null, -1),
			u(n, {
				name: ae.value,
				css: !!z(_)
			}, {
				default: U(() => [ie.value ? (E(), o("div", {
					key: 0,
					class: "dp--calendar",
					role: "rowgroup",
					onMouseleave: r[1] ||= (e) => J.value = !1
				}, [(E(!0), o(e, null, j(ce.value, (n, i) => (E(), o("div", {
					key: i,
					class: "dp--calendar-row",
					role: "row"
				}, [z(D) ? (E(), o("div", Xs, [s("div", Zs, I(Oe(n.days)), 1)])) : a("", !0), (E(!0), o(e, null, j(n.days, (n, c) => (E(), o("div", {
					id: z(L)(n.value),
					ref_for: !0,
					ref: (e) => Te(e, i, c),
					key: c + i,
					role: "gridcell",
					class: "dp--calendar-item",
					"aria-selected": (n.classData["dp--active"] || n.classData["dp--range-border-start"] || n.classData["dp--range-border-end"]) ?? void 0,
					"aria-disabled": n.classData["dp--cell-disabled"] || void 0,
					"aria-label": Ne(n),
					tabindex: !n.current && z(h).hideOffsetDates ? void 0 : 0,
					"data-test-id": z(L)(n.value),
					"data-dp-element-active": n.classData["dp--active"] ? 0 : void 0,
					"data-dp-action-element": "0",
					onClick: K((e) => ke(e, n), ["prevent"]),
					onTouchend: (e) => ke(e, n, !1),
					onKeydown: (e) => z(R)(e, () => t.$emit("select-date", n), !1, z(b).spaceConfirm, void 0),
					onMouseenter: (e) => Ce(n, i, c),
					onMouseleave: (e) => we(n),
					onMousedown: (e) => je(n),
					onMouseup: r[0] ||= (e) => J.value = !1
				}, [s("div", { class: y(["dp--cell-inner", n.classData]) }, [
					t.$slots.day && be.value(n) ? M(t.$slots, "day", {
						day: +n.text,
						date: n.value
					}, void 0, void 0, 0) : a("", !0),
					t.$slots.day ? a("", !0) : (E(), o(e, { key: 1 }, [l(I(n.text), 1)], 64)),
					n.marker && be.value(n) ? M(t.$slots, "marker", {
						marker: n.marker,
						day: +n.text,
						date: n.value
					}, () => [s("div", {
						class: y(ge.value(n.marker)),
						style: x(n.marker.color ? { backgroundColor: n.marker.color } : {})
					}, null, 6)], void 0, 2) : a("", !0),
					_e.value(n.value) ? (E(), o("div", {
						key: 3,
						ref_for: !0,
						ref: "active-tooltip",
						class: "dp--marker-tooltip",
						style: x(oe.value)
					}, [n.marker?.tooltip ? (E(), o("div", {
						key: 0,
						class: "dp--tooltip-content",
						onClick: Ae
					}, [(E(!0), o(e, null, j(n.marker.tooltip, (e, r) => (E(), o("div", {
						key: r,
						class: "dp--tooltip-text"
					}, [M(t.$slots, "marker-tooltip", {
						tooltip: e,
						day: n.value
					}, () => [s("div", {
						class: "dp--tooltip-mark",
						style: x(e.color ? { backgroundColor: e.color } : {})
					}, null, 4), s("div", null, I(e.text), 1)])]))), 128)), s("div", {
						class: "dp--arrow-bottom-tp",
						style: x(se.value)
					}, null, 4)])) : a("", !0)], 4)) : a("", !0)
				], 2)], 40, Qs))), 128))]))), 128))], 32)) : a("", !0)]),
				_: 3
			}, 8, ["name", "css"])
		], 2)], 10, Ks));
	}
}), ec = (e, t) => {
	let n = A([]), i = A(/* @__PURE__ */ new Date()), a = A(), o = A(!1), { getDate: s, getDateFromParts: c, rootEmit: l, calendars: u, month: d, year: f, time: p, modelValue: m, rootProps: h, today: g, state: _, defaults: { multiCalendars: y, startTime: b, range: x, config: S, safeDates: w, multiDates: T, timeConfig: E, flow: D, weekStart: O } } = $(), { validateMonthYearInRange: k, isDisabled: j, isDateRangeAllowed: M, checkMinMaxRange: N } = io(), { updateTimeValues: P, getSetDateTime: F, assignTime: I, assignStartTime: ee, validateTime: L, disabledTimesConfig: R } = Is(), { formatDay: z } = Lo(), { setTime: B, isDateBefore: V, getDaysInBetween: te } = Fo(), { checkRangeAutoApply: H, getRangeWithFixedDate: U, handleMultiDatesSelect: W, setPresetDate: G } = vs(), { getMapDate: K } = Po(), { selectOnAutoApply: ne } = Qo(e);
	ro(() => le(_.isTextInputDate));
	let { updateFlowStep: re, flowStep: q } = $a(), ie = (e) => !S.value.keepViewOnOffsetClick || e ? !0 : !a.value, J = (e, t, n, r = !1, i = !1) => {
		ie(i) && (!r && t !== null && n !== null && ae(e, t, n), u.value[e] ??= u.value[e] = {
			month: 0,
			year: 0
		}, u.value[e].month = t ?? u.value[e]?.month, u.value[e].year = n ?? u.value[e]?.year);
	}, ae = (e, t, n) => {
		(u.value.at(e)?.month !== t || u.value.at(e)?.year !== n) && l("update-month-year", {
			month: t,
			year: n,
			instance: e
		});
	}, oe = () => {
		b.value && ee(b.value);
	};
	C(() => {
		m.value || (xe(), oe()), le(!0), h.focusStartDate && h.startDate && xe();
	});
	let se = r(() => !D.value?.steps?.length || D.value.steps.at(-1) === q.value), ce = () => {
		h.autoApply && e("auto-apply", !se.value);
	}, le = (e = !1) => {
		if (m.value) return Array.isArray(m.value) ? (n.value = m.value, _e(e)) : pe(m.value, e);
		if (y.value.count && e && !h.startDate) return fe(s(), e);
	}, ue = () => Array.isArray(m.value) && x.value.enabled ? X(m.value[0]) === X(m.value[1] ?? m.value[0]) : !1, de = (e) => {
		let t = bn(e, 1);
		return {
			month: X(t),
			year: Z(t)
		};
	}, fe = (e = s(), t = !1) => {
		if (y.value.count && y.value.static && !t || J(0, X(e), Z(e), t), y.value.count && (!m.value || ue() || !y.value.solo) && (!y.value.solo || t)) for (let e = 1; e < y.value.count; e++) {
			let t = xn(Q(s(), {
				month: d.value(e - 1),
				year: f.value(e - 1)
			}), { months: 1 });
			u.value[e] = {
				month: X(t),
				year: Z(t)
			};
		}
	}, pe = (e, t) => {
		fe(e, t), I("hours", qr(e)), I("minutes", Yr(e)), I("seconds", Xr(e)), y.value.count && t && be();
	}, me = (e) => {
		if (y.value.count) {
			if (y.value.solo) return 0;
			let t = Gn(e[0], e[1]);
			return Math.abs(t) < y.value.count ? 0 : 1;
		}
		return 1;
	}, he = (e, t) => {
		e[1] && x.value.showLastInRange ? fe(e[me(e)], t) : fe(e[0], t);
		let n = (t, n) => [t(e[0]), e?.[1] ? t(e[1]) : p[n][1]];
		I("hours", n(qr, "hours")), I("minutes", n(Yr, "minutes")), I("seconds", n(Xr, "seconds"));
	}, ge = (e, t) => {
		if ((x.value.enabled || h.weekPicker) && !T.value.enabled) return he(e, t);
		if (T.value.enabled && t) {
			let n = e.at(-1);
			if (n) return pe(n, t);
		}
	}, _e = (e) => {
		let t = m.value;
		ge(t, e), y.value.count && y.value.solo && be();
	}, ve = (e, n) => {
		let r = Q(s(), {
			month: d.value(n),
			year: f.value(n)
		}), i = e < 0 ? bn(r, 1) : va(r, 1);
		k(X(i), Z(i), e < 0, h.preventMinMaxNavigation) && (J(n, X(i), Z(i)), y.value.count && !y.value.solo && ye(n), t());
	}, ye = (e) => {
		for (let t = e - 1; t >= 0; t--) {
			let e = va(Q(s(), {
				month: d.value(t + 1),
				year: f.value(t + 1)
			}), 1);
			J(t, X(e), Z(e));
		}
		for (let t = e + 1; t <= y.value.count - 1; t++) {
			let e = bn(Q(s(), {
				month: d.value(t - 1),
				year: f.value(t - 1)
			}), 1);
			J(t, X(e), Z(e));
		}
	}, be = () => {
		if (Array.isArray(m.value) && m.value.length === 2) {
			let e = s(s(m.value[1] ?? bn(m.value[0], 1))), [t, n] = [X(m.value[0]), Z(m.value[0])], [r, i] = [X(m.value[1]), Z(m.value[1])];
			(t !== r || t === r && n !== i) && y.value.solo && J(1, X(e), Z(e));
		} else m.value && !Array.isArray(m.value) && (J(0, X(m.value), Z(m.value)), fe(s()));
	}, xe = () => {
		h.startDate && (J(0, X(s(h.startDate)), Z(s(h.startDate))), y.value.count && ye(0));
	}, Se = (e, t) => {
		if (S.value.monthChangeOnScroll) {
			let n = Date.now() - i.value.getTime(), r = Math.abs(e.deltaY), a = 500;
			r > 1 && (a = 100), r > 100 && (a = 0), n > a && (i.value = /* @__PURE__ */ new Date(), ve(S.value.monthChangeOnScroll === "inverse" ? e.deltaY : -e.deltaY, t));
		}
	}, Ce = (e, t, n = !1) => {
		S.value.monthChangeOnArrows && h.vertical === n && we(e, t);
	}, we = (e, t) => {
		ve(e === "right" ? -1 : 1, t);
	}, Te = (e) => {
		if (w.value.markers) return K(e.value, w.value.markers);
	}, Ee = (e, t) => {
		switch (h.sixWeeks === !0 ? "append" : h.sixWeeks) {
			case "prepend": return [!0, !1];
			case "center": return [e == 0, !0];
			case "fair": return [e == 0 || t > e, !0];
			default: return [!1, !1];
		}
	}, De = (e, t, n) => {
		if (n) {
			let r = n.days.at(-1);
			if (r) {
				let n = ke(yn(r.value, 1), X(t));
				e.push({ days: n });
			}
		}
	}, Oe = (e, t, n, r) => {
		if (h.sixWeeks && e.length < 6) {
			let i = 6 - e.length, a = (t.getDay() + 7 - r) % 7, o = 6 - (n.getDay() + 7 - r) % 7, [s, c] = Ee(a, o);
			for (let n = 1; n <= i; n++) if (c ? !!(n % 2) == s : s) {
				let n = e[0].days[0], r = ke(yn(n.value, -7), X(t));
				e.unshift({ days: r });
			} else {
				let n = e.at(-1);
				De(e, t, n);
			}
		}
		return e;
	}, ke = (e, t) => {
		let n = s(e), r = [];
		for (let e = 0; e < 7; e++) {
			let i = yn(n, e), a = X(i) !== t;
			r.push({
				text: h.hideOffsetDates && a ? "" : z(i),
				value: i,
				current: !a,
				classData: {}
			});
		}
		return r;
	}, Ae = (e, t) => {
		let n = [], r = c(t, e), i = c(t, e + 1, 0), a = wn(r, { weekStartsOn: O.value }), o = (t) => {
			let r = ke(t, e);
			n.push({ days: r });
			let a = r.at(-1)?.value;
			if (V(a, i)) {
				let e = yn(t, 7);
				o(e);
			}
		};
		return o(a), Oe(n, r, i, O.value);
	}, je = (e) => {
		let t = B({
			hours: p.hours,
			minutes: p.minutes,
			seconds: Re()
		}, s(e.value));
		l("date-click", t), T.value.enabled ? W(t, T.value.limit) : m.value = t, re("calendar", !0), v().then(() => {
			ce();
		});
	}, Me = (e) => x.value.noDisabledRange ? te(n.value[0], e).some((e) => j(e)) : !1, Ne = () => {
		n.value = m.value ? m.value.slice().filter((e) => !!e) : [], n.value.length === 2 && !(x.value.fixedStart || x.value.fixedEnd) && !o.value && (n.value = []);
	}, Pe = (e, t) => {
		let r = [s(e.value), yn(s(e.value), +x.value.autoRange)];
		M(r) ? (t && Fe(e.value), n.value = r) : l("invalid-date", e.value);
	}, Fe = (e) => {
		let t = X(s(e)), n = Z(s(e));
		if (J(0, t, n), y.value.count > 0) for (let t = 1; t < y.value.count; t++) {
			let n = de(Q(s(e), {
				year: f.value(t - 1),
				month: d.value(t - 1)
			}));
			J(t, n.month, n.year);
		}
	}, Ie = (e) => {
		if (Me(e.value) || !N(e.value, m.value, +!x.value.fixedStart)) return l("invalid-date", e.value);
		n.value = U(s(e.value));
	}, Le = (e, t) => {
		if (Ne(), x.value.autoRange) return Pe(e, t);
		if (x.value.fixedStart || x.value.fixedEnd) return Ie(e);
		n.value[0] ? N(s(e.value), m.value) && !Me(e.value) ? (o.value = !1, V(s(e.value), s(n.value[0])) ? x.value.autoSwitchStartEnd ? (n.value.unshift(s(e.value)), l("range-end", n.value[0])) : (n.value[0] = s(e.value), l("range-start", n.value[0])) : (n.value[1] = s(e.value), l("range-end", n.value[1]))) : l("invalid-date", e.value) : (n.value[0] = s(e.value), l("range-start", n.value[0]), x.value.requireEndTime && h.modelAuto && (n.value[1] = s(e.value), o.value = !0));
	}, Re = (e = !0) => E.value.enableSeconds ? Array.isArray(p.seconds) ? e ? p.seconds[0] : p.seconds[1] : p.seconds : 0, ze = (e) => {
		n.value[e] = B({
			hours: p.hours[e],
			minutes: p.minutes[e],
			seconds: Re(e !== 1)
		}, n.value[e]);
	}, Be = () => {
		n.value[0] && n.value[1] && +n.value?.[0] > +n.value?.[1] && (n.value.reverse(), l("range-start", n.value[0]), l("range-end", n.value[1]));
	}, Ve = () => {
		n.value.length && (n.value[0] && !n.value[1] ? ze(0) : (ze(0), ze(1), re("calendar", !0)), Be(), m.value = n.value.slice(), H(n.value, e, n.value.length < 2 || D.value?.steps.length ? D.value?.steps.at(-1) !== q.value : !1));
	}, He = (e, t = !1) => {
		if (j(e.value) || !e.current && h.hideOffsetDates) return l("invalid-date", e.value);
		let { marker: n, ...r } = e;
		if (a.value = {
			...structuredClone(r),
			marker: n
		}, !x.value.enabled) return je(e);
		Array.isArray(p.hours) && Array.isArray(p.minutes) && !T.value.enabled && (Le(e, t), Ve());
	}, Ue = (e, n) => {
		J(e, n.month, n.year, !1, !0), y.value.count && !y.value.solo && ye(e), t(y.value.solo ? e : void 0), !n.fromNav && q.value && re(q.value);
	}, We = (e) => {
		G({ value: e }), ne(), h.multiCalendars && v().then(() => le(!0));
	}, Ge = () => {
		if (Array.isArray(m.value)) {
			if (T.value.enabled) {
				let e = Ke();
				m.value[m.value.length - 1] = F(e);
			} else m.value = m.value.map((e, t) => e && F(e, t));
		} else m.value = F(m.value);
		e("time-update");
	}, Ke = () => Array.isArray(m.value) && m.value.length ? m.value[m.value.length - 1] : null, qe = (e) => {
		let t = "";
		if (x.value.enabled && Array.isArray(m.value)) for (let n of Object.keys(e)) {
			let r = e[n];
			Array.isArray(r) && (p[n][0] !== r[0] && (t = "range-start"), p[n][1] !== r[1] && (t = "range-start"));
		}
		return t;
	};
	return {
		calendars: u,
		modelValue: m,
		month: d,
		year: f,
		time: p,
		disabledTimesConfig: R,
		today: g,
		validateTime: L,
		getCalendarDays: Ae,
		getMarker: Te,
		handleScroll: Se,
		handleSwipe: we,
		handleArrow: Ce,
		selectDate: He,
		updateMonthYear: Ue,
		presetDate: We,
		updateTime: (e) => {
			let t = qe(e);
			P(e, Ge), t && l(t, m.value[t === "range-start" ? 0 : 1]), D.value?.steps.length && ce();
		},
		assignMonthAndYear: fe,
		setStartTime: oe
	};
}, tc = () => {
	let { isModelAuto: e, matchDate: t, isDateAfter: n, isDateBefore: r, isDateBetween: i, isDateEqual: a, getWeekFromDate: o, getBeforeAndAfterInRange: s } = Fo(), { getDate: c, today: l, rootProps: u, defaults: { multiCalendars: d, multiDates: f, ui: p, highlight: m, safeDates: h, range: g, weekStart: _ }, modelValue: v } = $(), { isDisabled: y } = io(), b = A(null), x = (e) => {
		(e.current || !u.hideOffsetDates) && (b.value = e.value);
	}, S = () => {
		b.value = null;
	}, C = (e) => Array.isArray(v.value) && g.value.enabled && v.value[0] && b.value ? e ? n(b.value, v.value[0]) : r(b.value, v.value[0]) : !0, w = (e, t) => {
		let n = v.value && Array.isArray(v.value) && v.value ? t ? v.value[0] || null : v.value[1] : null;
		return a(c(e.value), n);
	}, T = (e) => {
		let t = Array.isArray(v.value) ? v.value[0] : null;
		return !e || !r(b.value, t);
	}, E = (e, t = !0) => (g.value.enabled || u.weekPicker) && Array.isArray(v.value) && v.value.length === 2 ? u.hideOffsetDates && !e.current ? !1 : a(c(e.value), v.value[+!t]) : g.value.enabled ? w(e, t) && T(t) || a(e.value, Array.isArray(v.value) ? v.value[0] : null) && C(t) : !1, D = (e, t) => {
		if (Array.isArray(v.value) && v.value[0] && v.value.length === 1) {
			let i = a(e.value, b.value);
			return t ? n(v.value[0], e.value) && i : r(v.value[0], e.value) && i;
		}
		return !1;
	}, O = (e) => !v.value || u.hideOffsetDates && !e.current ? !1 : g.value.enabled ? u.modelAuto && Array.isArray(v.value) ? a(e.value, v.value[0] ?? l) : !1 : f.value.enabled && Array.isArray(v.value) ? v.value.some((t) => a(t, e.value)) : a(e.value, v.value ? v.value : l), k = (e) => {
		if (g.value.autoRange || u.weekPicker) {
			if (b.value) {
				if (u.hideOffsetDates && !e.current) return !1;
				let t = yn(b.value, +g.value.autoRange), n = o(c(b.value), _.value);
				return u.weekPicker ? a(n[1], c(e.value)) : a(t, c(e.value));
			}
			return !1;
		}
		return !1;
	}, j = (e) => {
		if (g.value.autoRange || u.weekPicker) {
			if (b.value) {
				let t = yn(b.value, +g.value.autoRange);
				if (u.hideOffsetDates && !e.current) return !1;
				let i = o(c(b.value), _.value);
				return u.weekPicker ? n(e.value, i[0]) && r(e.value, i[1]) : n(e.value, b.value) && r(e.value, t);
			}
			return !1;
		}
		return !1;
	}, M = (e) => {
		if (g.value.autoRange || u.weekPicker) {
			if (b.value) {
				if (u.hideOffsetDates && !e.current) return !1;
				let t = o(c(b.value), _.value);
				return u.weekPicker ? a(t[0], e.value) : a(b.value, e.value);
			}
			return !1;
		}
		return !1;
	}, N = (e) => i(v.value, b.value, e.value), P = () => u.modelAuto && Array.isArray(v.value) ? !!v.value[0] : !1, F = () => !u.modelAuto || e(v.value), I = (e) => {
		if (u.weekPicker) return !1;
		let t = !g.value.enabled || !E(e) && !E(e, !1);
		return !y(e.value) && !O(e) && !(!e.current && u.hideOffsetDates) && t;
	}, ee = (e) => g.value.enabled ? u.modelAuto ? P() && O(e) : !1 : O(e), L = (e) => m.value ? t(e.value, h.value.highlight) : !1, R = (e) => {
		let t = y(e.value);
		return t && (typeof m.value == "function" ? !m.value(e.value, t) : !m.value.options.highlightDisabled);
	}, z = (e) => typeof m.value == "function" ? m.value(e.value) : m.value.weekdays?.includes(e.value.getDay()), B = (e) => (g.value.enabled || u.weekPicker) && (!(d.value.count > 0) || e.current) && F() && (e.current || !u.hideOffsetDates) && !O(e) ? N(e) : !1, V = (e) => {
		if (Array.isArray(v.value) && v.value.length === 1) {
			let { before: t, after: n } = s(+g.value.maxRange, v.value[0]);
			return Qr(e.value, t) || Zr(e.value, n);
		}
		return !1;
	}, te = (e) => {
		if (Array.isArray(v.value) && v.value.length === 1) {
			let { before: t, after: n } = s(+g.value.minRange, v.value[0]);
			return i([t, n], v.value[0], e.value);
		}
		return !1;
	}, H = (e) => g.value.enabled && (g.value.maxRange || g.value.minRange) ? g.value.maxRange && g.value.minRange ? V(e) || te(e) : g.value.maxRange ? V(e) : te(e) : !1, U = (e) => {
		let { isRangeStart: t, isRangeEnd: i } = ne(e), o = g.value.enabled ? t || i : !1;
		return {
			"dp--cell-offset": !e.current,
			"dp--pointer": !u.disabled && !(!e.current && u.hideOffsetDates) && !y(e.value) && !H(e),
			"dp--cell-disabled": y(e.value) || H(e),
			"dp--cell-highlight": !R(e) && (L(e) || z(e)) && !ee(e) && !o && !M(e) && !(B(e) && u.weekPicker) && !i,
			"dp--cell-highlight-active": !R(e) && (L(e) || z(e)) && ee(e),
			"dp--today": !u.noToday && a(e.value, l) && e.current,
			"dp--past": r(e.value, l),
			"dp--future": n(e.value, l)
		};
	}, W = (e) => ({
		"dp--active": ee(e),
		"dp--date-hoverable": I(e)
	}), G = (e) => {
		if (v.value && !Array.isArray(v.value)) {
			let t = o(v.value, _.value);
			return {
				...ae(e),
				"dp--range-border-start dp--active": a(t[0], e.value),
				"dp--range-border-end dp--active": a(t[1], e.value),
				"dp--range-preview dp--range-between-week": n(e.value, t[0]) && r(e.value, t[1])
			};
		}
		return { ...ae(e) };
	}, K = (e) => {
		if (v.value && Array.isArray(v.value)) {
			let t = o(v.value[0], _.value), i = v.value[1] ? o(v.value[1], _.value) : [];
			return {
				...ae(e),
				"dp--range-border-start dp--active": a(t[0], e.value) || a(i[0], e.value),
				"dp--range-border-end dp--active": a(t[1], e.value) || a(i[1], e.value),
				"dp--range-preview dp--range-between-week": n(e.value, t[0]) && r(e.value, t[1]) || n(e.value, i[0]) && r(e.value, i[1]),
				"dp--range-between": n(e.value, t[1]) && r(e.value, i[0])
			};
		}
		return { ...ae(e) };
	}, ne = (e) => ({
		isRangeStart: d.value.count > 0 ? e.current && E(e) && F() : E(e) && F(),
		isRangeEnd: d.value.count > 0 ? e.current && E(e, !1) && F() : E(e, !1) && F()
	}), re = (e) => g.value.enabled && (g.value.fixedStart || g.value.fixedEnd) && Array.isArray(e) && e.length === 2, q = (e, t, n, r) => !re(v.value) || !b.value ? !1 : t ? g.value.fixedEnd && a(e.value, b.value) && Qr(e.value, v.value[0]) && !n : g.value.fixedStart && a(e.value, b.value) && Zr(e.value, v.value[1]) && !r, ie = (e, t) => !re(v.value) || !b.value ? !1 : t ? g.value.fixedEnd && Zr(e.value, b.value) && Qr(e.value, v.value[0]) : g.value.fixedStart && Qr(e.value, b.value) && Zr(e.value, v.value[1]), J = (e) => {
		let { isRangeStart: t, isRangeEnd: n } = ne(e);
		return {
			"dp--range-border-start dp--active": t,
			"dp--range-border-end dp--active": n,
			"dp--range-between": B(e) || ie(e, !0) || ie(e, !1),
			"dp--date-hoverable": a(e.value, b.value) && !t && !n && !u.weekPicker,
			"dp--date-hoverable dp--date-hoverable-start": D(e, !0) || q(e, !0, t, n),
			"dp--date-hoverable dp--date-hoverable-end": D(e, !1) || q(e, !1, t, n)
		};
	}, ae = (e) => ({
		...J(e),
		"dp--range-preview dp--cell-auto-range": j(e),
		"dp--range-preview dp--range-border-start dp--cell-auto-range-start": M(e),
		"dp--range-preview dp--range-border-end dp--cell-auto-range-end": k(e)
	}), oe = (e) => g.value.enabled ? g.value.autoRange ? ae(e) : u.modelAuto ? {
		...W(e),
		...J(e)
	} : u.weekPicker ? K(e) : J(e) : u.weekPicker ? G(e) : W(e);
	return {
		setHoverDate: x,
		clearHoverDate: S,
		getDayClassData: (e) => u.hideOffsetDates && !e.current ? {} : {
			...U(e),
			...oe(e),
			[p.value.dayClass ? p.value.dayClass(e.value, v.value) : ""]: !0,
			...p.value.calendarCell
		}
	};
}, nc = { key: 0 }, rc = /* @__PURE__ */ d({
	__name: "DatePicker",
	props: /*@__PURE__*/ g({
		collapse: { type: Boolean },
		menuWrapRef: {},
		noOverlayFocus: { type: Boolean }
	}, ko),
	emits: [
		"focus-menu",
		"select-date",
		"time-update",
		"auto-apply"
	],
	setup(t, { expose: n, emit: s }) {
		let l = s, { month: d, year: f, modelValue: m, time: h, disabledTimesConfig: g, today: v, validateTime: x, getCalendarDays: S, getMarker: C, handleArrow: w, handleScroll: T, handleSwipe: D, selectDate: O, updateMonthYear: k, presetDate: A, updateTime: N, assignMonthAndYear: P, setStartTime: F } = ec(l, de), I = B(), { setHoverDate: ee, getDayClassData: L, clearHoverDate: R } = tc(), { getDate: te, rootEmit: W, rootProps: G, defaults: { multiCalendars: K, timeConfig: ne } } = $(), { getYears: re, getMonths: q } = Ro(), { getCellId: ie } = Fo(), J = V("calendar-header"), ae = V("calendar"), oe = V("time-picker"), se = Go(I, Ho.Calendar), ce = Go(I, Ho.DatePickerHeader), le = Go(I, Ho.TimePicker);
		H(K, (e, t) => {
			e.count - t.count > 0 && P();
		}, { deep: !0 });
		let ue = r(() => (e) => S(d.value(e), f.value(e)).map((e) => ({
			...e,
			days: e.days.map((e) => (e.marker = C(e), e.classData = L(e), e))
		})));
		function de(e) {
			e || e === 0 ? ae.value?.[e]?.triggerTransition(d.value(e), f.value(e)) : ae.value?.forEach((e, t) => e?.triggerTransition(d.value(t), f.value(t)));
		}
		let fe = (e, t = 0) => {
			J.value?.[t]?.toggleMonthPicker(e);
		}, pe = (e, t = 0) => {
			J.value?.[t]?.toggleYearPicker(e);
		}, me = (e, t) => {
			oe.value?.toggleTimePicker(e, t);
		}, he = (e, t) => {
			if (!G.range) {
				let n = m.value ? m.value : v, r = t ? te(t) : n, i = e ? wn(r, { weekStartsOn: 1 }) : er(r, { weekStartsOn: 1 });
				O({
					value: i,
					current: X(r) === d.value(0),
					text: "",
					classData: {}
				}), document.getElementById(ie(i))?.focus();
			}
		}, ge = (e) => {
			J.value?.[0]?.handleMonthYearChange(e, !0);
		}, _e = (e) => {
			k(0, {
				month: d.value(0),
				year: f.value(0) + (e ? 1 : -1),
				fromNav: !0
			});
		}, ve = (e) => {
			W("overlay-toggle", {
				open: !1,
				overlay: e
			}), l("focus-menu");
		};
		return n({
			clearHoverDate: R,
			presetDate: A,
			handleArrow: w,
			updateMonthYear: k,
			setStartTime: F,
			toggleMonthPicker: fe,
			toggleYearPicker: pe,
			toggleTimePicker: me,
			getSidebarProps: () => ({
				modelValue: m,
				month: d,
				year: f,
				time: h,
				updateTime: N,
				updateMonthYear: k,
				selectDate: O,
				presetDate: A
			}),
			changeMonth: ge,
			changeYear: _e,
			selectWeekDate: he
		}), (n, r) => (E(), o(e, null, [u(fs, { collapse: t.collapse }, {
			default: U(({ instances: s, wrapClass: l }) => [(E(!0), o(e, null, j(s, (e) => (E(), o("div", {
				key: e,
				class: y(l)
			}, [z(G).hideMonthYearSelect ? a("", !0) : (E(), i(Gs, {
				key: 0,
				ref_for: !0,
				ref: "calendar-header",
				months: z(q)(),
				years: z(re)(),
				month: z(d)(e),
				year: z(f)(e),
				instance: e,
				"menu-wrap-ref": t.menuWrapRef,
				onUpdateMonthYear: (t) => z(k)(e, t),
				onOverlayClosed: ve
			}, c({ _: 2 }, [j(z(ce), (e) => ({
				name: e,
				fn: U((t) => [M(n.$slots, e, _({ ref_for: !0 }, t))])
			}))]), 1032, [
				"months",
				"years",
				"month",
				"year",
				"instance",
				"menu-wrap-ref",
				"onUpdateMonthYear"
			])), u($s, {
				ref_for: !0,
				ref: "calendar",
				"mapped-dates": ue.value(e),
				instance: e,
				month: z(d)(e),
				year: z(f)(e),
				onSelectDate: (t) => z(O)(t, e !== 1),
				onSetHoverDate: r[0] ||= (e) => z(ee)(e),
				onHandleScroll: (t) => z(T)(t, e),
				onHandleSwipe: (t) => z(D)(t, e)
			}, c({ _: 2 }, [j(z(se), (e) => ({
				name: e,
				fn: U((t) => [M(n.$slots, e, _({ ref_for: !0 }, t))])
			}))]), 1032, [
				"mapped-dates",
				"instance",
				"month",
				"year",
				"onSelectDate",
				"onHandleScroll",
				"onHandleSwipe"
			])], 2))), 128))]),
			_: 3
		}, 8, ["collapse"]), z(ne).enableTimePicker ? (E(), o("div", nc, [M(n.$slots, "time-picker", b(p({
			time: z(h),
			updateTime: z(N)
		})), () => [u(Fs, {
			ref: "time-picker",
			hours: z(h).hours,
			minutes: z(h).minutes,
			seconds: z(h).seconds,
			"disabled-times-config": z(g),
			"validate-time": z(x),
			"no-overlay-focus": t.noOverlayFocus,
			"onUpdate:hours": r[1] ||= (e) => z(N)({
				hours: e,
				minutes: z(h).minutes,
				seconds: z(h).seconds
			}),
			"onUpdate:minutes": r[2] ||= (e) => z(N)({
				hours: z(h).hours,
				minutes: e,
				seconds: z(h).seconds
			}),
			"onUpdate:seconds": r[3] ||= (e) => z(N)({
				hours: z(h).hours,
				minutes: z(h).minutes,
				seconds: e
			})
		}, c({ _: 2 }, [j(z(le), (e) => ({
			name: e,
			fn: U((t) => [M(n.$slots, e, b(p(t)))])
		}))]), 1032, [
			"hours",
			"minutes",
			"seconds",
			"disabled-times-config",
			"validate-time",
			"no-overlay-focus"
		])])])) : a("", !0)], 64));
	}
}), ic = (e) => {
	let { getDate: t, modelValue: n, year: i, calendars: a, defaults: { highlight: o, range: s, multiDates: c } } = $(), { isDateBetween: l, isDateEqual: u } = Fo(), { checkRangeAutoApply: d, handleMultiDatesSelect: f, setMonthOrYearRange: p } = vs();
	ro();
	let { isDisabled: m } = io(), { formatQuarterText: h } = Lo(), { childMount: g } = $a(), { groupedYears: _, showYearPicker: v, isDisabled: y, selectYear: b, toggleYearPicker: x, handleYearSelect: S, handleYear: w, setStartDate: T } = _s(), E = A();
	C(() => {
		g(), T();
	});
	let D = r(() => (e) => n.value ? Array.isArray(n.value) ? n.value.some((t) => da(e, t)) : da(n.value, e) : !1), O = (e) => {
		if (s.value.enabled) {
			if (Array.isArray(n.value)) {
				let t = u(e, n.value[0]) || u(e, n.value[1]);
				return l(n.value, E.value, e) && !t;
			}
			return !1;
		}
		return !1;
	}, k = (e, t) => e.quarter === zn(t) && e.year === Z(t), j = (e) => typeof o.value == "function" ? o.value({
		quarter: zn(e),
		year: Z(e)
	}) : o.value.quarters.some((t) => k(t, e)), M = r(() => (e) => {
		let n = Q(t(), { year: i.value(e) });
		return Xn({
			start: $n(n),
			end: Qn(n)
		}).map((e) => {
			let t = Yn(e), n = tr(e), r = m(e), i = O(t), a = j(t);
			return {
				text: h(t, n),
				value: t,
				active: D.value(t),
				highlighted: a,
				disabled: r,
				isBetween: i
			};
		});
	}), N = (t) => {
		f(t, c.value.limit), e("auto-apply", !0);
	}, P = (t) => {
		n.value = p(t), d(n.value, e, n.value.length < 2);
	}, F = (t) => {
		n.value = t, e("auto-apply");
	};
	return {
		groupedYears: _,
		year: i,
		isDisabled: y,
		quarters: M,
		showYearPicker: v,
		modelValue: n,
		selectYear: b,
		toggleYearPicker: x,
		handleYearSelect: S,
		handleYear: w,
		setHoverDate: (e) => {
			E.value = e;
		},
		selectQuarter: (e, t, n) => {
			if (!n) return a.value[t].month = X(tr(e)), c.value.enabled ? N(e) : s.value.enabled ? P(e) : F(e);
		}
	};
}, ac = { class: "dp--quarter-items" }, oc = [
	"data-test-id",
	"disabled",
	"onClick",
	"onMouseover"
], sc = /* @__PURE__ */ d({
	__name: "QuarterPicker",
	props: {
		collapse: { type: Boolean },
		menuWrapRef: {},
		noOverlayFocus: { type: Boolean }
	},
	emits: ["auto-apply"],
	setup(t, { expose: n, emit: r }) {
		let d = r, { defaults: { config: f } } = $(), p = B(), { boolHtmlAttribute: m } = Bo(), h = Go(p, Ho.YearMode), { groupedYears: g, year: v, isDisabled: b, quarters: S, modelValue: C, showYearPicker: w, setHoverDate: T, selectQuarter: D, toggleYearPicker: O, handleYearSelect: k, handleYear: A } = ic(d);
		return n({
			getSidebarProps: () => ({
				modelValue: C,
				year: v,
				selectQuarter: D,
				handleYearSelect: k,
				handleYear: A
			}),
			toggleYearPicker: (e) => O(0, e)
		}), (n, r) => (E(), i(fs, {
			collapse: t.collapse,
			stretch: ""
		}, {
			default: U(({ instances: t, wrapClass: r }) => [(E(!0), o(e, null, j(t, (t) => (E(), o("div", {
				key: t,
				class: y(r)
			}, [s("div", {
				class: "dp-quarter-picker-wrap",
				style: x({ minHeight: `${z(f).modeHeight}px` })
			}, [
				n.$slots["top-extra"] ? M(n.$slots, "top-extra", { value: z(C) }, void 0, void 0, 0) : a("", !0),
				s("div", null, [u(gs, {
					items: z(g)(t),
					instance: t,
					"show-year-picker": z(w)[t],
					year: z(v)(t),
					"is-disabled": (e) => z(b)(t, e),
					onHandleYear: (e) => z(A)(t, e),
					onYearSelect: (e) => z(k)(e, t),
					onToggleYearPicker: (e) => z(O)(t, e?.show)
				}, c({ _: 2 }, [j(z(h), (e) => ({
					name: e,
					fn: U((t) => [M(n.$slots, e, _({ ref_for: !0 }, t))])
				}))]), 1032, [
					"items",
					"instance",
					"show-year-picker",
					"year",
					"is-disabled",
					"onHandleYear",
					"onYearSelect",
					"onToggleYearPicker"
				])]),
				s("div", ac, [(E(!0), o(e, null, j(z(S)(t), (e, r) => (E(), o("div", { key: r }, [s("button", {
					type: "button",
					class: y(["dp--btn-base dp--qr-btn", {
						"dp--active": e.active,
						"dp--qr-btn-between": e.isBetween,
						"dp--qr-btn-disabled": e.disabled,
						"dp--highlighted": e.highlighted
					}]),
					"data-dp-action-element": "0",
					"data-test-id": e.value,
					disabled: z(m)(e.disabled),
					onClick: (n) => z(D)(e.value, t, e.disabled),
					onMouseover: (t) => z(T)(e.value)
				}, [M(n.$slots, "quarter", {
					value: e.value,
					text: e.text
				}, () => [l(I(e.text), 1)])], 42, oc)]))), 128))])
			], 4)], 2))), 128))]),
			_: 3
		}, 8, ["collapse"]));
	}
}), cc = [
	"id",
	"tabindex",
	"role",
	"aria-label",
	"aria-modal"
], lc = {
	key: 0,
	class: "dp--menu-load-container"
}, uc = {
	key: 1,
	class: "dp--menu-header"
}, dc = ["data-dp-mobile"], fc = {
	key: 0,
	class: "dp--sidebar-left"
}, pc = ["data-dp-mobile"], mc = [
	"data-test-id",
	"data-dp-mobile",
	"onClick",
	"onKeydown"
], hc = { class: "dp--instance-calendar" }, gc = {
	key: 2,
	class: "dp--sidebar-right"
}, _c = {
	key: 2,
	class: "dp--action-extra"
}, vc = /* @__PURE__ */ d({
	__name: "DatepickerMenu",
	props: {
		collapse: { type: Boolean },
		noOverlayFocus: { type: Boolean },
		getInputRect: { type: Function }
	},
	emits: [
		"close-picker",
		"select-date",
		"auto-apply",
		"time-update",
		"menu-blur"
	],
	setup(t, { expose: n, emit: l }) {
		let u = l, d = B(), { state: f, rootProps: m, defaults: { textInput: h, inline: g, config: _, ui: v, ariaLabels: S }, rootEmit: w, setState: D } = $(), { isMobile: O } = Io(), { handleEventPropagation: k, getElWithin: P, checkStopPropagation: F, checkKeyDown: ee } = Po(), { selectCurrentDate: L } = Qo(u);
		eo();
		let te = V("inner-menu"), H = V("dp-menu"), W = V("dyn-cmp"), G = A(0), ne = A(!1), re = A(!1), { executeFlow: q } = Qa(W, u), ie = (e) => {
			re.value = !0, _.value.allowPreventDefault && e.preventDefault(), F(e, _.value, !0);
		};
		C(() => {
			D("actionInMenu", !1), ne.value = !0, J(), globalThis.addEventListener("resize", J);
			let e = de(H);
			e && !h.value.enabled && !g.value.enabled && D("menuFocused", !0), e && (e.addEventListener("pointerdown", ie), e.addEventListener("mousedown", ie), w("menu-mounted", e)), document.addEventListener("mousedown", Ee);
		}), T(() => {
			globalThis.removeEventListener("resize", J), document.removeEventListener("mousedown", Ee);
			let e = de(H);
			e && (e.removeEventListener("pointerdown", ie), e.removeEventListener("mousedown", ie), w("menu-unmounted", e));
		});
		let J = () => {
			let e = de(te);
			e && (G.value = e.getBoundingClientRect().width);
		}, ae = r(() => m.monthPicker ? bs : m.yearPicker ? Ss : m.timePicker ? Rs : m.quarterPicker ? sc : rc), oe = () => {
			let e = de(H);
			e && e.focus({ preventScroll: !0 });
		}, se = r(() => W.value?.getSidebarProps() || {}), ce = Go(d, Ho.ActionRow), le = Go(d, Ho.PassTrough), ue = r(() => ({
			"dp--menu-unclickable dp--menu-disabled": m.disabled,
			"dp--menu-unclickable dp--menu-readonly": m.readonly,
			"dp--menu-unclickable dp-menu-loading": m.loading
		})), fe = r(() => ({
			"dp--menu": !0,
			"dp--menu-index": !g.value.enabled,
			"dp--relative": g.value.enabled,
			...v.value.menu
		})), pe = (e) => {
			F(e, _.value, !0);
		}, me = (e) => {
			_.value.escClose && (u("close-picker"), k(e, _.value));
		}, he = (e) => {
			m.arrowNavigation || (e === Ja.left || e === Ja.up ? ye("handleArrow", Ja.left, 0, e === Ja.up) : ye("handleArrow", Ja.right, 0, e === Ja.down));
		}, ge = (e) => {
			D("shiftKeyInMenu", e.shiftKey), _.value.tabOutClosesMenu && !m.hideMonthYearSelect && e.code === Ya.tab && e.target.classList.contains("dp--menu") && f.shiftKeyInMenu && (e.preventDefault(), F(e, _.value, !0), u("close-picker"));
		}, _e = (e) => {
			W.value?.toggleTimePicker(!1, !1), W.value?.toggleMonthPicker(!1, e), W.value?.toggleYearPicker(!1, e);
		}, ve = (e, t = 0) => e === "month" ? W.value?.toggleMonthPicker(!0, t) : e === "year" ? W.value?.toggleYearPicker(!0, t) : e === "time" ? W.value?.toggleTimePicker(!0) : _e(t), ye = (e, ...t) => {
			W.value?.[e] && W.value?.[e](...t);
		}, be = (e) => {
			ye("presetDate", R(e));
		}, xe = () => {
			ye("clearHoverDate");
		}, Se = (e, t) => {
			ye("updateMonthYear", e, t);
		}, Ce = (e, t) => {
			e.preventDefault(), he(t);
		}, we = (e) => {
			_.value.allowPreventDefault && (e.preventDefault(), F(e, _.value, !0));
		}, Te = (e) => {
			if (_.value.onInternalKeydown?.(e) !== !1) {
				if (ge(e), e.key === Ya.home || e.key === Ya.end) return ye("selectWeekDate", e.key === Ya.home, e.target.getAttribute("id"));
				switch ((e.key === Ya.pageUp || e.key === Ya.pageDown) && (e.shiftKey ? (ye("changeYear", e.key === Ya.pageUp), P(H.value, "overlay-year")?.focus()) : (ye("changeMonth", e.key === Ya.pageUp), P(H.value, e.key === Ya.pageUp ? "action-prev" : "action-next")?.focus()), e.target.getAttribute("id") && H.value?.focus({ preventScroll: !0 })), e.key) {
					case Ya.esc: return me(e);
					case Ya.enter: return we(e);
					case Ya.arrowLeft: return Ce(e, Ja.left);
					case Ya.arrowRight: return Ce(e, Ja.right);
					case Ya.arrowUp: return Ce(e, Ja.up);
					case Ya.arrowDown: return Ce(e, Ja.down);
					default: return;
				}
			}
		}, Ee = (e) => {
			g.value.enabled && !g.value.input && !H.value?.contains(e.target) && re.value && (re.value = !1, u("menu-blur"));
		};
		return n({
			updateMonthYear: Se,
			switchView: ve,
			onValueCleared: () => {
				W.value?.setStartTime?.();
			},
			executeFlow: q
		}), (n, r) => (E(), o("div", {
			id: z(m).menuId,
			ref: "dp-menu",
			tabindex: z(g).enabled ? void 0 : "0",
			role: z(g).enabled ? void 0 : "dialog",
			"aria-label": z(S)?.menu,
			"aria-modal": !z(g).enabled || void 0,
			class: y(fe.value),
			onMousedown: r[5] ||= (e) => z(D)("actionInMenu", !0),
			onMouseleave: xe,
			onClick: pe,
			onKeydown: Te
		}, [
			(z(m).disabled || z(m).readonly) && z(g).enabled || z(m).loading ? (E(), o("div", {
				key: 0,
				class: y(ue.value)
			}, [z(m).loading ? (E(), o("div", lc, [...r[6] ||= [s("span", { class: "dp--menu-loader" }, null, -1)]])) : a("", !0)], 2)) : a("", !0),
			n.$slots["menu-header"] ? (E(), o("div", uc, [M(n.$slots, "menu-header")])) : a("", !0),
			M(n.$slots, "arrow"),
			s("div", {
				ref: "inner-menu",
				class: y({
					"dp--menu-content-wrapper": z(m).presetDates?.length || !!n.$slots["left-sidebar"] || !!n.$slots["right-sidebar"],
					"dp--menu-content-wrapper-collapsed": t.collapse && (z(m).presetDates?.length || !!n.$slots["left-sidebar"] || !!n.$slots["right-sidebar"])
				}),
				"data-dp-mobile": z(O),
				style: x({ "--dp-menu-width": `${G.value}px` })
			}, [
				n.$slots["left-sidebar"] ? (E(), o("div", fc, [M(n.$slots, "left-sidebar", b(p(se.value)))])) : a("", !0),
				z(m).presetDates.length ? (E(), o("div", {
					key: 1,
					class: y({
						"dp--preset-dates-collapsed": t.collapse,
						"dp--preset-dates": !0
					}),
					"data-dp-mobile": z(O)
				}, [(E(!0), o(e, null, j(z(m).presetDates, (r, i) => (E(), o(e, { key: i }, [r.slot ? M(n.$slots, r.slot, {
					presetDate: be,
					label: r.label,
					value: r.value
				}, void 0, void 0, 0) : (E(), o("button", {
					key: 1,
					type: "button",
					style: x(r.style || {}),
					class: y(["dp--btn dp--preset-range", { "dp--preset-range-collapsed": t.collapse }]),
					"data-test-id": r.testId ?? void 0,
					"data-dp-mobile": z(O),
					onClick: K((e) => be(r.value), ["prevent"]),
					onKeydown: (e) => z(ee)(e, () => be(r.value), !0)
				}, I(r.label), 47, mc))], 64))), 128))], 10, pc)) : a("", !0),
				s("div", hc, [(E(), i(N(ae.value), {
					ref: "dyn-cmp",
					collapse: t.collapse,
					"no-overlay-focus": t.noOverlayFocus,
					"menu-wrap-ref": H.value,
					onFocusMenu: oe,
					onSelectDate: r[0] ||= (e) => n.$emit("select-date"),
					onAutoApply: r[1] ||= (e) => n.$emit("auto-apply", e),
					onTimeUpdate: r[2] ||= (e) => n.$emit("time-update")
				}, c({ _: 2 }, [j(z(le), (e) => ({
					name: e,
					fn: U((t) => [M(n.$slots, e, b(p({ ...t })))])
				}))]), 1064, [
					"collapse",
					"no-overlay-focus",
					"menu-wrap-ref"
				]))]),
				n.$slots["right-sidebar"] ? (E(), o("div", gc, [M(n.$slots, "right-sidebar", b(p(se.value)))])) : a("", !0)
			], 14, dc),
			n.$slots["action-extra"] ? (E(), o("div", _c, [n.$slots["action-extra"] ? M(n.$slots, "action-extra", { selectCurrentDate: z(L) }, void 0, void 0, 0) : a("", !0)])) : a("", !0),
			!z(m).autoApply || z(_).keepActionRow ? (E(), i(rs, {
				key: 3,
				"menu-mount": ne.value,
				"calendar-width": G.value,
				onClosePicker: r[3] ||= (e) => n.$emit("close-picker"),
				onSelectDate: r[4] ||= (e) => n.$emit("select-date"),
				onSelectNow: z(L)
			}, c({ _: 2 }, [j(z(ce), (e) => ({
				name: e,
				fn: U((t) => [M(n.$slots, e, b(p(t)))])
			}))]), 1032, [
				"menu-mount",
				"calendar-width",
				"onSelectNow"
			])) : a("", !0)
		], 42, cc));
	}
}), yc = d({
	name: "MaybeTeleport",
	props: {
		to: {
			type: [String, Object],
			default: void 0
		},
		disabled: {
			type: Boolean,
			default: !1
		}
	},
	setup(e, { slots: n }) {
		return () => {
			let r = n.default?.();
			return e.to && !e.disabled ? m(t, { to: e.to }, r) : r;
		};
	}
}), bc = ["data-dp-mobile"], xc = ["inert"], Sc = /* @__PURE__ */ d({
	__name: "VueDatePicker",
	setup(e, { expose: t }) {
		let { rootEmit: l, setState: d, inputValue: f, modelValue: m, rootProps: h, defaults: { inline: g, config: _, textInput: S, range: w, multiDates: D, teleport: O, floatingConfig: k, flow: N } } = $(), { validateDate: P, isValidTime: F } = io(), { menuTransition: I, showTransition: ee } = no(), { isMobile: R } = Io(), { findNextFocusableElement: te, getNumVal: W } = Po(), G = B(), K = A(!1), ne = r(() => !g.value.enabled && (h.disabled || h.readonly)), re = A(g.value.enabled), q = A(g.value.enabled || h.centered), ie = L(h, "modelValue"), J = L(h, "timezone"), ae = V("dp-menu-wrap"), oe = V("dp-menu"), se = V("input-cmp"), ce = V("picker-wrapper"), le = V("menu-arrow"), ue = A(!1), de = A(!1), fe = A(!1), pe = A(!0), { floatingStyles: he, middlewareData: ge, placement: _e, y: ve } = dn(se, ae, {
			strategy: k.value.strategy,
			placement: k.value.placement,
			middleware: ((e) => (k.value.flip && e.push(nn(typeof k.value.flip == "object" ? k.value.flip : {})), k.value.shift && e.push(tn(typeof k.value.shift == "object" ? k.value.shift : {})), k.value.arrow && e.push(cn({ element: k.value.arrow === !0 ? le : k.value.arrow })), e))([en(k.value.offset)]),
			whileElementsMounted: $t
		});
		C(() => {
			xe(h.modelValue), v().then(() => {
				g.value.enabled || globalThis.addEventListener("resize", Ae);
			}), g.value.enabled && (K.value = !0), globalThis.addEventListener("keyup", je), globalThis.addEventListener("keydown", Me);
		}), T(() => {
			g.value.enabled || globalThis.removeEventListener("resize", Ae), globalThis.removeEventListener("keyup", je), globalThis.removeEventListener("keydown", Me);
		});
		let ye = Ko(G, h.presetDates), be = Go(G, Ho.Input);
		H([ie, J], () => {
			xe(ie.value);
		}, { deep: !0 }), H([_e, ve], () => {
			!g.value.enabled && !h.centered && pe.value && (q.value = !1, v().then(() => {
				pe.value = !1, q.value = !0;
			}));
		});
		let { parseExternalModelValue: xe, emitModelValue: Se, formatInputValue: Ce, checkBeforeEmit: we } = to(), Te = r(() => ({
			"dp--main": !0,
			"dp--theme-dark": h.dark,
			"dp--theme-light": !h.dark,
			"dp--flex-display": g.value.enabled,
			"dp--flex-display-collapsed": fe.value,
			"dp--flex-display-with-input": g.value.input
		})), Ee = r(() => h.dark ? "dp--theme-dark" : "dp--theme-light"), De = r(() => g.value.enabled && (h.timePicker || h.monthPicker || h.yearPicker || h.quarterPicker)), Oe = () => se.value?.$el?.getBoundingClientRect() ?? {
			width: 0,
			left: 0,
			right: 0
		}, ke = () => {
			K.value && _.value.closeOnScroll && Ve();
		}, Ae = () => {
			let e = oe.value?.$el.getBoundingClientRect().width ?? 0;
			fe.value = document.body.offsetWidth <= e;
		}, je = (e) => {
			if (e.key === "Tab" && !g.value.enabled && _.value.tabOutClosesMenu) {
				let e = ce.value?.contains(document.activeElement), t = ae.value?.contains(document.activeElement);
				!e && !t && Ve();
			}
			de.value = e.shiftKey;
		}, Me = (e) => {
			de.value = e.shiftKey;
		}, Ne = () => {
			!h.disabled && !h.readonly && (pe.value = !0, re.value = !0, K.value = !0, K.value && l("open"), K.value || Be(), xe(h.modelValue));
		}, Pe = () => {
			f.value = "", Be(), oe.value?.onValueCleared(), se.value?.setParsedDate(null), l("update:model-value", null), l("cleared"), _.value.closeOnClearValue && Ve();
		}, Fe = () => {
			let e = m.value;
			return !e || !Array.isArray(e) && P(e) ? !0 : Array.isArray(e) ? D.value.enabled || e.length === 2 && P(e[0]) && P(e[1]) ? !0 : w.value.partialRange && !h.timePicker ? P(e[0]) : !1 : !1;
		}, Ie = () => {
			we() && Fe() ? (Se(), Ve(!1, !0)) : l("invalid-select");
		}, Le = (e) => {
			Re(), Se(), _.value.closeOnAutoApply && !e && Ve(!1, !0);
		}, Re = () => {
			se.value && S.value.enabled && se.value.setParsedDate(m.value);
		}, ze = (e = !1) => {
			h.autoApply && F(m.value) && Fe() && (w.value.enabled && Array.isArray(m.value) ? (w.value.partialRange || m.value.length === 2) && Le(e) : Le(e));
		}, Be = () => {
			S.value.enabled || (m.value = null);
		}, Ve = (e = !1, t = !1) => {
			pe.value = !0, e && m.value && _.value.setDateOnMenuClose && Ie(), g.value.enabled || (K.value && (K.value = !1, d("menuFocused", !1), d("shiftKeyInMenu", !1), l("closed"), !t && f.value && xe(ie.value)), Be(), l("blur"));
		};
		H(ne, (e) => {
			e && K.value && Ve();
		});
		let He = () => {
			!g.value.enabled && !K.value && (re.value = !1);
		}, Ue = (e, t, n = !1) => {
			if (!e) {
				m.value = null;
				return;
			}
			let r = Array.isArray(e) ? e.every((e) => P(e)) : P(e), i = F(e);
			r && i ? (d("isTextInputDate", !0), m.value = e, t ? (ue.value = n, Ie(), l("text-submit")) : h.autoApply && ze(!0), v().then(() => {
				d("isTextInputDate", !1);
			})) : l("invalid-date", e);
		}, We = () => {
			h.autoApply && F(m.value) && Se(), Re();
		}, Ge = () => K.value ? Ve() : Ne(), Ke = (e) => {
			m.value = e;
		}, qe = () => {
			S.value.enabled && (d("isInputFocused", !0), Ce()), l("focus");
		}, Je = () => {
			S.value.enabled && (d("isInputFocused", !1), xe(h.modelValue), ue.value && te(ce.value, de.value)?.focus()), l("blur");
		}, Ye = (e, t) => {
			oe.value && oe.value.updateMonthYear(t ?? 0, {
				month: W(e.month),
				year: W(e.year)
			});
		}, Xe = (e) => {
			xe(e ?? h.modelValue);
		}, Ze = (e, t) => {
			oe.value?.switchView(e, t);
		}, Qe = (e, t) => {
			if (K.value) return _.value.onClickOutside ? _.value.onClickOutside(e, t) : Ve(!0);
		};
		return me(ae, (e) => Qe(Fe, e), { ignore: [se] }), t({
			closeMenu: Ve,
			selectDate: Ie,
			clearValue: Pe,
			openMenu: Ne,
			onScroll: ke,
			formatInputValue: Ce,
			updateInternalModelValue: Ke,
			setMonthYear: Ye,
			parseModel: Xe,
			switchView: Ze,
			toggleMenu: Ge,
			executeFlow: (e) => {
				oe.value?.executeFlow(e ?? N.value?.steps?.at(0));
			},
			getDpWrapMenuRef: () => ae,
			dpMenuRef: () => oe,
			dpWrapMenuRef: () => ae,
			inputRef: () => se
		}), (e, t) => (E(), o("div", {
			ref: "picker-wrapper",
			class: y(Te.value),
			"data-datepicker-instance": "",
			"data-dp-mobile": z(R)
		}, [u(Zo, {
			ref: "input-cmp",
			"is-menu-open": K.value,
			onClear: Pe,
			onOpen: Ne,
			onSetInputDate: Ue,
			onSetEmptyDate: z(Se),
			onSelectDate: Ie,
			onToggle: Ge,
			onClose: Ve,
			onFocus: qe,
			onBlur: Je,
			onRealBlur: t[0] ||= (e) => z(d)("isInputFocused", !1)
		}, c({ _: 2 }, [j(z(be), (t) => ({
			name: t,
			fn: U((n) => [M(e.$slots, t, b(p(n)))])
		}))]), 1032, ["is-menu-open", "onSetEmptyDate"]), u(z(yc), {
			to: z(O),
			disabled: !z(O)
		}, {
			default: U(() => [re.value ? (E(), o("div", {
				key: 0,
				ref: "dp-menu-wrap",
				inert: ne.value,
				class: y({
					"dp--menu-wrapper": !z(g).enabled,
					"dp--outer-menu-wrap": !0,
					"dp--centered": z(h).centered
				}),
				style: x(!z(g).enabled && !z(h).centered ? z(he) : void 0)
			}, [u(n, {
				name: z(I)(z(_e).startsWith("top")),
				css: z(ee) && !z(g).enabled && !z(h).centered && q.value,
				appear: "",
				onAfterLeave: He
			}, {
				default: U(() => [K.value && q.value ? (E(), i(vc, {
					key: 0,
					ref: "dp-menu",
					class: y({ [Ee.value]: !0 }),
					"no-overlay-focus": De.value,
					collapse: fe.value,
					"get-input-rect": Oe,
					onClosePicker: Ve,
					onSelectDate: Ie,
					onAutoApply: ze,
					onTimeUpdate: We,
					onMenuBlur: t[1] ||= (e) => z(l)("blur")
				}, c({ _: 2 }, [j(z(ye), (t) => ({
					name: t,
					fn: U((n) => [M(e.$slots, t, b(p({ ...n })))])
				})), !z(g).enabled && !z(h).centered && z(k).arrow === !0 ? {
					name: "arrow",
					fn: U(() => [s("div", {
						ref: "menu-arrow",
						class: y({
							"dp--arrow-top": z(_e).includes("bottom"),
							"dp--arrow-bottom": z(_e).includes("top")
						}),
						style: x({
							left: z(ge).arrow?.x == null ? "" : `${z(ge).arrow.x - z(ge).arrow.centerOffset}px`,
							top: z(ge).arrow?.y == null ? "" : `${z(ge).arrow.y}px`
						})
					}, null, 6)]),
					key: "0"
				} : void 0]), 1032, [
					"class",
					"no-overlay-focus",
					"collapse"
				])) : a("", !0)]),
				_: 3
			}, 8, ["name", "css"])], 14, xc)) : a("", !0)]),
			_: 3
		}, 8, ["to", "disabled"])], 10, bc));
	}
}), Cc = /* @__PURE__ */ d({
	__name: "VueDatePickerRoot",
	props: /*@__PURE__*/ g({
		multiCalendars: { type: [
			Boolean,
			Number,
			String,
			Object
		] },
		modelValue: {},
		modelType: {},
		dark: { type: Boolean },
		transitions: { type: [Boolean, Object] },
		ariaLabels: {},
		hideNavigation: {},
		timezone: {},
		vertical: { type: Boolean },
		hideMonthYearSelect: { type: Boolean },
		disableYearSelect: { type: Boolean },
		yearRange: {},
		autoApply: { type: Boolean },
		disabledDates: { type: [Array, Function] },
		startDate: {},
		hideOffsetDates: { type: Boolean },
		noToday: { type: Boolean },
		allowedDates: {},
		markers: {},
		presetDates: {},
		flow: {},
		preventMinMaxNavigation: { type: Boolean },
		reverseYears: { type: Boolean },
		weekPicker: { type: Boolean },
		filters: {},
		arrowNavigation: { type: Boolean },
		highlight: { type: [Function, Object] },
		teleport: { type: [Boolean, String] },
		centered: { type: Boolean },
		locale: {},
		weekStart: {},
		weekNumbers: { type: [Boolean, Object] },
		dayNames: { type: [Function, Array] },
		monthPicker: { type: Boolean },
		yearPicker: { type: Boolean },
		modelAuto: { type: Boolean },
		formats: {},
		multiDates: { type: [Boolean, Object] },
		minDate: {},
		maxDate: {},
		minTime: {},
		maxTime: {},
		inputAttrs: {},
		timeConfig: {},
		placeholder: {},
		timePicker: { type: Boolean },
		range: { type: [Boolean, Object] },
		menuId: {},
		disabled: { type: Boolean },
		readonly: { type: Boolean },
		inline: { type: [Boolean, Object] },
		textInput: { type: [Boolean, Object] },
		sixWeeks: { type: [Boolean, String] },
		actionRow: {},
		focusStartDate: { type: Boolean },
		disabledTimes: { type: [Function, Array] },
		calendar: { type: Function },
		config: {},
		quarterPicker: { type: Boolean },
		yearFirst: { type: Boolean },
		loading: { type: Boolean },
		ui: {},
		floating: {}
	}, Ao),
	emits: [
		"update:model-value",
		"internal-model-change",
		"text-submit",
		"text-input",
		"open",
		"closed",
		"focus",
		"blur",
		"cleared",
		"flow-step",
		"update-month-year",
		"invalid-select",
		"invalid-fixed-range",
		"invalid-date",
		"tooltip-open",
		"tooltip-close",
		"am-pm-change",
		"range-start",
		"range-end",
		"date-click",
		"overlay-toggle",
		"invalid",
		"menu-mounted",
		"menu-unmounted"
	],
	setup(e, { expose: t, emit: n }) {
		let r = n, a = e;
		Ua(a, r);
		let o = Ko(B(), a.presetDates);
		return t(zo(V("date-picker"))), (e, t) => (E(), i(Sc, { ref: "date-picker" }, c({ _: 2 }, [j(z(o), (t) => ({
			name: t,
			fn: U((n) => [M(e.$slots, t, b(p(n)))])
		}))]), 1536));
	}
});
// node_modules/date-fns/locale/ru/_lib/formatDistance.js
function wc(e, t) {
	if (e.one !== void 0 && t === 1) return e.one;
	let n = t % 10, r = t % 100;
	return n === 1 && r !== 11 ? e.singularNominative.replace("{{count}}", String(t)) : n >= 2 && n <= 4 && (r < 10 || r > 20) ? e.singularGenitive.replace("{{count}}", String(t)) : e.pluralGenitive.replace("{{count}}", String(t));
}
function Tc(e) {
	return (t, n) => n?.addSuffix ? n.comparison && n.comparison > 0 ? e.future ? wc(e.future, t) : "через " + wc(e.regular, t) : e.past ? wc(e.past, t) : wc(e.regular, t) + " назад" : wc(e.regular, t);
}
var Ec = {
	lessThanXSeconds: Tc({
		regular: {
			one: "меньше секунды",
			singularNominative: "меньше {{count}} секунды",
			singularGenitive: "меньше {{count}} секунд",
			pluralGenitive: "меньше {{count}} секунд"
		},
		future: {
			one: "меньше, чем через секунду",
			singularNominative: "меньше, чем через {{count}} секунду",
			singularGenitive: "меньше, чем через {{count}} секунды",
			pluralGenitive: "меньше, чем через {{count}} секунд"
		}
	}),
	xSeconds: Tc({
		regular: {
			singularNominative: "{{count}} секунда",
			singularGenitive: "{{count}} секунды",
			pluralGenitive: "{{count}} секунд"
		},
		past: {
			singularNominative: "{{count}} секунду назад",
			singularGenitive: "{{count}} секунды назад",
			pluralGenitive: "{{count}} секунд назад"
		},
		future: {
			singularNominative: "через {{count}} секунду",
			singularGenitive: "через {{count}} секунды",
			pluralGenitive: "через {{count}} секунд"
		}
	}),
	halfAMinute: (e, t) => t?.addSuffix ? t.comparison && t.comparison > 0 ? "через полминуты" : "полминуты назад" : "полминуты",
	lessThanXMinutes: Tc({
		regular: {
			one: "меньше минуты",
			singularNominative: "меньше {{count}} минуты",
			singularGenitive: "меньше {{count}} минут",
			pluralGenitive: "меньше {{count}} минут"
		},
		future: {
			one: "меньше, чем через минуту",
			singularNominative: "меньше, чем через {{count}} минуту",
			singularGenitive: "меньше, чем через {{count}} минуты",
			pluralGenitive: "меньше, чем через {{count}} минут"
		}
	}),
	xMinutes: Tc({
		regular: {
			singularNominative: "{{count}} минута",
			singularGenitive: "{{count}} минуты",
			pluralGenitive: "{{count}} минут"
		},
		past: {
			singularNominative: "{{count}} минуту назад",
			singularGenitive: "{{count}} минуты назад",
			pluralGenitive: "{{count}} минут назад"
		},
		future: {
			singularNominative: "через {{count}} минуту",
			singularGenitive: "через {{count}} минуты",
			pluralGenitive: "через {{count}} минут"
		}
	}),
	aboutXHours: Tc({
		regular: {
			singularNominative: "около {{count}} часа",
			singularGenitive: "около {{count}} часов",
			pluralGenitive: "около {{count}} часов"
		},
		future: {
			singularNominative: "приблизительно через {{count}} час",
			singularGenitive: "приблизительно через {{count}} часа",
			pluralGenitive: "приблизительно через {{count}} часов"
		}
	}),
	xHours: Tc({ regular: {
		singularNominative: "{{count}} час",
		singularGenitive: "{{count}} часа",
		pluralGenitive: "{{count}} часов"
	} }),
	xDays: Tc({ regular: {
		singularNominative: "{{count}} день",
		singularGenitive: "{{count}} дня",
		pluralGenitive: "{{count}} дней"
	} }),
	aboutXWeeks: Tc({
		regular: {
			singularNominative: "около {{count}} недели",
			singularGenitive: "около {{count}} недель",
			pluralGenitive: "около {{count}} недель"
		},
		future: {
			singularNominative: "приблизительно через {{count}} неделю",
			singularGenitive: "приблизительно через {{count}} недели",
			pluralGenitive: "приблизительно через {{count}} недель"
		}
	}),
	xWeeks: Tc({ regular: {
		singularNominative: "{{count}} неделя",
		singularGenitive: "{{count}} недели",
		pluralGenitive: "{{count}} недель"
	} }),
	aboutXMonths: Tc({
		regular: {
			singularNominative: "около {{count}} месяца",
			singularGenitive: "около {{count}} месяцев",
			pluralGenitive: "около {{count}} месяцев"
		},
		future: {
			singularNominative: "приблизительно через {{count}} месяц",
			singularGenitive: "приблизительно через {{count}} месяца",
			pluralGenitive: "приблизительно через {{count}} месяцев"
		}
	}),
	xMonths: Tc({ regular: {
		singularNominative: "{{count}} месяц",
		singularGenitive: "{{count}} месяца",
		pluralGenitive: "{{count}} месяцев"
	} }),
	aboutXYears: Tc({
		regular: {
			singularNominative: "около {{count}} года",
			singularGenitive: "около {{count}} лет",
			pluralGenitive: "около {{count}} лет"
		},
		future: {
			singularNominative: "приблизительно через {{count}} год",
			singularGenitive: "приблизительно через {{count}} года",
			pluralGenitive: "приблизительно через {{count}} лет"
		}
	}),
	xYears: Tc({ regular: {
		singularNominative: "{{count}} год",
		singularGenitive: "{{count}} года",
		pluralGenitive: "{{count}} лет"
	} }),
	overXYears: Tc({
		regular: {
			singularNominative: "больше {{count}} года",
			singularGenitive: "больше {{count}} лет",
			pluralGenitive: "больше {{count}} лет"
		},
		future: {
			singularNominative: "больше, чем через {{count}} год",
			singularGenitive: "больше, чем через {{count}} года",
			pluralGenitive: "больше, чем через {{count}} лет"
		}
	}),
	almostXYears: Tc({
		regular: {
			singularNominative: "почти {{count}} год",
			singularGenitive: "почти {{count}} года",
			pluralGenitive: "почти {{count}} лет"
		},
		future: {
			singularNominative: "почти через {{count}} год",
			singularGenitive: "почти через {{count}} года",
			pluralGenitive: "почти через {{count}} лет"
		}
	})
}, Dc = (e, t, n) => Ec[e](t, n), Oc = {
	date: ir({
		formats: {
			full: "EEEE, d MMMM y 'г.'",
			long: "d MMMM y 'г.'",
			medium: "d MMM y 'г.'",
			short: "dd.MM.y"
		},
		defaultWidth: "full"
	}),
	time: ir({
		formats: {
			full: "H:mm:ss zzzz",
			long: "H:mm:ss z",
			medium: "H:mm:ss",
			short: "H:mm"
		},
		defaultWidth: "full"
	}),
	dateTime: ir({
		formats: { any: "{{date}}, {{time}}" },
		defaultWidth: "any"
	})
}, kc = [
	"воскресенье",
	"понедельник",
	"вторник",
	"среду",
	"четверг",
	"пятницу",
	"субботу"
];
function Ac(e) {
	let t = kc[e];
	switch (e) {
		case 0: return "'в прошлое " + t + " в' p";
		case 1:
		case 2:
		case 4: return "'в прошлый " + t + " в' p";
		case 3:
		case 5:
		case 6: return "'в прошлую " + t + " в' p";
	}
}
function jc(e) {
	let t = kc[e];
	return e === 2 ? "'во " + t + " в' p" : "'в " + t + " в' p";
}
function Mc(e) {
	let t = kc[e];
	switch (e) {
		case 0: return "'в следующее " + t + " в' p";
		case 1:
		case 2:
		case 4: return "'в следующий " + t + " в' p";
		case 3:
		case 5:
		case 6: return "'в следующую " + t + " в' p";
	}
}
var Nc = {
	lastWeek: (e, t, n) => {
		let r = e.getDay();
		return ua(e, t, n) ? jc(r) : Ac(r);
	},
	yesterday: "'вчера в' p",
	today: "'сегодня в' p",
	tomorrow: "'завтра в' p",
	nextWeek: (e, t, n) => {
		let r = e.getDay();
		return ua(e, t, n) ? jc(r) : Mc(r);
	},
	other: "P"
}, Pc = {
	code: "ru",
	formatDistance: Dc,
	formatLong: Oc,
	formatRelative: (e, t, n, r) => {
		let i = Nc[e];
		return typeof i == "function" ? i(t, n, r) : i;
	},
	localize: {
		ordinalNumber: (e, t) => {
			let n = Number(e), r = t?.unit, i;
			return i = r === "date" ? "-е" : r === "week" || r === "minute" || r === "second" ? "-я" : "-й", n + i;
		},
		era: cr({
			values: {
				narrow: ["до н.э.", "н.э."],
				abbreviated: ["до н. э.", "н. э."],
				wide: ["до нашей эры", "нашей эры"]
			},
			defaultWidth: "wide"
		}),
		quarter: cr({
			values: {
				narrow: [
					"1",
					"2",
					"3",
					"4"
				],
				abbreviated: [
					"1-й кв.",
					"2-й кв.",
					"3-й кв.",
					"4-й кв."
				],
				wide: [
					"1-й квартал",
					"2-й квартал",
					"3-й квартал",
					"4-й квартал"
				]
			},
			defaultWidth: "wide",
			argumentCallback: (e) => e - 1
		}),
		month: cr({
			values: {
				narrow: [
					"Я",
					"Ф",
					"М",
					"А",
					"М",
					"И",
					"И",
					"А",
					"С",
					"О",
					"Н",
					"Д"
				],
				abbreviated: [
					"янв.",
					"фев.",
					"март",
					"апр.",
					"май",
					"июнь",
					"июль",
					"авг.",
					"сент.",
					"окт.",
					"нояб.",
					"дек."
				],
				wide: [
					"январь",
					"февраль",
					"март",
					"апрель",
					"май",
					"июнь",
					"июль",
					"август",
					"сентябрь",
					"октябрь",
					"ноябрь",
					"декабрь"
				]
			},
			defaultWidth: "wide",
			formattingValues: {
				narrow: [
					"Я",
					"Ф",
					"М",
					"А",
					"М",
					"И",
					"И",
					"А",
					"С",
					"О",
					"Н",
					"Д"
				],
				abbreviated: [
					"янв.",
					"фев.",
					"мар.",
					"апр.",
					"мая",
					"июн.",
					"июл.",
					"авг.",
					"сент.",
					"окт.",
					"нояб.",
					"дек."
				],
				wide: [
					"января",
					"февраля",
					"марта",
					"апреля",
					"мая",
					"июня",
					"июля",
					"августа",
					"сентября",
					"октября",
					"ноября",
					"декабря"
				]
			},
			defaultFormattingWidth: "wide"
		}),
		day: cr({
			values: {
				narrow: [
					"В",
					"П",
					"В",
					"С",
					"Ч",
					"П",
					"С"
				],
				short: [
					"вс",
					"пн",
					"вт",
					"ср",
					"чт",
					"пт",
					"сб"
				],
				abbreviated: [
					"вск",
					"пнд",
					"втр",
					"срд",
					"чтв",
					"птн",
					"суб"
				],
				wide: [
					"воскресенье",
					"понедельник",
					"вторник",
					"среда",
					"четверг",
					"пятница",
					"суббота"
				]
			},
			defaultWidth: "wide"
		}),
		dayPeriod: cr({
			values: {
				narrow: {
					am: "ДП",
					pm: "ПП",
					midnight: "полн.",
					noon: "полд.",
					morning: "утро",
					afternoon: "день",
					evening: "веч.",
					night: "ночь"
				},
				abbreviated: {
					am: "ДП",
					pm: "ПП",
					midnight: "полн.",
					noon: "полд.",
					morning: "утро",
					afternoon: "день",
					evening: "веч.",
					night: "ночь"
				},
				wide: {
					am: "ДП",
					pm: "ПП",
					midnight: "полночь",
					noon: "полдень",
					morning: "утро",
					afternoon: "день",
					evening: "вечер",
					night: "ночь"
				}
			},
			defaultWidth: "any",
			formattingValues: {
				narrow: {
					am: "ДП",
					pm: "ПП",
					midnight: "полн.",
					noon: "полд.",
					morning: "утра",
					afternoon: "дня",
					evening: "веч.",
					night: "ночи"
				},
				abbreviated: {
					am: "ДП",
					pm: "ПП",
					midnight: "полн.",
					noon: "полд.",
					morning: "утра",
					afternoon: "дня",
					evening: "веч.",
					night: "ночи"
				},
				wide: {
					am: "ДП",
					pm: "ПП",
					midnight: "полночь",
					noon: "полдень",
					morning: "утра",
					afternoon: "дня",
					evening: "вечера",
					night: "ночи"
				}
			},
			defaultFormattingWidth: "wide"
		})
	},
	match: {
		ordinalNumber: pr({
			matchPattern: /^(\d+)(-?(е|я|й|ое|ье|ая|ья|ый|ой|ий|ый))?/i,
			parsePattern: /\d+/i,
			valueCallback: (e) => parseInt(e, 10)
		}),
		era: ur({
			matchPatterns: {
				narrow: /^((до )?н\.?\s?э\.?)/i,
				abbreviated: /^((до )?н\.?\s?э\.?)/i,
				wide: /^(до нашей эры|нашей эры|наша эра)/i
			},
			defaultMatchWidth: "wide",
			parsePatterns: { any: [/^д/i, /^н/i] },
			defaultParseWidth: "any"
		}),
		quarter: ur({
			matchPatterns: {
				narrow: /^[1234]/i,
				abbreviated: /^[1234](-?[ыои]?й?)? кв.?/i,
				wide: /^[1234](-?[ыои]?й?)? квартал/i
			},
			defaultMatchWidth: "wide",
			parsePatterns: { any: [
				/1/i,
				/2/i,
				/3/i,
				/4/i
			] },
			defaultParseWidth: "any",
			valueCallback: (e) => e + 1
		}),
		month: ur({
			matchPatterns: {
				narrow: /^[яфмаисонд]/i,
				abbreviated: /^(янв|фев|март?|апр|ма[йя]|июн[ья]?|июл[ья]?|авг|сент?|окт|нояб?|дек)\.?/i,
				wide: /^(январ[ья]|феврал[ья]|марта?|апрел[ья]|ма[йя]|июн[ья]|июл[ья]|августа?|сентябр[ья]|октябр[ья]|октябр[ья]|ноябр[ья]|декабр[ья])/i
			},
			defaultMatchWidth: "wide",
			parsePatterns: {
				narrow: [
					/^я/i,
					/^ф/i,
					/^м/i,
					/^а/i,
					/^м/i,
					/^и/i,
					/^и/i,
					/^а/i,
					/^с/i,
					/^о/i,
					/^н/i,
					/^я/i
				],
				any: [
					/^я/i,
					/^ф/i,
					/^мар/i,
					/^ап/i,
					/^ма[йя]/i,
					/^июн/i,
					/^июл/i,
					/^ав/i,
					/^с/i,
					/^о/i,
					/^н/i,
					/^д/i
				]
			},
			defaultParseWidth: "any"
		}),
		day: ur({
			matchPatterns: {
				narrow: /^[впсч]/i,
				short: /^(вс|во|пн|по|вт|ср|чт|че|пт|пя|сб|су)\.?/i,
				abbreviated: /^(вск|вос|пнд|пон|втр|вто|срд|сре|чтв|чет|птн|пят|суб).?/i,
				wide: /^(воскресень[ея]|понедельника?|вторника?|сред[аы]|четверга?|пятниц[аы]|суббот[аы])/i
			},
			defaultMatchWidth: "wide",
			parsePatterns: {
				narrow: [
					/^в/i,
					/^п/i,
					/^в/i,
					/^с/i,
					/^ч/i,
					/^п/i,
					/^с/i
				],
				any: [
					/^в[ос]/i,
					/^п[он]/i,
					/^в/i,
					/^ср/i,
					/^ч/i,
					/^п[ят]/i,
					/^с[уб]/i
				]
			},
			defaultParseWidth: "any"
		}),
		dayPeriod: ur({
			matchPatterns: {
				narrow: /^([дп]п|полн\.?|полд\.?|утр[оа]|день|дня|веч\.?|ноч[ьи])/i,
				abbreviated: /^([дп]п|полн\.?|полд\.?|утр[оа]|день|дня|веч\.?|ноч[ьи])/i,
				wide: /^([дп]п|полночь|полдень|утр[оа]|день|дня|вечера?|ноч[ьи])/i
			},
			defaultMatchWidth: "wide",
			parsePatterns: { any: {
				am: /^дп/i,
				pm: /^пп/i,
				midnight: /^полн/i,
				noon: /^полд/i,
				morning: /^у/i,
				afternoon: /^д[ен]/i,
				evening: /^в/i,
				night: /^н/i
			} },
			defaultParseWidth: "any"
		})
	},
	options: {
		weekStartsOn: 1,
		firstWeekContainsDate: 1
	}
}, Fc = {
	key: 0,
	class: "label"
}, Ic = {
	key: 1,
	class: "error"
}, Lc = /*#__PURE__*/ re({
	__name: "InputDate",
	props: {
		modelValue: {
			type: String,
			default: ""
		},
		label: {
			type: String,
			default: ""
		},
		required: {
			type: Boolean,
			default: !1
		},
		disabled: {
			type: Boolean,
			default: !1
		},
		error: {
			type: String,
			default: ""
		},
		timePicker: {
			type: Boolean,
			default: !1
		},
		range: {
			type: Boolean,
			default: !1
		},
		classMenu: {
			type: String,
			default: ""
		},
		placeholder: {
			type: String,
			default: " "
		}
	},
	emits: [
		"update:modelValue",
		"focus",
		"blur"
	],
	setup(e, { expose: t, emit: n }) {
		let i = e, s = n, c = A(null), d = r(() => [{
			"input-label": i.label,
			"input-error": i.error,
			"input-required": i.required,
			"input-disabled": i.disabled
		}]), f = A(!1), p = A(!1), m = A("light"), h = (e) => {
			let t = e.getTimezoneOffset();
			return (/* @__PURE__ */ new Date(e.getTime() - t * 6e4)).toISOString().slice(0, 19);
		}, g = (e) => e ? new Date(e) : null, _ = r({
			get: () => i.modelValue ? i.range ? i.modelValue.split(" - ").map(g) : g(i.modelValue) : null,
			set: (e) => {
				f.value = !1, i.range ? s("update:modelValue", Array.isArray(e) && e.length === 2 && e.every(Boolean) ? e.map(h).join(" - ") : "") : s("update:modelValue", e ? h(e) : "");
			}
		}), v = () => {
			c.value?.selectDate();
		}, b = (e) => {
			p.value = !0, f.value = !e.text?.trim();
		}, x = (e) => {
			p.value = !1, f.value = !e;
		}, S = (e) => {
			i.required && f.value && (console.log("handleBlur", _.value, /* @__PURE__ */ new Date()), _.value = /* @__PURE__ */ new Date()), s("blur", e);
		};
		t({
			focus: () => c.value?.focus(),
			blur: () => c.value?.blur()
		});
		let w = A(!1);
		return H(() => i.modelValue, (e) => {
			f.value = !e, w.value || (w.value = !0, i.required && !e && (_.value = /* @__PURE__ */ new Date()));
		}, { immediate: !0 }), C(() => {
			let e = document.documentElement.getAttribute("data-theme");
			(e === "light" || e === "dark") && (m.value = document.documentElement.getAttribute("data-theme") || "light");
		}), (t, n) => (E(), o("div", { class: y(["input-date", d.value]) }, [
			M(t.$slots, "before", {}, void 0, !0),
			u(z(Cc), {
				ref_key: "input",
				ref: c,
				modelValue: _.value,
				"onUpdate:modelValue": [n[1] ||= (e) => _.value = e, x],
				placeholder: e.placeholder,
				required: e.required,
				disabled: e.disabled,
				formats: { input: e.timePicker ? "dd.MM.yyyy HH:mm" : "dd.MM.yyyy" },
				"time-config": { enableTimePicker: e.timePicker },
				ui: { menu: e.classMenu },
				locale: z(Pc),
				teleport: !0,
				range: e.range,
				"text-input": "",
				dark: m.value === "dark",
				onTextInput: b,
				onFocus: n[2] ||= (e) => s("focus", e),
				onBlur: S
			}, {
				"action-buttons": U(() => [u(ne, {
					size: "small",
					onClick: n[0] ||= (e) => v()
				}, {
					default: U(() => [...n[3] ||= [l("Выбрать", -1)]]),
					_: 1
				})]),
				_: 1
			}, 8, [
				"modelValue",
				"placeholder",
				"required",
				"disabled",
				"formats",
				"time-config",
				"ui",
				"locale",
				"range",
				"dark"
			]),
			e.label ? (E(), o("div", Fc, I(e.label), 1)) : a("", !0),
			e.error ? (E(), o("div", Ic, I(e.error), 1)) : a("", !0),
			M(t.$slots, "after", {}, void 0, !0)
		], 2));
	}
}, [["__scopeId", "data-v-182a440e"]]);
export { Lc as t };
