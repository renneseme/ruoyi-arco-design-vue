import request from '@/utils/request'

// 查询在线用户列表
export function listOnline(query: number) {
    return request({
        url: '/monitor/online/list',
        method: 'get',
        params: query
    })
}

// 强退用户
export function forceLogout(tokenId: number) {
    return request({
        url: `/monitor/online/${tokenId}`,
        method: 'delete'
    })
}
