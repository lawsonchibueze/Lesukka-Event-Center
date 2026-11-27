import { notFound } from "next/navigation";
import ServicePage, { serviceData } from "../components/ServicePage";
export const instant = false;
export function generateStaticParams() { return Object.keys(serviceData).map((service) => ({ service })); }
export default async function Page({ params }: { params: Promise<{ service: string }> }) { const { service } = await params; const page = serviceData[service]; if (!page) notFound(); return <ServicePage service={page} />; }
