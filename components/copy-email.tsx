"use client";
import { useState } from "react";
import { profile } from "@/content/site";
export function CopyEmail() {
 const [message,setMessage]=useState("");
 async function copy(){try{await navigator.clipboard.writeText(profile.email);setMessage("Email copied");}catch{setMessage("Select the email address in Contact to copy it.");}}
 return <div className="copy-email-control"><button type="button" className="button button--line" onClick={copy}>Copy email address</button><span role="status">{message}</span></div>;
}