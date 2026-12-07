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
        iconPaginationPrev?: (props: {}) => any;
    } & {
        iconPaginationNext?: (props: {}) => any;
    } & {
        iconFooterActions?: (props: {}) => any;
    };
};
declare const __VLS_base: import('vue').DefineComponent<import('vue').ExtractPropTypes<{
    tableId: {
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
    bulk: {
        type: BooleanConstructor;
        default: boolean;
    };
    actions: {
        type: BooleanConstructor;
        default: boolean;
    };
    bulkActions: {
        type: ArrayConstructor;
        default: () => any[];
    };
    sort: {
        type: ObjectConstructor;
        default: {};
    };
    textEmpty: {
        type: StringConstructor;
        default: string;
    };
    navigate: {
        type: FunctionConstructor;
        default: any;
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
    filtersConfig: {
        type: ArrayConstructor;
        default: () => any[];
    };
}>, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    "update:filters": (...args: any[]) => void;
    "update:sort": (...args: any[]) => void;
}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<{
    tableId: {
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
    bulk: {
        type: BooleanConstructor;
        default: boolean;
    };
    actions: {
        type: BooleanConstructor;
        default: boolean;
    };
    bulkActions: {
        type: ArrayConstructor;
        default: () => any[];
    };
    sort: {
        type: ObjectConstructor;
        default: {};
    };
    textEmpty: {
        type: StringConstructor;
        default: string;
    };
    navigate: {
        type: FunctionConstructor;
        default: any;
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
    filtersConfig: {
        type: ArrayConstructor;
        default: () => any[];
    };
}>> & Readonly<{
    "onUpdate:filters"?: (...args: any[]) => any;
    "onUpdate:sort"?: (...args: any[]) => any;
}>, {
    actions: boolean;
    sort: Record<string, any>;
    filters: Record<string, any>;
    bulk: boolean;
    filtersConfig: unknown[];
    pagination: Record<string, any>;
    navigate: Function;
    bulkActions: unknown[];
    allCount: number;
    textEmpty: string;
    bulkWidth: string | number;
    actionsWidth: string | number;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;

export default component;
