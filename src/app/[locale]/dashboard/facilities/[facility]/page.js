 
import "@/styles/globals.css";
import FacilitySingle from "@/components/Dashboard/facility/facilitySingle";
import Script from "next/script";
import { RedirectToSignIn, SignedIn, SignedOut, SignIn } from "@clerk/nextjs";

function facilitySinglePage() {
  return (
    <> 
      <SignedIn> 
        <FacilitySingle />
      </SignedIn>

      <SignedOut>
        <div style={{ width: "100vw", height: "100vh", alignContent: "center" }}>
          <div style={{ width: "fit-content", margin: "auto" }}>
            <SignIn routing="hash" 
                redirectUrl={typeof window !== 'undefined' ? window.location.pathname : "/dashboard"}
                />
          </div>
        </div>
      </SignedOut>
    
    <Script src="/lib/jquery/jquery.min.js" strategy="afterInteractive" ></Script>
    <Script src="/lib/bootstrap/js/bootstrap.bundle.min.js" strategy="afterInteractive" ></Script>
    <Script src="/lib/ionicons/ionicons.js" strategy="afterInteractive" ></Script>
    <Script src="/lib/jquery.flot/jquery.flot.js" strategy="afterInteractive" ></Script>
    <Script src="/lib/jquery.flot/jquery.flot.resize.js" strategy="afterInteractive" ></Script>
    <Script src="/lib/chart.js/Chart.bundle.min.js" strategy="afterInteractive" ></Script>
    <Script src="/lib/peity/jquery.peity.min.js" strategy="afterInteractive" ></Script>

    <Script src="/js/dash/azia.js" strategy="afterInteractive" ></Script>
    <Script src="/js/dash/chart.flot.sampledata.js" strategy="afterInteractive" ></Script>
    <Script src="/js/dash/dashboard.sampledata.js" strategy="afterInteractive" ></Script>
    <Script src="/js/dash/jquery.cookie.js" type="text/javascript" strategy="afterInteractive" ></Script>
   
    </>
  );
}

export default facilitySinglePage;