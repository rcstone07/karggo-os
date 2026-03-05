/**
 * 🎨 KARGGO_DESIGN_SYSTEM_v2.5 [ASSET_INTEGRATION]
 * Purpose: Central control for Colors, Typography, and Visual Media.
 */
export const KarggoTheme = {
  colors: {
    primary: '#39ff14',
    background: '#000000',
    surface: '#050505',
    textMain: '#FFFFFF',
  },

  // 🖼️ ASSET_MANIFEST: Change these URLs to update pictures globally
  assets: {
    logo: 'https://cdn.karggo.com/brand/logo-neon.png',
    heroImage: 'https://cdn.karggo.com/web/hero-truck-805.jpg',
    titanPlaceholder: 'https://cdn.karggo.com/app/avatar-placeholder.png',
    mapTexture: 'https://cdn.karggo.com/app/radar-grid-dark.svg',
    emptyStateCart: 'https://cdn.karggo.com/app/empty-mission.png',
  },

  // 📐 GRAPHIC_RULES: Control how pictures are displayed
  images: {
    borderRadius: '24px',
    opacity: '0.8',          // Gives that "HUD" translucent look
    grayscale: '20%',       // Keeps photos looking "On-Brand"
    border: '1px solid #111'
  },

  fontSizes: {
    base: '14px',
    xl: '24px',
  }
};