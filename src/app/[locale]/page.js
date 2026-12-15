import Home from "@/components/Home";
import { fetchMetadata } from "@/helpers/fetchMetadata";
import translations from "@/data/translations";

export async function generateMetadata({ params }) {
  const locale = params?.locale || "hy";
  const pathname = `/`;

  const meta = await fetchMetadata({ pathname, locale });

  return {
    title: translations[locale].homeTitle,
    description: meta.description,
    openGraph: {
      title: meta.title,
      description: meta.description,
    },
    twitter: {
      title: meta.title,
      description: meta.description,
    },
  };
}

export default function HomePage() {
    return (
        <>
            <Home />
        </>
    );
}

