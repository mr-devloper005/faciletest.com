import type { AdSkin } from '@/lib/ads/ad-frame'

export const adSkin: AdSkin = {
  radius: '16px',
  border: '1px solid rgba(45,212,191,0.12)',
  shadow: '0 8px 30px rgba(0,0,0,0.3)',
  background: '#111a13',
  labelClassName: 'bg-[#2dd4bf] text-[#080d0a]',
}

export const adSkinBySlot: Partial<Record<string, AdSkin>> = {
  sidebar: { radius: '12px', shadow: 'none', border: '1px solid rgba(45,212,191,0.1)' },
  popup: { radius: '20px' },
  header: { radius: '16px', background: '#0e1610' },
  rail: { radius: '14px' },
  feature: { radius: '18px' },
  interstitial: { radius: '20px', shadow: '0 20px 60px rgba(0,0,0,0.6)' },
  anchor: { radius: '12px', shadow: '0 6px 24px rgba(0,0,0,0.4)' },
}

export function skinFor(slot: string): AdSkin {
  return { ...adSkin, ...(adSkinBySlot[slot] ?? {}) }
}
