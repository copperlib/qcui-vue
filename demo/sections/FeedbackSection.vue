<script setup lang="ts">
import { ref } from 'vue'
import { toast } from '../../src/main'

const modalOpen = ref(false)
const drawerOpen = ref(false)
const spinning = ref(false)
</script>

<template>
  <div class="demo-stack">
    <QCCard title="Alerts">
      <QCSpace direction="vertical" align="stretch" size="sm" fill>
        <QCAlert type="info" title="Info" description="QCUI uses CSS variables for easy theming." />
        <QCAlert type="success" title="Success" description="Library bundle built successfully." closable />
        <QCAlert type="warning" title="Warning" description="Remember to import qcui-vue/style.css." />
        <QCAlert type="danger" title="Error" description="Connection failed. Please retry." />
      </QCSpace>
    </QCCard>

    <QCCard title="Modal, Drawer, Tooltip, Popover & Toast">
      <QCSpace wrap>
        <QCButton @click="modalOpen = true">Open Modal</QCButton>
        <QCButton variant="secondary" @click="drawerOpen = true">Open Drawer</QCButton>
        <QCButton variant="outline" @click="toast.success('Saved changes!', { title: 'Success' })">
          Trigger Toast
        </QCButton>
        <QCTooltip content="Helpful tooltip hint" placement="top">
          <QCButton variant="ghost">Hover Tooltip</QCButton>
        </QCTooltip>
        <QCPopover title="Popover Title" content="Rich contextual content inside a popover.">
          <QCButton variant="outline">Click Popover</QCButton>
        </QCPopover>
      </QCSpace>
    </QCCard>

    <QCCard title="Spinner Overlay">
      <QCSpinner :loading="spinning" label="Loading data...">
        <div style="padding: 16px; border: 1px dashed var(--qc-border); border-radius: 6px">
          <QCSpace justify="between" fill>
            <span>Wrapped panel content</span>
            <QCButton size="sm" @click="spinning = !spinning">
              {{ spinning ? 'Stop' : 'Start' }} Loading
            </QCButton>
          </QCSpace>
        </div>
      </QCSpinner>
    </QCCard>

    <QCModal
      v-model="modalOpen"
      title="Confirm Action"
      @confirm="
        () => {
          modalOpen = false
          toast.info('Confirmed!')
        }
      "
    >
      Are you sure you want to deploy this component update?
    </QCModal>

    <QCDrawer v-model="drawerOpen" title="Inspector Drawer">
      <p>Side panel content with Escape key and backdrop dismissal.</p>
      <template #footer>
        <QCSpace justify="end" fill>
          <QCButton variant="outline" @click="drawerOpen = false">Close</QCButton>
        </QCSpace>
      </template>
    </QCDrawer>
  </div>
</template>

<style scoped>
.demo-stack {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>
