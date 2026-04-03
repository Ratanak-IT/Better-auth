"use client";
import { Button } from "@/components/ui/button";
import { signOut } from "@/lib/action/auth-action";

import { auth } from "@/lib/auth";
import { useRouter } from "next/navigation";

type Session = typeof auth.$Infer.Session;

export default function SignOut({ session }: { session: Session }) {
  const router = useRouter();
  const user = session.user;

  const handleSignOut = async () => {
    await signOut();
    router.push("/login");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8 pt-20">
        {user.name} User
        <Button 
            onClick={() => handleSignOut()}
        >Sign Out</Button>
      </main>
    </div>
  );
}