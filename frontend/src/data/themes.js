// ─── THEMES ────────────────────────────────────────────────────────────────
// To add a new theme, append an object to the THEMES array below.
// Fields:
//   id           – unique string
//   name         – display name
//   category     – 'minimal'|'dark'|'creator'|'music'|'medical'|'travel'|
//                  'business'|'fitness'|'food'|'fashion'|'gradient'|'gaming'
//   bg           – CSS background value (color, gradient, or 'animated')
//   bgAnim       – true → slow animated gradient shift
//   text         – main text color
//   subtext      – secondary text color
//   buttonBg     – link button background
//   buttonText   – link button text color
//   buttonRadius – CSS border-radius for buttons
//   accent       – highlight / accent color
//   font         – CSS font-family string
//   iconPack     – id from ICON_PACKS (or 'none')

export const THEMES = [
  // ── MINIMAL / LIGHT ────────────────────────────────────────────────────
  {
    id: 'snow-white', name: 'Snow White', category: 'minimal',
    bg: '#ffffff', bgAnim: false,
    text: '#111111', subtext: '#777777',
    buttonBg: '#111111', buttonText: '#ffffff', buttonRadius: '12px',
    accent: '#6366f1', font: 'Inter, sans-serif', iconPack: 'none',
  },
  {
    id: 'soft-gray', name: 'Soft Gray', category: 'minimal',
    bg: '#f5f5f7', bgAnim: false,
    text: '#1d1d1f', subtext: '#6e6e73',
    buttonBg: '#1d1d1f', buttonText: '#f5f5f7', buttonRadius: '14px',
    accent: '#0071e3', font: 'Inter, sans-serif', iconPack: 'none',
  },
  {
    id: 'cream', name: 'Warm Cream', category: 'minimal',
    bg: '#fdf6ec', bgAnim: false,
    text: '#2c1810', subtext: '#8b6e5c',
    buttonBg: '#c8956c', buttonText: '#ffffff', buttonRadius: '10px',
    accent: '#c8956c', font: '"Georgia", serif', iconPack: 'none',
  },
  {
    id: 'pearl', name: 'Pearl', category: 'minimal',
    bg: '#f9f7f4', bgAnim: false,
    text: '#2d2926', subtext: '#9e9690',
    buttonBg: '#2d2926', buttonText: '#f9f7f4', buttonRadius: '8px',
    accent: '#b8a99a', font: 'Inter, sans-serif', iconPack: 'none',
  },
  {
    id: 'nordic', name: 'Nordic', category: 'minimal',
    bg: '#eceff4', bgAnim: false,
    text: '#2e3440', subtext: '#6b7a99',
    buttonBg: '#5e81ac', buttonText: '#ffffff', buttonRadius: '12px',
    accent: '#5e81ac', font: 'Inter, sans-serif', iconPack: 'none',
  },

  // ── DARK ───────────────────────────────────────────────────────────────
  {
    id: 'midnight', name: 'Midnight', category: 'dark',
    bg: '#0f111a', bgAnim: false,
    text: '#e0e6f0', subtext: '#6b7a99',
    buttonBg: '#1e2235', buttonText: '#e0e6f0', buttonRadius: '12px',
    accent: '#7c8cf8', font: 'Inter, sans-serif', iconPack: 'stars',
  },
  {
    id: 'obsidian', name: 'Obsidian', category: 'dark',
    bg: '#0a0a0a', bgAnim: false,
    text: '#ffffff', subtext: '#888888',
    buttonBg: '#1a1a1a', buttonText: '#ffffff', buttonRadius: '10px',
    accent: '#ffffff', font: 'Inter, sans-serif', iconPack: 'none',
  },
  {
    id: 'dark-slate', name: 'Dark Slate', category: 'dark',
    bg: '#1e2433', bgAnim: false,
    text: '#dde3f0', subtext: '#7a8aaa',
    buttonBg: '#2d3650', buttonText: '#dde3f0', buttonRadius: '14px',
    accent: '#60a5fa', font: 'Inter, sans-serif', iconPack: 'none',
  },
  {
    id: 'deep-purple-dark', name: 'Deep Purple', category: 'dark',
    bg: '#12082a', bgAnim: false,
    text: '#e8d8ff', subtext: '#9b7dc8',
    buttonBg: '#2d1b69', buttonText: '#e8d8ff', buttonRadius: '12px',
    accent: '#a855f7', font: 'Inter, sans-serif', iconPack: 'stars',
  },
  {
    id: 'night-forest', name: 'Night Forest', category: 'dark',
    bg: '#071a0e', bgAnim: false,
    text: '#c8f0d8', subtext: '#5a8a6a',
    buttonBg: '#0f3520', buttonText: '#c8f0d8', buttonRadius: '12px',
    accent: '#22c55e', font: 'Inter, sans-serif', iconPack: 'none',
  },

  // ── CREATOR / YOUTUBE ──────────────────────────────────────────────────
  {
    id: 'creator-dark', name: 'Creator Dark', category: 'creator',
    bg: '#0f0f0f', bgAnim: false,
    text: '#ffffff', subtext: '#aaaaaa',
    buttonBg: 'rgba(255,68,68,0.2)', buttonText: '#ff6b6b', buttonRadius: '12px',
    accent: '#ff4444', font: 'Inter, sans-serif', iconPack: 'creator',
  },
  {
    id: 'studio-red', name: 'Studio Red', category: 'creator',
    bg: 'linear-gradient(160deg,#1a0000,#2d0000)', bgAnim: false,
    text: '#ffffff', subtext: '#ff9999',
    buttonBg: '#ff0000', buttonText: '#ffffff', buttonRadius: '8px',
    accent: '#ff0000', font: 'Inter, sans-serif', iconPack: 'creator',
  },
  {
    id: 'vlog-warm', name: 'Vlog Warm', category: 'creator',
    bg: 'linear-gradient(135deg,#1a1000,#2d2000)', bgAnim: false,
    text: '#fff4d6', subtext: '#c8a96e',
    buttonBg: '#e8a020', buttonText: '#000000', buttonRadius: '10px',
    accent: '#e8a020', font: 'Inter, sans-serif', iconPack: 'creator',
  },
  {
    id: 'neon-creator', name: 'Neon Creator', category: 'creator',
    bg: '#050510', bgAnim: true,
    text: '#ffffff', subtext: '#00fff5aa',
    buttonBg: 'rgba(0,255,245,0.15)', buttonText: '#00fff5', buttonRadius: '12px',
    accent: '#00fff5', font: '"Space Grotesk", Inter, sans-serif', iconPack: 'creator',
  },
  {
    id: 'film-noir', name: 'Film Noir', category: 'creator',
    bg: '#111111', bgAnim: false,
    text: '#f0e6d0', subtext: '#8c7a60',
    buttonBg: '#2a2218', buttonText: '#f0e6d0', buttonRadius: '4px',
    accent: '#d4af7a', font: '"Georgia", serif', iconPack: 'photo',
  },

  // ── MUSIC ──────────────────────────────────────────────────────────────
  {
    id: 'vinyl', name: 'Vinyl', category: 'music',
    bg: 'linear-gradient(160deg,#0a0808,#1a1212)', bgAnim: false,
    text: '#f5e6c8', subtext: '#a08060',
    buttonBg: 'rgba(232,201,125,0.2)', buttonText: '#e8c97d', buttonRadius: '50px',
    accent: '#e8c97d', font: '"Georgia", serif', iconPack: 'music',
  },
  {
    id: 'neon-beats', name: 'Neon Beats', category: 'music',
    bg: 'linear-gradient(160deg,#0d001a,#1a0033)', bgAnim: true,
    text: '#ffffff', subtext: '#bf9fff',
    buttonBg: 'rgba(191,95,255,0.25)', buttonText: '#cf9fff', buttonRadius: '50px',
    accent: '#bf5fff', font: 'Inter, sans-serif', iconPack: 'music',
  },
  {
    id: 'wave-blue', name: 'Wave Blue', category: 'music',
    bg: 'linear-gradient(160deg,#001220,#002540)', bgAnim: false,
    text: '#ffffff', subtext: '#7dd4f8',
    buttonBg: 'rgba(0,212,255,0.2)', buttonText: '#00d4ff', buttonRadius: '50px',
    accent: '#00d4ff', font: 'Inter, sans-serif', iconPack: 'music',
  },
  {
    id: 'punk-pink', name: 'Punk Pink', category: 'music',
    bg: '#0d0010', bgAnim: false,
    text: '#ffffff', subtext: '#ff6eb4',
    buttonBg: 'rgba(255,20,147,0.2)', buttonText: '#ff69b4', buttonRadius: '4px',
    accent: '#ff1493', font: 'Inter, sans-serif', iconPack: 'music',
  },
  {
    id: 'jazz-gold', name: 'Jazz Gold', category: 'music',
    bg: '#0c0900', bgAnim: false,
    text: '#ffeaa0', subtext: '#c8a040',
    buttonBg: 'rgba(255,200,0,0.15)', buttonText: '#ffd700', buttonRadius: '8px',
    accent: '#ffd700', font: '"Georgia", serif', iconPack: 'music',
  },

  // ── MEDICAL ────────────────────────────────────────────────────────────
  {
    id: 'clinic-blue', name: 'Clinic Blue', category: 'medical',
    bg: '#f0f8ff', bgAnim: false,
    text: '#002244', subtext: '#5588aa',
    buttonBg: '#0066cc', buttonText: '#ffffff', buttonRadius: '10px',
    accent: '#0066cc', font: 'Inter, sans-serif', iconPack: 'medical',
  },
  {
    id: 'medical-pro', name: 'Medical Pro', category: 'medical',
    bg: '#f5fefc', bgAnim: false,
    text: '#003330', subtext: '#3a8a7a',
    buttonBg: '#00897b', buttonText: '#ffffff', buttonRadius: '10px',
    accent: '#00897b', font: 'Inter, sans-serif', iconPack: 'medical',
  },
  {
    id: 'health-green', name: 'Health Green', category: 'medical',
    bg: '#f0fff4', bgAnim: false,
    text: '#1a4428', subtext: '#4a8a5c',
    buttonBg: '#16a34a', buttonText: '#ffffff', buttonRadius: '12px',
    accent: '#16a34a', font: 'Inter, sans-serif', iconPack: 'medical',
  },
  {
    id: 'doctor-dark', name: 'Doctor Dark', category: 'medical',
    bg: '#061520', bgAnim: false,
    text: '#ffffff', subtext: '#7bc8e0',
    buttonBg: 'rgba(0,180,216,0.2)', buttonText: '#00b4d8', buttonRadius: '10px',
    accent: '#00b4d8', font: 'Inter, sans-serif', iconPack: 'medical',
  },
  {
    id: 'pulse-red', name: 'Pulse Red', category: 'medical',
    bg: '#fff8f8', bgAnim: false,
    text: '#2d0000', subtext: '#aa4444',
    buttonBg: '#dc2626', buttonText: '#ffffff', buttonRadius: '10px',
    accent: '#dc2626', font: 'Inter, sans-serif', iconPack: 'medical',
  },

  // ── TRAVEL ─────────────────────────────────────────────────────────────
  {
    id: 'sunset-dunes', name: 'Sunset Dunes', category: 'travel',
    bg: 'linear-gradient(160deg,#1a0e00,#2d1800)', bgAnim: false,
    text: '#fff8ee', subtext: '#c8a060',
    buttonBg: 'rgba(255,153,68,0.2)', buttonText: '#ffaa55', buttonRadius: '50px',
    accent: '#ff9944', font: 'Inter, sans-serif', iconPack: 'travel',
  },
  {
    id: 'ocean-blue', name: 'Ocean Blue', category: 'travel',
    bg: 'linear-gradient(160deg,#001525,#002840)', bgAnim: true,
    text: '#ffffff', subtext: '#7dc8e0',
    buttonBg: 'rgba(0,196,167,0.2)', buttonText: '#00c4a7', buttonRadius: '50px',
    accent: '#00c4a7', font: 'Inter, sans-serif', iconPack: 'travel',
  },
  {
    id: 'mountain-air', name: 'Mountain Air', category: 'travel',
    bg: 'linear-gradient(160deg,#eef4f7,#d0e8f2)', bgAnim: false,
    text: '#1a2f44', subtext: '#4a7a9b',
    buttonBg: '#2d6a9f', buttonText: '#ffffff', buttonRadius: '12px',
    accent: '#2d6a9f', font: 'Inter, sans-serif', iconPack: 'travel',
  },
  {
    id: 'tropical', name: 'Tropical', category: 'travel',
    bg: 'linear-gradient(135deg,#0f2027,#203a43,#2c5364)', bgAnim: true,
    text: '#ffffff', subtext: '#7dffd0',
    buttonBg: 'rgba(0,255,128,0.2)', buttonText: '#00ff80', buttonRadius: '50px',
    accent: '#00ff80', font: 'Inter, sans-serif', iconPack: 'travel',
  },
  {
    id: 'desert-sand', name: 'Desert Sand', category: 'travel',
    bg: '#f5e6c8', bgAnim: false,
    text: '#3d2b1a', subtext: '#8b6a40',
    buttonBg: '#c4813a', buttonText: '#ffffff', buttonRadius: '8px',
    accent: '#c4813a', font: '"Georgia", serif', iconPack: 'travel',
  },

  // ── BUSINESS ───────────────────────────────────────────────────────────
  {
    id: 'executive', name: 'Executive', category: 'business',
    bg: '#0a0f1e', bgAnim: false,
    text: '#ffffff', subtext: '#6080b0',
    buttonBg: 'rgba(96,165,250,0.2)', buttonText: '#60a5fa', buttonRadius: '8px',
    accent: '#60a5fa', font: 'Inter, sans-serif', iconPack: 'business',
  },
  {
    id: 'corporate-blue', name: 'Corporate Blue', category: 'business',
    bg: '#f0f4f8', bgAnim: false,
    text: '#1e293b', subtext: '#64748b',
    buttonBg: '#1e40af', buttonText: '#ffffff', buttonRadius: '8px',
    accent: '#1e40af', font: 'Inter, sans-serif', iconPack: 'business',
  },
  {
    id: 'slate-pro', name: 'Slate Pro', category: 'business',
    bg: '#1e293b', bgAnim: false,
    text: '#f1f5f9', subtext: '#94a3b8',
    buttonBg: '#334155', buttonText: '#f1f5f9', buttonRadius: '10px',
    accent: '#38bdf8', font: 'Inter, sans-serif', iconPack: 'business',
  },
  {
    id: 'gold-standard', name: 'Gold Standard', category: 'business',
    bg: '#0a0800', bgAnim: false,
    text: '#ffd700', subtext: '#a08030',
    buttonBg: 'rgba(255,215,0,0.15)', buttonText: '#ffd700', buttonRadius: '6px',
    accent: '#ffd700', font: 'Inter, sans-serif', iconPack: 'business',
  },
  {
    id: 'minimal-black', name: 'Minimal Black', category: 'business',
    bg: '#000000', bgAnim: false,
    text: '#ffffff', subtext: '#666666',
    buttonBg: '#ffffff', buttonText: '#000000', buttonRadius: '50px',
    accent: '#ffffff', font: 'Inter, sans-serif', iconPack: 'none',
  },

  // ── FITNESS ────────────────────────────────────────────────────────────
  {
    id: 'iron-dark', name: 'Iron Dark', category: 'fitness',
    bg: '#0d0d0d', bgAnim: false,
    text: '#ffffff', subtext: '#ff8844',
    buttonBg: 'rgba(255,107,0,0.2)', buttonText: '#ff8533', buttonRadius: '6px',
    accent: '#ff6b00', font: 'Inter, sans-serif', iconPack: 'fitness',
  },
  {
    id: 'energy-green', name: 'Energy Green', category: 'fitness',
    bg: 'linear-gradient(160deg,#001a0a,#002d12)', bgAnim: false,
    text: '#ffffff', subtext: '#00ff87',
    buttonBg: 'rgba(0,255,135,0.2)', buttonText: '#00ff87', buttonRadius: '8px',
    accent: '#00ff87', font: 'Inter, sans-serif', iconPack: 'fitness',
  },
  {
    id: 'power-red', name: 'Power Red', category: 'fitness',
    bg: '#120000', bgAnim: false,
    text: '#ffffff', subtext: '#ff4444',
    buttonBg: 'rgba(255,0,0,0.2)', buttonText: '#ff4444', buttonRadius: '6px',
    accent: '#ff0000', font: 'Inter, sans-serif', iconPack: 'fitness',
  },
  {
    id: 'clean-sport', name: 'Clean Sport', category: 'fitness',
    bg: '#f8fafc', bgAnim: false,
    text: '#0f172a', subtext: '#475569',
    buttonBg: '#0f172a', buttonText: '#ffffff', buttonRadius: '8px',
    accent: '#3b82f6', font: 'Inter, sans-serif', iconPack: 'fitness',
  },
  {
    id: 'zen-wellness', name: 'Zen Wellness', category: 'fitness',
    bg: '#f0faf0', bgAnim: false,
    text: '#1a3a1a', subtext: '#5a8a5a',
    buttonBg: '#4ade80', buttonText: '#0f2d0f', buttonRadius: '50px',
    accent: '#22c55e', font: '"Georgia", serif', iconPack: 'fitness',
  },

  // ── FOOD ───────────────────────────────────────────────────────────────
  {
    id: 'chefs-kitchen', name: "Chef's Kitchen", category: 'food',
    bg: '#1a1008', bgAnim: false,
    text: '#fff8ee', subtext: '#c8a060',
    buttonBg: 'rgba(255,180,0,0.2)', buttonText: '#ffb400', buttonRadius: '10px',
    accent: '#ffb400', font: '"Georgia", serif', iconPack: 'food',
  },
  {
    id: 'foodie-red', name: 'Foodie Red', category: 'food',
    bg: '#fff5f5', bgAnim: false,
    text: '#2d0000', subtext: '#aa4444',
    buttonBg: '#dc2626', buttonText: '#ffffff', buttonRadius: '12px',
    accent: '#dc2626', font: 'Inter, sans-serif', iconPack: 'food',
  },
  {
    id: 'cafe-brown', name: 'Café Brown', category: 'food',
    bg: '#2c1a0e', bgAnim: false,
    text: '#f5e6d0', subtext: '#c8a070',
    buttonBg: '#8b5e3c', buttonText: '#ffffff', buttonRadius: '10px',
    accent: '#d2a679', font: '"Georgia", serif', iconPack: 'food',
  },

  // ── FASHION ────────────────────────────────────────────────────────────
  {
    id: 'monochrome', name: 'Monochrome', category: 'fashion',
    bg: '#111111', bgAnim: false,
    text: '#ffffff', subtext: '#888888',
    buttonBg: 'rgba(255,255,255,0.12)', buttonText: '#ffffff', buttonRadius: '2px',
    accent: '#ffffff', font: '"Georgia", serif', iconPack: 'fashion',
  },
  {
    id: 'rose-gold', name: 'Rose Gold', category: 'fashion',
    bg: 'linear-gradient(135deg,#fff0f5,#ffe8f0)', bgAnim: false,
    text: '#4a1a2a', subtext: '#c96b8a',
    buttonBg: '#c96b8a', buttonText: '#ffffff', buttonRadius: '50px',
    accent: '#e8a0b0', font: '"Georgia", serif', iconPack: 'fashion',
  },
  {
    id: 'haute-dark', name: 'Haute Dark', category: 'fashion',
    bg: '#080808', bgAnim: false,
    text: '#f5f0ea', subtext: '#8a8070',
    buttonBg: 'rgba(245,240,234,0.1)', buttonText: '#f5f0ea', buttonRadius: '0px',
    accent: '#c8b89a', font: '"Georgia", serif', iconPack: 'fashion',
  },
  {
    id: 'pastel-dream', name: 'Pastel Dream', category: 'fashion',
    bg: 'linear-gradient(135deg,#fce4ec,#f3e5f5,#e3f2fd)', bgAnim: true,
    text: '#4a2060', subtext: '#9060a0',
    buttonBg: 'rgba(180,100,220,0.2)', buttonText: '#9060a0', buttonRadius: '50px',
    accent: '#ce93d8', font: 'Inter, sans-serif', iconPack: 'fashion',
  },

  // ── GAMING ─────────────────────────────────────────────────────────────
  {
    id: 'neon-gaming', name: 'Neon Gaming', category: 'gaming',
    bg: '#050510', bgAnim: true,
    text: '#ffffff', subtext: '#00fff5aa',
    buttonBg: 'rgba(0,255,245,0.15)', buttonText: '#00fff5', buttonRadius: '4px',
    accent: '#00fff5', font: 'Inter, sans-serif', iconPack: 'gaming',
  },
  {
    id: 'purple-quest', name: 'Purple Quest', category: 'gaming',
    bg: 'linear-gradient(160deg,#0d0022,#1a0044)', bgAnim: false,
    text: '#ffffff', subtext: '#c084fc',
    buttonBg: 'rgba(168,85,247,0.2)', buttonText: '#c084fc', buttonRadius: '8px',
    accent: '#a855f7', font: 'Inter, sans-serif', iconPack: 'gaming',
  },
  {
    id: 'dark-gamer', name: 'Dark Gamer', category: 'gaming',
    bg: '#0a0a14', bgAnim: false,
    text: '#e0e0ff', subtext: '#7070cc',
    buttonBg: '#1a1a3a', buttonText: '#e0e0ff', buttonRadius: '6px',
    accent: '#7c7cff', font: 'Inter, sans-serif', iconPack: 'gaming',
  },

  // ── GRADIENT / SPECIAL ─────────────────────────────────────────────────
  {
    id: 'aurora', name: 'Aurora', category: 'gradient',
    bg: 'linear-gradient(135deg,#0f0c29,#302b63,#24243e)', bgAnim: true,
    text: '#ffffff', subtext: '#a0c4ff',
    buttonBg: 'rgba(100,200,255,0.2)', buttonText: '#a0c4ff', buttonRadius: '50px',
    accent: '#64c8ff', font: 'Inter, sans-serif', iconPack: 'stars',
  },
  {
    id: 'sunset-gradient', name: 'Sunset', category: 'gradient',
    bg: 'linear-gradient(135deg,#ff6b35,#f7931e,#ffcd3c)', bgAnim: true,
    text: '#ffffff', subtext: 'rgba(255,255,255,0.8)',
    buttonBg: 'rgba(255,255,255,0.25)', buttonText: '#ffffff', buttonRadius: '50px',
    accent: '#ffffff', font: 'Inter, sans-serif', iconPack: 'none',
  },
  {
    id: 'ocean-gradient', name: 'Ocean', category: 'gradient',
    bg: 'linear-gradient(135deg,#0575e6,#021b79)', bgAnim: true,
    text: '#ffffff', subtext: '#a0c4ff',
    buttonBg: 'rgba(255,255,255,0.2)', buttonText: '#ffffff', buttonRadius: '50px',
    accent: '#60b8ff', font: 'Inter, sans-serif', iconPack: 'travel',
  },
  {
    id: 'forest-gradient', name: 'Forest', category: 'gradient',
    bg: 'linear-gradient(135deg,#134e5e,#71b280)', bgAnim: true,
    text: '#ffffff', subtext: '#a0f0c0',
    buttonBg: 'rgba(255,255,255,0.2)', buttonText: '#ffffff', buttonRadius: '50px',
    accent: '#a0f0c0', font: 'Inter, sans-serif', iconPack: 'none',
  },
  {
    id: 'candy', name: 'Candy', category: 'gradient',
    bg: 'linear-gradient(135deg,#f953c6,#b91d73)', bgAnim: true,
    text: '#ffffff', subtext: 'rgba(255,255,255,0.8)',
    buttonBg: 'rgba(255,255,255,0.25)', buttonText: '#ffffff', buttonRadius: '50px',
    accent: '#ffffff', font: 'Inter, sans-serif', iconPack: 'fashion',
  },
  {
    id: 'luxe-black', name: 'Luxe Black', category: 'gradient',
    bg: 'linear-gradient(135deg,#0f0f0f,#1a1a1a,#0f0f0f)', bgAnim: false,
    text: '#ffffff', subtext: '#888888',
    buttonBg: 'rgba(255,255,255,0.08)', buttonText: '#ffffff', buttonRadius: '4px',
    accent: '#c8a060', font: '"Georgia", serif', iconPack: 'stars',
  },
  {
    id: 'photography-dark', name: 'Dark Room', category: 'minimal',
    bg: '#0a0a0a', bgAnim: false,
    text: '#ffffff', subtext: '#d4a853',
    buttonBg: 'rgba(212,168,83,0.2)', buttonText: '#d4a853', buttonRadius: '0px',
    accent: '#d4a853', font: '"Georgia", serif', iconPack: 'photo',
  },
  {
    id: 'education-light', name: 'Campus', category: 'minimal',
    bg: '#fafbfc', bgAnim: false,
    text: '#1e293b', subtext: '#64748b',
    buttonBg: '#3b82f6', buttonText: '#ffffff', buttonRadius: '12px',
    accent: '#3b82f6', font: 'Inter, sans-serif', iconPack: 'education',
  },
  {
    id: 'education-dark', name: 'Midnight Study', category: 'dark',
    bg: '#0a0d1a', bgAnim: false,
    text: '#ffffff', subtext: '#5b8dee',
    buttonBg: 'rgba(91,141,238,0.2)', buttonText: '#5b8dee', buttonRadius: '10px',
    accent: '#5b8dee', font: 'Inter, sans-serif', iconPack: 'education',
  },

  // ── TRAVEL ─────────────────────────────────────────────────────────────
  {
    id: 'passport-tan', name: 'Passport', category: 'travel', addedAt: '2026-04-26',
    bg: 'linear-gradient(160deg,#f5e6c8,#e8d4a8)', bgAnim: false,
    text: '#3d2b0e', subtext: '#8b6830',
    buttonBg: '#7a5228', buttonText: '#fff8ee', buttonRadius: '6px',
    accent: '#c8922a', font: '"Georgia", serif', iconPack: 'travel',
  },
  {
    id: 'world-map', name: 'World Map', category: 'travel', addedAt: '2026-04-26',
    bg: 'linear-gradient(160deg,#1a2a4a,#243758)', bgAnim: false,
    text: '#e8f0ff', subtext: '#90a8d4',
    buttonBg: 'rgba(144,168,212,0.25)', buttonText: '#b8ccee', buttonRadius: '8px',
    accent: '#6a9fd8', font: 'Inter, sans-serif', iconPack: 'travel',
  },
  {
    id: 'coastal-sky', name: 'Coastal', category: 'travel', addedAt: '2026-04-26',
    bg: 'linear-gradient(180deg,#87ceeb 0%,#e0f4ff 55%,#f8fdff 100%)', bgAnim: false,
    text: '#1a3a4a', subtext: '#4a7a9a',
    buttonBg: '#2a8abf', buttonText: '#ffffff', buttonRadius: '50px',
    accent: '#1e90cc', font: 'Inter, sans-serif', iconPack: 'travel',
  },
  {
    id: 'desert-dune', name: 'Desert Dune', category: 'travel', addedAt: '2026-04-26',
    bg: 'linear-gradient(160deg,#c8a060,#e8c880,#d4a050)', bgAnim: true,
    text: '#2a1a08', subtext: '#7a4820',
    buttonBg: '#8b4513', buttonText: '#fff8ee', buttonRadius: '4px',
    accent: '#d4882a', font: '"Georgia", serif', iconPack: 'travel',
  },
  {
    id: 'alpine-morning', name: 'Alpine', category: 'travel', addedAt: '2026-04-26',
    bg: 'linear-gradient(160deg,#e8f5e9,#c8e6c9,#f1f8e9)', bgAnim: false,
    text: '#1b3a1b', subtext: '#4a7a4a',
    buttonBg: '#2e7d32', buttonText: '#ffffff', buttonRadius: '12px',
    accent: '#388e3c', font: 'Inter, sans-serif', iconPack: 'travel',
  },
  {
    id: 'tropical-escape', name: 'Tropical', category: 'travel', addedAt: '2026-04-26',
    bg: 'linear-gradient(135deg,#00b09b,#96c93d)', bgAnim: true,
    text: '#ffffff', subtext: 'rgba(255,255,255,0.85)',
    buttonBg: 'rgba(255,255,255,0.28)', buttonText: '#ffffff', buttonRadius: '50px',
    accent: '#ffffff', font: 'Inter, sans-serif', iconPack: 'travel',
  },
  {
    id: 'nomad-earth', name: 'Nomad', category: 'travel', addedAt: '2026-04-26',
    bg: 'linear-gradient(160deg,#2d1b0a,#4a2e12)', bgAnim: false,
    text: '#f5e6c8', subtext: '#c8a060',
    buttonBg: 'rgba(200,160,96,0.25)', buttonText: '#f0d090', buttonRadius: '4px',
    accent: '#d4a050', font: '"Georgia", serif', iconPack: 'travel',
  },
  {
    id: 'santorini', name: 'Santorini', category: 'travel', addedAt: '2026-04-26',
    bg: 'linear-gradient(180deg,#d4e8ff 0%,#ffffff 60%)', bgAnim: false,
    text: '#1a2a5a', subtext: '#4a6aaa',
    buttonBg: '#3a5fba', buttonText: '#ffffff', buttonRadius: '50px',
    accent: '#2a4faa', font: 'Inter, sans-serif', iconPack: 'travel',
  },

  // ── PREMIUM ────────────────────────────────────────────────────────────
  {
    id: 'hearts-blush', name: 'Romantic Hearts', category: 'premium',
    premium: true, premiumPrice: 2.99, addedAt: '2026-04-26',
    bg: "#f2e4e1 url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40'%3E%3Cpath fill='%23861a1a' opacity='0.32' d='M20 31C12 23 3 17 3 10.5 3 6.4 6.2 3 10.5 3 13 3 15.5 4.3 20 8 24.5 4.3 27 3 29.5 3 33.8 3 37 6.4 37 10.5 37 17 28 23 20 31z'/%3E%3C/svg%3E\") repeat",
    bgAnim: false,
    text: '#4a0e0e', subtext: '#8b3333',
    buttonBg: '#861a1a', buttonText: '#fff0f0', buttonRadius: '50px',
    accent: '#c0392b', font: '"Georgia", serif', iconPack: 'fashion',
  },
  {
    id: 'sakura-bloom', name: 'Sakura Bloom', category: 'premium',
    premium: true, premiumPrice: 2.99, addedAt: '2026-04-26',
    bg: 'linear-gradient(160deg,#fff0f5,#ffd6e8,#ffb8d8)', bgAnim: true,
    text: '#4a0a2a', subtext: '#c0506a',
    buttonBg: '#e91e8c', buttonText: '#ffffff', buttonRadius: '50px',
    accent: '#f48fb1', font: '"Georgia", serif', iconPack: 'fashion',
  },
  {
    id: 'bougainvillea', name: 'Bougainvillea', category: 'premium',
    premium: true, premiumPrice: 2.99, addedAt: '2026-04-26',
    bg: 'linear-gradient(160deg,#ffffff,#fff8f5,#fff0ea)', bgAnim: false,
    text: '#2a1010', subtext: '#885544',
    buttonBg: 'linear-gradient(135deg,#ff6b35,#e91e8c)', buttonText: '#ffffff', buttonRadius: '12px',
    accent: '#ff6b35', font: 'Inter, sans-serif', iconPack: 'none',
  },
  {
    id: 'velvet-plum', name: 'Velvet Plum', category: 'premium',
    premium: true, premiumPrice: 2.99, addedAt: '2026-04-26',
    bg: 'linear-gradient(160deg,#1e0022,#3a0044,#1a0028)', bgAnim: true,
    text: '#f5d0ff', subtext: '#c070e0',
    buttonBg: 'rgba(180,60,220,0.3)', buttonText: '#f0c0ff', buttonRadius: '50px',
    accent: '#d070f0', font: '"Georgia", serif', iconPack: 'fashion',
  },
  {
    id: 'dark-knight', name: 'Dark Knight', category: 'premium',
    premium: true, premiumPrice: 2.99, addedAt: '2026-04-26',
    bg: 'linear-gradient(160deg,#060810,#0a0e1c,#060810)', bgAnim: false,
    text: '#c8d8f8', subtext: '#6878a8',
    buttonBg: 'rgba(100,130,200,0.18)', buttonText: '#8898c8', buttonRadius: '4px',
    accent: '#6888c8', font: 'Inter, sans-serif', iconPack: 'gaming',
  },
  {
    id: 'gotham-rain', name: 'Gotham Rain', category: 'premium',
    premium: true, premiumPrice: 2.99, addedAt: '2026-04-26',
    bg: 'linear-gradient(180deg,#0a0c18 0%,#141820 60%,#0c1018 100%)', bgAnim: false,
    text: '#d0d8e8', subtext: '#707888',
    buttonBg: 'rgba(150,160,190,0.15)', buttonText: '#a0aac0', buttonRadius: '3px',
    accent: '#a0b0d0', font: 'Inter, sans-serif', iconPack: 'gaming',
  },
  {
    id: 'shadow-black', name: 'Shadow', category: 'premium',
    premium: true, premiumPrice: 2.99, addedAt: '2026-04-26',
    bg: '#000000', bgAnim: false,
    text: '#e8e8e8', subtext: '#888888',
    buttonBg: 'rgba(255,255,255,0.1)', buttonText: '#cccccc', buttonRadius: '2px',
    accent: '#c8c8c8', font: 'Inter, sans-serif', iconPack: 'gaming',
  },
  {
    id: 'midnight-moon', name: 'Midnight Moon', category: 'premium',
    premium: true, premiumPrice: 2.99, addedAt: '2026-04-26',
    bg: 'linear-gradient(160deg,#050820,#0c1440,#050820)', bgAnim: true,
    text: '#e8f0ff', subtext: '#7090c8',
    buttonBg: 'rgba(120,160,240,0.2)', buttonText: '#a0c0f0', buttonRadius: '50px',
    accent: '#6090e0', font: 'Inter, sans-serif', iconPack: 'stars',
  },
  {
    id: 'crimson-noir', name: 'Crimson Noir', category: 'premium',
    premium: true, premiumPrice: 2.99, addedAt: '2026-04-26',
    bg: 'linear-gradient(160deg,#0e0000,#1e0808,#0e0000)', bgAnim: false,
    text: '#f8d0d0', subtext: '#c04040',
    buttonBg: 'rgba(180,0,0,0.25)', buttonText: '#f09090', buttonRadius: '4px',
    accent: '#cc2020', font: 'Inter, sans-serif', iconPack: 'gaming',
  },
  {
    id: 'golden-hour', name: 'Golden Hour', category: 'premium',
    premium: true, premiumPrice: 2.99, addedAt: '2026-04-26',
    bg: 'linear-gradient(160deg,#2a1800,#4a2c00,#6a4000)', bgAnim: true,
    text: '#fff8e0', subtext: '#d4a840',
    buttonBg: 'rgba(220,170,40,0.3)', buttonText: '#ffd060', buttonRadius: '50px',
    accent: '#f0c030', font: '"Georgia", serif', iconPack: 'stars',
  },
  // ── FITNESS — HD PREMIUM ────────────────────────────────────────────────
  {
    id: 'gym-power', name: 'Gym', category: 'fitness',
    premium: true, premiumPrice: 2.99, addedAt: '2026-04-26',
    bg: 'linear-gradient(rgba(0,0,0,0.52),rgba(0,0,0,0.52)), url("https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&q=80&fit=crop&auto=format") center/cover no-repeat',
    bgAnim: false, text: '#ffffff', subtext: 'rgba(255,255,255,0.75)',
    buttonBg: 'rgba(255,107,0,0.75)', buttonText: '#ffffff', buttonRadius: '8px',
    accent: '#ff6b00', font: 'Inter, sans-serif', iconPack: 'fitness',
  },
  {
    id: 'workout-fire', name: 'Workout', category: 'fitness',
    premium: true, premiumPrice: 2.99, addedAt: '2026-04-26',
    bg: 'linear-gradient(rgba(0,0,0,0.48),rgba(0,0,0,0.65)), url("https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=1200&q=80&fit=crop&auto=format") center/cover no-repeat',
    bgAnim: false, text: '#ffffff', subtext: 'rgba(255,255,255,0.7)',
    buttonBg: 'rgba(220,38,38,0.75)', buttonText: '#ffffff', buttonRadius: '6px',
    accent: '#ef4444', font: 'Inter, sans-serif', iconPack: 'fitness',
  },
  {
    id: 'run-track', name: 'Run', category: 'fitness',
    premium: true, premiumPrice: 2.99, addedAt: '2026-04-26',
    bg: 'linear-gradient(rgba(0,0,0,0.4),rgba(0,0,0,0.5)), url("https://images.unsplash.com/photo-1527933053326-89d1746b76b9?w=1200&q=80&fit=crop&auto=format") center/cover no-repeat',
    bgAnim: false, text: '#ffffff', subtext: 'rgba(255,255,255,0.75)',
    buttonBg: 'rgba(0,176,87,0.75)', buttonText: '#ffffff', buttonRadius: '50px',
    accent: '#00b057', font: 'Inter, sans-serif', iconPack: 'fitness',
  },

  // ── TRAVEL — HD PREMIUM ─────────────────────────────────────────────────
  {
    id: 'beach-paradise', name: 'Beach', category: 'travel',
    premium: true, premiumPrice: 2.99, addedAt: '2026-04-26',
    bg: 'linear-gradient(rgba(0,0,0,0.25),rgba(0,0,0,0.45)), url("https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=80&fit=crop&auto=format") center/cover no-repeat',
    bgAnim: false, text: '#ffffff', subtext: 'rgba(255,255,255,0.85)',
    buttonBg: 'rgba(255,255,255,0.28)', buttonText: '#ffffff', buttonRadius: '50px',
    accent: '#40e0d0', font: 'Inter, sans-serif', iconPack: 'travel',
  },
  {
    id: 'mountain-peak', name: 'Mountain', category: 'travel',
    premium: true, premiumPrice: 2.99, addedAt: '2026-04-26',
    bg: 'linear-gradient(rgba(0,0,0,0.35),rgba(0,0,0,0.55)), url("https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1200&q=80&fit=crop&auto=format") center/cover no-repeat',
    bgAnim: false, text: '#ffffff', subtext: 'rgba(255,255,255,0.8)',
    buttonBg: 'rgba(255,255,255,0.22)', buttonText: '#ffffff', buttonRadius: '12px',
    accent: '#93c5fd', font: 'Inter, sans-serif', iconPack: 'travel',
  },
  {
    id: 'flight-window', name: 'Inflight', category: 'travel',
    premium: true, premiumPrice: 2.99, addedAt: '2026-04-26',
    bg: 'linear-gradient(rgba(0,0,0,0.3),rgba(0,0,0,0.45)), url("https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1200&q=80&fit=crop&auto=format") center/cover no-repeat',
    bgAnim: false, text: '#ffffff', subtext: 'rgba(255,255,255,0.8)',
    buttonBg: 'rgba(100,160,255,0.45)', buttonText: '#ffffff', buttonRadius: '8px',
    accent: '#60a5fa', font: 'Inter, sans-serif', iconPack: 'travel',
  },

  // ── FASHION — HD PREMIUM ─────────────────────────────────────────────────
  {
    id: 'fashion-editorial', name: 'Editorial', category: 'fashion',
    premium: true, premiumPrice: 2.99, addedAt: '2026-04-26',
    bg: 'linear-gradient(rgba(0,0,0,0.35),rgba(0,0,0,0.55)), url("https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=1200&q=80&fit=crop&auto=format") center/cover no-repeat',
    bgAnim: false, text: '#ffffff', subtext: 'rgba(255,255,255,0.75)',
    buttonBg: 'rgba(236,72,153,0.65)', buttonText: '#ffffff', buttonRadius: '50px',
    accent: '#ec4899', font: '"Georgia", serif', iconPack: 'fashion',
  },
  {
    id: 'shopping-gold', name: 'Shopping', category: 'fashion',
    premium: true, premiumPrice: 2.99, addedAt: '2026-04-26',
    bg: 'linear-gradient(rgba(0,0,0,0.38),rgba(0,0,0,0.52)), url("https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=1200&q=80&fit=crop&auto=format") center/cover no-repeat',
    bgAnim: false, text: '#ffffff', subtext: 'rgba(255,255,255,0.8)',
    buttonBg: 'rgba(200,160,60,0.7)', buttonText: '#ffffff', buttonRadius: '50px',
    accent: '#f5c842', font: '"Georgia", serif', iconPack: 'fashion',
  },

  // ── BUSINESS — HD PREMIUM ────────────────────────────────────────────────
  {
    id: 'executive-desk', name: 'Executive', category: 'business',
    premium: true, premiumPrice: 2.99, addedAt: '2026-04-26',
    bg: 'linear-gradient(rgba(0,0,0,0.5),rgba(0,0,0,0.65)), url("https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&q=80&fit=crop&auto=format") center/cover no-repeat',
    bgAnim: false, text: '#ffffff', subtext: 'rgba(255,255,255,0.7)',
    buttonBg: 'rgba(99,102,241,0.75)', buttonText: '#ffffff', buttonRadius: '8px',
    accent: '#818cf8', font: 'Inter, sans-serif', iconPack: 'none',
  },
  {
    id: 'city-skyline', name: 'Skyline', category: 'business',
    premium: true, premiumPrice: 2.99, addedAt: '2026-04-26',
    bg: 'linear-gradient(rgba(0,0,0,0.45),rgba(0,0,0,0.6)), url("https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&q=80&fit=crop&auto=format") center/cover no-repeat',
    bgAnim: false, text: '#ffffff', subtext: 'rgba(255,255,255,0.75)',
    buttonBg: 'rgba(30,58,138,0.7)', buttonText: '#ffffff', buttonRadius: '4px',
    accent: '#60a5fa', font: 'Inter, sans-serif', iconPack: 'none',
  },
  {
    id: 'entrepreneur-hd', name: 'Entrepreneur', category: 'business',
    premium: true, premiumPrice: 2.99, addedAt: '2026-04-26',
    bg: 'linear-gradient(rgba(0,0,0,0.42),rgba(0,0,0,0.58)), url("https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80&fit=crop&auto=format") center/cover no-repeat',
    bgAnim: false, text: '#ffffff', subtext: 'rgba(255,255,255,0.75)',
    buttonBg: 'rgba(245,158,11,0.7)', buttonText: '#ffffff', buttonRadius: '12px',
    accent: '#fbbf24', font: 'Inter, sans-serif', iconPack: 'none',
  },

  // ── MUSIC — HD PREMIUM ───────────────────────────────────────────────────
  {
    id: 'concert-stage', name: 'Stage', category: 'music',
    premium: true, premiumPrice: 2.99, addedAt: '2026-04-26',
    bg: 'linear-gradient(rgba(0,0,0,0.38),rgba(0,0,0,0.58)), url("https://images.unsplash.com/photo-1501386761578-ecd87dd1c735?w=1200&q=80&fit=crop&auto=format") center/cover no-repeat',
    bgAnim: false, text: '#ffffff', subtext: 'rgba(255,255,255,0.8)',
    buttonBg: 'rgba(168,85,247,0.7)', buttonText: '#ffffff', buttonRadius: '50px',
    accent: '#c084fc', font: 'Inter, sans-serif', iconPack: 'none',
  },
  {
    id: 'guitarist-hd', name: 'Guitar', category: 'music',
    premium: true, premiumPrice: 2.99, addedAt: '2026-04-26',
    bg: 'linear-gradient(rgba(0,0,0,0.45),rgba(0,0,0,0.6)), url("https://images.unsplash.com/photo-1564186763535-ebb21ef5277f?w=1200&q=80&fit=crop&auto=format") center/cover no-repeat',
    bgAnim: false, text: '#ffffff', subtext: 'rgba(255,255,255,0.75)',
    buttonBg: 'rgba(180,83,9,0.7)', buttonText: '#ffffff', buttonRadius: '8px',
    accent: '#f59e0b', font: '"Georgia", serif', iconPack: 'none',
  },
  {
    id: 'recording-studio', name: 'Studio', category: 'music',
    premium: true, premiumPrice: 2.99, addedAt: '2026-04-26',
    bg: 'linear-gradient(rgba(0,0,0,0.5),rgba(0,0,0,0.65)), url("https://images.unsplash.com/photo-1598550476439-6847785fcea6?w=1200&q=80&fit=crop&auto=format") center/cover no-repeat',
    bgAnim: false, text: '#ffffff', subtext: 'rgba(255,255,255,0.7)',
    buttonBg: 'rgba(220,38,38,0.65)', buttonText: '#ffffff', buttonRadius: '6px',
    accent: '#f87171', font: 'Inter, sans-serif', iconPack: 'none',
  },

  // ── MEDICAL / DOCTOR — HD PREMIUM ────────────────────────────────────────
  {
    id: 'doctor-clinic', name: 'Clinic', category: 'medical',
    premium: true, premiumPrice: 2.99, addedAt: '2026-04-26',
    bg: 'linear-gradient(rgba(0,0,0,0.38),rgba(0,0,0,0.52)), url("https://images.unsplash.com/photo-1584820927498-cad0e1ba55ef?w=1200&q=80&fit=crop&auto=format") center/cover no-repeat',
    bgAnim: false, text: '#ffffff', subtext: 'rgba(255,255,255,0.8)',
    buttonBg: 'rgba(6,182,212,0.75)', buttonText: '#ffffff', buttonRadius: '12px',
    accent: '#22d3ee', font: 'Inter, sans-serif', iconPack: 'none',
  },
  {
    id: 'stethoscope-hd', name: 'Medical', category: 'medical',
    premium: true, premiumPrice: 2.99, addedAt: '2026-04-26',
    bg: 'linear-gradient(rgba(0,0,0,0.42),rgba(0,0,0,0.58)), url("https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200&q=80&fit=crop&auto=format") center/cover no-repeat',
    bgAnim: false, text: '#ffffff', subtext: 'rgba(255,255,255,0.75)',
    buttonBg: 'rgba(37,99,235,0.7)', buttonText: '#ffffff', buttonRadius: '8px',
    accent: '#60a5fa', font: 'Inter, sans-serif', iconPack: 'none',
  },

  // ── CREATOR / YOUTUBE — HD PREMIUM ────────────────────────────────────────
  {
    id: 'youtube-studio', name: 'YouTube', category: 'creator',
    premium: true, premiumPrice: 2.99, addedAt: '2026-04-26',
    bg: 'linear-gradient(rgba(0,0,0,0.42),rgba(0,0,0,0.58)), url("https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=1200&q=80&fit=crop&auto=format") center/cover no-repeat',
    bgAnim: false, text: '#ffffff', subtext: 'rgba(255,255,255,0.75)',
    buttonBg: 'rgba(220,38,38,0.75)', buttonText: '#ffffff', buttonRadius: '8px',
    accent: '#ef4444', font: 'Inter, sans-serif', iconPack: 'none',
  },
  {
    id: 'camera-setup', name: 'Creator', category: 'creator',
    premium: true, premiumPrice: 2.99, addedAt: '2026-04-26',
    bg: 'linear-gradient(rgba(0,0,0,0.45),rgba(0,0,0,0.6)), url("https://images.unsplash.com/photo-1516724562728-afc824a36e84?w=1200&q=80&fit=crop&auto=format") center/cover no-repeat',
    bgAnim: false, text: '#ffffff', subtext: 'rgba(255,255,255,0.75)',
    buttonBg: 'rgba(79,70,229,0.7)', buttonText: '#ffffff', buttonRadius: '12px',
    accent: '#818cf8', font: 'Inter, sans-serif', iconPack: 'none',
  },

  // ── FOOD — HD PREMIUM ────────────────────────────────────────────────────
  {
    id: 'fine-dining', name: 'Fine Dining', category: 'food',
    premium: true, premiumPrice: 2.99, addedAt: '2026-04-26',
    bg: 'linear-gradient(rgba(0,0,0,0.45),rgba(0,0,0,0.6)), url("https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=80&fit=crop&auto=format") center/cover no-repeat',
    bgAnim: false, text: '#ffffff', subtext: 'rgba(255,255,255,0.75)',
    buttonBg: 'rgba(180,83,9,0.7)', buttonText: '#ffffff', buttonRadius: '10px',
    accent: '#f59e0b', font: '"Georgia", serif', iconPack: 'food',
  },
  {
    id: 'food-art', name: 'Food Art', category: 'food',
    premium: true, premiumPrice: 2.99, addedAt: '2026-04-26',
    bg: 'linear-gradient(rgba(0,0,0,0.35),rgba(0,0,0,0.5)), url("https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200&q=80&fit=crop&auto=format") center/cover no-repeat',
    bgAnim: false, text: '#ffffff', subtext: 'rgba(255,255,255,0.8)',
    buttonBg: 'rgba(220,38,38,0.65)', buttonText: '#ffffff', buttonRadius: '50px',
    accent: '#fca5a5', font: '"Georgia", serif', iconPack: 'food',
  },

  // ── LIVE WALLPAPER / ANIMATED THEMES ──────────────────────────────────────
  {
    id: 'waterfall',  name: 'Waterfall', category: 'premium',
    premium: true, premiumPrice: 2.99, addedAt: '2026-04-26',
    bg: 'linear-gradient(rgba(0,60,120,0.42),rgba(0,20,80,0.52)), url("https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80&fit=crop&auto=format") center/cover no-repeat',
    bgAnim: false, text: '#e0f2fe', subtext: 'rgba(224,242,254,0.65)',
    buttonBg: 'rgba(2,132,199,0.35)', buttonText: '#e0f2fe', buttonRadius: '14px',
    accent: '#7dd3fc', font: 'Inter, sans-serif', iconPack: 'none',
  },
  {
    id: 'northern-lights', name: 'Northern Lights', category: 'premium',
    premium: true, premiumPrice: 2.99, addedAt: '2026-04-26',
    bg: 'linear-gradient(160deg, #0d0d2b, #12205c, #0a3d2e, #061a33, #0d0d2b)',
    bgAnim: true, text: '#a8efdc', subtext: 'rgba(168,239,220,0.6)',
    buttonBg: 'rgba(50,220,170,0.2)', buttonText: '#a8efdc', buttonRadius: '12px',
    accent: '#32dca8', font: 'Inter, sans-serif', iconPack: 'stars',
  },
  {
    id: 'lava-flow', name: 'Lava Flow', category: 'premium',
    premium: true, premiumPrice: 2.99, addedAt: '2026-04-26',
    bg: 'linear-gradient(135deg, #1a0000, #6b1c00, #c41c00, #6b1c00, #1a0000)',
    bgAnim: true, text: '#ffddaa', subtext: 'rgba(255,200,100,0.7)',
    buttonBg: 'rgba(220,80,0,0.5)', buttonText: '#ffffff', buttonRadius: '8px',
    accent: '#ff7043', font: 'Inter, sans-serif', iconPack: 'none',
  },
  {
    id: 'ocean-deep', name: 'Deep Ocean', category: 'premium',
    premium: true, premiumPrice: 2.99, addedAt: '2026-04-26',
    bg: 'linear-gradient(rgba(0,20,60,0.48),rgba(0,50,100,0.38)), url("https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?w=1200&q=80&fit=crop&auto=format") center/cover no-repeat',
    bgAnim: false, text: '#bae6fd', subtext: 'rgba(186,230,253,0.6)',
    buttonBg: 'rgba(0,100,200,0.28)', buttonText: '#bae6fd', buttonRadius: '12px',
    accent: '#38bdf8', font: 'Inter, sans-serif', iconPack: 'none',
  },
  {
    id: 'galaxy', name: 'Galaxy', category: 'premium',
    premium: true, premiumPrice: 2.99, addedAt: '2026-04-26',
    bg: 'linear-gradient(rgba(5,0,20,0.38),rgba(20,5,50,0.48)), url("https://images.unsplash.com/photo-1446776858070-70c3d5ed6758?w=1200&q=80&fit=crop&auto=format") center/cover no-repeat',
    bgAnim: false, text: '#e9d5ff', subtext: 'rgba(200,180,255,0.6)',
    buttonBg: 'rgba(109,40,217,0.35)', buttonText: '#ffffff', buttonRadius: '14px',
    accent: '#c084fc', font: 'Inter, sans-serif', iconPack: 'stars',
  },
  {
    id: 'pixel-retro', name: 'Pixel Retro', category: 'gaming',
    premium: true, premiumPrice: 2.99, addedAt: '2026-04-26',
    bg: 'linear-gradient(135deg, #0f0c29, #302b63, #24243e)',
    bgAnim: true, text: '#00ff88', subtext: 'rgba(0,255,136,0.6)',
    buttonBg: 'rgba(0,255,136,0.15)', buttonText: '#00ff88', buttonRadius: '4px',
    accent: '#00ff88', font: '"Courier New", monospace', iconPack: 'none',
  },
  {
    id: 'neon-grid', name: 'Neon Grid', category: 'gaming',
    premium: true, premiumPrice: 2.99, addedAt: '2026-04-26',
    bg: 'linear-gradient(180deg, #000814, #001233, #050014, #000814)',
    bgAnim: true, text: '#00f5ff', subtext: 'rgba(0,245,255,0.6)',
    buttonBg: 'rgba(0,245,255,0.12)', buttonText: '#00f5ff', buttonRadius: '0px',
    accent: '#ff006e', font: '"Courier New", monospace', iconPack: 'none',
  },
  {
    id: 'battle-zone', name: 'Battle Zone', category: 'gaming',
    premium: true, premiumPrice: 2.99, addedAt: '2026-04-26',
    bg: 'linear-gradient(rgba(20,15,5,0.58),rgba(50,30,0,0.65)), url("https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=1200&q=80&fit=crop&auto=format") center/cover no-repeat',
    bgAnim: false, text: '#f5d98b', subtext: 'rgba(245,200,100,0.65)',
    buttonBg: 'rgba(180,130,20,0.5)', buttonText: '#fff', buttonRadius: '6px',
    accent: '#fbbf24', font: 'Inter, sans-serif', iconPack: 'none',
  },
  {
    id: 'night-city', name: 'Night City', category: 'gaming',
    premium: true, premiumPrice: 2.99, addedAt: '2026-04-26',
    bg: 'linear-gradient(rgba(0,0,30,0.52),rgba(30,0,60,0.55)), url("https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=1200&q=80&fit=crop&auto=format") center/cover no-repeat',
    bgAnim: false, text: '#ffffff', subtext: 'rgba(255,200,50,0.85)',
    buttonBg: 'rgba(255,150,0,0.45)', buttonText: '#fff', buttonRadius: '4px',
    accent: '#ffd700', font: 'Inter, sans-serif', iconPack: 'none',
  },
  {
    id: 'forza-race', name: 'Forza Race', category: 'gaming',
    premium: true, premiumPrice: 2.99, addedAt: '2026-04-26',
    bg: 'linear-gradient(rgba(0,0,0,0.48),rgba(0,0,0,0.38)), url("https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=1200&q=80&fit=crop&auto=format") center/cover no-repeat',
    bgAnim: false, text: '#ffffff', subtext: 'rgba(255,255,255,0.75)',
    buttonBg: 'rgba(220,38,38,0.6)', buttonText: '#ffffff', buttonRadius: '6px',
    accent: '#ef4444', font: 'Inter, sans-serif', iconPack: 'none',
  },

]

// Unique categories for filtering
export const THEME_CATEGORIES = [
  { id: 'all',      label: 'All Themes' },
  { id: 'premium',  label: '\ud83d\udc8e Premium', isPremium: true },
  { id: 'minimal',  label: '\ud83e\udd0d Minimal' },
  { id: 'dark',     label: '\ud83d\udda4 Dark' },
  { id: 'gradient', label: '\ud83c\udf08 Gradient' },
  { id: 'creator',  label: '\ud83c\udfac Creator' },
  { id: 'music',    label: '\ud83c\udfb5 Music' },
  { id: 'medical',  label: '\ud83e\ude7a Medical' },
  { id: 'travel',   label: '\u2708\ufe0f Travel' },
  { id: 'business', label: '\ud83d\udcbc Business' },
  { id: 'fitness',  label: '\ud83d\udcaa Fitness' },
  { id: 'fashion',  label: '\ud83d\udc57 Fashion' },
  { id: 'gaming',   label: '\ud83c\udfae Gaming' },
  { id: 'food',     label: '\ud83c\udf55 Food' },
]

// Helper: is a theme "new" (added within last 30 days)?
export function isNewTheme(theme) {
  if (!theme.addedAt) return false
  const added = new Date(theme.addedAt)
  const now = new Date()
  return (now - added) / (1000 * 60 * 60 * 24) <= 30
}
