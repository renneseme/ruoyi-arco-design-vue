import type {AxiosRequestConfig, AxiosResponse} from 'axios';
import axios from 'axios';
import {Message, Modal} from '@arco-design/web-vue';
import {useUserStore} from '@/store';
import {getToken} from '@/utils/auth';
import {blobValidate, tansParams} from "@/utils/ruoyi";
// @ts-ignore
import {saveAs} from "file-saver";
import errorCode from "@/utils/error-code";

export interface HttpResponse<T = unknown> {
    msg: string;
    code: number;
    data?: T;
    rows?: T;
}

// 创建axios实例
const service = axios.create({
    // axios中请求配置有baseURL选项，表示请求URL公共部分
    baseURL: process.env.VUE_APP_BASE_API,
    // 超时
    timeout: 10000
})

if (import.meta.env.VITE_API_BASE_URL) {
    service.defaults.baseURL = import.meta.env.VITE_API_BASE_URL;
}

service.interceptors.request.use(
    (config: AxiosRequestConfig) => {
        // let each request carry token
        // this example using the JWT token
        // Authorization is a custom headers key
        // please modify it according to the actual situation
        const token = getToken();
        if (token) {
            if (!config.headers) {
                config.headers = {};
            }
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        // do something
        return Promise.reject(error);
    }
);
// add response interceptors
service.interceptors.response.use(
    (res: AxiosResponse<HttpResponse>) => {
        // 未设置状态码则默认成功状态
        const code = res.data.code || 200;
        // 获取错误信息
        // @ts-ignore
        const msg = errorCode[code] || res.data.msg || errorCode.default
        // 二进制数据则直接返回
        if (res.request.responseType === 'blob' || res.request.responseType === 'arraybuffer') {
            return res.data
        }
        // if the custom code is not 20000, it is judged as an error.
        if (code !== 200) {
            Message.error({
                content: msg || 'Error',
                duration: 5 * 1000,
            });
            // 508: Illegal token; 512: Other clients logged in; 514: Token expired;
            if (
                [508, 512, 514, 401].includes(code) &&
                res.config.url !== '/api/user/info'
            ) {
                Modal.error({
                    title: 'Confirm logout',
                    content:
                        'You have been logged out, you can cancel to stay on this page, or log in again',
                    okText: 'Re-Login',
                    async onOk() {
                        const userStore = useUserStore();

                        await userStore.logout();
                        window.location.reload();
                    },
                });
            }
            return Promise.reject(new Error(msg || 'Error'));
        }
        return res.data;
    },
    (error) => {
        Message.error({
            content: error.msg || 'Request Error',
            duration: 5 * 1000,
        });
        return Promise.reject(error);
    }
);

// 通用下载方法
export function download(url: string, params: any, filename: string, config?: any) {
    return service.post(url, params, {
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
            console.log('blob', blob)
            console.log('data2', data)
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
}

export default service;