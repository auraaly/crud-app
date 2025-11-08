import { createRouter, createWebHistory } from '@ionic/vue-router'
import { RouteRecordRaw } from 'vue-router'
import UserTable from '@/components/UserTable.vue'

const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    name: 'UserTable',
    component: UserTable
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

export default router
