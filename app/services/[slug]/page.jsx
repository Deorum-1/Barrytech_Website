import { redirect } from 'next/navigation'
import ServiceDetail from '../../../src/site-pages/ServiceDetail.jsx'
import { getService } from '../../../src/data/services.js'

export async function generateMetadata({ params }) {
  const { slug } = await params
  const service = getService(slug)

  return {
    title: service?.title ?? 'Service not found',
    description: service?.tagline,
  }
}

export default async function ServiceDetailPage({ params }) {
  const { slug } = await params
  if (!getService(slug)) redirect('/services')

  return <ServiceDetail slug={slug} />
}
