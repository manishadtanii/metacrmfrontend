/**
 * useLeads.js — React Query Hooks for Leads API
 *
 * Provides reusable data-fetching and mutation hooks
 * for the lead management endpoints.
 */

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../api/axios';

/* ═══════════════════════════════════════════
   Queries
   ═══════════════════════════════════════════ */

/**
 * Fetch paginated / filtered leads list.
 * @param {Object} filters — { status, source, search, page, limit, sort }
 */
export function useLeads(filters = {}) {
  return useQuery({
    queryKey: ['leads', filters],
    queryFn: async () => {
      const { data } = await api.get('/leads', { params: filters });
      // Backend wraps in { success, data, meta }
      return {
        leads: data?.data ?? [],
        meta: data?.meta ?? { page: 1, limit: 20, total: 0, totalPages: 0 },
      };
    },
    keepPreviousData: true,
    staleTime: 30_000, // 30 seconds
  });
}

/**
 * Fetch aggregate stats (total, by-status counts, conversion rate, etc.).
 */
export function useLeadStats() {
  return useQuery({
    queryKey: ['leads', 'stats'],
    queryFn: async () => {
      const { data } = await api.get('/leads/stats');
      // Transform backend shape into what the dashboard expects
      const raw = data?.data ?? data ?? {};
      return {
        total: raw.total ?? 0,
        newToday: raw.today ?? 0,
        qualified: raw.byStatus?.qualified ?? 0,
        converted: raw.byStatus?.converted ?? 0,
        byStatus: raw.byStatus ?? {},
        recentLeads: raw.recentLeads ?? [],
      };
    },
    staleTime: 60_000, // 1 minute
  });
}

/**
 * Fetch chart data — leads created over the last N days.
 * @param {number} days — look-back window (default 30)
 */
export function useLeadChart(days = 30) {
  return useQuery({
    queryKey: ['leads', 'chart', days],
    queryFn: async () => {
      const { data } = await api.get('/leads/chart', { params: { days } });
      // Backend wraps in { success, data } — extract the array
      return data?.data ?? data ?? [];
    },
    staleTime: 120_000, // 2 minutes
  });
}


/* ═══════════════════════════════════════════
   Mutations
   ═══════════════════════════════════════════ */

/**
 * Update a lead's status.
 * Expects: { id, status }
 */
export function useUpdateLeadStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, status }) => {
      const { data } = await api.patch(`/leads/${id}/status`, { status });
      return data;
    },
    onSuccess: () => {
      // Invalidate leads & stats so UI refreshes
      queryClient.invalidateQueries({ queryKey: ['leads'] });
    },
  });
}

/**
 * Add a note to a lead.
 * Expects: { id, text }
 */
export function useAddNote() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, text }) => {
      const { data } = await api.post(`/leads/${id}/notes`, { text });
      return data;
    },
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: ['leads'] });
    },
  });
}
