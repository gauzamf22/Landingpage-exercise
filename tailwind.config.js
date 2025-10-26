/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Indonesian Boutique Color Palette
        'primary-gold': '#daa520',
        'primary-brown': '#8b4513',
        'primary-cream': '#f5f5dc',
        'accent-maroon': '#800020',
        'text-dark': '#2c1810',
        'text-light': '#f0e68c',
        'background-light': '#faf9f6',
      },
      fontFamily: {
        'playfair': ['Playfair Display', 'serif'],
        'noto-serif': ['Noto Serif', 'serif'],
      },
      backgroundImage: {
        'batik-pattern': "url('data:image/svg+xml,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><circle cx=\"20\" cy=\"20\" r=\"2\" fill=\"rgba(218,165,32,0.1)\"/><circle cx=\"80\" cy=\"80\" r=\"2\" fill=\"rgba(218,165,32,0.1)\"/><circle cx=\"50\" cy=\"50\" r=\"3\" fill=\"rgba(218,165,32,0.1)\"/></svg>')",
        'javanese-motif': "url('data:image/svg+xml,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200 200\"><path d=\"M0,100 Q50,50 100,100 Q150,150 200,100\" stroke=\"rgba(218,165,32,0.1)\" fill=\"none\" stroke-width=\"2\"/><circle cx=\"100\" cy=\"100\" r=\"3\" fill=\"rgba(218,165,32,0.1)\"/></svg>')",
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'bounce-subtle': 'bounceSubtle 2s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        bounceSubtle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-5px)' },
        },
      },
      boxShadow: {
        'traditional': '0 8px 25px rgba(0, 0, 0, 0.1)',
        'traditional-hover': '0 12px 35px rgba(218, 165, 32, 0.2)',
      },
    },
  },
  plugins: [],
}
