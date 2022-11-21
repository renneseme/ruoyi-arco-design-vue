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

const SYSTEM_TAB_ROUTES = [
    {
        path: '/system/role-auth',
        component: DEFAULT_LAYOUT,
        hidden: true,
        permissions: ['system:role:edit'],
        children: [
            {
                path: 'user/:roleId(\\d+)',
                component: () => import('@/views/system/role/components/edit-auth-user.vue'),
                name: 'AuthUser',
                meta: {title: '分配用户', activeMenu: '/system/role'}
            }
        ]
    },
]

export default SYSTEM;
