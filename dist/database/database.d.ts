export function applyFilters(items: any, filters: any, config: any): any;
export function applySort(items: any, config: any): any;
export function pagination(items: any, page: any, perPage: any, allCount: any): {
    items: any;
    allCount: any;
    pagination: {
        total: any;
        per_page: any;
        page: number;
        last: number;
        prev: number;
        next: number;
    };
};
