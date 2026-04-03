import { cookies } from "next/headers";

import { NextResponse } from "next/server";
//ដើម្បីធ្វើ authication

export async function POST(req: NextResponse) {
  const loginData = await req.json();
    const res = await fetch(`${process.env.NEXT_PUBLIC_API}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(loginData),
    });
    if (!res.ok) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }
    const data = await res.json();


  const cookieStore = await cookies();
  //better-auth
  cookieStore.set("better-auth.session_data", data.access_token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60,
  });
  return NextResponse.json(data);
}
