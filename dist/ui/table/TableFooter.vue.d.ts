declare const component: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare function __VLS_template(): {
    __VLS_Slots: {
        iconFooterActions?: (props: {}) => any;
    } & {
        iconPaginationPrev?: (props: {}) => any;
    } & {
        iconPaginationNext?: (props: {}) => any;
    };
};
declare const __VLS_base: import('vue').DefineComponent<import('vue').ExtractPropTypes<{
    columns: {
        type: ArrayConstructor;
        required: true;
    };
    items: {
        type: ArrayConstructor;
        required: true;
    };
    pagination: {
        type: ObjectConstructor;
        default: {};
    };
    bulk: {
        type: BooleanConstructor;
        default: boolean;
    };
    actions: {
        type: BooleanConstructor;
        default: boolean;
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
    navigate: {
        type: FunctionConstructor;
        default: any;
    };
    bulkActions: {
        type: ArrayConstructor;
        default: any[];
    };
}>, {
    syncScroll: (scrollLeft: any) => void;
}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    "update:scroll-left": (...args: any[]) => void;
    "update:selected": (...args: any[]) => void;
}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<{
    columns: {
        type: ArrayConstructor;
        required: true;
    };
    items: {
        type: ArrayConstructor;
        required: true;
    };
    pagination: {
        type: ObjectConstructor;
        default: {};
    };
    bulk: {
        type: BooleanConstructor;
        default: boolean;
    };
    actions: {
        type: BooleanConstructor;
        default: boolean;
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
    navigate: {
        type: FunctionConstructor;
        default: any;
    };
    bulkActions: {
        type: ArrayConstructor;
        default: any[];
    };
}>> & Readonly<{
    "onUpdate:scroll-left"?: (...args: any[]) => any;
    "onUpdate:selected"?: (...args: any[]) => any;
}>, {
    actions: boolean;
    bulk: boolean;
    pagination: Record<string, any>;
    navigate: Function;
    bulkActions: unknown[];
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;

export default component;
