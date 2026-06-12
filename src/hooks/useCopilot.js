import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../api';
import { MOCK_MESSAGES } from '../mock/data';

const USE_MOCK = import.meta.env.VITE_USE_MOCK !== 'false';

const QUICK_REPLIES = {
  briefing: "Briefing, 14:00 — your energy peak starts now. I've locked a 2.5h deep-work block for Onboarding v2. 5 critical-path items this week; 3 land before Friday.",
  critical: "Critical path: Onboarding v2 → blocks tomorrow's demo. Everything else can slip 24h. PR #482 already merged.",
  rust: "Slotting Rust ch.7 at 17:00 today — 45-minute focused block. I've moved the blog draft to Sunday.",
  friday: "Friday cleared. Postgres migration moved to 9:30 AM, Demo Friday kept at 4 PM. Rest of the day is yours.",
};

export function useCopilotMessages() {
  return useQuery({
    queryKey: ['copilot-messages'],
    queryFn: async () => {
      if (USE_MOCK) return { messages: MOCK_MESSAGES };
      const res = await api.get('/copilot/messages');
      return res.data;
    },
  });
}

export function useSendMessage() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ text, quickAction }) => {
      if (USE_MOCK) {
        const reply = QUICK_REPLIES[quickAction] || `Processing: "${text}" — I'll slot it into your schedule based on priority and energy.`;
        return { userMsg: { id: Date.now(), role: 'user', text }, aiMsg: { id: Date.now() + 1, role: 'ai', text: reply } };
      }
      const endpoint = quickAction ? `/copilot/${quickAction}` : '/copilot/message';
      const res = await api.post(endpoint, { text });
      return res.data;
    },
    onSuccess: (data) => {
      qc.setQueryData(['copilot-messages'], (old) => {
        const msgs = old?.messages || [];
        const newMsgs = data.userMsg ? [...msgs, data.userMsg, data.aiMsg] : [...msgs, data.message || data.aiMsg];
        return { messages: newMsgs };
      });
    },
  });
}
