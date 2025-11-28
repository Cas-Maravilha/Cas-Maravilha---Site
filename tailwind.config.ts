import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class', // Enable class-based dark mode
  theme: {
    screens: {
      'xs': '360px',
      'sm': '640px',
      'md': '768px',
      'lg': '1024px',
      'xl': '1280px',
      '2xl': '1536px',
    },
    extend: {
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', '-apple-system', 'sans-serif'],
        heading: ['var(--font-poppins)', 'var(--font-inter-bold)', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'Courier New', 'monospace'],
      },
      fontSize: {
        // Headlines fluidas - desktop: 2.5rem a 4rem, mobile: 1.75rem a 2.5rem
        'headline-1': ['clamp(1.75rem, 4vw + 1rem, 4rem)', { lineHeight: '1.2', letterSpacing: '-0.02em', fontWeight: '700' }],
        'headline-2': ['clamp(1.5rem, 3vw + 0.75rem, 3rem)', { lineHeight: '1.2', letterSpacing: '-0.02em', fontWeight: '700' }],
        'headline-3': ['clamp(1.25rem, 2vw + 0.5rem, 2.5rem)', { lineHeight: '1.3', letterSpacing: '-0.02em', fontWeight: '700' }],
        // Body text - 1rem (16px) com line-height 1.7
        'body': ['1rem', { lineHeight: '1.7', fontWeight: '400' }],
        'body-medium': ['1rem', { lineHeight: '1.7', fontWeight: '500' }],
      },
      colors: {
        // Primária: Azul profundo - confiança e tecnologia
        primary: {
          50: '#e6ebf5',
          100: '#ccd7eb',
          200: '#99afe7',
          300: '#6687e3',
          400: '#335fdf',
          500: '#1E3A8A', // Elementos interativos
          600: '#0A2463', // Cor principal - azul profundo
          700: '#081b4d',
          800: '#061437',
          900: '#040d21',
        },
        // Secundária: Ciano vibrante - inovação e IA
        secondary: {
          50: '#e6f9ff',
          100: '#ccf3ff',
          200: '#99e7ff',
          300: '#66dbff',
          400: '#33cfff',
          500: '#00D9FF', // Cor principal - ciano vibrante
          600: '#00b8d9',
          700: '#0097b3',
          800: '#00768d',
          900: '#005567',
        },
        // Terciária: Verde esmeralda - sucesso e confiança
        tertiary: {
          50: '#e6fdf5',
          100: '#ccfbea',
          200: '#99f7d5',
          300: '#66f3c0',
          400: '#33efab',
          500: '#10B981', // Cor principal - verde esmeralda
          600: '#0e9d6a',
          700: '#0b8153',
          800: '#09653c',
          900: '#064925',
        },
        // Acento: Laranja energético - urgência e oportunidades
        accent: {
          50: '#fef3e6',
          100: '#fde7cc',
          200: '#fbcf99',
          300: '#f9b766',
          400: '#f79f33',
          500: '#F59E0B', // Cor principal - laranja energético
          600: '#c47e09',
          700: '#935e07',
          800: '#623f05',
          900: '#311f02',
        },
        // Neutros: Escala de cinzas
        gray: {
          50: '#F9FAFB',
          100: '#f3f4f6',
          200: '#e5e7eb',
          300: '#d1d5db',
          400: '#9ca3af',
          500: '#6b7280',
          600: '#4b5563',
          700: '#374151',
          800: '#1f2937',
          900: '#111827',
        },
        // Modo escuro base
        dark: {
          base: '#0F172A',
          50: '#1e293b',
          100: '#334155',
          200: '#475569',
          300: '#64748b',
          400: '#94a3b8',
          500: '#cbd5e1',
          600: '#e2e8f0',
          700: '#f1f5f9',
          800: '#f8fafc',
          900: '#ffffff',
        },
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-in-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'slide-in-left': 'slideInLeft 0.6s ease-out',
        'slide-in-right': 'slideInRight 0.6s ease-out',
        'blob': 'blob 7s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(30px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideInLeft: {
          '0%': { transform: 'translateX(-30px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        slideInRight: {
          '0%': { transform: 'translateX(30px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        blob: {
          '0%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(30px, -50px) scale(1.1)' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.9)' },
          '100%': { transform: 'translate(0px, 0px) scale(1)' },
        },
      },
    },
  },
  plugins: [],
}
export default config

