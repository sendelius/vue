declare const component: import('vue').DefineComponent<import('vue').ExtractPropTypes<{
    columns: {
        type: ArrayConstructor;
        required: true;
    };
    filters: {
        type: ObjectConstructor;
        default: () => {};
    };
    isBulk: {
        type: BooleanConstructor;
        default: boolean;
    };
    isActions: {
        type: BooleanConstructor;
        default: boolean;
    };
}>, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    search: (...args: any[]) => void;
    "update:filters": (...args: any[]) => void;
}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<{
    columns: {
        type: ArrayConstructor;
        required: true;
    };
    filters: {
        type: ObjectConstructor;
        default: () => {};
    };
    isBulk: {
        type: BooleanConstructor;
        default: boolean;
    };
    isActions: {
        type: BooleanConstructor;
        default: boolean;
    };
}>> & Readonly<{
    onSearch?: (...args: any[]) => any;
    "onUpdate:filters"?: (...args: any[]) => any;
}>, {
    filters: Record<string, any>;
    isBulk: boolean;
    isActions: boolean;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;

export default component;
