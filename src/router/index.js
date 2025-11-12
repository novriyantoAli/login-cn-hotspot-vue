import { createRouter, createWebHistory } from 'vue-router';
import { useAuthStore } from '../stores/auth';

const routes = [
  { path: '/', name: 'Login', component: function () { return import('../views/Login.vue'); } },
  { path: '/signup', name: 'Signup', component: function ()  { return import('../views/Signup.vue');} },
  { path: '/product', name: 'Product', component: function () { return import('../views/Product.vue');}, meta: {requiresAuth: true} },
  { path: '/recent', name: 'Recent', component: function ()  { return import('../views/Recent.vue');}, meta: {requiresAuth: true} },
  { path: '/profile', name: 'Profile', component: function () { return import('../views/Profile.vue');}, meta: {requiresAuth: true} },
  { path: '/status', name: 'Status', component: function () { return import('../views/Status.vue');} },
  { path: '/connected', name: 'Connected', component: function () { return import('../views/Connected.vue');} },
  { path: '/:pathMatch(.*)*', name: 'NotFound', component: function () { return import('../views/NotFound.vue');} }, 
]

const router = createRouter({ history: createWebHistory(), routes });

router.beforeEach((to, from, next) => {
  const auth = useAuthStore();  
  if (to.meta.requiresAuth && (auth.$state.token === null)) {
    next('/signup')
  } else {
    next()
  }
});

export default router;


