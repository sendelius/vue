import e from "../form/Checkbox.js";
import { t } from "../../_plugin-vue_export-helper-Djzt4Yr7.js";
import { Fragment as n, createCommentVNode as r, createElementBlock as i, createTextVNode as a, createVNode as o, normalizeClass as s, normalizeStyle as c, onBeforeUnmount as l, onMounted as u, openBlock as d, ref as f, renderList as p, renderSlot as m, toDisplayString as h } from "vue";
import '../../TableItems.css';// src/ui/table/TableItems.vue
var g = { class: "table-items" }, _ = ["onMousedown", "onMouseenter"], v = {
	key: 1,
	class: "table-actions"
}, y = /*#__PURE__*/ t({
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
		}
	},
	emits: ["update:selected"],
	setup(t, { emit: y }) {
		let b = t, x = y, S = f(!1), C = f(!1), w = f(!1), T = f(null), E = (e, t) => typeof e.format == "function" ? e.format(t[e.key], t) : t[e.key], D = (e) => {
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
		return u(() => {
			window.addEventListener("mouseup", k);
		}), l(() => {
			window.removeEventListener("mouseup", k);
		}), (l, u) => (d(), i("div", g, [(d(!0), i(n, null, p(t.items, (f, g) => (d(), i("div", {
			key: g,
			class: s(["table-item", { "table-item__selected": t.selected.includes(f.id) }])
		}, [
			t.bulk ? (d(), i("div", {
				key: 0,
				class: "table-bulk",
				onMousedown: (e) => D(f),
				onMouseenter: (e) => A(f),
				onClick: j
			}, [o(e, {
				"model-value": t.selected,
				value: f.id,
				"onUpdate:modelValue": u[0] ||= (e) => x("update:selected", e)
			}, null, 8, ["model-value", "value"])], 40, _)) : r("", !0),
			(d(!0), i(n, null, p(t.columns, (e) => (d(), i("div", {
				key: e.key,
				class: s({ "table-row__grow": e.grow }),
				style: c({
					width: e.width + "px",
					minWidth: e.width + "px",
					maxWidth: e.width + "px"
				})
			}, [m(l.$slots, `cell-${e.key}`, {
				item: f,
				value: f[e.key]
			}, () => [a(h(E(e, f)), 1)], !0)], 6))), 128)),
			t.actions ? (d(), i("div", v, [m(l.$slots, "actions", { item: f }, void 0, !0)])) : r("", !0)
		], 2))), 128))]));
	}
}, [["__scopeId", "data-v-e95c6e48"]]);
export { y as default };
