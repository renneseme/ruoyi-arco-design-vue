import {DEFAULT_LAYOUT} from '../base';
import {AppRouteRecordRaw} from '../types';

const SYSTEM: AppRouteRecordRaw = {
  path: '/system',
  name: 'System',
  component: DEFAULT_LAYOUT,
  meta: {
    locale: 'menu.system',
    requiresAuth: true,
    icon: 'icon-menu',
    order: 1,
  },
  children: [
      {
          path: 'user',
          name: 'User',
          component: () => import('@/views/system/user/index.vue'),
          meta: {
              locale: 'menu.system.user',
              requiresAuth: true,
              roles: ['admin'],
          },
      },
      {
          path: 'role',
          name: 'Role',
          component: () => import('@/views/system/role/index.vue'),
          meta: {
              locale: 'menu.system.role',
              requiresAuth: true,
              roles: ['admin'],
          },
      },
      {
          path: 'menu',
          name: 'Menu',
          component: () => import('@/views/system/menu/index.vue'),
          meta: {
              locale: 'menu.system.menu',
              requiresAuth: true,
              roles: ['admin'],
          },
      },
      {
          path: 'dept',
          name: 'Dept',
          component: () => import('@/views/system/dept/index.vue'),
          meta: {
              locale: 'menu.system.dept',
              requiresAuth: true,
              roles: ['admin'],
          },
      },
      {
          path: 'post',
          name: 'Post',
          component: () => import('@/views/system/post/index.vue'),
          meta: {
              locale: 'menu.system.post',
              requiresAuth: true,
              roles: ['admin'],
          },
      },
      {
          path: 'dict',
          name: 'Dict',
          component: () => import('@/views/system/dict/index.vue'),
          meta: {
              locale: 'menu.system.dict',
              requiresAuth: true,
              roles: ['admin'],
          },
      },
      {
          path: 'config',
          name: 'Config',
          component: () => import('@/views/system/config/index.vue'),
          meta: {
              locale: 'menu.system.config',
              requiresAuth: true,
              roles: ['admin'],
          },
      },
      {
          path: 'notice',
          name: 'Notice',
          component: () => import('@/views/system/notice/index.vue'),
          meta: {
              locale: 'menu.system.notice',
              requiresAuth: true,
              roles: ['admin'],
          },
      },
      {
          path: '/log',
          name: 'Log',
          component: '',
          meta: {
              locale: 'menu.system.log',
              requiresAuth: true,
              icon: 'icon-menu',
              order: 1,
          },
          children: [
              {
                  path: 'operlog',
                  name: 'operlog',
                  component: () => import('@/views/monitor/operlog/index.vue'),
                  meta: {
                      locale: 'menu.system.operlog',
                      requiresAuth: true,
                      roles: ['admin'],
                  },
              },
              {
                  path: 'logininfor',
                  name: 'logininfor',
                  component: () => import('@/views/monitor/logininfor/index.vue'),
                  meta: {
                      locale: 'menu.system.logininfor',
                      requiresAuth: true,
                      roles: ['admin'],
                  },
              },
          ]
      },

  ],
};

export default SYSTEM;
