// components/GlobalMeta.jsx
"use client";

import Head from "next/head";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function GlobalMeta() {



  const pathname = usePathname();
const supportedLocales = ["en", "ru"];
const firstSegment = pathname.split("/")[1];
const locale = supportedLocales.includes(firstSegment) ? firstSegment : "hy";


    if (pathname.includes("/dashboard")) {
      return <Head><title>Dashboard</title></Head>
    }


  const alias = pathname.split("/").pop();
  const [meta, setMeta] = useState({ title: "Loading...", description: "" });

  const homeMetaTitle = {
        en: "Moselle Armenia | Jermuk Hotel & SPA | Resort in Jermuk", 
        ru: "Мозель Армения | Отель & СПА Джермук | Курорт в Джермуке", 
        hy: "Moselle Armenia | Հյուրանոց և սպա Ջերմուկում | Առողջարան Ջերմուկում"
    }
  const galleryMetaTitle = {
        en: "Gallery | Moselle Armenia Hotel & SPA in Jermuk Resort", 
        ru: "Галерея | Мозель Армения Отель & СПА на курорте Джермук", 
        hy: "Պատկերասարհ | Moselle Armenia հյուրանոց և սպա Ջերմուկում"
    }
  const blogMetaTitle = {
        en: "Blog | Wellness, Travel & Culture Insights from Jermuk | Moselle Armenia", 
        ru: "Блог | Здоровье, путешествия и культурные достопримечательности Джермука | Мозель Армения", 
        hy: "Բլոգ | Առողջություն, ճամփորդություն և Ջերմուկի մշակութային տեսարժան վայրեր | Moselle Armenia"
    }
  const contactMetaTitle = {
        en: "Contact Us | Moselle Armenia Hotel & SPA in Jermuk Resort", 
        ru: "Контакты | Мозель Армения Отель & СПА на курорте Джермук", 
        hy: "Կապի միջոցներ  | Moselle Armenia հյուրանոց և սպա Ջերմուկում"
    }



  const homeMetaDesc = {
    en: "Welcome to Moselle Armenia — a premier Jermuk hotel & spa offering luxury accommodations, wellness treatments, and breathtaking nature. Book your stay at the leading resort in Jermuk.", 
    ru: "Добро пожаловать в Мозель Армения - первоклассный отель и спа в Джермуке, предлагающий роскошные номера, оздоровительные процедуры и захватывающую дух природу. Забронируйте свой отдых на ведущем курорте в Джермуке.", 
    hy: "Բարի գալուստ Moselle Armenia բարձրակարգ հյուրանոց և սպա: Ջերմուկում գտնվող մեր հյուրանոցն առաջարկում է շքեղ սենյակներ, առողջարանային պրոցեդուրաներ: Ամրագրեք ձեր հանգիստը Ջերմուկի գեղատեսիլ անկյունում:"
    }

    const galleryMetaDesc = {
        en: "Explore the photo gallery of Moselle Armenia Hotel & SPA. Discover our elegant rooms, wellness facilities, mineral water treatments, and the scenic beauty of Jermuk Resort.", 
        ru: "Ознакомьтесь с фотогалереей отеля Мозель Армения Отель & СПА. Откройте для себя наши элегантные номера, оздоровительные комплексы, процедуры с минеральной водой и живописную красоту курорта Джермук.", 
        hy: "Ծանոթացե՛ք Moselle Armenia հյուրանոցին և սպա կենտրոնին մեր պատկերասրահում: Նրբաճաշակ համարների, առողջարանային համալիրների, հանքային ջրով պրեցոդուրաների և Ջերմուկի գեղատեսիլ բնության լուսանկարներ:"
    }

    const blogMetaDesc = {
        en: "Stay inspired with the Moselle Armenia Blog. Discover articles on wellness, spa treatments, travel tips, and the cultural highlights of Jermuk Resort and beyond.", 
        ru: "Будьте в курсе событий вместе с блогом Мозель Армения. Откройте для себя статьи о здоровье, спа-процедурах, советах по путешествиям и культурных особенностях курорта Джермук и не только.", 
        hy: "Հետևե՛ք իրադարձություններին Moselle Armenia հյուրանոցի բլոգում: Ընթերցե՛ք հոդվածներ առողջության, սպա պրոցեդուրաների, Ջերմուկի մշակութային առանձնահատկությունների մասին, խորհուրդներ Ջերմուկում հանգստանալու վերաբերյալ:"
    }

    const contactMetaDesc = {
        en: "Get in touch with Moselle Armenia Hotel & SPA. Find our location in Jermuk Resort, phone number, email, and contact form for reservations, inquiries, and spa bookings.", 
        ru: "Свяжитесь с Мозель Армения Отель & СПА. Наше местоположение на курорте Джермук, номер телефона, электронная почта и контактная форма для бронирования, запросов и спа-бронирования.", 
        hy: "Կապ հաստատեք Moselle Armenia հյուրանոցի և բուժական սպա կենտրոնի հետ: Մենք գտնվում ենք Ջերմուկ առողջարանային քաղաքում: Ամրագրման հեռախոսահամար, էլփոստ և կոնտակտային ձևանմուշ:"
}

  useEffect(() => {
    async function fetchMeta(link) {
      try {
        const res = await fetch(link);
        const data = await res.json();

        setMeta({
          title: data?.metaTitle?.[locale] || page,
          description: data?.metaDesc?.[locale] || page,
        });
      } catch (err) {
        console.error("Meta fetch error", err);
      }
    }

    if (pathname.includes("rooms")) {
      alert("ok")
      fetchMeta(`/api/room/?alias=${alias}`);
    } 
    else if (pathname.includes("facelities")) {
        fetchMeta(`/api/facility/?alias=${alias}`);
    } 
    else if (pathname.includes("about")) {
        fetchMeta("/api/about");
    } 
    else if (pathname.includes("/blog/")) {
        fetchMeta(`/api/blog/?alias=${alias}`);
    } 
    else if (pathname.includes("blog")) {
        setMeta({ title: blogMetaTitle[locale], description: blogMetaDesc[locale] });
    } 
    else if (pathname.includes("gallery")) {
        setMeta({ title: galleryMetaTitle[locale], description: galleryMetaDesc[locale] });
    } 
    else if (pathname.includes("contact")) {
        setMeta({ title: contactMetaTitle[locale], description: contactMetaDesc[locale] });
    }
    else {
      setMeta({ title: homeMetaTitle[locale], description: homeMetaDesc[locale] });
    }
  }, [pathname]);

  return (
    <head>
      <title>{meta.title}</title>
      <meta name="description" content={meta.description} />




      <link
                        href="https://fonts.googleapis.com/css?family=Raleway:100,200,300,400,500,600,700,800,900%7CMontserrat:400,400i,500,500i,600,600i,700,700i,800,800i,900,900i"
                        rel="stylesheet"
                        type="text/css"
                    />


    {locale === "hy" ? (
      <style>{`
        * {
          font-family: 'Arial Regular' !important;
        }
      `}</style>
    ) : (
      <style>{`
        * {
          font-family: 'Raleway', sans-serif !important;
        }
      `}</style>
    )}



 
    <script
      dangerouslySetInnerHTML={{
        __html: `
          (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
          new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
          'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','GTM-NG35BC9R');
        `
      }}
    />

                    
    </head>
  );
}