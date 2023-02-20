import {DEFAULT_LAYOUT} from '../base';
import {AppRouteRecordRaw} from '../types';

const monitor: AppRouteRecordRaw = {
    path: '/monitor',
    name: 'Monitor',
    component: DEFAULT_LAYOUT,
    meta: {
        locale: 'menu.monitor',
        requiresAuth: true,
        icon: 'icon-menu',
        order: 2,
    },
    children: [
        {
            path: 'online',
            name: 'Online',
            component: () => import('@/views/monitor/online/index.vue'),
            meta: {
                locale: 'menu.monitor.online',
                requiresAuth: true,
                roles: ['admin'],
            },
        },
        {
            path: 'job',
            name: 'Job',
            component: () => import('@/views/monitor/job/index.vue'),
            meta: {
                locale: 'menu.monitor.job',
                requiresAuth: true,
                roles: ['admin'],
            },
        },
        {
            path: 'druid',
            name: 'Druid',
            component: () => import('@/views/monitor/druid/index.vue'),
            meta: {
                locale: 'menu.monitor.druid',
                requiresAuth: true,
                roles: ['admin'],
            },
        },
        {
            path: 'server',
            name: 'Server',
            component: () => import('@/views/monitor/server/index.vue'),
            meta: {
                locale: 'menu.monitor.server',
                requiresAuth: true,
                roles: ['admin'],
            },
        },
        {
            path: 'cache-info',
            name: 'Cache',
            component: () => import('@/views/monitor/cache/info/index.vue'),
            meta: {
                locale: 'menu.monitor.cache-info',
                requiresAuth: true,
                roles: ['admin'],
            },
        },
        {
            path: 'cache-data',
            name: 'CacheData',
            component: () => import('@/views/monitor/cache/data/index.vue'),
            meta: {
                locale: 'menu.monitor.cache-data',
                requiresAuth: true,
                roles: ['admin'],
            },
        },
    ],
};

export default monitor;
