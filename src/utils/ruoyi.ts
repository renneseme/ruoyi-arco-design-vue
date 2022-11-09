// 添加日期范围
export default function addDateRange(
    params: any,
    dateRange: Array<string>,
    propName: any = undefined
) {
    const search = params;
    search.params =
        typeof search.params === 'object' &&
        search.params !== null &&
        !Array.isArray(search.params)
            ? search.params
            : {};
    dateRange = Array.isArray(dateRange) ? dateRange : [];
    if (typeof propName === 'undefined') {
        // eslint-disable-next-line prefer-destructuring
        search.params[`begin${'Time'}`] = dateRange[0];
        // eslint-disable-next-line prefer-destructuring
        search.params[`end${'Time'}`] = dateRange[1];
    } else {
        // eslint-disable-next-line prefer-destructuring
        search.params[`begin${propName}`] = dateRange[0];
        // eslint-disable-next-line prefer-destructuring
        search.params[`end${propName}`] = dateRange[1];
    }
    return search;
}

// 转换字符串，undefined,null等转化为""
export function parseStrEmpty(str: any) {
    if (!str || str === "undefined" || str === "null") {
        return "";
    }
    return str;
}

