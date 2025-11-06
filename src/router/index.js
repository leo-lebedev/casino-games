import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import LoginView from '@/views/LoginView.vue'
import HomeView from '@/views/HomeView.vue'

const routes = [
  {
    path: '/',
    redirect: '/login'
  },
  {
    path: '/login',
    name: 'login',
    component: LoginView,
    meta: { requiresGuest: true }
  },
  {
    path: '/home',
    name: 'home',
    component: HomeView,
    meta: { requiresAuth: true }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// Navigation guard для защиты маршрутов
router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()

  // Если маршрут требует авторизации
  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    next('/login')
  }
  // Если маршрут для гостей (например, login) и пользователь уже авторизован
  else if (to.meta.requiresGuest && authStore.isAuthenticated) {
    next('/home')
  }
  // Иначе разрешаем переход
  else {
    next()
  }
})

export default router
