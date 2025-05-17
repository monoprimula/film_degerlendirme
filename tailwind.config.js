/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Yeni mor renk paleti (eski kırmızı paletinin yerine)
        'primary': {
          500: '#8b5cf6', // Purple-500
          600: '#7c3aed', // Purple-600
          700: '#6d28d9', // Purple-700
        },
        // Arka plan renk paleti
        'background': {
          dark: '#1e293b',    // Ana sayfa arka planı (slate-800)
          light: '#334155',   // Kartlar ve paneller için (slate-700)
          card: '#252e3f',    // Kart arka planları için özel renk
        },
        // Metin renkleri
        'text': {
          primary: '#f3f4f6',  // Açık metin (gray-100)
          secondary: '#cbd5e1', // İkincil metin (slate-300)
          dark: '#1f2937',     // Koyu metin (gray-800)
        },
        // Mevcut kırmızı tanımını kaldırmıyoruz, ama yeniden adlandırabiliriz
        'accent-red': {
          500: '#e50914',
          600: '#b81d24',
          700: '#831010',
        },
      },
      // Genel sayfa tasarımı için ek özelleştirmeler
      borderRadius: {
        'card': '0.5rem',
      },
      boxShadow: {
        'card': '0 4px 6px rgba(0, 0, 0, 0.1)',
        'card-hover': '0 10px 15px rgba(109, 40, 217, 0.2)',
      },
    },
  },
  plugins: [],
};