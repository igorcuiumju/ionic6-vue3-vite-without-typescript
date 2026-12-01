<template>
  <ion-page
    ><ion-tabs
      ><ion-router-outlet />
      <ion-tab-bar slot="bottom">
        <ion-tab-button tab="home" href="/tabs/home"
          ><ion-icon :icon="homeOutline" /><ion-label>{{ t('home') }}</ion-label></ion-tab-button
        >
        <ion-tab-button tab="native" href="/tabs/native"
          ><ion-icon :icon="phonePortraitOutline" /><ion-label>{{
            t('native')
          }}</ion-label></ion-tab-button
        >
        <ion-tab-button tab="settings" href="/tabs/settings"
          ><ion-icon :icon="settingsOutline" /><ion-label>{{
            t('settings')
          }}</ion-label></ion-tab-button
        >
      </ion-tab-bar>
    </ion-tabs></ion-page
  >
</template>
<script setup>
import {
  IonPage,
  IonTabs,
  IonRouterOutlet,
  IonTabBar,
  IonTabButton,
  IonIcon,
  IonLabel,
} from '@ionic/vue';
import { homeOutline, phonePortraitOutline, settingsOutline } from 'ionicons/icons';
import { useI18n } from 'vue-i18n';
const { t } = useI18n();
</script>
