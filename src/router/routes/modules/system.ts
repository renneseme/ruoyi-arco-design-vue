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
  ],
};

export default SYSTEM;
