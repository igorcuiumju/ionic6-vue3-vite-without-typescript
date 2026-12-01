import { createApp } from 'vue';
import { IonicVue } from '@ionic/vue';
import App from './App.vue';
import router from './router';
import { i18n } from './i18n';
import { initializeSettings } from './composables/useSettings';
import '@ionic/vue/css/core.css';
import '@ionic/vue/css/normalize.css';
import '@ionic/vue/css/structure.css';
import '@ionic/vue/css/typography.css';
import '@ionic/vue/css/padding.css';
import '@ionic/vue/css/palettes/dark.class.css';
import './theme/variables.css';

await initializeSettings();
const app = createApp(App).use(IonicVue).use(router).use(i18n);
await router.isReady();
app.mount('#app');
