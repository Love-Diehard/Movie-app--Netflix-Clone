//@ts-nocheck
import { NextResponse } from "next/server";

export default function middleware(req){

    const cookies = req.cookies.get('apiKey')?.value;

    if (req.nextUrl.pathname =="/"){
        if(!key){
            return NextResponse.redirect("http://localhost:3000/login")
        }

    }
    return NextResponse.next('/');
}