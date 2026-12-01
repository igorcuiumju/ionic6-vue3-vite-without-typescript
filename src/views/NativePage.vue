<template>
  <ion-page
    ><ion-header
      ><ion-toolbar
        ><ion-title>{{ t('native') }}</ion-title></ion-toolbar
      ></ion-header
    >
    <ion-content class="ion-padding"
      ><ion-button @click="tryHaptic">{{ t('haptic') }}</ion-button>
      <p v-if="message" role="status">{{ message }}</p>
    </ion-content>
  </ion-page>
</template>
<script setup>
import { ref } from 'vue';
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonButton } from '@ionic/vue';
import { Capacitor } from '@capacitor/core';
import { Haptics, ImpactStyle } from '@capacitor/haptics';
import { useI18n } from 'vue-i18n';
const { t } = useI18n();
const message = ref('');
async function tryHaptic() {
  if (!Capacitor.isNativePlatform()) {
    message.value = t('webHaptic');
    return;
  }
  try {
    await Haptics.impact({ style: ImpactStyle.Light });
    message.value = '';
  } catch {
    message.value = t('webHaptic');
  }
}
</script>
