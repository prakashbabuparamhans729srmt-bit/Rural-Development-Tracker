
import { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'ग्रामीण विकास ट्रैकर',
    short_name: 'Gramin Tracker',
    description: 'Government Rural Development Monitoring Dashboard',
    start_url: '/',
    display: 'standalone',
    background_color: '#070707',
    theme_color: '#07F1D6',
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
    ],
  }
}
