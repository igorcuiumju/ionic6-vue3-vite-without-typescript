<template>
  <ion-page
    ><ion-header
      ><ion-toolbar
        ><ion-title>{{ t('settings') }}</ion-title></ion-toolbar
      ></ion-header
    >
    <ion-content class="ion-padding">
      <ion-list
        ><ion-item
          ><ion-select
            :label="t('theme')"
            :value="settings.theme"
            @ionChange="updateSettings({ theme: $event.detail.value })"
          >
            <ion-select-option value="system">{{
              t('system')
            }}</ion-select-option><ion-select-option value="light">{{
              t('light')
            }}</ion-select-option
            ><ion-select-option value="dark">{{ t('dark') }}</ion-select-option>
          </ion-select></ion-item
        >
        <ion-item
          ><ion-select
            :label="t('language')"
            :value="settings.language"
            @ionChange="updateSettings({ language: $event.detail.value })"
          >
            <ion-select-option value="en">English</ion-select-option
            ><ion-select-option value="ro">Română</ion-select-option>
          </ion-select></ion-item
        ></ion-list
      >
      <ion-button expand="block" router-link="/onboarding">{{ t('restart') }}</ion-button>
      <ion-text v-if="settings.error" color="danger"
        ><p role="alert">{{ t('savedError') }}</p></ion-text
      >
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
  IonList,
  IonItem,
  IonSelect,
  IonSelectOption,
  IonButton,
  IonText,
} from '@ionic/vue';
import { useI18n } from 'vue-i18n';
import { useSettings } from '../composables/useSettings';
const { t } = useI18n();
const { settings, updateSettings } = useSettings();
</script>
