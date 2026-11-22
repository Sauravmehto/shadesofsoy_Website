"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { MessageCircle } from "lucide-react";
import { contactSchema, type ContactValues } from "@/lib/schemas";
import { buildFormMessage, waLink } from "@/lib/whatsapp";
import { Field, FormSuccess, inputCls, openWhatsApp } from "./Field";

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ resolver: zodResolver(contactSchema) });

  const onSubmit = (v: ContactValues) => {
    openWhatsApp(
      waLink(
        buildFormMessage("I have a question:", [
          ["Name", v.fullName],
          ["WhatsApp", v.whatsapp],
          ["Email", v.email],
          ["Message", v.message],
        ]),
      ),
    );
    setSent(true);
  };

  if (sent)
    return (
      <FormSuccess onReset={() => (reset(), setSent(false))}>
        Your message has been opened in WhatsApp — press <strong>Send</strong> there.
      </FormSuccess>
    );

  return (
    <form onSubmit={handleSubmit((v) => onSubmit(v as ContactValues))} noValidate className="grid gap-5">
      <Field label="Full name" required error={errors.fullName?.message}>
        <input {...register("fullName")} autoComplete="name" className={inputCls} aria-invalid={!!errors.fullName} />
      </Field>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="WhatsApp number" required error={errors.whatsapp?.message}>
          <input type="tel" inputMode="tel" {...register("whatsapp")} autoComplete="tel" className={inputCls} aria-invalid={!!errors.whatsapp} />
        </Field>
        <Field label="Email (optional)" error={errors.email?.message}>
          <input type="email" {...register("email")} autoComplete="email" className={inputCls} aria-invalid={!!errors.email} />
        </Field>
      </div>
      <Field label="Message" required error={errors.message?.message}>
        <textarea {...register("message")} rows={5} className={`${inputCls} h-auto py-3`} aria-invalid={!!errors.message} />
      </Field>
      <div>
        <button type="submit" className="btn btn-forest w-full sm:w-auto">
          <MessageCircle size={16} aria-hidden /> Send via WhatsApp
        </button>
      </div>
    </form>
  );
}
