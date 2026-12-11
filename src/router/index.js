import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import { waitForPageEnter } from '@/utils/pageTransition'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  async scrollBehavior(to, from, savedPosition) {
    const isRoutePathChange = Boolean(from.matched.length) && to.path !== from.path
    if (isRoutePathChange) {
      await waitForPageEnter()
    }

    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash, behavior: 'smooth' }
    return { top: 0 }
  },
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/collections', redirect: '/collections/all-plants' },
    {
      path: '/collections/:slug',
      name: 'collection',
      component: () => import('../views/CollectionView.vue'),
    },
    {
      path: '/products/:slug',
      name: 'product',
      component: () => import('../views/ProductDetailView.vue'),
    },
    { path: '/cart', name: 'cart', component: () => import('../views/CartView.vue') },
    { path: '/checkout', name: 'checkout', component: () => import('../views/CheckoutView.vue') },
    { path: '/plant-quiz', name: 'plant-quiz', component: () => import('../views/PlantQuizView.vue') },
    {
      path: '/subscriptions',
      name: 'subscriptions',
      component: () => import('../views/SubscriptionsView.vue'),
    },
    { path: '/journal', name: 'journal', component: () => import('../views/JournalView.vue') },
    {
      path: '/journal/:slug',
      name: 'article',
      component: () => import('../views/ArticleDetailView.vue'),
    },
    { path: '/about', name: 'about', component: () => import('../views/AboutView.vue') },
    {
      path: '/shipping-faq',
      name: 'shipping-faq',
      component: () => import('../views/ShippingFaqView.vue'),
    },
    {
      path: '/corporate-gifting',
      name: 'corporate-gifting',
      component: () => import('../views/CorporateGiftingView.vue'),
    },
    { path: '/garden-club', name: 'garden-club', component: () => import('../views/GardenClubView.vue') },
    {
      path: '/account/login',
      name: 'login',
      meta: { hideLayout: true },
      component: () => import('../views/LoginView.vue'),
    },
    { path: '/login', redirect: '/account/login' },
    {
      path: '/account',
      name: 'account',
      component: () => import('../views/AccountView.vue'),
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('../views/NotFoundView.vue'),
    },
  ],
})

export default router
