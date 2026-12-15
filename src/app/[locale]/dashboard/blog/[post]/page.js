import SingleBlogPost from "@/components/Dashboard/blog/components/SingleBlogPost";
import { RedirectToSignIn, SignedIn, SignedOut, SignIn } from "@clerk/nextjs";

export default function SinglePostPage(){
    return(
        <>
          <SignedIn>
            <SingleBlogPost />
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
    )
}