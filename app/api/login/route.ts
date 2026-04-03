import { NextResponse } from "next/server";
//ដើម្បីធ្វើ authication 

export async function POST(req:NextResponse){
    const loginData = await req.json();
    const res= await fetch(`${process.env.NEXT_PUBLIC_API}/auth/login`,{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify(loginData)
    });
    const data = await res.json();
    return NextResponse.json(data);
}