<template>
  <q-page class="flex flex-center">
    <q-card style="width: 350px;">
      <q-card-section>
        <div class="text-h6">Login</div>
      </q-card-section>

      <q-card-section>
        <q-form @submit.prevent="login">
          <q-input
            v-model="email"
            label="Email"
            type="email"
            required
          />
          <q-input
            v-model="password"
            label="Password"
            type="password"
            required
          />
          <div class="q-mt-md">
            <q-btn
              label="Login"
              type="submit"
              color="primary"
              :loading="loading"
            />
          </div>
        </q-form>
      </q-card-section>
    </q-card>
  </q-page>
</template>

<script>
import { defineComponent, ref } from 'vue';
import { useQuasar } from 'quasar';
import { useRouter } from 'vue-router';

export default defineComponent({
  name: 'LoginPage',
  setup() {
    const $q = useQuasar();
    const router = useRouter();
    const email = ref('guerrero@peru.com');
    const password = ref('12345678');
    const loading = ref(false);

    const login = async () => {
      loading.value = true;
      try {
        const response = await fetch('https://storedb-api.onrender.com/node-api/users/signin', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            email: email.value,
            password: password.value,
          }),
        });

        if (response.ok) {
          await response.json();
          $q.notify({
            color: 'positive',
            message: 'Login successful!',
          });
          router.push('/digimon');
        } else {
          $q.notify({
            color: 'negative',
            message: 'Login failed. Please check your credentials.',
          });
        }
      } catch (error) {
        console.error('Login error:', error);
        $q.notify({
          color: 'negative',
          message: 'An error occurred during login.',
        });
      } finally {
        loading.value = false;
      }
    };

    return {
      email,
      password,
      loading,
      login,
    };
  },
});
</script>
