import { computed as e, createCommentVNode as t, createElementBlock as n, createElementVNode as r, normalizeClass as i, openBlock as a, ref as o, renderSlot as s, toDisplayString as c, vModelText as l, withDirectives as u, withModifiers as d } from "vue";
import { t as f } from "../../_plugin-vue_export-helper-Djzt4Yr7.js";
import '../../Textarea.css';// src/ui/form/Textarea.vue
var p = [
	"type",
	"placeholder",
	"required",
	"disabled",
	"rows",
	"autocomplete"
], m = {
	key: 0,
	class: "label"
}, h = {
	key: 1,
	class: "error"
}, g = /*#__PURE__*/ f({
	__name: "Textarea",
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
		},
		rows: {
			type: Number,
			default: 4
		},
		resize: {
			type: String,
			default: "vertical"
		}
	},
	emits: [
		"update:modelValue",
		"focus",
		"blur"
	],
	setup(f, { expose: g, emit: _ }) {
		let v = f, y = _, b = o(null), x = o(""), S = e(() => [{
			"textarea-label": v.label,
			"textarea-error": v.error || x.value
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
		}), (e, o) => (a(), n("div", { class: i(["textarea", S.value]) }, [
			s(e.$slots, "before", {}, void 0, !0),
			u(r("textarea", {
				ref_key: "textarea",
				ref: b,
				type: f.type,
				"onUpdate:modelValue": o[0] ||= (e) => C.value = e,
				placeholder: f.placeholder,
				required: f.required,
				disabled: f.disabled,
				rows: f.rows,
				onInvalid: d(w, ["prevent"]),
				onInput: w,
				onFocus: o[1] ||= (e) => y("focus", e),
				onBlur: o[2] ||= (e) => y("blur", e),
				class: i(`resize__${f.resize}`),
				autocomplete: f.autocompleteOff ? "off" : null
			}, null, 42, p), [[l, C.value]]),
			f.label ? (a(), n("div", m, c(f.label), 1)) : t("", !0),
			!f.hideError && (f.error || x.value) ? (a(), n("div", h, c(f.error || x.value), 1)) : t("", !0),
			s(e.$slots, "after", {}, void 0, !0)
		], 2));
	}
}, [["__scopeId", "data-v-4a4ae5ad"]]);
export { g as default };
