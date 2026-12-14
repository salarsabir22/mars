"use client";

import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useTranslations } from "next-intl";
import { mailtoLink, whatsappLink } from "@/config/site";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { newId, recordMessage } from "@/lib/record";

type ContactValues = {
  name: string;
  company: string;
  phone: string;
  message: string;
};

type Intent = "whatsapp" | "email";

/**
 * The message is assembled in the browser and handed to WhatsApp or the
 * user's mail client. A copy is recorded in the MARS dashboard when one is
 * configured; the hand-off never waits on it.
 */
export function ContactForm() {
  const t = useTranslations("contact");

  const schema = useMemo(
    () =>
      z.object({
        name: z
          .string()
          .refine((value) => value.trim().length >= 2, { message: t("errors.name") }),
        company: z.string(),
        phone: z.string(),
        message: z
          .string()
          .refine((value) => value.trim().length >= 5, { message: t("errors.message") }),
      }),
    [t],
  );

  const form = useForm<ContactValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", company: "", phone: "", message: "" },
    mode: "onBlur",
  });

  const { errors } = form.formState;
  // One id per form fill, so pressing both buttons records a single message.
  const messageId = useMemo(() => newId(), []);

  const send = (values: ContactValues, intent: Intent) => {
    const body = [
      `${t("name")}: ${values.name.trim()}`,
      values.company.trim() ? `${t("company")}: ${values.company.trim()}` : "",
      values.phone.trim() ? `${t("phoneField")}: ${values.phone.trim()}` : "",
      "",
      values.message.trim(),
    ]
      .filter((line) => line !== "")
      .join("\n");

    recordMessage({
      id: messageId,
      channel: intent,
      name: values.name.trim(),
      company: values.company.trim(),
      phone: values.phone.trim(),
      message: values.message.trim(),
    });

    const subject = `${t("formTitle")} · ${values.company.trim() || values.name.trim()}`;
    if (intent === "whatsapp") {
      window.open(whatsappLink(body), "_blank", "noopener,noreferrer");
    } else {
      window.location.href = mailtoLink(subject, body);
    }
  };

  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        const submitter = (event.nativeEvent as SubmitEvent)
          .submitter as HTMLButtonElement | null;
        const intent: Intent = submitter?.value === "email" ? "email" : "whatsapp";
        void form.handleSubmit((values) => send(values, intent))();
      }}
      className="grid grid-cols-1 gap-4 sm:grid-cols-2"
    >
      <div className="sm:col-span-1">
        <Label htmlFor="contact-name">
          {t("name")} <span className="text-signal-text">*</span>
        </Label>
        <Input
          id="contact-name"
          autoComplete="name"
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "contact-name-error" : undefined}
          className="mt-1.5"
          {...form.register("name")}
        />
        {errors.name ? (
          <p id="contact-name-error" className="mt-1.5 text-[12px] leading-4 text-danger">
            {errors.name.message}
          </p>
        ) : null}
      </div>

      <div className="sm:col-span-1">
        <Label htmlFor="contact-company">{t("company")}</Label>
        <Input
          id="contact-company"
          autoComplete="organization"
          className="mt-1.5"
          {...form.register("company")}
        />
      </div>

      <div className="sm:col-span-2">
        <Label htmlFor="contact-phone">{t("phoneField")}</Label>
        <Input
          id="contact-phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          dir="ltr"
          placeholder="+971 50 000 0000"
          className="mt-1.5"
          {...form.register("phone")}
        />
      </div>

      <div className="sm:col-span-2">
        <Label htmlFor="contact-message">
          {t("message")} <span className="text-signal-text">*</span>
        </Label>
        <Textarea
          id="contact-message"
          rows={5}
          placeholder={t("messagePlaceholder")}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          className="mt-1.5"
          {...form.register("message")}
        />
        {errors.message ? (
          <p
            id="contact-message-error"
            className="mt-1.5 text-[12px] leading-4 text-danger"
          >
            {errors.message.message}
          </p>
        ) : null}
      </div>

      <div className="flex flex-wrap gap-3 sm:col-span-2">
        <Button type="submit" value="whatsapp" className="px-5">
          {t("sendWhatsapp")}
        </Button>
        <Button type="submit" value="email" variant="secondary" className="px-5">
          {t("sendEmail")}
        </Button>
      </div>
    </form>
  );
}
