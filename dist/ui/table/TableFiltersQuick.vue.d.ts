declare const component: import('vue').DefineComponent<import('vue').ExtractPropTypes<{
    tableId: {
        type: StringConstructor;
        required: true;
    };
    filters: {
        type: ObjectConstructor;
        default: () => {};
    };
    filtersConfig: {
        type: ArrayConstructor;
        default: () => any[];
    };
}>, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    "update:filters": (...args: any[]) => void;
}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<{
    tableId: {
        type: StringConstructor;
        required: true;
    };
    filters: {
        type: ObjectConstructor;
        default: () => {};
    };
    filtersConfig: {
        type: ArrayConstructor;
        default: () => any[];
    };
}>> & Readonly<{
    "onUpdate:filters"?: (...args: any[]) => any;
}>, {
    filters: Record<string, any>;
    filtersConfig: unknown[];
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;

export default component;
