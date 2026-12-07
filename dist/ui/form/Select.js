import { Fragment as e, computed as t, createCommentVNode as n, createElementBlock as r, createElementVNode as i, normalizeClass as a, openBlock as o, ref as s, renderList as c, renderSlot as l, toDisplayString as u, vModelSelect as d, withDirectives as f, withModifiers as p } from "vue";
import { t as m } from "../../_plugin-vue_export-helper-Djzt4Yr7.js";
import '../../Select.css';// src/ui/form/Select.vue
var h = ["required", "disabled"], g = ["value", "disabled"], _ = {
	key: 0,
	class: "label"
}, v = {
	key: 1,
	class: "error"
}, y = /*#__PURE__*/ m({
	__name: "Select",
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
		options: {
			type: Array,
			default: () => []
		}
	},
	emits: ["update:modelValue"],
	setup(m, { expose: y, emit: b }) {
		let x = m, S = b, C = s(null), w = s(""), T = t(() => [{
			"select-label": x.label,
			"select-error": x.error || w.value,
			"select-disabled": x.disabled
		}]), E = () => {
			w.value = C.value?.validationMessage ?? "";
		}, D = t({
			get: () => x.modelValue,
			set: (e) => {
				S("update:modelValue", e), w.value = "";
			}
		});
		return y({
			focus: () => C.value?.focus(),
			blur: () => C.value?.blur()
		}), (t, s) => (o(), r("div", { class: a(["select", T.value]) }, [
			l(t.$slots, "before", {}, void 0, !0),
			f(i("select", {
				ref_key: "select",
				ref: C,
				"onUpdate:modelValue": s[0] ||= (e) => D.value = e,
				required: m.required,
				disabled: m.disabled,
				onInvalid: p(E, ["prevent"]),
				onInput: E
			}, [(o(!0), r(e, null, c(m.options, (e) => (o(), r("option", {
				key: e.value,
				value: e.value,
				disabled: e.disabled
			}, u(e.title), 9, g))), 128)), l(t.$slots, "options", {}, void 0, !0)], 40, h), [[d, D.value]]),
			m.label ? (o(), r("div", _, u(m.label), 1)) : n("", !0),
			m.error || w.value ? (o(), r("div", v, u(m.error || w.value), 1)) : n("", !0),
			l(t.$slots, "after", {}, void 0, !0)
		], 2));
	}
}, [["__scopeId", "data-v-d8313a42"]]);
export { y as default };
