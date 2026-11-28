'use client';
import { useMemo, useState, useSyncExternalStore } from 'react';
import { normalizeProduct, type Product } from '@/lib/products/model';

const key = 'petsquare-product-shortlist-v1';
function subscribe(callback: () => void) {
  window.addEventListener('storage', callback); window.addEventListener('product-shortlist', callback);
  return () => { window.removeEventListener('storage', callback); window.removeEventListener('product-shortlist', callback); };
}
export default function useProductShortlist(list: 'favorites' | 'shopping' = 'favorites') {
  const storageKey = list === 'shopping' ? 'petsquare-shopping-list-v1' : key;
  const raw = useSyncExternalStore(subscribe, () => {
    try { return localStorage.getItem(storageKey) || '[]'; } catch { return '[]'; }
  }, () => '[]');
  const [storageError, setError] = useState('');
  const saved = useMemo(() => {
    try {
      const parsed: unknown = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed.slice(0, 100).flatMap(row => {
        if (!row || typeof row !== 'object' || typeof row.id !== 'string' || !['vendor', 'zooplus', 'demo'].includes(row.source)) return [];
        const item = normalizeProduct(row.id, { ...row, original_price: row.originalPrice }, row.checkedAt, row.source, 0);
        return item ? [{ ...item, id: row.id }] : [];
      });
    } catch { return []; }
  }, [raw]);
  function toggle(product: Product) {
    const exists = saved.some(item => item.id === product.id);
    if (!exists && saved.length >= 100) { setError('Your shortlist is full. Remove an item before saving another.'); return; }
    try {
      localStorage.setItem(storageKey, JSON.stringify(exists ? saved.filter(item => item.id !== product.id) : [...saved, product]));
      window.dispatchEvent(new Event('product-shortlist')); setError('');
      return exists ? 'removed' : 'added';
    } catch { setError('This browser could not save your shortlist. Please allow local storage and try again.'); }
  }
  return { saved, toggle, storageError };
}
