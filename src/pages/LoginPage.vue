<template>
  <q-page class="flex flex-center bg-grey-2">
    <q-card style="width: 350px;" class="q-pa-sm shadow-2">
      <q-card-section class="text-center">
        <div class="text-h6 text-weight-bold">Login</div>
        <div class="text-subtitle2 text-grey-8">Accede para ver la lista de Digimon</div>
      </q-card-section>

      <q-card-section>
        <q-form @submit.prevent="login">
          <q-input
            class="q-mb-md"
            v-model="email"
            label="Email"
            type="email"
            outlined
            dense
            required
          />
          <q-input
            v-model="password"
            label="Password"
            type="password"
            outlined
            dense
            required
          />
          <div class="q-mt-lg">
            <q-btn
              label="Login"
              type="submit"
              color="primary"
              class="full-width"
              :loading="loading"
              unelevated
            />
          </div>
        </q-form>
      </q-card-section>
    </q-card>
  </q-page>
</template>

<script setup>
import { ref } from 'vue';
import { useQuasar } from 'quasar';
import { useRouter } from 'vue-router';

const $q = useQuasar();
const router = useRouter();
const email = ref('guerrero@peru.com');
const password = ref('12345678');
const loading = ref(false);

const login = async () => {
  if (!email.value || !password.value) {
      $q.notify({ color: 'negative', message: 'Por favor, ingresa email y contraseña.' });
      return;
  }

  loading.value = true;
  try {
    const response = await fetch('https://storedb-api.onrender.com/node-api/users/signin', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: email.value, password: password.value }),
    });

    const data = await response.json();

    if (response.ok && data.token) {
      // 1. Guardar el token para "recordar" la sesión
      localStorage.setItem('user-token', data.token);

      $q.notify({
        color: 'positive',
        message: '¡Login exitoso!',
        icon: 'check_circle'
      });

      // 2. Redirigir al usuario a la página de Digimon
      router.push('/digimon');
    } else {
      // Si la API devuelve un error, lo mostramos
      const errorMessage = data.error || 'Credenciales incorrectas.';
      throw new Error(errorMessage);
    }
  } catch (error) {
    localStorage.removeItem('user-token'); // Limpiar token si hubo error
    $q.notify({ color: 'negative', message: error.message, icon: 'report_problem' });
  } finally {
    loading.value = false;
  }
};
</script>
