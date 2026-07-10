export default function manifest() {
  return {
    name: 'PaxTechs',
    short_name: 'PaxTechs',
    description: 'Bespoke Custom Software and Website Engineering in Dehradun.',
    start_url: '/',
    display: 'standalone',
    background_color: '#090d16',
    theme_color: '#0071E6',
    icons: [
      {
        src: '/images/logo.png',
        sizes: 'any',
        type: 'image/png',
      },
      {
        src: '/images/logo.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/images/logo.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
