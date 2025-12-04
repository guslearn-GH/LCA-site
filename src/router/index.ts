import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router';
// @ts-ignore
import HomeView from '../views/HomeView.vue';
// @ts-ignore
import SupportView from '../views/SupportView.vue';
// @ts-ignore
import NotFoundView from '../views/NotFoundView.vue';

const routes: Array<RouteRecordRaw> = [
    {
        path: '/',
        name: 'home',
        component: HomeView
    },
    {
        path: '/support',
        name: 'support',
        component: SupportView
    },
    {
        path: '/:pathMatch(.*)*',
        name: 'not-found',
        component: NotFoundView
    }
];

const router = createRouter({
    history: createWebHistory(),
    routes
});

export default router;
