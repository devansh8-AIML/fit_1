// Supabase client - stubbed out, not required for app to function
export const supabase = {
  from: () => ({ select: () => Promise.resolve({ data: [], error: null }), delete: () => ({ eq: () => Promise.resolve({ error: null }), neq: () => Promise.resolve({ error: null }) }) }),
  channel: () => ({ on: () => ({ subscribe: () => ({}) }), }),
  removeChannel: () => {},
} as any;
