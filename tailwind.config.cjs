module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cyber: {
          neon: '#00ffcc',
          pink: '#ff0055',
          blue: '#0066ff',
          yellow: '#ffcc00',
          dark: '#0a0a16',
          panel: '#12122c',
          glow: '#00ffcc44',
        }
      },
      fontFamily: {
        cyber: ['Orbitron', 'Share Tech Mono', 'monospace'],
      },
      boxShadow: {
        'neon-cyan': '0 0 10px #00ffcc, 0 0 20px #00ffcc22',
        'neon-pink': '0 0 10px #ff0055, 0 0 20px #ff005522',
        'neon-blue': '0 0 10px #0066ff, 0 0 20px #0066ff22',
      },
      animation: {
        'pulse-fast': 'pulse 1s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glitch': 'glitch 1s infinite linear alternate-reverse',
        'scanline': 'scanline 6s linear infinite',
      },
      keyframes: {
        glitch: {
          '0%': { transform: 'translate(0)' },
          '20%': { transform: 'translate(-2px, 2px)' },
          '40%': { transform: 'translate(-2px, -2px)' },
          '60%': { transform: 'translate(2px, 2px)' },
          '80%': { transform: 'translate(2px, -2px)' },
          '100%': { transform: 'translate(0)' },
        },
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        }
      }
    },
  },
  plugins: [],
}
