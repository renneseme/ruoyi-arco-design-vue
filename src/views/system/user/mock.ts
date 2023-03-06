import Mock from 'mockjs';
import setupMock, {successResponseWrap} from '@/utils/setup-mock';

setupMock({
    setup() {
        Mock.mock(new RegExp('/system/user/list'), () => {
            return successResponseWrap([
                {
                    createBy: "admin",
                    createTime: "2022-08-04 13:50:25",
                    updateBy: null,
                    updateTime: null,
                    remark: "测试管理员",
                    userId: 1,
                    deptId: 103,
                    userName: "admin",
                    nickName: "测试管理员",
                    email: "ry@163.com",
                    phonenumber: "15888888888",
                    sex: "1",
                    avatar: "",
                    password: null,
                    status: "0",
                    delFlag: "0",
                    loginIp: "127.0.0.1",
                    loginDate: "2023-03-06T11:47:53.000+08:00",
                    dept: {
                        createBy: null,
                        createTime: null,
                        updateBy: null,
                        updateTime: null,
                        remark: null,
                        deptId: 103,
                        parentId: null,
                        ancestors: null,
                        deptName: "研发部门",
                        orderNum: null,
                        leader: "若依",
                        phone: null,
                        email: null,
                        status: null,
                        delFlag: null,
                        parentName: null,
                        children: []
                    },
                    roles: [],
                    roleIds: null,
                    postIds: null,
                    roleId: null,
                    admin: true
                },
            ]);
        });
    },
});
