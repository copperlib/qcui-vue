<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import {
  QCButton,
  QCCard,
  QCEmpty,
  QCForm,
  QCFormItem,
  QCIcon,
  QCInput,
  QCModal,
  QCPagination,
  QCSelect,
  QCSpace,
  QCTable,
  QCTag,
  QCToastContainer,
  toast,
  type QCFormRules,
  type QCSelectOption,
  type QCTableColumn,
} from 'qcui-vue'
import 'qcui-vue/style.css'

interface UserRow extends Record<string, unknown> {
  id: number
  name: string
  role: 'admin' | 'editor' | 'viewer'
  active: boolean
}

const search = ref('')
const roleFilter = ref<string | null>(null)
const page = ref(1)
const pageSize = ref(5)
const selectedKeys = ref<Array<string | number>>([])
const modalOpen = ref(false)
const formRef = ref<{ validate: () => Promise<boolean>; resetFields: () => void } | null>(null)

const rows = ref<UserRow[]>([
  { id: 1, name: 'Alice Chen', role: 'admin', active: true },
  { id: 2, name: 'Bob Miller', role: 'editor', active: true },
  { id: 3, name: 'Carol Diaz', role: 'viewer', active: false },
])

const roleOptions: QCSelectOption[] = [
  { label: 'Admin', value: 'admin' },
  { label: 'Editor', value: 'editor' },
  { label: 'Viewer', value: 'viewer' },
]

const columns: QCTableColumn[] = [
  { key: 'name', title: 'Name', sortable: true },
  { key: 'role', title: 'Role', sortable: true },
  { key: 'active', title: 'Status' },
]

const newUser = reactive({ name: '', role: 'viewer' as UserRow['role'] })
const rules: QCFormRules = {
  name: [{ required: true, message: 'Name is required', trigger: 'blur' }],
}

const filtered = computed(() =>
  rows.value.filter((r) => {
    const q = search.value.trim().toLowerCase()
    return (!q || r.name.toLowerCase().includes(q)) && (!roleFilter.value || r.role === roleFilter.value)
  }),
)

const paged = computed(() => {
  const start = (page.value - 1) * pageSize.value
  return filtered.value.slice(start, start + pageSize.value)
})

async function handleCreate() {
  if (!(await formRef.value?.validate())) return
  rows.value.unshift({ id: Date.now(), name: newUser.name, role: newUser.role, active: true })
  modalOpen.value = false
  formRef.value?.resetFields()
  toast.success('User created')
}
</script>

<template>
  <QCCard title="Users">
    <template #extra>
      <QCButton size="sm" @click="modalOpen = true">
        <template #prefix><QCIcon name="plus" :size="14" /></template>
        Add User
      </QCButton>
    </template>

    <QCSpace wrap style="margin-bottom: 12px">
      <QCInput v-model="search" size="sm" placeholder="Search name..." clearable style="width: 220px" />
      <QCSelect v-model="roleFilter" size="sm" :options="roleOptions" clearable style="width: 160px" />
    </QCSpace>

    <QCTable v-model:selected-keys="selectedKeys" :columns="columns" :data="paged" selectable striped>
      <template #cell-active="{ value }">
        <QCTag size="sm" :variant="value ? 'success' : 'default'">
          {{ value ? 'Active' : 'Inactive' }}
        </QCTag>
      </template>
      <template #empty>
        <QCEmpty description="No matching users" />
      </template>
    </QCTable>

    <div style="display: flex; justify-content: flex-end; margin-top: 12px">
      <QCPagination v-model="page" v-model:page-size="pageSize" :total="filtered.length" show-total />
    </div>
  </QCCard>

  <QCModal v-model="modalOpen" title="Add User" @confirm="handleCreate">
    <QCForm ref="formRef" :model="newUser" :rules="rules">
      <QCFormItem label="Name" prop="name">
        <QCInput v-model="newUser.name" placeholder="Full name" />
      </QCFormItem>
      <QCFormItem label="Role" prop="role">
        <QCSelect v-model="newUser.role" :options="roleOptions" />
      </QCFormItem>
    </QCForm>
  </QCModal>

  <QCToastContainer />
</template>
