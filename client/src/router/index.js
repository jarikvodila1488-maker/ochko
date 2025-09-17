import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/about',
    name: 'about',
    component: () => import('../views/AboutView.vue')
  },
  {
    path: '/contacts',
    name: 'contacts',
    component: () => import('../views/ContactsView.vue')
  },
  {
    path: '/doctors',
    name: 'doctors',
    component: () => import('../views/DoctorView.vue')
  },
  {
    path: '/patients',
    name: 'patients',
    component: () => import('../views/PatientsView.vue')
  },
  {
  path: '/login',
  name: 'login',
  component: () => import('../views/LoginView.vue')
  },
  {
  path: '/register', 
  name: 'register',
  component: () => import('../views/RegisterView.vue')
  },
  {
  path: '/admin',
  name: 'admin',
  component: () => import('../views/AdminView.vue')
  }
  
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router