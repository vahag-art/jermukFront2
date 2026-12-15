import DashboardMyline from "@/components/Dashboard/myline";

import { RedirectToSignIn, SignedIn, SignedOut, SignIn } from "@clerk/nextjs";

function DashboardMylinePage() {
  return (
    <>
      <SignedIn>
        <DashboardMyline />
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


    </>
  );
}

export default DashboardMylinePage;