"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { MessageCircle } from "lucide-react";
import { bulkSchema, type BulkValues } from "@/lib/schemas";
import { buildFormMessage, waLink } from "@/lib/whatsapp";
import { Field, FormSuccess, inputCls, openWhatsApp } from "./Field";

export function BulkEnquiryForm() {
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(bulkSchema) });

  const onSubmit = (v: BulkValues) => {
    openWhatsApp(
      waLink(
        buildFormMessage("I would like to make a bulk / corporate gifting enquiry:", [
          ["Name", v.fullName],
          ["Company", v.company],
          ["Email", v.email],
          ["WhatsApp", v.whatsapp],
          ["Requirement", v.requirement],
          ["Quantity", v.quantity],
          ["Occasion", v.occasion],
          ["Delivery city", v.city],
          ["Notes", v.notes],
        ]),
      ),
    );
    setSent(true);
  };

  if (sent)
    return (
      <FormSuccess onReset={() => (reset(), setSent(false))}>
        Your enquiry has been opened in WhatsApp. Please press <strong>Send</strong> there so we receive it.
      </FormSuccess>
    );

  return (
    <form onSubmit={handleSubmit((v) => onSubmit(v as BulkValues))} noValidate className="grid gap-5 sm:grid-cols-2">
      <Field label="Full name" required error={errors.fullName?.message}>
        <input {...register("fullName")} autoComplete="name" className={inputCls} aria-invalid={!!errors.fullName} />
      </Field>
      <Field label="Company name" required error={errors.company?.message}>
        <input {...register("company")} autoComplete="organization" className={inputCls} aria-invalid={!!errors.company} />
      </Field>
      <Field label="Email" required error={errors.email?.message}>
        <input type="email" {...register("email")} autoComplete="email" className={inputCls} aria-invalid={!!errors.email} />
      </Field>
      <Field label="WhatsApp number" required error={errors.whatsapp?.message}>
        <input type="tel" inputMode="tel" {...register("whatsapp")} autoComplete="tel" className={inputCls} aria-invalid={!!errors.whatsapp} />
      </Field>
      <Field label="Product or gifting requirement" required error={errors.requirement?.message} className="sm:col-span-2">
        <input {...register("requirement")} placeholder="e.g. Golden Urli Bowl Candles as festive hampers" className={inputCls} aria-invalid={!!errors.requirement} />
      </Field>
      <Field label="Quantity" required error={errors.quantity?.message}>
        <input type="number" inputMode="numeric" min={1} {...register("quantity")} className={inputCls} aria-invalid={!!errors.quantity} />
      </Field>
      <Field label="Occasion" required error={errors.occasion?.message}>
        <input {...register("occasion")} placeholder="e.g. Diwali, wedding, corporate event" className={inputCls} aria-invalid={!!errors.occasion} />
      </Field>
      <Field label="Delivery city" required error={errors.city?.message} className="sm:col-span-2">
        <input {...register("city")} autoComplete="address-level2" className={inputCls} aria-invalid={!!errors.city} />
      </Field>
      <Field label="Additional notes" error={errors.notes?.message} className="sm:col-span-2">
        <textarea {...register("notes")} rows={4} className={`${inputCls} h-auto py-3`} />
      </Field>
      <div className="sm:col-span-2">
        <button type="submit" disabled={isSubmitting} className="btn btn-forest w-full sm:w-auto">
          <MessageCircle size={16} aria-hidden /> Send enquiry on WhatsApp
        </button>
      </div>
    </form>
  );
}
