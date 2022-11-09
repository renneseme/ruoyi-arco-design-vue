export interface DeptRecord {
    searchValue?: any;
    createBy?: any;
    createTime?: any;
    updateBy?: any;
    updateTime?: any;
    remark?: any;
    deptId?: number;
    parentId?: any;
    ancestors?: any;
    deptName: string;
    orderNum?: any;
    leader: string;
    phone?: any;
    email?: any;
    status?: any;
    delFlag?: any;
    parentName?: any;
    children?: any[];
}