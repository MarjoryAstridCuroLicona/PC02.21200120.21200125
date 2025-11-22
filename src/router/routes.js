const routes = [
  {
    // Las rutas de la aplicación principal que usan el MainLayout
    path: '/',
    component: () => import('layouts/MainLayout.vue'),
    children: [
      { path: '', redirect: '/digimon' }, // Redirige de la raíz a la página de Digimon
      { path: 'digimon', name: 'digimon', component: () => import('pages/DigimonPage.vue') }
    ]
  },
  {
    // La ruta de Login es independiente y no usa el MainLayout
    path: '/login',
    name: 'login',
    component: () => import('pages/LoginPage.vue')
  },

  // Esta ruta siempre al final para el error 404
  {
    path: '/:catchAll(.*)*',
    component: () => import('pages/ErrorNotFound.vue')
  }
]

export default routes
