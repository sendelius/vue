import { computed as e, createCommentVNode as t, createElementBlock as n, createElementVNode as r, normalizeClass as i, openBlock as a, ref as o, renderSlot as s, toDisplayString as c, unref as l, useSlots as u, vModelCheckbox as d, withDirectives as f, withModifiers as p } from "vue";
import { t as m } from "../../_plugin-vue_export-helper-Djzt4Yr7.js";
import '../../Checkbox.css';// src/ui/form/Checkbox.vue
var h = [
	"value",
	"required",
	"disabled"
], g = { key: 0 }, _ = { key: 1 }, v = {
	key: 0,
	class: "error"
}, y = /*#__PURE__*/ m({
	__name: "Checkbox",
	props: {
		modelValue: {
			type: [String, Boolean],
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
		value: {
			type: String,
			default: ""
		},
		error: {
			type: String,
			default: ""
		}
	},
	emits: ["update:modelValue"],
	setup(m, { emit: y }) {
		let b = u(), x = m, S = y, C = o(null), w = `checkbox-${Math.random().toString(16).slice(2)}`, T = o(""), E = e(() => [{ "checkbox-error": x.error || T.value }]), D = e({
			get: () => x.modelValue,
			set: (e) => {
				S("update:modelValue", e), T.value = "";
			}
		}), O = () => {
			T.value = C.value?.validationMessage ?? "";
		};
		return (e, o) => (a(), n("div", { class: i(["checkbox", E.value]) }, [
			s(e.$slots, "before", {}, void 0, !0),
			f(r("input", {
				ref_key: "input",
				ref: C,
				id: w,
				type: "checkbox",
				"onUpdate:modelValue": o[0] ||= (e) => D.value = e,
				value: m.value,
				required: m.required,
				disabled: m.disabled,
				onInvalid: p(O, ["prevent"]),
				onInput: O
			}, null, 40, h), [[d, D.value]]),
			r("label", { for: w }, [m.label ? (a(), n("span", g, c(m.label), 1)) : l(b).label ? (a(), n("span", _, [s(e.$slots, "label", {}, void 0, !0)])) : t("", !0)]),
			m.error || T.value ? (a(), n("div", v, c(m.error || T.value), 1)) : t("", !0),
			s(e.$slots, "after", {}, void 0, !0)
		], 2));
	}
}, [["__scopeId", "data-v-cad6e425"]]);
export { y as default };
