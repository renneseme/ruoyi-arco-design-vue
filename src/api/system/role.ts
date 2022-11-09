export interface RoleRecord {
    searchValue?: any;
    createBy?: any;
    createTime: string;
    updateBy?: any;
    updateTime?: any;
    remark: string;
    params: any;
    roleId: number;
    roleName: string;
    roleKey: string;
    roleSort: string;
    dataScope: string;
    menuCheckStrictly: boolean;
    deptCheckStrictly: boolean;
    status: string;
    delFlag: string;
    flag: boolean;
    menuIds?: any;
    deptIds?: any;
    permissions?: any;
    admin: boolean;
}