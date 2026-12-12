import { createRouter, createWebHistory } from "vue-router";
import {useUserStore} from "../stores/UserStore.ts";
import HomePage from "../views/HomePage.vue";
import FilmePage from "../views/FilmePage.vue";

const routes = [
    // publicas
    {
        path: "/",
        component: HomePage,
        name: "Home",
        meta: {requiresAuth: false},
    },
    {
        path: "/filme/:id",
        component: FilmePage,
        name: "Filme",
        meta: {requiresAuth: false},
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

router.beforeEach((to, from, next) => {
    // Pega o token salvo no navegador
    const token = useUserStore();
    const userLogged = !!token.user;

    // Rotas privadas
    if (to.meta.requiresAuth && !userLogged) {
        next("/Login");
        return;
    } else if (
        userLogged && 
        (
            to.path == "/Login" ||
            to.path == "/Register"
        )
    ) {
        next("/");
        return;
    }

    next();
});

export default router;