import GlobalStyles from "@/helpers/GlobalStyles";
import Script from "next/script";
import Pwp from "@/helpers/pwp";
import { ClerkProvider } from "@clerk/nextjs";

export default function RootLayout({ children, locale }) {
  return (
    <html lang={locale}>
      <head>
        {/* Google Fonts */}
        <link
          href="https://fonts.googleapis.com/css?family=Raleway:100,200,300,400,500,600,700,800,900%7CMontserrat:400,400i,500,500i,600,600i,700,700i,800,800i,900,900i"
          rel="stylesheet"
          type="text/css"
        />

        {/* Dynamic Font Style Based on Locale */}
        <style>
          {`
            * {
              font-family: ${
                locale !== "en" && locale !== "ru"
                  ? "'Arial Regular' !important"
                  : "'Raleway', sans-serif !important"
              };
            }
          `}
        </style>

        {/* Google Tag Manager */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','GTM-NG35BC9R');
            `,
          }}
        />
        <meta name="google-site-verification" content="5Fh47z4PVKL2Bw2eS6SOpxnSMjlK6yMA9o23w9jju9U" />
      </head>

      <body>
        {/* GTM noscript fallback */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-NG35BC9R"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript>

        {/* Yandex.Metrika Script */}
        <Script id="yandex-metrika" strategy="afterInteractive">
          {`
            (function(m,e,t,r,i,k,a){
              m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
              m[i].l=1*new Date();
              for (var j = 0; j < document.scripts.length; j++) {
                if (document.scripts[j].src === r) return;
              }
              k=e.createElement(t),a=e.getElementsByTagName(t)[0];
              k.async=1;k.src=r;
              a.parentNode.insertBefore(k,a)
            })(window, document, "script", "https://mc.yandex.ru/metrika/tag.js", "ym");

            ym(103147320, "init", {
              clickmap:true,
              trackLinks:true,
              accurateTrackBounce:true,
              webvisor:true
            });
          `}
        </Script>

        {/* Yandex noscript fallback */}
        <noscript>
          <div>
            <img
              src="https://mc.yandex.ru/watch/103147320"
              style={{ position: "absolute", left: "-9999px" }}
              alt=""
            />
          </div>
        </noscript>

        {/* Main Content */}
        <ClerkProvider>
          <GlobalStyles />
          {children}
          <Pwp />

          {/* JS Libraries */}
          <Script
            src="https://code.jquery.com/jquery-3.6.0.min.js"
            strategy="beforeInteractive"
          />
          <Script src="/js/plugins.js" strategy="beforeInteractive" />
          <Script src="/js/luxex.js" strategy="beforeInteractive" />
        </ClerkProvider>
      </body>
    </html>
  );
}