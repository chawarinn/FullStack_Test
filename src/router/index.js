import { createRouter, createWebHistory } from 'vue-router'
import LoginForm from '../components/LoginForm.vue'
import UserDashboard from '../views/UserDashboard.vue'

const routes = [
  { path: '/login', name: 'login', component: LoginForm, meta: { public: true } },
  { path: '/', name: 'dashboard', component: UserDashboard }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach((to) => {
  const authed = localStorage.getItem('auth') === 'true'
  if (!to.meta.public && !authed) {
    return { name: 'login' }
  }
  if (to.name === 'login' && authed) {
    return { name: 'dashboard' }
  }
})

export default router
