declare const component: import('vue').DefineComponent<import('vue').ExtractPropTypes<{
    filters: {
        type: ObjectConstructor;
        default: () => {};
    };
    quickFilters: {
        type: ArrayConstructor;
        default: () => any[];
    };
    defaultQuickFilter: {
        type: (StringConstructor | BooleanConstructor)[];
        default: boolean;
    };
    columns: {
        type: ArrayConstructor;
        required: true;
    };
}>, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    "update:quickFilters": (...args: any[]) => void;
    "update:defaultQuickFilter": (...args: any[]) => void;
    "update:columns": (...args: any[]) => void;
    "apply-filter": (...args: any[]) => void;
    "reset-filter": (...args: any[]) => void;
    "reset-quick-filter": (...args: any[]) => void;
    "reset-settings": (...args: any[]) => void;
}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<{
    filters: {
        type: ObjectConstructor;
        default: () => {};
    };
    quickFilters: {
        type: ArrayConstructor;
        default: () => any[];
    };
    defaultQuickFilter: {
        type: (StringConstructor | BooleanConstructor)[];
        default: boolean;
    };
    columns: {
        type: ArrayConstructor;
        required: true;
    };
}>> & Readonly<{
    "onUpdate:quickFilters"?: (...args: any[]) => any;
    "onUpdate:defaultQuickFilter"?: (...args: any[]) => any;
    "onUpdate:columns"?: (...args: any[]) => any;
    "onApply-filter"?: (...args: any[]) => any;
    "onReset-filter"?: (...args: any[]) => any;
    "onReset-quick-filter"?: (...args: any[]) => any;
    "onReset-settings"?: (...args: any[]) => any;
}>, {
    filters: Record<string, any>;
    quickFilters: unknown[];
    defaultQuickFilter: string | boolean;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;

export default component;
