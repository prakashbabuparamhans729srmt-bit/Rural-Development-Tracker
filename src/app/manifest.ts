import { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'ग्रामीण विकास ट्रैकर | Rural Development Tracker',
    short_name: 'Gramin Tracker',
    description: 'A to Z Rural Development Monitoring & AI Analytics Dashboard',
    start_url: '/',
    display: 'standalone',
    background_color: '#070707',
    theme_color: '#07F1D6',
    orientation: 'portrait-primary',
    categories: ['productivity', 'government', 'finance'],
    icons: [
      {
        src: 'https://placehold.co/192x192/07F1D6/000000?text=GT',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'maskable'
      },
      {
        src: 'https://placehold.co/512x512/07F1D6/000000?text=GT',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any'
      },
      {
        src: 'https://placehold.co/1024x1024/07F1D6/000000?text=Gramin+Tracker',
        sizes: '1024x1024',
        type: 'image/png',
        purpose: 'any'
      }
    ],
    shortcuts: [
      {
        name: 'Agriculture Hub',
        url: '/dashboard',
        icons: [{ src: 'https://placehold.co/96x96/07F1D6/000000?text=Agri', sizes: '96x96' }]
      },
      {
        name: 'AI Chat Assistant',
        url: '/dashboard',
        icons: [{ src: 'https://placehold.co/96x96/07F1D6/000000?text=AI', sizes: '96x96' }]
      }
    ]
  }
}
