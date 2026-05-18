import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'SF Pro Display', 'ui-sans-serif', 'system-ui'],
      },
      colors: {
        night: '#070912',
        ink: '#10131f',
        glass: 'rgba(255,255,255,0.08)',
        aurora: {
          cyan: '#35d3ff',
          violet: '#8b5cf6',
          rose: '#ff4ecd',
          lime: '#b6ff5d',
        },
      },
      boxShadow: {
        glow: '0 0 80px rgba(139, 92, 246, 0.24)',
        soft: '0 24px 80px rgba(0, 0, 0, 0.32)',
      },
      backgroundImage: {
        'radial-violet': 'radial-gradient(circle at top left, rgba(139,92,246,.35), transparent 32rem)',
        'radial-cyan': 'radial-gradient(circle at bottom right, rgba(53,211,255,.24), transparent 28rem)',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-700px 0' },
          '100%': { backgroundPosition: '700px 0' },
        },
      },
      animation: {
        shimmer: 'shimmer 2.4s infinite linear',
      },
    },
  },
  plugins: [],
} satisfies Config;
