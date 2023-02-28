import localeMessageBox from '@/components/message-box/locale/zh-CN';
import localeLogin from '@/views/login/locale/zh-CN';

import localeWorkplace from '@/views/dashboard/workplace/locale/zh-CN';

import localeMonitor from '@/views/dashboard/monitor/locale/zh-CN';

import localeSearchTable from '@/views/list/search-table/locale/zh-CN';
import localeCardList from '@/views/list/card/locale/zh-CN';

import localeStepForm from '@/views/form/step/locale/zh-CN';
import localeGroupForm from '@/views/form/group/locale/zh-CN';

import localeBasicProfile from '@/views/profile/basic/locale/zh-CN';

import localeDataAnalysis from '@/views/visualization/data-analysis/locale/zh-CN';
import localeMultiDAnalysis from '@/views/visualization/multi-dimension-data-analysis/locale/zh-CN';

import localeSuccess from '@/views/result/success/locale/zh-CN';
import localeError from '@/views/result/error/locale/zh-CN';

import locale403 from '@/views/exception/403/locale/zh-CN';
import locale404 from '@/views/exception/404/locale/zh-CN';
import locale500 from '@/views/exception/500/locale/zh-CN';

import localeUserInfo from '@/views/user/info/locale/zh-CN';
import localeUserSetting from '@/views/user/setting/locale/zh-CN';

import localeSettings from './zh-CN/settings';

export default {
    'menu.dashboard': '仪表盘',
    'menu.server.dashboard': '仪表盘-服务端',
    'menu.server.workplace': '工作台-服务端',
    'menu.server.monitor': '实时监控-服务端',
    'menu.list': '列表页',
    'menu.result': '结果页',
    'menu.exception': '异常页',
    'menu.form': '表单页',
    'menu.profile': '详情页',
    'menu.visualization': '数据可视化',
    'menu.user': '个人中心',
    'menu.arcoWebsite': 'Arco Design',
    'menu.faq': '常见问题',
    'navbar.docs': '文档中心',
    'navbar.action.locale': '切换为中文',

    // 若依菜单翻译
    'menu.system': '系统管理',
    'menu.system.user': '用户管理',
    'menu.system.role': '角色管理',
    'menu.system.auth-role': '分配角色',
    'menu.system.auth-user': '分配用户',
    'menu.system.menu': '菜单管理',
    'menu.system.dept': '部门管理',
    'menu.system.post': '岗位管理',
    'menu.system.dict': '字典管理',
    'menu.system.config': '参数管理',
    'menu.system.notice': '通知管理',
    'menu.system.log': '日志管理',
    'menu.system.operlog': '操作日志',
    'menu.system.logininfor': '登陆日志',

    'menu.monitor': '系统监控',
    'menu.monitor.online': '在线用户',
    'menu.monitor.job': '定时任务',
    'menu.monitor.job-log': '调度日志',
    'menu.monitor.druid': '数据监控',
    'menu.monitor.server': '服务监控',
    'menu.monitor.cache-info': '缓存监控',
    'menu.monitor.cache-data': '缓存列表',

    ...localeSettings,
    ...localeMessageBox,
    ...localeLogin,
    ...localeWorkplace,

    ...localeMonitor,
    ...localeSearchTable,
    ...localeCardList,
    ...localeStepForm,
    ...localeGroupForm,
    ...localeBasicProfile,
    ...localeDataAnalysis,
    ...localeMultiDAnalysis,
    ...localeSuccess,
    ...localeError,
    ...locale403,
    ...locale404,
    ...locale500,
    ...localeUserInfo,
    ...localeUserSetting,
};
