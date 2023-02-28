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

/**
 * 参数处理
 * @param {*} params  参数
 */
export function tansParams(params: any) {
    let result = ''
    Object.keys(params).forEach((propName) => {
        const value = params[propName];
        const part = `${encodeURIComponent(propName)}=`;
        if (value !== null && value !== "" && typeof (value) !== "undefined") {
            if (typeof value === 'object') {
                Object.keys(value).forEach((key) => {
                    if (value[key] !== null && value[key] !== "" && typeof (value[key]) !== 'undefined') {
                        const param = `${propName}[${key}]`;
                        const subPart = `${encodeURIComponent(param)}=`;
                        result += `${subPart + encodeURIComponent(value[key])}&`;
                    }
                })
            } else {
                result += `${part + encodeURIComponent(value)}&`;
            }
        }
    })
    return result
}

// 验证是否为blob格式
export async function blobValidate(data: any) {
    try {
        const text = await data.text();
        JSON.parse(text);
        return false;
    } catch (error) {
        return true;
    }
}

// 回显数据字典
export function selectDictLabel(dictOptions: Array<any>, value: string) {
    if (value === undefined) {
        return "";
    }
    const actions = [];
    dictOptions.forEach((element) => {
        if (element.dictValue === value) {
            actions.push(element.dictLabel);
        }
    })
    if (actions.length === 0) {
        actions.push(value);
    }
    return actions.join('');
}

// 回显数据字典（字符串、数组）
export function selectDictLabels(dictOptions: Array<any>, value: string | Array<string>, separator: string) {
    if (value === undefined || value === null) {
        return "";
    }
    if (value instanceof String) {
        value = value.split(",");
    }
    const actions = [];
    dictOptions.forEach((element) => {
        if (value.includes(element.dictValue)) {
            actions.push(element.dictLabel);
        }
    })
    if (actions.length === 0) {
        actions.push(`${value}${separator}`);
    }
    return actions.join('');
}
