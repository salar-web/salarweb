module.exports = {
  content: {
    files: ['./index.html', './article.html'],
    extract: {
      html: (content) => {
        const markup = content.split('</style>').slice(-1)[0] || content;
        return markup.match(/[^\s"'<>]+/g) || [];
      }
    }
  },
  theme: {
    extend: {
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Vazirmatn', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'Plus Jakarta Sans', 'Vazirmatn', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace']
      },
      colors: {
        night: { 950: '#14171c', 900: '#0f1216', 800: '#1b2028' },
        coral: { DEFAULT: '#e15a4c', light: '#f0705f', deep: '#c14a3e' },
        cool: '#5b9bd5', gold: '#e0a44f'
      },
      keyframes: {
        drift: { '0%,100%': { transform: 'translate3d(0,0,0) scale(1)' }, '33%': { transform: 'translate3d(38px,-34px,0) scale(1.09)' }, '66%': { transform: 'translate3d(-30px,26px,0) scale(.94)' } },
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-9px)' } },
        rise: { from: { opacity: '0', transform: 'translateY(18px) scale(.98)' }, to: { opacity: '1', transform: 'translateY(0) scale(1)' } }
      },
      animation: {
        drift: 'drift 22s ease-in-out infinite',
        float: 'float 7s ease-in-out infinite',
        rise: 'rise .8s cubic-bezier(.2,.8,.25,1) both'
      },
      boxShadow: {
        liquid: 'inset 0 1px 0 rgba(255,255,255,.25), 0 26px 60px -24px rgba(0,0,0,.7)',
        coral: '0 14px 36px -12px rgba(225,90,76,.42)',
        pane: 'inset 0 1px 0 rgba(255,255,255,.18), 0 22px 55px -20px rgba(0,0,0,.62)'
      },
      backdropBlur: { liquid: '26px' }
    }
  },
  plugins: []
}
