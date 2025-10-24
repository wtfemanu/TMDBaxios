import { reactive, computed } from 'vue';
import { defineStore } from 'pinia';
import api from '@/plugins/axios';

export const usetvStore = defineStore('tv', () => {
  const state = reactive({
    currenttv: {},
  });

  const currenttv = computed(() => state.currenttv);

  const gettvDetail = async (tvId) => {
    const response = await api.get(`tv/${tvId}`);
    state.currenttv = response.data;
  };

  return { currenttv, gettvDetail };
});
