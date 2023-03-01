<template>
  <div class="container">
    <!--面包屑-->
    <Breadcrumb :items="['menu.system', 'menu.system.user']"/>
    <a-row>
      <!-- 部门树 -->
      <a-col :span="4">
        <a-card
            class="general-card l-nav-card"
            :body-style="{ padding: '15px' }"
            :header-style="{ padding: '15px' }"
        >
          <dept-tree @select="handleNodeClick"></dept-tree>
        </a-card>
      </a-col>
      <!-- 用户列表 -->
      <a-col :span="20">
        <a-card
            class="general-card r-nav-card"
            :body-style="{ padding: '15px' }"
            :header-style="{ padding: '15px' }"
        >
          <!-- 搜索区块 -->
          <a-row>
            <a-col :flex="1">
              <a-form
                  :model="queryParams"
                  :label-col-props="{ span: 6 }"
                  :wrapper-col-props="{ span: 18 }"
                  label-align="left"
                  auto-label-width
              >
                <a-row :gutter="16">
                  <a-col :span="8">
                    <a-form-item field="number" :label="'用户名称'">
                      <a-input
                          v-model="queryParams.userName"
                          :placeholder="'请输入用户名称'"
                      />
                    </a-form-item>
                  </a-col>
                  <a-col :span="8">
                    <a-form-item field="phonenumber" :label="'手机号码'">
                      <a-input
                          v-model="queryParams.phonenumber"
                          :placeholder="'请输入手机号码'"
                          maxlength="11"
                      />
                    </a-form-item>
                  </a-col>
                  <a-col :span="8">
                    <a-form-item field="status" :label="'状态'">
                      <a-select v-model="queryParams.status" placeholder="请选择">
                        <a-option
                            v-for="dict in statusOptions"
                            :key="dict.dictValue"
                            :value="dict.dictValue"
                            :label="dict.dictLabel"
                        >{{ dict.dictLabel }}
                        </a-option>
                      </a-select>
                    </a-form-item>
                  </a-col>
                  <a-col :span="8">
                    <a-form-item field="dateRange" :label="'创建时间'">
                      <a-range-picker v-model="dateRange"/>
                    </a-form-item>
                  </a-col>
                </a-row>
              </a-form>
            </a-col>
            <a-divider style="height: 84px" direction="vertical"/>
            <a-col :flex="'86px'" style="text-align: right">
              <a-space direction="vertical" :size="18">
                <a-button type="primary" @click="search">
                  <template #icon>
                    <icon-search/>
                  </template>
                  查询
                </a-button>
                <a-button @click="resetQueryForm">
                  <template #icon>
                    <icon-refresh/>
                  </template>
                  重置
                </a-button>
              </a-space>
            </a-col>
          </a-row>
          <a-divider style="margin-top: 0"/>
          <!-- 工具栏 -->
          <a-row style="margin-bottom: 16px">
            <!-- 前置工具栏部分 -->
            <a-col :span="12">
              <a-space>
                <a-button v-permission="['system:user:add']" type="primary" @click="handleAdd">
                  <template #icon>
                    <icon-plus/>
                  </template>
                  新建
                </a-button>
                <a-upload v-permission="['system:user:import']" action="/">
                  <template #upload-button>
                    <a-button> 导入</a-button>
                  </template>
                </a-upload>
              </a-space>
            </a-col>
            <!-- 后置工具栏部分 -->
            <a-col
                :span="12"
                style="display: flex; align-items: center; justify-content: end"
            >
              <a-button v-permission="['system:user:export']" @click="handleExport">
                <template #icon>
                  <icon-download/>
                </template>
                下载
              </a-button>
              <a-tooltip :content="$t('searchTable.actions.refresh')">
                <div class="action-icon" @click="search"
                >
                  <icon-refresh size="18"
                  />
                </div>
              </a-tooltip>
              <a-dropdown @select="handleSelectDensity">
                <a-tooltip :content="$t('searchTable.actions.density')">
                  <div class="action-icon">
                    <icon-line-height size="18"/>
                  </div>
                </a-tooltip>
                <template #content>
                  <a-doption
                      v-for="item in densityList"
                      :key="item.value"
                      :value="item.value"
                      :class="{ active: item.value === size }"
                  >
                    <span>{{ item.name }}</span>
                  </a-doption>
                </template>
              </a-dropdown>
              <a-tooltip :content="$t('searchTable.actions.columnSetting')">
                <a-popover
                    trigger="click"
                    position="bl"
                    @popup-visible-change="popupVisibleChange"
                >
                  <div class="action-icon">
                    <icon-settings size="18"/>
                  </div>
                  <template #content>
                    <div id="tableSetting">
                      <div
                          v-for="(item, index) in showColumns"
                          :key="item.dataIndex"
                          class="setting"
                      >
                        <div style="margin-right: 4px; cursor: move">
                          <icon-drag-arrow/>
                        </div>
                        <div>
                          <a-checkbox
                              v-model="item.checked"
                              @change="
                              handleChange(
                                $event,
                                item as TableColumnData,
                                index
                              )
                            "
                          >
                          </a-checkbox>
                        </div>
                        <div class="title">
                          {{ item.title === '#' ? '序列号' : item.title }}
                        </div>
                      </div>
                    </div>
                  </template>
                </a-popover>
              </a-tooltip>
            </a-col>
          </a-row>
          <!-- 表格数据-->
          <a-table
              row-key="id"
              :loading="loading"
              :pagination="pagination"
              :columns="cloneColumns"
              :data="renderData"
              :bordered="false"
              :size="size"
              @page-change="onPageChange"
          >
            <template #status="{ record }">
              <a-switch
                  :model-value="record.status" checked-value="0" unchecked-value="1"
                  @change="handleStatusChange(record)"
              />
            </template>
            <template #optional="{ record }">
              <a-space v-if="record.userId !== 1">
                <a-button-group>
                  <a-button v-permission="['system:user:edit']" type="text" size="mini"
                            @click="handleUpdate(record.userId)">
                    <template #icon>
                      <icon-edit/>
                    </template>
                    修改
                  </a-button>
                  <a-button v-permission="['system:user:remove']" type="text" size="mini" @click="handleDelete(record)">
                    <template #icon>
                      <icon-delete/>
                    </template>
                    删除
                  </a-button>
                    <a-dropdown trigger="hover">
                      <a-button v-permission="['system:user:resetPwd', 'system:user:edit']" type="text" size="mini">
                        <template #icon>
                          <icon-double-right/>
                        </template>
                        更多
                      </a-button>
                        <template #content>
                          <a-doption>
                            <a-button
                                v-permission="['system:user:resetPwd']"
                                type="text" size="mini"
                                @click="handleResetPwd(record)">
                              <template #icon>
                                <icon-unlock/>
                              </template>
                              重置密码
                            </a-button>
                          </a-doption>
                          <a-doption>
                            <a-button
                                v-permission="['system:user:edit']"
                                type="text" size="mini"
                                @click="handleAuthRole(record)">
                              <template #icon>
                                <icon-check-circle/>
                              </template>
                              分配角色
                            </a-button>
                          </a-doption>
                        </template>
                    </a-dropdown>

                </a-button-group>
              </a-space>
            </template>
          </a-table>
        </a-card>
      </a-col>
      <edit-user v-model:id="currentId" v-model:visible="editVisible" @refresh-data-list="search"></edit-user>
      <reset-password v-model:id="currentId" v-model:visible="pwdResetVisible"></reset-password>
    </a-row>
  </div>
</template>

<script lang="ts" setup>
import {
  UserRecord,
  listUser,
  UserQueryParams, delUser, changeUserStatus
} from "@/api/system/user";
import {getDicts} from '@/api/system/dict-data';
import useLoading from '@/hooks/loading';
import {Message, Modal} from "@arco-design/web-vue";
import {computed, nextTick, reactive, ref, watch} from 'vue';
import Sortable from 'sortablejs';
import cloneDeep from 'lodash/cloneDeep';
import {TableColumnData} from '@arco-design/web-vue/es/table/interface';
import {Pagination} from '@/types/global';
import addDateRange from '@/utils/common';
import {download} from '@/api/request';
import {useRouter} from 'vue-router';
import DeptTree from './components/dept-tree.vue';
import EditUser from './components/edit-user.vue';
import ResetPassword from './components/reset-password.vue';

type SizeProps = 'mini' | 'small' | 'medium' | 'large';
type Column = TableColumnData & { checked?: true };

const basePagination: Pagination = {
  current: 1,
  pageSize: 10,
};
const pagination = reactive({
  ...basePagination,
});

const cloneColumns = ref<Column[]>([]);
const showColumns = ref<Column[]>([]);
const {loading, setLoading} = useLoading(true);
const renderData = ref<UserRecord[]>([]);

// 初始化查询参数
const generateQueryParams = () => {
  return {
    pageNum: 1,
    pageSize: 10,
    userName: undefined,
    phonenumber: undefined,
    status: undefined,
    deptId: undefined,
    params: undefined,
  };
};

const dateRange = ref([]);
const queryParams = ref(generateQueryParams());
const resetQueryForm = () => {
  queryParams.value = generateQueryParams();
  dateRange.value = [];
};

const handleNodeClick = (id: any[]) => {
  const [deptId] = id;
  queryParams.value.deptId = deptId;
  search();
}

const columns = computed<TableColumnData[]>(() => [
  {
    title: '用户编号',
    dataIndex: 'userId',
    slotName: 'userId',
    width: 100,
  },
  {
    title: '用户名称',
    dataIndex: 'userName',
    width: 150,
  },
  {
    title: '用户昵称',
    dataIndex: 'nickName',
    width: 150,
  },
  {
    title: '部门',
    dataIndex: 'dept.deptName',
    slotName: 'deptName',
    width: 180,
  },
  {
    title: '手机号码',
    dataIndex: 'phonenumber',
    width: 150,
  },
  {
    title: '状态',
    dataIndex: 'status',
    slotName: 'status',
    width: 120,
  },
  {
    title: '创建时间',
    dataIndex: 'createTime',
    slotName: 'createTime',
    width: 180,
  },
  {
    title: '操作',
    dataIndex: 'optional',
    slotName: 'optional',
    fixed: 'right',
    width: 200,
  },
]);

// 初始化字典
const statusOptions = ref([]);
const initData = async () => {
  const {data: statusData} = await getDicts('sys_normal_disable');
  statusOptions.value = statusData;
};

initData();

const fetchUserData = async (params: UserQueryParams = generateQueryParams()) => {
  setLoading(true);
  try {
    const {rows, total} = await listUser((params));
    renderData.value = rows;
    pagination.current = params.pageNum;
    pagination.total = total;
  } catch (err: any) {
    // you can report use errorHandler or other
  } finally {
    setLoading(false);
  }
};

fetchUserData();

const search = () => {
  fetchUserData({
    ...basePagination,
    ...addDateRange(queryParams.value, dateRange.value),
  } as unknown as UserQueryParams);
};

const onPageChange = (current: number) => {
  queryParams.value.pageNum = current;
  fetchUserData(queryParams.value);
};

const currentId = ref<number>();
const editVisible = ref<boolean>(false);
const pwdResetVisible = ref<boolean>(false);
// 新增
const handleAdd = () => {
  currentId.value = undefined
  editVisible.value = true;
};
// 修改
const handleUpdate = (userId: number) => {
  currentId.value = userId
  editVisible.value = true;
};
// 启用禁用
const handleStatusChange = (row: UserRecord) => {
  const text = row.status === '0' ? '停用' : '启用';
  const value = row.status === '0' ? '1' : '0';
  Modal.confirm({
    titleAlign: 'start',
    title: '系统提示',
    content: `确认要"${text}""${row.nickName}"用户吗？`,
    okText: '确定',
    cancelText: '取消',
    onOk: () => {
      changeUserStatus(row.userId, value).then(() => {
        Message.success(`${text}成功`);
        search();
      });
    },
  })
}
// 删除
const handleDelete = (row: UserRecord) => {
  Modal.confirm({
    titleAlign: 'start',
    title: '系统提示',
    content: `是否确认删除用户编号为"${row.userId}"的数据项？`,
    okText: '确定',
    cancelText: '取消',
    onOk: () => {
      delUser(row.userId).then(() => {
        Message.success("删除成功");
        search();
      });
    },
  })
};
// 重置密码
const handleResetPwd = (row: any) => {
  currentId.value = row.userId
  pwdResetVisible.value = true;
}

const router = useRouter();
// 重置密码
const handleAuthRole = (record: any) => {
  const {userId} = record;
  router.push({name: 'AuthRole', params: {userId},});
}

const handleExport = () => {
  download('system/user/export', queryParams.value, `user_${new Date().getTime()}.xlsx`)
}

// 工具栏后置部分显示大小
const size = ref<SizeProps>('medium');
const handleSelectDensity = (
    val: string | number | Record<string, any> | undefined,
    e: Event
) => {
    size.value = val as SizeProps;
};
const densityList = computed(() => [
  {
    name: '迷你',
    value: 'mini',
  },
  {
    name: '偏小',
    value: 'small',
  },
  {
    name: '中等',
    value: 'medium',
  },
  {
    name: '偏大',
    value: 'large',
  },
]);

const handleChange = (
    checked: boolean | (string | boolean | number)[],
    column: Column,
    index: number
) => {
  if (!checked) {
    cloneColumns.value = showColumns.value.filter(
        (item) => item.dataIndex !== column.dataIndex
    );
  } else {
    cloneColumns.value.splice(index, 0, column);
  }
};

const exchangeArray = <T extends Array<any>>(
    array: T,
    beforeIdx: number,
    newIdx: number,
    isDeep = false
): T => {
  const newArray = isDeep ? cloneDeep(array) : array;
  if (beforeIdx > -1 && newIdx > -1) {
    // 先替换后面的，然后拿到替换的结果替换前面的
    newArray.splice(
        beforeIdx,
        1,
        newArray.splice(newIdx, 1, newArray[beforeIdx]).pop()
    );
  }
  return newArray;
};

const popupVisibleChange = (val: boolean) => {
  if (val) {
    nextTick(() => {
      const el = document.getElementById('tableSetting') as HTMLElement;
      const sortable = new Sortable(el, {
        onEnd(e: any) {
          const {oldIndex, newIndex} = e;
          exchangeArray(cloneColumns.value, oldIndex, newIndex);
          exchangeArray(showColumns.value, oldIndex, newIndex);
        },
      });
    });
  }
};

watch(
    () => columns.value,
    (val) => {
      cloneColumns.value = cloneDeep(val);
      cloneColumns.value.forEach((item, index) => {
        item.checked = true;
      });
      showColumns.value = cloneDeep(cloneColumns.value);
    },
    {deep: true, immediate: true}
);
</script>

<script lang="ts">
export default {
  name: 'UserList',
};
</script>

<style scoped lang="less">
.container {
  padding: 0 20px 20px 20px;
}

:deep(.arco-table-th) {
  &:last-child {
    .arco-table-th-item-title {
      margin-left: 16px;
    }
  }
}

.action-icon {
  margin-left: 12px;
  cursor: pointer;
}

.active {
  color: #0960bd;
  background-color: #e3f4fc;
}

.setting {
  display: flex;
  align-items: center;
  width: 200px;

  .title {
    margin-left: 12px;
    cursor: pointer;
  }
}

.l-nav-card {
  margin-right: 5px;
}

.r-nav-card {
  margin-left: 5px;
}
</style>
