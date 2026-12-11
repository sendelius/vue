declare const component: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare function __VLS_template(): {
    __VLS_Slots: {
        trigger?: (props: {
            isOpen: boolean;
        }) => any;
    } & {
        default?: (props: {
            close: () => void;
        }) => any;
    };
};
declare const __VLS_base: import('vue').DefineComponent<import('vue').ExtractPropTypes<{
    position: {
        type: StringConstructor;
        default: string;
        validator: (value: unknown) => boolean;
    };
    offset: {
        type: NumberConstructor;
        default: number;
    };
    maxHeight: {
        type: NumberConstructor;
        default: number;
    };
    matchWidth: {
        type: BooleanConstructor;
        default: boolean;
    };
    disabled: {
        type: BooleanConstructor;
        default: boolean;
    };
    manual: {
        type: BooleanConstructor;
        default: boolean;
    };
}>, {
    open: () => void;
    close: () => void;
    updatePosition: typeof updatePosition;
}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {
    open: (...args: any[]) => void;
    close: (...args: any[]) => void;
}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<{
    position: {
        type: StringConstructor;
        default: string;
        validator: (value: unknown) => boolean;
    };
    offset: {
        type: NumberConstructor;
        default: number;
    };
    maxHeight: {
        type: NumberConstructor;
        default: number;
    };
    matchWidth: {
        type: BooleanConstructor;
        default: boolean;
    };
    disabled: {
        type: BooleanConstructor;
        default: boolean;
    };
    manual: {
        type: BooleanConstructor;
        default: boolean;
    };
}>> & Readonly<{
    onOpen?: (...args: any[]) => any;
    onClose?: (...args: any[]) => any;
}>, {
    disabled: boolean;
    position: string;
    offset: number;
    maxHeight: number;
    matchWidth: boolean;
    manual: boolean;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, true, {}, any>;
declare function updatePosition(): Promise<void>;

export default component;
