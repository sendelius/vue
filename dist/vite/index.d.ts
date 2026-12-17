export function sendelius(options?: {}): {
    name: string;
    config(config: any): {
        resolve: {
            alias: {
                '@sendelius/vue/style': any;
            };
        };
    };
    transformIndexHtml: {
        order: string;
        handler(html: any): any;
    };
};
