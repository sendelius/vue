export function sendelius(options?: {}): {
    name: string;
    config(config: any): {
        resolve: {
            alias: {};
        };
    };
    transformIndexHtml: {
        order: string;
        handler(html: any): any;
    };
};
