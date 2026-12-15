// src/app/[locale]/rooms/[room]/page.js

import SingleRoom from "@/components/Room";
import { fetchMetadata } from "@/helpers/fetchMetadata";

export async function generateMetadata({ params }) {
  const locale = params.locale || "hy";
  const alias = params.room;
  const pathname = `/rooms/${alias}`;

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

export default function RoomPage() {
  return <SingleRoom />;
}