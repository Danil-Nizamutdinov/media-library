import CardList from '@/components/CardList/CardList.vue'
import AuthPage from '@/pages/AuthPage/AuthPage.vue'
import HomePage from '@/pages/HomePage/HomePage.vue'
import NotFoundPage from '@/pages/NotFoundPage/NotFoundPage.vue'
import useUserStore from '@/stores/userStore'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/home',
      name: 'home',
      component: HomePage,
      meta: { requiresAuth: true },
      redirect: { name: 'home.index' },
      children: [
        {
          path: '',
          name: 'home.index',
          component: CardList,
        },
        {
          path: ':id',
          name: 'home.tab',
          component: CardList,
          props: true,
        },
      ],
    },

    {
      path: '/auth',
      name: 'auth',
      component: AuthPage,
      meta: { requiresGuest: true },
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: NotFoundPage,
    },
  ],
})

router.beforeEach(async (to, from, next) => {
  const userStore = useUserStore()

  if (localStorage.getItem('token') && !userStore.isAuth) {
    await userStore.checkAuth()
  }

  if (to.meta.requiresAuth && !userStore.isAuth) {
    next({ name: 'auth' })
    return
  }

  if (to.meta.requiresGuest && userStore.isAuth) {
    next({ name: 'home' })
    return
  }

  next()
})

export default router
