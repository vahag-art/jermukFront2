import DashboardAbout from "@/components/Dashboard/about";
import { RedirectToSignIn, SignedIn, SignedOut, SignIn } from "@clerk/nextjs";


function DashboardAboutPage() {
  return (
    <>
      <SignedIn>
        <DashboardAbout />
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

export default DashboardAboutPage;