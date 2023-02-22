import request from "@/utils/request";

export interface NoticeRecord {
    createBy?: string;
    createTime?: string;
    updateBy?: string;
    updateTime?: any;
    remark?: string;
    noticeId?: number;
    noticeTitle?: string;
    noticeType?: string;
    noticeContent?: string;
    status?: string;
}

// 查询公告列表
export function listNotice(query: any) {
    return request({
        url: '/system/notice/list',
        method: 'get',
        params: query
    })
}

// 查询公告详细
export function getNotice(noticeId: number) {
    return request({
        url: `/system/notice/${noticeId}`,
        method: 'get'
    })
}

// 新增公告
export function addNotice(data: NoticeRecord) {
    return request({
        url: '/system/notice',
        method: 'post',
        data
    })
}

// 修改公告
export function updateNotice(data: NoticeRecord) {
    return request({
        url: '/system/notice',
        method: 'put',
        data
    })
}

// 删除公告
export function delNotice(noticeId: number) {
    return request({
        url: `/system/notice/${noticeId}`,
        method: 'delete'
    })
}
