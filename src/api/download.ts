import axios from 'axios';
import {Message} from '@arco-design/web-vue';
import {blobValidate, tansParams} from "@/utils/common";
import {saveAs} from 'file-saver';
import qs from 'qs';

// 通用下载方法
export function download(url: string, params: any, filename: string, config?: any) {
    return axios.post(url, params, {
        headers: {'Content-Type': 'application/x-www-form-urlencoded'},
        responseType: 'blob',
        ...config
    }).then((data) => {
        const isBlob = blobValidate(data);
        if (isBlob) {
            // @ts-ignore
            const blob = new Blob([data])
            saveAs(blob, filename)
        } else {
            // @ts-ignore
            const resText = data.text();
            const rspObj = JSON.parse(resText);
            Message.error(rspObj.msg);
        }
    }).catch((r) => {
        console.error(r)
        Message.error('下载文件出现错误，请联系管理员！')
    })
}

export function downloadFile(url: string, params: any, filename: string, config?: any) {

}
