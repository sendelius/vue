export function sendelius(options?: {}): {
    name: string;
    transformIndexHtml: {
        order: string;
        handler(html: any): any;
    };
};
