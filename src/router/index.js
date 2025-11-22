import { route } from 'quasar/wrappers'
import { createRouter, createMemoryHistory, createWebHistory, createWebHashHistory } from 'vue-router'
import routes from './routes'

export default route(function (/* { store, ssrContext } */) {
  const createHistory = process.env.SERVER
    ? createMemoryHistory
    : process.env.VUE_ROUTER_MODE === 'history'
      ? createWebHistory
      : createWebHashHistory

  const Router = createRouter({
    scrollBehavior: () => ({ left: 0, top: 0 }),
    routes,
    history: createHistory(process.env.VUE_ROUTER_BASE),
  })

  // --- ¡GUARDIÁN DE SEGURIDAD GLOBAL! ---
  Router.beforeEach((to, from, next) => {
    const isAuthenticated = !!localStorage.getItem('user-token');
    const isGoingToLoginPage = to.name === 'login';

    // CASO 1: El usuario NO está logueado y NO va a la página de login.
    if (!isAuthenticated && !isGoingToLoginPage) {
      // Lo mandamos al login.
      next({ name: 'login' });
    }
    // CASO 2: El usuario SÍ está logueado y está intentando ir al login.
    else if (isAuthenticated && isGoingToLoginPage) {
       // Lo mandamos a la página de Digimon para que no vea el login de nuevo.
      next({ name: 'digimon' });
    }
    // CASO 3: En cualquier otra situación, lo dejamos pasar.
    else {
      next();
    }
  });

  return Router
})
