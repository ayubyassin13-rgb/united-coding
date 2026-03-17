import { supabase } from './supabase';

export const trackVisit = async (path: string) => {
  try {
    const { error } = await supabase
      .from('site_visits')
      .insert([{ 
        page_path: path, 
        session_id: getSessionId() 
      }]);
    if (error) throw error;
  } catch (err) {
    console.error('Failed to track visit:', err);
  }
};

export const getVisitCount = async (): Promise<number> => {
  try {
    const { count, error } = await supabase
      .from('site_visits')
      .select('*', { count: 'exact', head: true });
    
    if (error) throw error;
    return count || 0;
  } catch (err) {
    console.error('Failed to get visit count:', err);
    return 0;
  }
};

export const getUniqueVisitorCount = async (): Promise<number> => {
  try {
    const { data, error } = await supabase
      .from('unique_visitor_count')
      .select('total_unique_visitors')
      .single();
    
    if (error) throw error;
    return data?.total_unique_visitors || 0;
  } catch (err) {
    console.error('Failed to get unique visitor count:', err);
    return 0;
  }
};

function getSessionId() {
  if (typeof window === 'undefined') return 'server';
  let sessionId = sessionStorage.getItem('site_session_id');
  if (!sessionId) {
    sessionId = crypto.randomUUID();
    sessionStorage.setItem('site_session_id', sessionId);
  }
  return sessionId;
}