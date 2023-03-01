import axios from 'axios';
import {Message} from '@arco-design/web-vue';
import {blobValidate, tansParams} from "@/utils/common";
import {saveAs} from 'file-saver';

// 通用下载方法
export function download(url: string, params: any, filename: string, config?: any) {
    return axios.post(url, params, {
        // eslint-disable-next-line no-shadow
        transformRequest: [(params) => {
            return tansParams(params)
        }],
        headers: {'Content-Type': 'application/x-www-form-urlencoded'},
        responseType: 'blob',
        ...config
    }).then(async (data) => {
        console.log('data1', data)
        const isBlob = await blobValidate(data);
        if (isBlob) {
            // @ts-ignore
            const blob = new Blob([data])
            saveAs(blob, filename)
        } else {
            // @ts-ignore
            const resText = await data.text();
            const rspObj = JSON.parse(resText);
            Message.error(rspObj.msg);
        }
    }).catch((r) => {
        console.error(r)
        Message.error('下载文件出现错误，请联系管理员！')
    })
};

export function downloadFile(url: string, params: any, filename: string, config?: any) {

}
