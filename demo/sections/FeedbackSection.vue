<script setup lang="ts">
import { ref } from 'vue'
import { toast } from '../../src/main'
import { useDemoI18n } from '../i18n'

const { dm } = useDemoI18n()
const modalOpen = ref(false)
const drawerOpen = ref(false)
const spinning = ref(false)
</script>

<template>
  <div class="demo-stack">
    <QCCard :title="dm.gallery.feedback.alertsTitle">
      <QCSpace direction="vertical" align="stretch" size="sm" fill>
        <QCAlert
          type="info"
          :title="dm.gallery.feedback.infoTitle"
          :description="dm.gallery.feedback.infoDesc"
        />
        <QCAlert
          type="success"
          :title="dm.gallery.feedback.successTitle"
          :description="dm.gallery.feedback.successDesc"
          closable
        />
        <QCAlert
          type="warning"
          :title="dm.gallery.feedback.warningTitle"
          :description="dm.gallery.feedback.warningDesc"
        />
        <QCAlert
          type="danger"
          :title="dm.gallery.feedback.errorTitle"
          :description="dm.gallery.feedback.errorDesc"
        />
      </QCSpace>
    </QCCard>

    <QCCard :title="dm.gallery.feedback.overlaysTitle">
      <QCSpace wrap>
        <QCButton @click="modalOpen = true">{{ dm.gallery.feedback.openModal }}</QCButton>
        <QCButton variant="secondary" @click="drawerOpen = true">
          {{ dm.gallery.feedback.openDrawer }}
        </QCButton>
        <QCButton
          variant="outline"
          @click="
            toast.success(dm.gallery.feedback.toastMsg, { title: dm.gallery.feedback.toastTitle })
          "
        >
          {{ dm.gallery.feedback.triggerToast }}
        </QCButton>
        <QCTooltip :content="dm.gallery.feedback.tooltipHint" placement="top">
          <QCButton variant="ghost">{{ dm.gallery.feedback.hoverTooltip }}</QCButton>
        </QCTooltip>
        <QCPopover
          :title="dm.gallery.feedback.popoverTitle"
          :content="dm.gallery.feedback.popoverContent"
        >
          <QCButton variant="outline">{{ dm.gallery.feedback.clickPopover }}</QCButton>
        </QCPopover>
      </QCSpace>
    </QCCard>

    <QCCard :title="dm.gallery.feedback.spinnerTitle">
      <QCSpinner :loading="spinning" :label="dm.gallery.feedback.spinnerLabel">
        <div style="padding: 16px; border: 1px dashed var(--qc-border); border-radius: 6px">
          <QCSpace justify="between" fill>
            <span>{{ dm.gallery.feedback.wrappedContent }}</span>
            <QCButton size="sm" @click="spinning = !spinning">
              {{ spinning ? dm.gallery.feedback.stopLoading : dm.gallery.feedback.startLoading }}
            </QCButton>
          </QCSpace>
        </div>
      </QCSpinner>
    </QCCard>

    <QCModal
      v-model="modalOpen"
      :title="dm.gallery.feedback.modalTitle"
      @confirm="
        () => {
          modalOpen = false
          toast.info(dm.gallery.feedback.modalConfirmed)
        }
      "
    >
      {{ dm.gallery.feedback.modalBody }}
    </QCModal>

    <QCDrawer v-model="drawerOpen" :title="dm.gallery.feedback.drawerTitle">
      <p>{{ dm.gallery.feedback.drawerBody }}</p>
      <template #footer>
        <QCSpace justify="end" fill>
          <QCButton variant="outline" @click="drawerOpen = false">
            {{ dm.gallery.feedback.close }}
          </QCButton>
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
