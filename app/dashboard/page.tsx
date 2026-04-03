import { getAdminData } from "@/lib/admin-auth"
import { cookies } from "next/headers"
import { redirect } from "next/navigation"

export default async function DashboardPage() {
    const cookieStore = await cookies()
    const authToken = cookieStore.get("better-auth.session_data")
    if(!authToken){
        redirect("/login")
    }
    const token = authToken.value

    const response = await getAdminData(token)

    // Is user authorized
    if(response.role !== "admin"){
        redirect("/")
    }

    return(
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <h1 className="text-3xl font-bold">Welcome to the Dashboard! admin {response.role}</h1>
        </div>
    )
}