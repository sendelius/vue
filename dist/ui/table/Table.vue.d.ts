declare const component: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare function __VLS_template(): {
    __VLS_Slots: {
        [x: `cell-${any}`]: (props: {
            item: any;
            value: any;
        }) => any;
    } & {
        iconHeaderSortDesc?: (props: {}) => any;
    } & {
        iconHeaderSortAsc?: (props: {}) => any;
    } & {
        actions?: (props: {
            item: any;
        }) => any;
    } & {
        notFound?: (props: {}) => any;
    } & {
        iconPaginationPrev?: (props: {}) => any;
    } & {
        iconPaginationNext?: (props: {}) => any;
    } & {
        iconFooterActions?: (props: {}) => any;
    } & {
        empty?: (props: {}) => any;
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
    allCount: {
        type: NumberConstructor;
        default: number;
    };
    pagination: {
        type: ObjectConstructor;
        default: {};
    };
    sort: {
        type: ObjectConstructor;
        default: {};
    };
    bulk: {
        type: ArrayConstructor;
        default: () => any[];
    };
    bulkWidth: {
        type: (StringConstructor | NumberConstructor)[];
        default: number;
    };
    actionsWidth: {
        type: (StringConstructor | NumberConstructor)[];
        default: number;
    };
    filters: {
        type: ObjectConstructor;
        default: () => {};
    };
}>, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    search: (...args: any[]) => void;
    "update:filters": (...args: any[]) => void;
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
    allCount: {
        type: NumberConstructor;
        default: number;
    };
    pagination: {
        type: ObjectConstructor;
        default: {};
    };
    sort: {
        type: ObjectConstructor;
        default: {};
    };
    bulk: {
        type: ArrayConstructor;
        default: () => any[];
    };
    bulkWidth: {
        type: (StringConstructor | NumberConstructor)[];
        default: number;
    };
    actionsWidth: {
        type: (StringConstructor | NumberConstructor)[];
        default: number;
    };
    filters: {
        type: ObjectConstructor;
        default: () => {};
    };
}>> & Readonly<{
    onSearch?: (...args: any[]) => any;
    "onUpdate:filters"?: (...args: any[]) => any;
    "onUpdate:sort"?: (...args: any[]) => any;
}>, {
    sort: Record<string, any>;
    filters: Record<string, any>;
    pagination: Record<string, any>;
    bulk: unknown[];
    allCount: number;
    bulkWidth: string | number;
    actionsWidth: string | number;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;

export default component;
