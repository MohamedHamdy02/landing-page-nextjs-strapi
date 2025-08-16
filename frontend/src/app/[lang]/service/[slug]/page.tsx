import { notFound } from "next/navigation";
import Service from "./components/Service";
import type { Metadata } from "next";
import type { ServiceData } from "./types";

type Props = { params: Promise<{ lang: string; slug: string }> };

const BASE_URL = process.env.BACKEND_URL;

export async function generateMetadata(props: Props): Promise<Metadata> {
  const params = await props.params;
  const service = await getServiceData(params);
  const item: ServiceData = service[0];

  const title = item?.title ?? "";
  const description = item?.description ?? "";
  const keywords = Array.isArray(item?.service)
    ? item!.service.map((s) => s.heading).join(", ")
    : "";

  return {
    title,
    description,
    keywords,
    twitter: { title, description },
    openGraph: { title, description },
  };
}

async function getServiceData({ lang, slug }: { lang: string; slug: string }) {
  const res = await fetch(
    `${BASE_URL}/services?locale=${lang}&filters[slug][$eq]=${slug}&populate=*`,
    { cache: "force-cache", next: { tags: ["service"] } },
  );

  const { data } = await res.json();

  if (!data.length) return notFound();

  return data;
}

const ServicePage = async (props: Props) => {
  const params = await props.params;
  const service = await getServiceData(params);

  return <Service service={service} params={params} />;
};

export default ServicePage;
