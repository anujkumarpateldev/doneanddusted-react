import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../api';
import { MOCK_TASKS } from '../mock/data';

const USE_MOCK = import.meta.env.VITE_USE_MOCK !== 'false';

export function useTasks(filter = 'all') {
  return useQuery({
    queryKey: ['tasks', filter],
    queryFn: async () => {
      if (USE_MOCK) {
        const tasks = filter === 'all' ? MOCK_TASKS : MOCK_TASKS.filter(t => t.tag === filter);
        const done = tasks.filter(t => t.done).length;
        return { tasks, meta: { total: tasks.length, doneToday: done, openCount: tasks.length - done } };
      }
      const params = filter !== 'all' ? { tag: filter } : {};
      const res = await api.get('/tasks', { params });
      return res.data;
    },
  });
}

export function useCompleteTask() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (taskId) => {
      if (USE_MOCK) return { id: taskId, done: true };
      const res = await api.patch(`/tasks/${taskId}/complete`);
      return res.data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['tasks'] }),
  });
}

export function useCreateTask() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (task) => {
      if (USE_MOCK) return { ...task, id: Date.now() };
      const res = await api.post('/tasks', task);
      return res.data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['tasks'] }),
  });
}

export function useDeleteTask() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (taskId) => {
      if (USE_MOCK) return;
      await api.delete(`/tasks/${taskId}`);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['tasks'] }),
  });
}

export function useToggleSubtask() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ taskId, subId }) => {
      if (USE_MOCK) return { taskId, subId };
      const res = await api.patch(`/tasks/${taskId}/subtasks/${subId}`);
      return res.data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['tasks'] }),
  });
}
