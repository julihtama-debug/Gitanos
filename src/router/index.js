import { createRouter, createWebHistory } from 'vue-router'

import MuseoView from '../views/MuseoView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'museo-virtual',
      component: MuseoView
    }
  ],
})

export default router
