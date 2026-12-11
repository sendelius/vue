import { computed as e, createBlock as t, createCommentVNode as n, createElementBlock as r, createVNode as i, normalizeClass as a, openBlock as o, renderSlot as s, resolveComponent as c, withCtx as l } from "vue";
import u from "../progress/Progress.js";
import { t as d } from "../../_plugin-vue_export-helper-Djzt4Yr7.js";
import '../../Btn.css';// src/ui/btn/Btn.vue
var f = ["href"], p = /*#__PURE__*/ d({
	__name: "Btn",
	props: {
		href: {
			type: String,
			default: ""
		},
		to: {
			type: String,
			default: ""
		},
		size: {
			type: String,
			default: "",
			validator: (e) => [
				"",
				"small",
				"big"
			].includes(e)
		},
		variant: {
			type: String,
			default: "",
			validator: (e) => [
				"",
				"outline",
				"gray",
				"red",
				"green",
				"transparent"
			].includes(e)
		},
		hover: {
			type: String,
			default: "",
			validator: (e) => [
				"",
				"blue",
				"red",
				"green",
				"gray"
			].includes(e)
		},
		progressLabel: {
			type: String,
			default: ""
		},
		progressShow: {
			type: Boolean,
			default: !1
		}
	},
	setup(d) {
		let p = d, m = e(() => [{
			"btn-big": p.size === "big",
			"btn-small": p.size === "small",
			"btn-outline": p.variant === "outline",
			"btn-gray": p.variant === "gray",
			"btn-red": p.variant === "red",
			"btn-green": p.variant === "green",
			"btn-transparent": p.variant === "transparent",
			"btn-hover-blue": p.hover === "blue",
			"btn-hover-red": p.hover === "red",
			"btn-hover-green": p.hover === "green",
			"btn-hover-gray": p.hover === "gray",
			"btn-progress": p.progressLabel
		}]);
		return (e, p) => {
			let h = c("RouterLink");
			return d.to ? (o(), t(h, {
				key: 0,
				to: d.to,
				class: a(["btn", m.value])
			}, {
				default: l(() => [i(u, {
					show: d.progressShow,
					label: d.progressLabel
				}, null, 8, ["show", "label"]), d.progressShow ? n("", !0) : s(e.$slots, "default", {}, void 0, !0, 0)]),
				_: 3
			}, 8, ["to", "class"])) : d.href ? (o(), r("a", {
				key: 1,
				href: d.href,
				class: a(["btn", m.value])
			}, [i(u, {
				show: d.progressShow,
				label: d.progressLabel
			}, null, 8, ["show", "label"]), d.progressShow ? n("", !0) : s(e.$slots, "default", {}, void 0, !0, 0)], 10, f)) : (o(), r("button", {
				key: 2,
				class: a(["btn", m.value])
			}, [i(u, {
				show: d.progressShow,
				label: d.progressLabel
			}, null, 8, ["show", "label"]), d.progressShow ? n("", !0) : s(e.$slots, "default", {}, void 0, !0, 0)], 2));
		};
	}
}, [["__scopeId", "data-v-9333259f"]]);
export { p as default };
