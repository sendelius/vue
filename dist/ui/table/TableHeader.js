import { Fragment as e, createCommentVNode as t, createElementBlock as n, createElementVNode as r, createStaticVNode as i, createTextVNode as a, createVNode as o, mergeProps as s, nextTick as c, normalizeClass as l, normalizeStyle as u, onBeforeUnmount as d, onMounted as f, openBlock as p, ref as m, renderList as h, renderSlot as g, toDisplayString as _ } from "vue";
import v from "../form/Checkbox.js";
import { t as y } from "../../_plugin-vue_export-helper-Djzt4Yr7.js";
import '../../TableHeader.css';// src/ui/table/TableHeader.vue
var b = ["onClick"], x = { class: "table-row__sortable-title" }, S = /*#__PURE__*/ y({
	__name: "TableHeader",
	props: {
		tableId: {
			type: String,
			required: !0
		},
		columns: {
			type: Array,
			required: !0
		},
		items: {
			type: Array,
			required: !0
		},
		bulk: {
			type: Boolean,
			default: !1
		},
		actions: {
			type: Boolean,
			default: !1
		},
		selected: {
			type: Array,
			required: !0
		},
		tableWrap: {
			type: Object,
			required: !0
		},
		table: {
			type: Object,
			required: !0
		},
		sort: {
			type: Object,
			default: {}
		}
	},
	emits: ["update:selected", "update:sort"],
	setup(y, { expose: S, emit: C }) {
		let w = y, T = C, E = m(null), D = m(!1), O = m({}), k = m({}), A = m({}), j = m({}), M = m({}), N = m(null), P = `snd-table-sort:${w.tableId}`, F = (e) => {
			e.target && T("update:selected", e.target.checked ? w.items.map((e) => e.id) : []);
		}, I = (e) => w.columns.find((t) => t.key === e && t.sortable), L = () => {
			try {
				let e = localStorage.getItem(P);
				if (!e) return;
				let t = JSON.parse(e);
				if (!t?.key || !["asc", "desc"].includes(t.type) || !I(t.key)) return;
				T("update:sort", t);
			} catch {}
		}, R = (e) => {
			if (!I(e)) return;
			let t = {
				key: e,
				type: w.sort?.key === e && w.sort?.type === "asc" ? "desc" : "asc"
			};
			localStorage.setItem(P, JSON.stringify(t)), T("update:sort", t);
		}, z = () => {
			E.value && N.value && ((D.value ? N.value.getBoundingClientRect().top : E.value.getBoundingClientRect().top) <= 0 ? D.value || (D.value = !0, k.value = {
				height: `${E.value.offsetHeight}px`,
				display: "block"
			}) : D.value && (D.value = !1, O.value = {}, k.value = { display: "none" }, A.value = { transform: "none" }, j.value = {}, M.value = {}));
		}, B = () => {
			if (!w.tableWrap || !w.table || !D.value) return;
			let e = w.tableWrap, t = w.table, n = e.getBoundingClientRect();
			O.value = {
				width: `${e.clientWidth}px`,
				left: `${n.left}px`,
				overflow: "hidden"
			};
			let r = t.querySelector(".table-bulk")?.offsetWidth || 0;
			A.value = {
				width: `${t.offsetWidth}px`,
				transform: `translate3d(${r - e.scrollLeft}px, 0, 0)`
			};
			let i = t.querySelector(".table-item .table-bulk"), a = t.querySelector(".table-item .table-actions");
			if (i) {
				let t = i.getBoundingClientRect();
				M.value = {
					position: "fixed",
					left: `${t.left - n.left + e.scrollLeft - r}px`
				};
			}
			if (a) {
				let t = a.getBoundingClientRect();
				j.value = {
					position: "fixed",
					right: "auto",
					left: `${t.left - n.left + e.scrollLeft - r}px`
				};
			}
		}, V = () => {
			z(), B();
		};
		S({ syncScroll: (e) => {
			B();
		} });
		let H = null;
		return f(async () => {
			L(), window.addEventListener("scroll", V), window.addEventListener("resize", V), await c(), V(), requestAnimationFrame(() => {
				V();
			}), H = new ResizeObserver(() => {
				V();
			}), w.tableWrap && H.observe(w.tableWrap);
		}), d(() => {
			window.removeEventListener("scroll", V), window.removeEventListener("resize", V), H?.disconnect();
		}), (c, d) => (p(), n(e, null, [r("div", {
			ref_key: "header",
			ref: E,
			class: l(["table-header", { fixed: D.value }]),
			style: u(O.value)
		}, [r("div", {
			class: "table-header-inner",
			style: u(A.value)
		}, [
			y.bulk ? (p(), n("div", {
				key: 0,
				class: "table-bulk",
				style: u(M.value)
			}, [o(v, {
				"model-value": y.selected.length === y.items.length && y.items.length > 0,
				onChange: F
			}, null, 8, ["model-value"])], 4)) : t("", !0),
			(p(!0), n(e, null, h(y.columns, (o) => (p(), n("div", s({
				key: o.key,
				class: { "table-row__grow": o.grow },
				style: {
					width: o.width + "px",
					minWidth: o.width + "px",
					maxWidth: o.width + "px",
					sortable: o.sortable
				}
			}, { ref_for: !0 }, o.label ? { title: o.label } : {}), [o.sortable ? (p(), n("div", {
				key: 0,
				class: "table-row__sortable",
				onClick: (e) => R(o.key)
			}, [
				r("div", x, _(o.title), 1),
				w.sort?.key === o.key && w.sort?.type === "desc" ? g(c.$slots, "iconHeaderSortDesc", {}, () => [d[0] ||= i("<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"table-header-icon\" data-v-e6f51bf8><path d=\"M4 6l9 0\" data-v-e6f51bf8></path><path d=\"M4 12l7 0\" data-v-e6f51bf8></path><path d=\"M4 18l7 0\" data-v-e6f51bf8></path><path d=\"M15 15l3 3l3 -3\" data-v-e6f51bf8></path><path d=\"M18 6l0 12\" data-v-e6f51bf8></path></svg>", 1)], !0, 0) : t("", !0),
				w.sort?.key === o.key && w.sort?.type === "asc" ? g(c.$slots, "iconHeaderSortAsc", {}, () => [d[1] ||= i("<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"table-header-icon\" data-v-e6f51bf8><path d=\"M4 6l7 0\" data-v-e6f51bf8></path><path d=\"M4 12l7 0\" data-v-e6f51bf8></path><path d=\"M4 18l9 0\" data-v-e6f51bf8></path><path d=\"M15 9l3 -3l3 3\" data-v-e6f51bf8></path><path d=\"M18 6l0 12\" data-v-e6f51bf8></path></svg>", 1)], !0, 1) : t("", !0)
			], 8, b)) : (p(), n(e, { key: 1 }, [a(_(o.title), 1)], 64))], 16))), 128)),
			y.actions ? (p(), n("div", {
				key: 1,
				class: "table-actions",
				style: u(j.value)
			}, null, 4)) : t("", !0)
		], 4)], 6), r("div", {
			ref_key: "placeholder",
			ref: N,
			class: "table-header-placeholder",
			style: u(k.value)
		}, null, 4)], 64));
	}
}, [["__scopeId", "data-v-e6f51bf8"]]);
export { S as default };
