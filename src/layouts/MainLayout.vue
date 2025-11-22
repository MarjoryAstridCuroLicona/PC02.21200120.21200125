<template>
  <q-layout view="lHh Lpr lFf">
    <q-header elevated>
      <q-toolbar>
        <q-btn flat dense round icon="menu" aria-label="Menu" @click="toggleLeftDrawer" />

        <q-toolbar-title> Digimon App </q-toolbar-title>

        <q-btn flat round dense icon="logout" @click="confirmLogout" aria-label="Cerrar Sesión">
          <q-tooltip>Cerrar Sesión</q-tooltip>
        </q-btn>

      </q-toolbar>
    </q-header>

    <q-drawer v-model="leftDrawerOpen" show-if-above bordered>
      <q-list>
        <q-item-label header> Menú </q-item-label>

        <q-item clickable v-ripple @click="confirmLogout">
          <q-item-section avatar>
            <q-icon name="logout" />
          </q-item-section>
          <q-item-section>
            <q-item-label>Cerrar Sesión</q-item-label>
          </q-item-section>
        </q-item>

      </q-list>
    </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useQuasar } from 'quasar';

const leftDrawerOpen = ref(false);
const router = useRouter();
const $q = useQuasar();

function toggleLeftDrawer() {
  leftDrawerOpen.value = !leftDrawerOpen.value;
}

function logout() {
  localStorage.removeItem('user-token');
  $q.notify({
    color: 'positive',
    message: 'Sesión cerrada exitosamente.',
    icon: 'check_circle'
  });
  router.replace('/login');
}

function confirmLogout() {
  $q.dialog({
    title: 'Confirmar',
    message: '¿Estás seguro de que quieres cerrar la sesión?',
    persistent: true,
    ok: { label: 'Cerrar Sesión', color: 'negative', push: true },
    // La clave 'cancel' ahora solo se define una vez, como un objeto.
    cancel: { label: 'Cancelar', color: 'primary', flat: true, push: true },
  }).onOk(logout);
}
</script>
