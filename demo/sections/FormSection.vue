<script setup lang="ts">
import { reactive, ref } from 'vue'
import { toast, type QCFormRules, type QCSelectOption } from '../../src/main'

const formRef = ref<{ validate: () => Promise<boolean>; resetFields: () => void } | null>(null)

const formModel = reactive({
  username: '',
  password: '',
  bio: '',
  count: 2,
  role: 'dev',
  skills: ['vue', 'ts'],
  plan: 'pro',
  notifications: true,
  volume: 45,
})

const roleOptions: QCSelectOption[] = [
  { label: 'Developer', value: 'dev' },
  { label: 'Designer', value: 'design' },
  { label: 'Product Manager', value: 'pm' },
  { label: 'Disabled Option', value: 'disabled', disabled: true },
]

const formRules: QCFormRules = {
  username: [
    { required: true, message: 'Username is required', trigger: 'blur' },
    { min: 3, message: 'At least 3 characters', trigger: 'change' },
  ],
  password: [
    { required: true, message: 'Password is required', trigger: 'blur' },
    { min: 6, message: 'At least 6 characters', trigger: 'blur' },
  ],
}

async function handleSubmit() {
  if (!formRef.value) return
  const valid = await formRef.value.validate()
  if (valid) {
    toast.success(`Submitted profile for ${formModel.username}`)
  } else {
    toast.danger('Please fix the highlighted validation errors.')
  }
}
</script>

<template>
  <div class="demo-stack">
    <QCCard title="Inputs & Form Validation" subtitle="Live QCForm + QCFormItem validation with controls">
      <QCForm ref="formRef" :model="formModel" :rules="formRules" label-position="top">
        <div class="demo-grid-2">
          <QCFormItem label="Username" prop="username" help="3+ characters">
            <QCInput v-model="formModel.username" placeholder="Enter username" clearable>
              <template #prefix>
                <QCIcon name="user" :size="14" />
              </template>
            </QCInput>
          </QCFormItem>

          <QCFormItem label="Password" prop="password">
            <QCInput
              v-model="formModel.password"
              type="password"
              show-password
              placeholder="Enter password"
            />
          </QCFormItem>

          <QCFormItem label="Role" prop="role">
            <QCSelect v-model="formModel.role" :options="roleOptions" searchable clearable />
          </QCFormItem>

          <QCFormItem label="Seats" prop="count">
            <QCInputNumber v-model="formModel.count" :min="1" :max="20" />
          </QCFormItem>
        </div>

        <QCFormItem label="Bio" prop="bio">
          <QCTextarea
            v-model="formModel.bio"
            placeholder="Tell us about your team..."
            :maxlength="120"
            show-count
            clearable
          />
        </QCFormItem>

        <QCFormItem label="Skills">
          <QCCheckboxGroup v-model="formModel.skills">
            <QCCheckbox value="vue" label="Vue 3" />
            <QCCheckbox value="ts" label="TypeScript" />
            <QCCheckbox value="vite" label="Vite" />
          </QCCheckboxGroup>
        </QCFormItem>

        <QCFormItem label="Plan">
          <QCRadioGroup v-model="formModel.plan" variant="button">
            <QCRadio value="free" label="Free" />
            <QCRadio value="pro" label="Pro" />
            <QCRadio value="team" label="Team" />
          </QCRadioGroup>
        </QCFormItem>

        <div class="demo-grid-2">
          <QCFormItem label="Email Alerts">
            <QCSwitch v-model="formModel.notifications" active-text="On" inactive-text="Off" />
          </QCFormItem>

          <QCFormItem :label="`Threshold (${formModel.volume}%)`">
            <QCSlider v-model="formModel.volume" :marks="{ 0: '0%', 50: '50%', 100: '100%' }" />
          </QCFormItem>
        </div>

        <QCSpace>
          <QCButton type="submit" @click="handleSubmit">Validate &amp; Submit</QCButton>
          <QCButton variant="outline" @click="formRef?.resetFields()">Reset</QCButton>
        </QCSpace>
      </QCForm>
    </QCCard>
  </div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.demo-grid-2 {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 14px;
}
</style>
