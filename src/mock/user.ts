import Mock from 'mockjs';
import setupMock, {failResponseWrap, successResponseWrap,} from '@/utils/setup-mock';

import {MockParams} from '@/types/mock';
import {isLogin} from '@/utils/auth';

setupMock({
  setup() {
    // Mock.XHR.prototype.withCredentials = true;

    // 用户信息
    Mock.mock(new RegExp('/api/user/info'), () => {
      if (isLogin()) {
        const role = window.localStorage.getItem('userRole') || 'admin';
        return successResponseWrap({
          name: '王立群',
          avatar:
              '//lf1-xgcdn-tos.pstatp.com/obj/vcloud/vadmin/start.8e0e4855ee346a46ccff8ff3e24db27b.png',
          email: 'wangliqun@email.com',
          job: 'frontend',
          jobName: '前端艺术家',
          organization: 'Frontend',
          organizationName: '前端',
          location: 'beijing',
          locationName: '北京',
          introduction: '人潇洒，性温存',
          personalWebsite: 'https://www.arco.design',
          phone: '150****0000',
          registrationDate: '2013-05-10 12:10:00',
          accountId: '15012312300',
          certification: 1,
          role,
        });
      }
      return failResponseWrap(null, '未登录', 50008);
    });

    // 登录
    Mock.mock(new RegExp('/api/user/login'), (params: MockParams) => {
      const {username, password} = JSON.parse(params.body);
      if (!username) {
        return failResponseWrap(null, '用户名不能为空', 500);
      }
      if (!password) {
        return failResponseWrap(null, '密码不能为空', 500);
      }
      if (username === 'admin' && password === 'admin') {
        window.localStorage.setItem('userRole', 'admin');
        return successResponseWrap({
          token: '12345',
        });
      }
      if (username === 'user' && password === 'user') {
        window.localStorage.setItem('userRole', 'user');
        return successResponseWrap({
          token: '54321',
        });
      }
      return failResponseWrap(null, '账号或者密码错误', 500);
    });

    // 登出
    Mock.mock(new RegExp('/api/user/logout'), () => {
      return successResponseWrap(null);
    });

    // 用户的服务端菜单
    Mock.mock(new RegExp('/getRouters'), () => {
      const menuList = [
        {
          path: '/dashboard',
          name: 'dashboard',
          meta: {
            locale: 'menu.server.dashboard',
            title: '仪表盘-服务端',
            requiresAuth: true,
            icon: 'icon-dashboard',
            order: 0,
          },
          children: [
            {
              path: 'workplace',
              name: 'Workplace',
              meta: {
                locale: 'menu.server.workplace',
                title: '工作台-服务端',
                requiresAuth: true,
              },
            },
          ],
        },
        {
          "name": "System",
          "path": "/system",
          "hidden": false,
          "redirect": "noRedirect",
          "component": "Layout",
          "alwaysShow": true,
          "meta": {
            "title": "系统管理",
            "icon": "IconOrderedList",
            "noCache": false,
            "link": null
          },
          "children": [
            {
              "name": "User",
              "path": "user",
              "hidden": false,
              "component": "system/user/index",
              "meta": {
                "title": "用户管理",
                "icon": "IconUser",
                "noCache": false,
                "link": null
              }
            },
            {
              "name": "Role",
              "path": "role",
              "hidden": false,
              "component": "system/role/index",
              "meta": {
                "title": "角色管理",
                "icon": "peoples",
                "noCache": false,
                "link": null
              }
            },
            {
              "name": "Menu",
              "path": "menu",
              "hidden": false,
              "component": "system/menu/index",
              "meta": {
                "title": "菜单管理",
                "icon": "tree-table",
                "noCache": false,
                "link": null
              }
            },
            {
              "name": "Dept",
              "path": "dept",
              "hidden": false,
              "component": "system/dept/index",
              "meta": {
                "title": "部门管理",
                "icon": "tree",
                "noCache": false,
                "link": null
              }
            },
            {
              "name": "Post",
              "path": "post",
              "hidden": false,
              "component": "system/post/index",
              "meta": {
                "title": "岗位管理",
                "icon": "post",
                "noCache": false,
                "link": null
              }
            },
            {
              "name": "Dict",
              "path": "dict",
              "hidden": false,
              "component": "system/dict/index",
              "meta": {
                "title": "字典管理",
                "icon": "dict",
                "noCache": false,
                "link": null
              }
            },
            {
              "name": "Config",
              "path": "config",
              "hidden": false,
              "component": "system/config/index",
              "meta": {
                "title": "参数设置",
                "icon": "edit",
                "noCache": false,
                "link": null
              }
            },
            {
              "name": "Notice",
              "path": "notice",
              "hidden": false,
              "component": "system/notice/index",
              "meta": {
                "title": "通知公告",
                "icon": "message",
                "noCache": false,
                "link": null
              }
            },
            {
              "name": "Log",
              "path": "log",
              "hidden": false,
              "redirect": "noRedirect",
              "component": "ParentView",
              "alwaysShow": true,
              "meta": {
                "title": "日志管理",
                "icon": "log",
                "noCache": false,
                "link": null
              },
              "children": [
                {
                  "name": "Operlog",
                  "path": "operlog",
                  "hidden": false,
                  "component": "monitor/operlog/index",
                  "meta": {
                    "title": "操作日志",
                    "icon": "form",
                    "noCache": false,
                    "link": null
                  }
                },
                {
                  "name": "Logininfor",
                  "path": "logininfor",
                  "hidden": false,
                  "component": "monitor/logininfor/index",
                  "meta": {
                    "title": "登录日志",
                    "icon": "logininfor",
                    "noCache": false,
                    "link": null
                  }
                }
              ]
            }
          ]
        },
        {
          "name": "Monitor",
          "path": "/monitor",
          "hidden": false,
          "redirect": "noRedirect",
          "component": "Layout",
          "alwaysShow": true,
          "meta": {
            "title": "系统监控",
            "icon": "IconDownCircle",
            "noCache": false,
            "link": null
          },
          "children": [
            {
              "name": "Online",
              "path": "online",
              "hidden": false,
              "component": "monitor/online/index",
              "meta": {
                "title": "在线用户",
                "icon": "online",
                "noCache": false,
                "link": null
              }
            },
            {
              "name": "Job",
              "path": "job",
              "hidden": false,
              "component": "monitor/job/index",
              "meta": {
                "title": "定时任务",
                "icon": "job",
                "noCache": false,
                "link": null
              }
            },
            {
              "name": "Druid",
              "path": "druid",
              "hidden": false,
              "component": "monitor/druid/index",
              "meta": {
                "title": "数据监控",
                "icon": "druid",
                "noCache": false,
                "link": null
              }
            },
            {
              "name": "Server",
              "path": "server",
              "hidden": false,
              "component": "monitor/server/index",
              "meta": {
                "title": "服务监控",
                "icon": "server",
                "noCache": false,
                "link": null
              }
            },
            {
              "name": "Cache",
              "path": "cache",
              "hidden": false,
              "component": "monitor/cache/index",
              "meta": {
                "title": "缓存监控",
                "icon": "redis",
                "noCache": false,
                "link": null
              }
            },
            {
              "name": "CacheList",
              "path": "cacheList",
              "hidden": false,
              "component": "monitor/cache/list",
              "meta": {
                "title": "缓存列表",
                "icon": "redis-list",
                "noCache": false,
                "link": null
              }
            }
          ]
        },
        {
          "name": "Tool",
          "path": "/tool",
          "hidden": false,
          "redirect": "noRedirect",
          "component": "Layout",
          "alwaysShow": true,
          "meta": {
            "title": "系统工具",
            "icon": "tool",
            "noCache": false,
            "link": null
          },
          "children": [
            {
              "name": "Build",
              "path": "build",
              "hidden": false,
              "component": "tool/build/index",
              "meta": {
                "title": "表单构建",
                "icon": "build",
                "noCache": false,
                "link": null
              }
            },
            {
              "name": "Gen",
              "path": "gen",
              "hidden": false,
              "component": "tool/gen/index",
              "meta": {
                "title": "代码生成",
                "icon": "code",
                "noCache": false,
                "link": null
              }
            },
            {
              "name": "Swagger",
              "path": "swagger",
              "hidden": false,
              "component": "tool/swagger/index",
              "meta": {
                "title": "系统接口",
                "icon": "swagger",
                "noCache": false,
                "link": null
              }
            }
          ]
        },
        {
          "name": "Http://ruoyi.vip",
          "path": "http://ruoyi.vip",
          "hidden": false,
          "component": "Layout",
          "meta": {
            "title": "若依官网",
            "icon": "guide",
            "noCache": false,
            "link": "http://ruoyi.vip"
          }
        },
      ];
      return successResponseWrap(menuList);
    });
  },
});
