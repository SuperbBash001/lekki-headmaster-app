import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://litace.com.ng' // Replace with your domain

  return [
    { url: baseUrl, lastModified: new Date() },
    { url: `${baseUrl}/summary`, lastModified: new Date() },
    { url: `${baseUrl}/questions`, lastModified: new Date() },
    { url: `${baseUrl}/characters`, lastModified: new Date() },
    { url: `${baseUrl}/cbt`, lastModified: new Date() },
  ]
}