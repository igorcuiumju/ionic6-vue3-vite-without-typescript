<template>
  <ion-page
    ><ion-header
      ><ion-toolbar
        ><ion-title>{{ t('onboarding') }}</ion-title></ion-toolbar
      ></ion-header
    >
    <ion-content class="ion-padding"
      ><h1>{{ t('welcome') }}</h1>
      <p>{{ t('intro') }}</p>
      <ion-text v-if="settings.error" color="danger"
        ><p>{{ t('savedError') }}</p></ion-text
      >
      <ion-button @click="finish">{{ t('onboarding') }}</ion-button>
    </ion-content>
  </ion-page>
</template>
<script setup>
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButton,
  IonText,
} from '@ionic/vue';
import { useRouter } from 'vue-router';
import { useI18n } from 'vue-i18n';
import { useSettings } from '../composables/useSettings';
const router = useRouter();
const { t } = useI18n();
const { settings, updateSettings } = useSettings();
async function finish() {
  if (await updateSettings({ onboarded: true })) router.replace('/tabs/home');
}
</script>
