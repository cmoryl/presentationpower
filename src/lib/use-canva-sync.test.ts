import { describe, expect, it, vi } from 'vitest';

vi.mock('@/integrations/supabase/client', () => ({ supabase: {} }));

import { canvaSyncIds } from './use-canva-sync';

describe('canvaSyncIds', () => {
  it('scopes, deduplicates and stabilises each page query', () => {
    expect(canvaSyncIds(['DAbbbbbbbbbb', null, 'DAaaaaaaaaaa', 'DAbbbbbbbbbb', undefined, ''])).toEqual(['DAaaaaaaaaaa', 'DAbbbbbbbbbb']);
  });
});
