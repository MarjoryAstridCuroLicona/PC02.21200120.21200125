<template>
  <q-form @submit.prevent="emitFilter" class="q-gutter-md">
    <q-input v-model="filter.name" label="Filter by Name" />
    <q-input v-model="filter.level" label="Filter by Level" />
    <q-btn label="Filter" type="submit" color="primary" />
  </q-form>
</template>

<script>
import { defineComponent, ref } from 'vue';

export default defineComponent({
  name: 'DigimonFilter',
  emits: ['filter'],
  setup(_, { emit }) {
    const filter = ref({ name: '', level: '' });

    const emitFilter = () => {
      emit('filter', { ...filter.value });
    };

    return {
      filter,
      emitFilter,
    };
  },
});
</script>
