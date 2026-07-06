import { ALL_BLOGS } from '@/config/defaultBlogs';
import { seoServicesData } from '@/config/seoServicesData';

export default async function sitemap() {
  const baseUrl = 'https://paxtechs.com';

  const staticRoutes = [
    '',
    '/about',
    '/blogs',
    '/services',
    '/support',
    '/testimonials'
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString().split('T')[0],
    changeFrequency: 'weekly',
    priority: route === '' ? 1.0 : 0.8
  }));

  const serviceKeys = Object.keys(seoServicesData);
  const serviceRoutes = serviceKeys.map((key) => ({
    url: `${baseUrl}/services/${key}`,
    lastModified: new Date().toISOString().split('T')[0],
    changeFrequency: 'weekly',
    priority: 0.7
  }));

  const blogRoutes = ALL_BLOGS.map((blog) => ({
    url: `${baseUrl}/blogs/${blog.slug}`,
    lastModified: new Date().toISOString().split('T')[0],
    changeFrequency: 'weekly',
    priority: 0.6
  }));

  return [...staticRoutes, ...serviceRoutes, ...blogRoutes];
}
