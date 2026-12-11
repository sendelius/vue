import { Fragment as e, createCommentVNode as t, createElementBlock as n, createTextVNode as r, createVNode as i, normalizeClass as a, normalizeStyle as o, onBeforeUnmount as s, onMounted as c, openBlock as l, ref as u, renderList as d, renderSlot as f, toDisplayString as p } from "vue";
import m from "../form/Checkbox.js";
import { t as h } from "../../_plugin-vue_export-helper-Djzt4Yr7.js";
import '../../TableItems.css';// src/ui/table/TableItems.vue
var g = { class: "table-items" }, _ = ["onMousedown", "onMouseenter"], v = {
	key: 1,
	class: "table-actions"
}, y = /*#__PURE__*/ h({
	__name: "TableItems",
	props: {
		columns: {
			type: Array,
			required: !0
		},
		items: {
			type: Array,
			required: !0
		},
		selected: {
			type: Array,
			required: !0
		},
		isBulk: {
			type: Boolean,
			default: !1
		},
		isActions: {
			type: Boolean,
			default: !1
		}
	},
	emits: ["update:selected"],
	setup(h, { emit: y }) {
		let b = h, x = y, S = u(!1), C = u(!1), w = u(!1), T = u(null), E = (e, t) => typeof e.format == "function" ? e.format(t[e.key], t) : t[e.key], D = (e) => {
			S.value = !0, w.value = !1, T.value = e, C.value = !b.selected.includes(e.id);
		}, O = (e) => {
			if (!S.value) return;
			w.value = !0;
			let t = new Set(b.selected);
			T.value && (C.value ? t.add(T.value.id) : t.delete(T.value.id)), C.value ? t.add(e.id) : t.delete(e.id), x("update:selected", [...t]), T.value = null;
		}, k = () => {
			S.value = !1, T.value = null;
		}, A = (e) => {
			S.value && O(e);
		}, j = (e) => {
			w.value && (e.preventDefault(), e.stopPropagation());
		};
		return c(() => {
			window.addEventListener("mouseup", k);
		}), s(() => {
			window.removeEventListener("mouseup", k);
		}), (s, c) => (l(), n("div", g, [(l(!0), n(e, null, d(h.items, (u, g) => (l(), n("div", {
			key: g,
			class: a(["table-item", { "table-item__selected": h.selected.includes(u.id) }])
		}, [
			h.isBulk ? (l(), n("div", {
				key: 0,
				class: "table-bulk",
				onMousedown: (e) => D(u),
				onMouseenter: (e) => A(u),
				onClick: j
			}, [i(m, {
				"model-value": h.selected,
				value: u.id,
				"onUpdate:modelValue": c[0] ||= (e) => x("update:selected", e)
			}, null, 8, ["model-value", "value"])], 40, _)) : t("", !0),
			(l(!0), n(e, null, d(h.columns, (e) => (l(), n("div", {
				key: e.key,
				class: a({ "table-row__grow": e.grow }),
				style: o({
					width: e.width + "px",
					minWidth: e.width + "px",
					maxWidth: e.width + "px"
				})
			}, [f(s.$slots, `cell-${e.key}`, {
				item: u,
				value: u[e.key]
			}, () => [r(p(E(e, u)), 1)], !0)], 6))), 128)),
			h.isActions ? (l(), n("div", v, [f(s.$slots, "actions", { item: u }, void 0, !0)])) : t("", !0)
		], 2))), 128))]));
	}
}, [["__scopeId", "data-v-cfa3bdd3"]]);
export { y as default };
