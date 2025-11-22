<template>
  <q-page padding>
    <DigimonFilter @filter="applyFilter" />
    <div class="q-pa-md row items-start q-gutter-md">
      <q-card v-for="digimon in filteredDigimons" :key="digimon.name">
        <q-img :src="digimon.img" />
        <q-card-section>
          <div class="text-h6">{{ digimon.name }}</div>
          <div class="text-subtitle2">{{ digimon.level }}</div>
        </q-card-section>
      </q-card>
    </div>
  </q-page>
</template>

<script>
import { defineComponent, ref, onMounted, computed } from 'vue';
import DigimonFilter from '../components/DigimonFilter.vue';

export default defineComponent({
  name: 'DigimonPage',
  components: {
    DigimonFilter,
  },
  setup() {
    const digimons = ref([]);
    const filter = ref({ name: '', level: '' });

    const fetchDigimons = async () => {
      try {
        const response = await fetch('https://digimon-api.vercel.app/api/digimon');
        if (response.ok) {
          digimons.value = await response.json();
        } else {
          console.error('Failed to fetch digimons');
        }
      } catch (error) {
        console.error('An error occurred while fetching digimons', error);
      }
    };

    onMounted(fetchDigimons);

    const applyFilter = (newFilter) => {
      filter.value = newFilter;
    };

    const filteredDigimons = computed(() => {
      return digimons.value.filter(digimon => {
        const nameMatch = digimon.name.toLowerCase().includes(filter.value.name.toLowerCase());
        const levelMatch = digimon.level.toLowerCase().includes(filter.value.level.toLowerCase());
        return nameMatch && levelMatch;
      });
    });

    return {
      filteredDigimons,
      applyFilter,
    };
  },
});
</script>
