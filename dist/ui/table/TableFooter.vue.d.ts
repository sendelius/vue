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
    pagination: {
        type: ObjectConstructor;
        default: {};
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
    bulk: {
        type: ArrayConstructor;
        default: any[];
    };
    isBulk: {
        type: BooleanConstructor;
        default: boolean;
    };
}>, {
    syncScroll: (scrollLeft: any) => void;
}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    "update:scroll-left": (...args: any[]) => void;
    "update:selected": (...args: any[]) => void;
}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<{
    pagination: {
        type: ObjectConstructor;
        default: {};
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
    bulk: {
        type: ArrayConstructor;
        default: any[];
    };
    isBulk: {
        type: BooleanConstructor;
        default: boolean;
    };
}>> & Readonly<{
    "onUpdate:scroll-left"?: (...args: any[]) => any;
    "onUpdate:selected"?: (...args: any[]) => any;
}>, {
    isBulk: boolean;
    pagination: Record<string, any>;
    bulk: unknown[];
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;

export default component;
