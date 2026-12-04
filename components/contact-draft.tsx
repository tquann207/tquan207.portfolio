"use client";

import type { FormEvent } from "react";
import { profile } from "@/content/site";
import { ActionIcon } from "./action-icon";

export function ContactDraft() {
  function compose(event:FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields=new FormData(event.currentTarget);
    const name=String(fields.get("name")??"").trim();
    const email=String(fields.get("email")??"").trim();
    const message=String(fields.get("message")??"").trim();
    const subject=encodeURIComponent("Portfolio inquiry from "+name);
    const body=encodeURIComponent(message+"\n\nFrom: "+name+"\nEmail: "+email);
    window.location.href="mailto:"+profile.email+"?subject="+subject+"&body="+body;
  }
  return <form className="dark-contact-form" onSubmit={compose}>
    <span className="dark-kicker">START A CONVERSATION</span>
    <h3>Get in touch.</h3>
    <div className="dark-contact-fields"><label>Your name<input name="name" autoComplete="name" required maxLength={120} placeholder="Name"/></label><label>Your email<input name="email" type="email" autoComplete="email" required maxLength={254} placeholder="Email"/></label></div>
    <label>Your message<textarea name="message" required rows={4} maxLength={3000} placeholder="Tell me about the opportunity…"/></label>
    <button type="submit">Open email draft <ActionIcon name="mail"/></button>
    <small>Opens your email app. Nothing is sent automatically.</small>
  </form>;
}
