import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../api';
import { MOCK_NOTIFICATIONS } from '../mock/data';

const USE_MOCK = import.meta.env.VITE_USE_MOCK !== 'false';

export function useNotifications() {
  return useQuery({
    queryKey: ['notifications'],
    queryFn: async () => {
      if (USE_MOCK) {
        const unread = MOCK_NOTIFICATIONS.filter(n => !n.read).length;
        return { notifications: MOCK_NOTIFICATIONS, unreadCount: unread };
      }
      const res = await api.get('/notifications');
      return res.data;
    },
  });
}

export function useMarkAllRead() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      if (USE_MOCK) return;
      await api.post('/notifications/mark-all-read');
    },
    onSuccess: () => {
      qc.setQueryData(['notifications'], (old) => ({
        notifications: old?.notifications?.map(n => ({ ...n, read: true })) || [],
        unreadCount: 0,
      }));
    },
  });
}
