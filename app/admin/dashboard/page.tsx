
import SignOut from "@/components/signout/ButtonSignout"
import { Button } from "@/components/ui/button"
import { signOut } from "@/lib/action/auth-action"
import { auth } from "@/lib/auth"
import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { Link } from "react-router"


export default async function SocialDashboard(){
    const session = await auth.api.getSession({
        headers: await headers()
    })
    if(!session){
        redirect("/login")
    }
    console.log("session", session)


    const handleSignOut = async () => {
    await signOut();
   <Link to="/login" />
  };
    return(
         <main>
            <h1>Welcome, {session?.user?.name}</h1>
            <SignOut session={session} />
         </main>
    )
}
