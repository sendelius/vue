declare const component: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare function __VLS_template(): {
    __VLS_Slots: {
        iconHeaderSortDesc?: (props: {}) => any;
    } & {
        iconHeaderSortAsc?: (props: {}) => any;
    };
};
declare const __VLS_base: import('vue').DefineComponent<import('vue').ExtractPropTypes<{
    id: {
        type: StringConstructor;
        required: true;
    };
    columns: {
        type: ArrayConstructor;
        required: true;
    };
    items: {
        type: ArrayConstructor;
        required: true;
    };
    selected: {
        type: ArrayConstructor;
        required: true;
    };
    tableWrap: {
        type: ObjectConstructor;
        required: true;
    };
    table: {
        type: ObjectConstructor;
        required: true;
    };
    sort: {
        type: ObjectConstructor;
        default: {};
    };
    isBulk: {
        type: BooleanConstructor;
        default: boolean;
    };
    settingsColumns: {
        type: ArrayConstructor;
        default: () => any[];
    };
    filters: {
        type: ObjectConstructor;
        default: () => {};
    };
    quickFilters: {
        type: ArrayConstructor;
        default: () => any[];
    };
    defaultQuickFilter: {
        type: StringConstructor[];
        default: any;
    };
}>, {
    position: () => void;
}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    "update:selected": (...args: any[]) => void;
    "update:quickFilters": (...args: any[]) => void;
    "update:defaultQuickFilter": (...args: any[]) => void;
    "update:columns": (...args: any[]) => void;
    "apply-filter": (...args: any[]) => void;
    "reset-filter": (...args: any[]) => void;
    "reset-quick-filter": (...args: any[]) => void;
    "reset-settings": (...args: any[]) => void;
    "update:sort": (...args: any[]) => void;
}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<{
    id: {
        type: StringConstructor;
        required: true;
    };
    columns: {
        type: ArrayConstructor;
        required: true;
    };
    items: {
        type: ArrayConstructor;
        required: true;
    };
    selected: {
        type: ArrayConstructor;
        required: true;
    };
    tableWrap: {
        type: ObjectConstructor;
        required: true;
    };
    table: {
        type: ObjectConstructor;
        required: true;
    };
    sort: {
        type: ObjectConstructor;
        default: {};
    };
    isBulk: {
        type: BooleanConstructor;
        default: boolean;
    };
    settingsColumns: {
        type: ArrayConstructor;
        default: () => any[];
    };
    filters: {
        type: ObjectConstructor;
        default: () => {};
    };
    quickFilters: {
        type: ArrayConstructor;
        default: () => any[];
    };
    defaultQuickFilter: {
        type: StringConstructor[];
        default: any;
    };
}>> & Readonly<{
    "onUpdate:selected"?: (...args: any[]) => any;
    "onUpdate:quickFilters"?: (...args: any[]) => any;
    "onUpdate:defaultQuickFilter"?: (...args: any[]) => any;
    "onUpdate:columns"?: (...args: any[]) => any;
    "onApply-filter"?: (...args: any[]) => any;
    "onReset-filter"?: (...args: any[]) => any;
    "onReset-quick-filter"?: (...args: any[]) => any;
    "onReset-settings"?: (...args: any[]) => any;
    "onUpdate:sort"?: (...args: any[]) => any;
}>, {
    sort: Record<string, any>;
    filters: Record<string, any>;
    isBulk: boolean;
    quickFilters: unknown[];
    defaultQuickFilter: string;
    settingsColumns: unknown[];
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;

export default component;
