import Rstring from "@/components/Rstring"; 


import { fetchMetadata } from "@/helpers/fetchMetadata";

export async function generateMetadata({ params }) {
  const locale = params.locale || "hy"; 
  const pathname = `/rstring`;

  const meta = await fetchMetadata({ pathname, locale });

  return {
    title: meta.title,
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

export default function RstringPage() {
    return (
        <>
            <Rstring />
        </>
    );
}



