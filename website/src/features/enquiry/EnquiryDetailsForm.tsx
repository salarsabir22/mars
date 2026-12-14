"use client";

import { useEffect, useId, useMemo } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { isValidPhoneNumber } from "libphonenumber-js";
import { useTranslations } from "next-intl";
import { useEnquiryStore } from "@/store/enquiry";
import type { OrderStage } from "@/lib/enquiry-types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";

type DetailsValues = {
  company: string;
  contact: string;
  phone: string;
  email: string;
  project: string;
  requiredBy: string;
  site: string;
  orderStage: string;
  notes: string;
};

const FIELD = "h-9 px-2.5 text-[13px]";

export function EnquiryDetailsForm() {
  const t = useTranslations("enquiry");
  // The panel is rendered twice below xl (column and sheet), so ids and their
  // labels have to be unique per instance or the label binds to the wrong input.
  const uid = useId();
  const details = useEnquiryStore((state) => state.details);
  const setDetails = useEnquiryStore((state) => state.setDetails);
  const setStep = useEnquiryStore((state) => state.setStep);

  const schema = useMemo(
    () =>
      z.object({
        company: z.string(),
        contact: z.string().refine((value) => value.trim().length >= 2, {
          message: t("details.errors.contact"),
        }),
        phone: z.string().refine((value) => isValidPhoneNumber(value, "AE"), {
          message: t("details.errors.phoneInvalid"),
        }),
        email: z
          .string()
          .refine((value) => !value.trim() || /.+@.+\..+/.test(value.trim()), {
            message: t("details.errors.email"),
          }),
        project: z.string(),
        requiredBy: z.string(),
        site: z.string().refine((value) => value.trim().length >= 2, {
          message: t("details.errors.site"),
        }),
        orderStage: z
          .string()
          .refine((value) => value === "in-hand" || value === "pricing", {
            message: t("details.errors.orderStage"),
          }),
        notes: z.string(),
      }),
    [t],
  );

  const form = useForm<DetailsValues>({
    resolver: zodResolver(schema),
    defaultValues: details,
    mode: "onBlur",
  });

  const { errors } = form.formState;

  // Autosave: the persisted store is the only copy of what was typed.
  useEffect(() => {
    const subscription = form.watch((values) => {
      setDetails({
        company: values.company ?? "",
        contact: values.contact ?? "",
        phone: values.phone ?? "",
        email: values.email ?? "",
        project: values.project ?? "",
        requiredBy: values.requiredBy ?? "",
        site: values.site ?? "",
        orderStage: (values.orderStage ?? "") as OrderStage,
        notes: values.notes ?? "",
      });
    });
    return () => subscription.unsubscribe();
  }, [form, setDetails]);

  const field = (
    name: keyof DetailsValues,
    label: string,
    options?: { placeholder?: string; type?: string; required?: boolean; hint?: string },
  ) => {
    const id = `${uid}detail-${name}`;
    const error = errors[name]?.message;
    return (
      <div className="min-w-0">
        <Label mono htmlFor={id}>
          {label}
          {options?.required ? " *" : ""}
        </Label>
        <Input
          id={id}
          type={options?.type ?? "text"}
          placeholder={options?.placeholder}
          aria-required={options?.required}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className={FIELD}
          {...form.register(name)}
        />
        {error ? (
          <p id={`${id}-error`} className="mt-1 text-[11px] leading-4 text-danger">
            {error}
          </p>
        ) : options?.hint ? (
          <p className="mt-1 text-[11px] leading-4 text-slate">{options.hint}</p>
        ) : null}
      </div>
    );
  };

  return (
    <form
      className="space-y-3 px-4 py-4"
      noValidate
      onSubmit={form.handleSubmit((values) => {
        setDetails({ ...values, orderStage: values.orderStage as OrderStage });
        setStep(3);
      })}
    >
      <p className="text-[12px] leading-relaxed text-slate">{t("details.intro")}</p>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {field("company", t("details.company"), {
          placeholder: t("details.companyPlaceholder"),
        })}
        {field("contact", t("details.contact"), {
          placeholder: t("details.contactPlaceholder"),
          required: true,
        })}
        {field("phone", t("details.phone"), {
          placeholder: t("details.phonePlaceholder"),
          type: "tel",
          required: true,
        })}
        {field("email", t("details.email"), {
          placeholder: t("details.emailPlaceholder"),
          type: "email",
        })}
        {field("project", t("details.project"), {
          placeholder: t("details.projectPlaceholder"),
        })}
        {field("requiredBy", t("details.requiredBy"), { placeholder: "15 March" })}
        <div className="sm:col-span-2">
          {field("site", t("details.site"), {
            placeholder: t("details.sitePlaceholder"),
            required: true,
          })}
        </div>
      </div>

      <fieldset>
        <legend className="mono-label">{t("details.orderStage")} *</legend>
        <Controller
          control={form.control}
          name="orderStage"
          render={({ field: stage }) => (
            <RadioGroup
              value={stage.value}
              onValueChange={stage.onChange}
              aria-required
              aria-invalid={errors.orderStage ? true : undefined}
              aria-describedby={`${uid}order-stage-hint`}
              className="mt-1 grid grid-cols-1 gap-2 sm:grid-cols-2"
            >
              {(["in-hand", "pricing"] as const).map((value) => (
                <Label
                  key={value}
                  className="flex cursor-pointer items-center gap-2 rounded-sm border border-rule bg-paper px-2.5 py-2 text-[12px] font-normal hover:bg-lichen has-[[data-state=checked]]:border-forest has-[[data-state=checked]]:bg-lichen"
                >
                  <RadioGroupItem value={value} />
                  {t(`details.${value === "in-hand" ? "inHand" : "pricing"}`)}
                </Label>
              ))}
            </RadioGroup>
          )}
        />
        <p
          id={`${uid}order-stage-hint`}
          className="mt-1 text-[11px] leading-4 text-slate"
        >
          {t("details.orderStageHint")}
        </p>
        {errors.orderStage ? (
          <p className="mt-1 text-[11px] leading-4 text-danger">
            {errors.orderStage.message}
          </p>
        ) : null}
      </fieldset>

      <div>
        <Label mono htmlFor={`${uid}detail-notes`}>
          {t("details.notes")}
        </Label>
        <Textarea
          id={`${uid}detail-notes`}
          rows={3}
          placeholder={t("details.notesPlaceholder")}
          className="mt-1 h-auto py-2 text-[13px]"
          {...form.register("notes")}
        />
      </div>

      <div className="flex flex-wrap items-center gap-2 pt-1">
        <Button type="submit" className="h-10 flex-1 text-[13px]">
          {t("reviewEnquiry")}
        </Button>
        <Button
          type="button"
          variant="secondary"
          onClick={() => setStep(1)}
          className="h-10 border-rule px-3 text-[13px]"
        >
          {t("backToPlants")}
        </Button>
      </div>
    </form>
  );
}
