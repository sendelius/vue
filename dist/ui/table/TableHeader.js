import { Fragment as e, createCommentVNode as t, createElementBlock as n, createElementVNode as r, createStaticVNode as i, createTextVNode as a, createVNode as o, mergeProps as s, nextTick as c, normalizeClass as l, normalizeStyle as u, onBeforeUnmount as d, onMounted as f, openBlock as p, ref as m, renderList as h, renderSlot as g, toDisplayString as _ } from "vue";
import v from "../form/Checkbox.js";
import { t as y } from "../../_plugin-vue_export-helper-Djzt4Yr7.js";
import '../../TableHeader.css';// src/ui/table/TableHeader.vue
var b = ["onClick"], x = { class: "table-row__sortable-title" }, S = "table-sort", C = /*#__PURE__*/ y({
	__name: "TableHeader",
	props: {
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
	setup(y, { expose: C, emit: w }) {
		let T = y, E = w, D = m(null), O = m(!1), k = m({}), A = m({}), j = m({}), M = m({}), N = m({}), P = (e) => {
			e.target && E("update:selected", e.target.checked ? T.items.map((e) => e.id) : []);
		}, F = (e) => T.columns.find((t) => t.key === e && t.sortable), I = () => {
			try {
				let e = localStorage.getItem(S);
				if (!e) return;
				let t = JSON.parse(e);
				if (!t?.key || !["asc", "desc"].includes(t.type) || !F(t.key)) return;
				E("update:sort", t);
			} catch {}
		}, L = (e) => {
			if (!F(e)) return;
			let t = {
				key: e,
				type: T.sort?.key === e && T.sort?.type === "asc" ? "desc" : "asc"
			};
			localStorage.setItem(S, JSON.stringify(t)), E("update:sort", t);
		}, R = () => {
			if (!D.value || !T.tableWrap) return;
			let e = T.tableWrap.getBoundingClientRect(), t = D.value.offsetHeight;
			e.top <= 0 ? O.value || (O.value = !0, A.value = {
				height: `${t}px`,
				display: "block"
			}) : (O.value = !1, k.value = {}, A.value = { display: "none" }, j.value = { transform: "none" }, M.value = {}, N.value = {});
		}, z = () => {
			if (!T.tableWrap || !T.table || !O.value) return;
			let e = T.tableWrap, t = T.table, n = e.getBoundingClientRect();
			k.value = {
				width: `${e.clientWidth}px`,
				left: `${n.left}px`,
				overflow: "hidden"
			};
			let r = t.querySelector(".table-bulk")?.offsetWidth || 0;
			j.value = {
				width: `${t.offsetWidth}px`,
				transform: `translate3d(${r - e.scrollLeft}px, 0, 0)`
			};
			let i = t.querySelector(".table-item .table-bulk"), a = t.querySelector(".table-item .table-actions");
			if (i) {
				let t = i.getBoundingClientRect();
				N.value = {
					position: "fixed",
					left: `${t.left - n.left + e.scrollLeft - r}px`
				};
			}
			if (a) {
				let t = a.getBoundingClientRect();
				M.value = {
					position: "fixed",
					right: "auto",
					left: `${t.left - n.left + e.scrollLeft - r}px`
				};
			}
		}, B = () => {
			R(), z();
		};
		C({ syncScroll: (e) => {
			z();
		} });
		let V = null;
		return f(async () => {
			I(), window.addEventListener("scroll", B), window.addEventListener("resize", B), await c(), B(), requestAnimationFrame(() => {
				B();
			}), V = new ResizeObserver(() => {
				B();
			}), T.tableWrap && V.observe(T.tableWrap);
		}), d(() => {
			window.removeEventListener("scroll", B), window.removeEventListener("resize", B), V?.disconnect();
		}), (c, d) => (p(), n(e, null, [r("div", {
			ref_key: "header",
			ref: D,
			class: l(["table-header", { fixed: O.value }]),
			style: u(k.value)
		}, [r("div", {
			class: "table-header-inner",
			style: u(j.value)
		}, [
			y.bulk ? (p(), n("div", {
				key: 0,
				class: "table-bulk",
				style: u(N.value)
			}, [o(v, {
				"model-value": y.selected.length === y.items.length && y.items.length > 0,
				onChange: P
			}, null, 8, ["model-value"])], 4)) : t("", !0),
			(p(!0), n(e, null, h(y.columns, (e) => (p(), n("div", s({
				key: e.key,
				class: { "table-row__grow": e.grow },
				style: {
					width: e.width + "px",
					minWidth: e.width + "px",
					maxWidth: e.width + "px",
					sortable: e.sortable
				}
			}, { ref_for: !0 }, e.label ? { title: e.label } : {}), [e.sortable ? (p(), n("div", {
				key: 0,
				class: "table-row__sortable",
				onClick: (t) => L(e.key)
			}, [
				r("div", x, _(e.title), 1),
				T.sort?.key === e.key && T.sort?.type === "desc" ? g(c.$slots, "iconHeaderSortDesc", {}, () => [d[0] ||= i("<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"table-header-icon\" data-v-58bd4b93><path d=\"M4 6l9 0\" data-v-58bd4b93></path><path d=\"M4 12l7 0\" data-v-58bd4b93></path><path d=\"M4 18l7 0\" data-v-58bd4b93></path><path d=\"M15 15l3 3l3 -3\" data-v-58bd4b93></path><path d=\"M18 6l0 12\" data-v-58bd4b93></path></svg>", 1)], !0, 0) : t("", !0),
				T.sort?.key === e.key && T.sort?.type === "asc" ? g(c.$slots, "iconHeaderSortAsc", {}, () => [d[1] ||= i("<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"table-header-icon\" data-v-58bd4b93><path d=\"M4 6l7 0\" data-v-58bd4b93></path><path d=\"M4 12l7 0\" data-v-58bd4b93></path><path d=\"M4 18l9 0\" data-v-58bd4b93></path><path d=\"M15 9l3 -3l3 3\" data-v-58bd4b93></path><path d=\"M18 6l0 12\" data-v-58bd4b93></path></svg>", 1)], !0, 1) : t("", !0)
			], 8, b)) : t("", !0), r("template", null, [a(_(e.title), 1)])], 16))), 128)),
			y.actions ? (p(), n("div", {
				key: 1,
				class: "table-actions",
				style: u(M.value)
			}, null, 4)) : t("", !0)
		], 4)], 6), r("div", {
			class: "table-header-placeholder",
			style: u(A.value)
		}, null, 4)], 64));
	}
}, [["__scopeId", "data-v-58bd4b93"]]);
export { C as default };
