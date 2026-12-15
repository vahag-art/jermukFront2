// app/layout.js

import GlobalStyles from "@/helpers/GlobalStyles";
import Script from "next/script";
import Pwp from "@/helpers/pwp"; 
import { ClerkProvider } from "@clerk/nextjs";
 

export default function Layout({ children, locale }) {
  return (
    <>    
       
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-NG35BC9R"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript>
        
        <ClerkProvider>
          <GlobalStyles />
          {children}
          <Pwp />
          <Script src="https://code.jquery.com/jquery-3.6.0.min.js" strategy="beforeInteractive" />
          <Script src="/js/plugins.js" strategy="beforeInteractive" />
          <Script src="/js/luxex.js" strategy="beforeInteractive" />
        </ClerkProvider> 
    </>
  );
}
 