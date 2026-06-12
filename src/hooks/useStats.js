import { useQuery } from '@tanstack/react-query';
import api from '../api';
import { MOCK_STATS } from '../mock/data';

const USE_MOCK = import.meta.env.VITE_USE_MOCK !== 'false';

export function useStats() {
  return useQuery({
    queryKey: ['stats'],
    queryFn: async () => {
      if (USE_MOCK) return MOCK_STATS;
      const res = await api.get('/stats/performance');
      return res.data;
    },
    staleTime: 60_000,
  });
}
