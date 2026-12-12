<script setup lang="ts">
import { reactive, ref } from 'vue'
import {
  QCButton,
  QCCheckbox,
  QCCheckboxGroup,
  QCForm,
  QCFormItem,
  QCInput,
  QCInputNumber,
  QCRadio,
  QCRadioGroup,
  QCSelect,
  QCSlider,
  QCSpace,
  QCSwitch,
  QCTextarea,
  toast,
  type QCFormRules,
  type QCSelectOption,
} from 'qcui-vue'
import 'qcui-vue/style.css'

const formRef = ref<{ validate: () => Promise<boolean>; resetFields: () => void } | null>(null)

const model = reactive({
  name: '',
  email: '',
  role: 'dev',
  seats: 2,
  features: ['sso'],
  plan: 'pro',
  autoRenew: true,
  quota: 60,
  notes: '',
})

const roles: QCSelectOption[] = [
  { label: 'Developer', value: 'dev' },
  { label: 'Admin', value: 'admin' },
]

const rules: QCFormRules = {
  name: [
    { required: true, message: 'Name is required', trigger: 'blur' },
    { min: 2, message: 'At least 2 characters', trigger: 'change' },
  ],
  email: [
    { required: true, trigger: 'blur' },
    { pattern: /^[^@]+@[^@]+\.[^@]+$/, message: 'Invalid email', trigger: 'blur' },
  ],
}

async function onSubmit() {
  if (await formRef.value?.validate()) {
    toast.success(`Saved settings for ${model.name}`)
  }
}
</script>

<template>
  <QCForm ref="formRef" :model="model" :rules="rules" label-position="top">
    <QCFormItem label="Name" prop="name">
      <QCInput v-model="model.name" clearable />
    </QCFormItem>
    <QCFormItem label="Email" prop="email">
      <QCInput v-model="model.email" clearable />
    </QCFormItem>
    <QCFormItem label="Role" prop="role">
      <QCSelect v-model="model.role" :options="roles" searchable />
    </QCFormItem>
    <QCFormItem label="Seats" prop="seats">
      <QCInputNumber v-model="model.seats" :min="1" :max="50" />
    </QCFormItem>
    <QCFormItem label="Plan" prop="plan">
      <QCRadioGroup v-model="model.plan" variant="button">
        <QCRadio value="free" label="Free" />
        <QCRadio value="pro" label="Pro" />
      </QCRadioGroup>
    </QCFormItem>
    <QCFormItem label="Features" prop="features">
      <QCCheckboxGroup v-model="model.features">
        <QCCheckbox value="sso" label="SSO" />
        <QCCheckbox value="audit" label="Audit Logs" />
      </QCCheckboxGroup>
    </QCFormItem>
    <QCFormItem label="Auto-renew">
      <QCSwitch v-model="model.autoRenew" />
    </QCFormItem>
    <QCFormItem :label="`Quota (${model.quota}%)`">
      <QCSlider v-model="model.quota" :step="5" />
    </QCFormItem>
    <QCFormItem label="Notes">
      <QCTextarea v-model="model.notes" :maxlength="200" show-count autosize />
    </QCFormItem>
    <QCSpace>
      <QCButton type="submit" @click="onSubmit">Save</QCButton>
      <QCButton variant="outline" @click="formRef?.resetFields()">Reset</QCButton>
    </QCSpace>
  </QCForm>
</template>
