<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { toast, type QCFormRules, type QCSelectOption } from '../../src/main'
import { useDemoI18n } from '../i18n'

const { dm, formatDemo } = useDemoI18n()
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

const formRules = computed<QCFormRules>(() => ({
  username: [
    { required: true, message: dm.value.gallery.form.usernameRequired, trigger: 'blur' },
    { min: 3, message: dm.value.gallery.form.usernameMin, trigger: 'change' },
  ],
  password: [
    { required: true, message: dm.value.gallery.form.passwordRequired, trigger: 'blur' },
    { min: 6, message: dm.value.gallery.form.passwordMin, trigger: 'blur' },
  ],
}))

async function handleSubmit() {
  if (!formRef.value) return
  const valid = await formRef.value.validate()
  if (valid) {
    toast.success(formatDemo(dm.value.gallery.form.submitted, { name: formModel.username }))
  } else {
    toast.danger(dm.value.gallery.form.fixErrors)
  }
}
</script>

<template>
  <div class="demo-stack">
    <QCCard :title="dm.gallery.form.title" :subtitle="dm.gallery.form.subtitle">
      <QCForm ref="formRef" :model="formModel" :rules="formRules" label-position="top">
        <div class="demo-grid-2">
          <QCFormItem
            :label="dm.gallery.form.username"
            prop="username"
            :help="dm.gallery.form.usernameHelp"
          >
            <QCInput
              v-model="formModel.username"
              :placeholder="dm.gallery.form.usernamePlaceholder"
              clearable
            >
              <template #prefix>
                <QCIcon name="user" :size="14" />
              </template>
            </QCInput>
          </QCFormItem>

          <QCFormItem :label="dm.gallery.form.password" prop="password">
            <QCInput
              v-model="formModel.password"
              type="password"
              show-password
              :placeholder="dm.gallery.form.passwordPlaceholder"
            />
          </QCFormItem>

          <QCFormItem :label="dm.gallery.form.role" prop="role">
            <QCSelect v-model="formModel.role" :options="roleOptions" searchable clearable />
          </QCFormItem>

          <QCFormItem :label="dm.gallery.form.seats" prop="count">
            <QCInputNumber v-model="formModel.count" :min="1" :max="20" />
          </QCFormItem>
        </div>

        <QCFormItem :label="dm.gallery.form.bio" prop="bio">
          <QCTextarea
            v-model="formModel.bio"
            :placeholder="dm.gallery.form.bioPlaceholder"
            :maxlength="120"
            show-count
            clearable
          />
        </QCFormItem>

        <QCFormItem :label="dm.gallery.form.skills">
          <QCCheckboxGroup v-model="formModel.skills">
            <QCCheckbox value="vue" label="Vue 3" />
            <QCCheckbox value="ts" label="TypeScript" />
            <QCCheckbox value="vite" label="Vite" />
          </QCCheckboxGroup>
        </QCFormItem>

        <QCFormItem :label="dm.gallery.form.plan">
          <QCRadioGroup v-model="formModel.plan" variant="button">
            <QCRadio value="free" :label="dm.gallery.form.free" />
            <QCRadio value="pro" :label="dm.gallery.form.pro" />
            <QCRadio value="team" :label="dm.gallery.form.team" />
          </QCRadioGroup>
        </QCFormItem>

        <div class="demo-grid-2">
          <QCFormItem :label="dm.gallery.form.emailAlerts">
            <QCSwitch
              v-model="formModel.notifications"
              :active-text="dm.gallery.form.on"
              :inactive-text="dm.gallery.form.off"
            />
          </QCFormItem>

          <QCFormItem :label="`${dm.gallery.form.threshold} (${formModel.volume}%)`">
            <QCSlider v-model="formModel.volume" :marks="{ 0: '0%', 50: '50%', 100: '100%' }" />
          </QCFormItem>
        </div>

        <QCSpace>
          <QCButton type="submit" @click="handleSubmit">{{ dm.gallery.form.submit }}</QCButton>
          <QCButton variant="outline" @click="formRef?.resetFields()">
            {{ dm.gallery.form.reset }}
          </QCButton>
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
