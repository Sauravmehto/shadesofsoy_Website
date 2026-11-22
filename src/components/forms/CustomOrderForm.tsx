"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ImagePlus, MessageCircle, X } from "lucide-react";
import { products } from "@/data/products";
import { customSchema, type CustomValues } from "@/lib/schemas";
import { buildFormMessage, waLink } from "@/lib/whatsapp";
import { Field, FormSuccess, inputCls, openWhatsApp } from "./Field";

// Only products the catalogue marks as customizable are offered.
const options = products.filter((p) => p.customizable);

export function CustomOrderForm({
  defaultType,
  defaultColours,
}: {
  defaultType?: string;
  /** Pre-fill from the "Customize your way" studio, e.g. "Ivory wax with Blush flowers". */
  defaultColours?: string;
}) {
  const [sent, setSent] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ resolver: zodResolver(customSchema), defaultValues: { candleType: defaultType ?? "", colours: defaultColours ?? "" } });

  useEffect(() => {
    if (!file) return setPreview(null);
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const onSubmit = (v: CustomValues) => {
    openWhatsApp(
      waLink(
        buildFormMessage("I would like a customized candle:", [
          ["Name", v.fullName],
          ["WhatsApp", v.whatsapp],
          ["Email", v.email],
          ["Preferred candle type", v.candleType],
          ["Colour preference", v.colours],
          ["Design / theme", v.theme],
          ["Quantity", v.quantity],
          ["Occasion", v.occasion],
          ["Instructions", v.instructions],
          ["Reference image", file ? "I will attach a reference image in this chat." : undefined],
        ]),
      ),
    );
    setSent(true);
  };

  if (sent)
    return (
      <FormSuccess onReset={() => (reset(), setFile(null), setSent(false))}>
        Your request has been opened in WhatsApp — press <strong>Send</strong> there.
        {file && <> Please also attach your reference image ({file.name}) in the chat; images can&apos;t be sent automatically.</>}
      </FormSuccess>
    );

  return (
    <form onSubmit={handleSubmit((v) => onSubmit(v as CustomValues))} noValidate className="grid gap-5 sm:grid-cols-2">
      <Field label="Full name" required error={errors.fullName?.message}>
        <input {...register("fullName")} autoComplete="name" className={inputCls} aria-invalid={!!errors.fullName} />
      </Field>
      <Field label="WhatsApp number" required error={errors.whatsapp?.message}>
        <input type="tel" inputMode="tel" {...register("whatsapp")} autoComplete="tel" className={inputCls} aria-invalid={!!errors.whatsapp} />
      </Field>
      <Field label="Email (optional)" error={errors.email?.message}>
        <input type="email" {...register("email")} autoComplete="email" className={inputCls} aria-invalid={!!errors.email} />
      </Field>
      <Field label="Preferred candle type" required error={errors.candleType?.message}>
        <select {...register("candleType")} className={inputCls} aria-invalid={!!errors.candleType}>
          <option value="">Select…</option>
          {options.map((p) => (
            <option key={p.code} value={`${p.name} (${p.code})`}>
              {p.name} ({p.code})
            </option>
          ))}
          <option value="Something else">Something else — I&apos;ll describe it</option>
        </select>
      </Field>
      <Field label="Colour preference" required error={errors.colours?.message}>
        <input {...register("colours")} placeholder="e.g. blush pink & gold" className={inputCls} aria-invalid={!!errors.colours} />
      </Field>
      <Field label="Design / theme" required error={errors.theme?.message}>
        <input {...register("theme")} placeholder="e.g. floral, festive, minimal" className={inputCls} aria-invalid={!!errors.theme} />
      </Field>
      <Field label="Quantity" required error={errors.quantity?.message}>
        <input type="number" inputMode="numeric" min={1} {...register("quantity")} className={inputCls} aria-invalid={!!errors.quantity} />
      </Field>
      <Field label="Occasion" required error={errors.occasion?.message}>
        <input {...register("occasion")} placeholder="e.g. birthday, housewarming" className={inputCls} aria-invalid={!!errors.occasion} />
      </Field>
      <Field label="Additional instructions" error={errors.instructions?.message} className="sm:col-span-2">
        <textarea {...register("instructions")} rows={4} className={`${inputCls} h-auto py-3`} />
      </Field>

      <div className="sm:col-span-2">
        <span className="eyebrow !text-forest/80">Reference image (optional)</span>
        <div className="mt-2 flex items-center gap-4">
          <label className="btn btn-outline-forest cursor-pointer">
            <ImagePlus size={16} aria-hidden /> Choose image
            <input
              type="file"
              accept="image/*"
              className="sr-only"
              onChange={(e) => setFile(e.target.files?.[0] ?? null)}
            />
          </label>
          {preview && file && (
            <div className="flex items-center gap-3 text-sm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={preview} alt="Selected reference" className="h-14 w-14 object-cover" />
              <span className="max-w-[10rem] truncate">{file.name}</span>
              <button type="button" onClick={() => setFile(null)} aria-label="Remove image">
                <X size={16} />
              </button>
            </div>
          )}
        </div>
        <p className="mt-2 text-xs text-charcoal/70">
          WhatsApp links can&apos;t carry attachments — you&apos;ll be asked to attach this image in the chat.
        </p>
      </div>

      <div className="sm:col-span-2">
        <button type="submit" className="btn btn-forest w-full sm:w-auto">
          <MessageCircle size={16} aria-hidden /> Send request on WhatsApp
        </button>
      </div>
    </form>
  );
}
