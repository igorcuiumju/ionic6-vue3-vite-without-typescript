import { createRouter, createWebHistory } from '@ionic/vue-router';
import TabsPage from '../views/TabsPage.vue';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', redirect: '/tabs/home' },
    { path: '/onboarding', component: () => import('../views/OnboardingPage.vue') },
    {
      path: '/tabs',
      component: TabsPage,
      children: [
        { path: '', redirect: '/tabs/home' },
        { path: 'home', component: () => import('../views/HomePage.vue') },
        { path: 'native', component: () => import('../views/NativePage.vue') },
        { path: 'settings', component: () => import('../views/SettingsPage.vue') },
      ],
    },
  ],
});
export default router;
