import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://lekki-headmaster-app-3dz3.vercel.app/' // Update this after launch

  return [
    { url: baseUrl, lastModified: new Date() },
    { url: `${baseUrl}/summary`, lastModified: new Date(), changeFrequency: 'weekly', priority: 1 },
    { url: `${baseUrl}/questions`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/characters`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.5 },
    { url: `${baseUrl}/cbt`, lastModified: new Date(), changeFrequency: 'always', priority: 0.7 },
  ]
}