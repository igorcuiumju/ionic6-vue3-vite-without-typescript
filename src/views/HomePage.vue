<template>
  <ion-page
    ><ion-header
      ><ion-toolbar
        ><ion-title>{{ t('home') }}</ion-title></ion-toolbar
      ></ion-header
    >
    <ion-content class="ion-padding"
      ><h1>{{ t('welcome') }}</h1>
      <p>{{ t('intro') }}</p>
      <ion-button v-if="!settings.onboarded" router-link="/onboarding">{{
        t('onboarding')
      }}</ion-button>
    </ion-content>
  </ion-page>
</template>
<script setup>
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonButton } from '@ionic/vue';
import { useI18n } from 'vue-i18n';
import { useSettings } from '../composables/useSettings';
const { t } = useI18n();
const { settings } = useSettings();
</script>
