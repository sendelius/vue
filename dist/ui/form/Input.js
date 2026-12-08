import { computed as e, createCommentVNode as t, createElementBlock as n, createElementVNode as r, normalizeClass as i, openBlock as a, ref as o, renderSlot as s, toDisplayString as c, vModelDynamic as l, withDirectives as u, withModifiers as d } from "vue";
import { t as f } from "../../_plugin-vue_export-helper-Djzt4Yr7.js";
import '../../Input.css';// src/ui/form/Input.vue
var p = [
	"type",
	"placeholder",
	"required",
	"disabled",
	"autocomplete"
], m = {
	key: 0,
	class: "label"
}, h = {
	key: 1,
	class: "error"
}, g = /*#__PURE__*/ f({
	__name: "Input",
	props: {
		modelValue: {
			type: [String, Number],
			default: ""
		},
		type: {
			type: [String, Boolean],
			default: "text"
		},
		label: {
			type: [String, Boolean],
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
		autocompleteOff: {
			type: Boolean,
			default: !1
		},
		hideError: {
			type: Boolean,
			default: !1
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
	setup(f, { expose: g, emit: _ }) {
		let v = f, y = _, b = o(null), x = o(""), S = e(() => [{
			"input-label": v.label,
			"input-error": v.error || x.value
		}]), C = e({
			get: () => v.modelValue,
			set: (e) => {
				y("update:modelValue", e), x.value = "";
			}
		}), w = () => {
			x.value = b.value?.validationMessage ?? "";
		};
		return g({
			focus: () => b.value?.focus(),
			blur: () => b.value?.blur(),
			setCustomValidity: (e) => {
				b.value?.setCustomValidity(e);
			}
		}), (e, o) => (a(), n("div", { class: i(["input", S.value]) }, [
			s(e.$slots, "before", {}, void 0, !0),
			u(r("input", {
				ref_key: "input",
				ref: b,
				type: f.type,
				"onUpdate:modelValue": o[0] ||= (e) => C.value = e,
				placeholder: f.placeholder,
				required: f.required,
				disabled: f.disabled,
				onInvalid: d(w, ["prevent"]),
				onInput: w,
				onFocus: o[1] ||= (e) => y("focus", e),
				onBlur: o[2] ||= (e) => y("blur", e),
				autocomplete: f.autocompleteOff ? "off" : null
			}, null, 40, p), [[l, C.value]]),
			f.label ? (a(), n("div", m, c(f.label), 1)) : t("", !0),
			!f.hideError && (f.error || x.value) ? (a(), n("div", h, c(f.error || x.value), 1)) : t("", !0),
			s(e.$slots, "after", {}, void 0, !0)
		], 2));
	}
}, [["__scopeId", "data-v-57dd1d2c"]]);
export { g as default };
