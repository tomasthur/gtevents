"use client";

import {
  useActionState,
  useEffect,
  useId,
  useRef,
  useState,
  type FormEvent,
} from "react";

import { describedBy, Field, inquiryControlClassName } from "@/components/inquiry/field";
import { Button } from "@/components/ui/button";
import {
  inquiryEventTypes,
  inquiryPageCopy,
  inquiryServiceOptions,
} from "@/config/inquiry";
import { moderatorsHref } from "@/config/moderators-ui";
import { initialInquiryActionState, submitInquiry } from "@/app/actions/submit-inquiry";
import { validateInquiryFields } from "@/lib/inquiry/validation";
import type { InquiryFieldErrors, InquiryFormDefaults } from "@/lib/inquiry/types";
import { cx } from "@/lib/cx";

type InquiryFormProps = {
  deliveryConfigured: boolean;
  deliveryProvider: string;
  defaults?: InquiryFormDefaults;
};

const emptyDefaults: InquiryFormDefaults = {
  presenterSlug: null,
  presenterDisplayName: null,
  services: [],
  details: "",
  moderatorOptions: [],
};

export function InquiryForm({
  deliveryConfigured,
  deliveryProvider,
  defaults = emptyDefaults,
}: InquiryFormProps) {
  const [state, formAction, pending] = useActionState(submitInquiry, initialInquiryActionState);
  const [clientErrors, setClientErrors] = useState<InquiryFieldErrors>({});
  const [wantsModerator, setWantsModerator] = useState(() =>
    defaults.services.includes("moderovanie"),
  );
  const successRef = useRef<HTMLDivElement>(null);
  const startedAtInputRef = useRef<HTMLInputElement>(null);
  const formId = useId();
  const defaultServices = new Set(defaults.services);
  const showModeratorPicker = wantsModerator && defaults.moderatorOptions.length > 0;

  useEffect(() => {
    if (startedAtInputRef.current) {
      startedAtInputRef.current.value = String(Date.now());
    }
  }, []);

  useEffect(() => {
    if (state.status === "success") {
      successRef.current?.focus();
    }
  }, [state.status]);

  const errors: InquiryFieldErrors = {
    ...clientErrors,
    ...state.fieldErrors,
  };

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    const form = event.currentTarget;
    const data = new FormData(form);
    const services = data.getAll("services").map(String);
    const nextErrors = validateInquiryFields({
      name: String(data.get("name") ?? ""),
      company: String(data.get("company") ?? ""),
      email: String(data.get("email") ?? ""),
      phone: String(data.get("phone") ?? ""),
      eventType: String(data.get("eventType") ?? ""),
      eventDate: String(data.get("eventDate") ?? ""),
      eventLocation: String(data.get("eventLocation") ?? ""),
      guestCount: String(data.get("guestCount") ?? ""),
      services,
      details: String(data.get("details") ?? ""),
      privacyAccepted: data.get("privacyAccepted") === "on",
    });

    if (Object.keys(nextErrors).length > 0) {
      event.preventDefault();
      setClientErrors(nextErrors);
      queueMicrotask(() => {
        const firstInvalid = form.querySelector<HTMLElement>(
          "[aria-invalid='true'], [data-invalid='true']",
        );
        firstInvalid?.focus();
      });
      return;
    }

    setClientErrors({});
  }

  if (state.status === "success") {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        aria-live="polite"
        className="border border-border bg-surface px-6 py-8 outline-none md:px-8"
      >
        <p className="text-xs font-medium tracking-brand text-gold uppercase">Hotovo</p>
        <h2 className="mt-4 font-display text-title font-medium uppercase">{inquiryPageCopy.successTitle}</h2>
        <p className="mt-4 max-w-xl text-lead text-pretty">{inquiryPageCopy.successBody}</p>
      </div>
    );
  }

  return (
    <form
      action={formAction}
      onSubmit={handleSubmit}
      noValidate
      className="space-y-12"
      aria-describedby={!deliveryConfigured ? `${formId}-setup` : undefined}
    >
      {!deliveryConfigured ? (
        <p
          id={`${formId}-setup`}
          className="border-l border-gold pl-5 text-sm text-muted"
          role="note"
        >
          Doručenie dopytu ešte nie je nastavené na serveri (aktuálne: {deliveryProvider}). Formulár
          overí údaje, ale úspešné odoslanie nahlási až po konfigurácii provideru.
        </p>
      ) : null}

      {showModeratorPicker && defaults.presenterDisplayName ? (
        <p className="border-l border-gold pl-5 text-sm text-muted" role="note">
          Vybraný moderátor:{" "}
          <span className="text-foreground">{defaults.presenterDisplayName}</span>. Nižšie
          môžete doplniť aj ďalšie služby.
        </p>
      ) : null}

      {state.status === "error" && state.message ? (
        <div role="alert" className="border border-border bg-surface px-5 py-4">
          <p className="text-xs font-medium tracking-brand text-gold uppercase">
            {inquiryPageCopy.failureTitle}
          </p>
          <p className="mt-2 text-sm text-foreground">{state.message}</p>
        </div>
      ) : null}

      <div className="grid gap-8 md:grid-cols-2">
        <Field id="name" label="Meno a priezvisko" required error={errors.name}>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            maxLength={120}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={describedBy([errors.name ? "name-error" : undefined])}
            className={inquiryControlClassName}
          />
        </Field>
        <Field id="company" label="Spoločnosť" error={errors.company}>
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            maxLength={160}
            aria-invalid={errors.company ? true : undefined}
            aria-describedby={describedBy([errors.company ? "company-error" : undefined])}
            className={inquiryControlClassName}
          />
        </Field>
        <Field id="email" label="E-mail" required error={errors.email}>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={160}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={describedBy([errors.email ? "email-error" : undefined])}
            className={inquiryControlClassName}
          />
        </Field>
        <Field id="phone" label="Telefón" error={errors.phone}>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            maxLength={32}
            aria-invalid={errors.phone ? true : undefined}
            aria-describedby={describedBy([errors.phone ? "phone-error" : undefined])}
            className={inquiryControlClassName}
          />
        </Field>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        <Field id="eventType" label="Typ podujatia" required error={errors.eventType}>
          <select
            id="eventType"
            name="eventType"
            required
            defaultValue=""
            aria-invalid={errors.eventType ? true : undefined}
            aria-describedby={describedBy([errors.eventType ? "eventType-error" : undefined])}
            className={inquiryControlClassName}
          >
            <option value="" disabled>
              Vyberte typ
            </option>
            {inquiryEventTypes.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </Field>
        <Field id="eventDate" label="Dátum podujatia" error={errors.eventDate}>
          <input
            id="eventDate"
            name="eventDate"
            type="date"
            aria-invalid={errors.eventDate ? true : undefined}
            aria-describedby={describedBy([errors.eventDate ? "eventDate-error" : undefined])}
            className={inquiryControlClassName}
          />
        </Field>
        <Field id="eventLocation" label="Miesto podujatia" required error={errors.eventLocation}>
          <input
            id="eventLocation"
            name="eventLocation"
            type="text"
            required
            maxLength={200}
            aria-invalid={errors.eventLocation ? true : undefined}
            aria-describedby={describedBy([
              errors.eventLocation ? "eventLocation-error" : undefined,
            ])}
            className={inquiryControlClassName}
          />
        </Field>
        <Field id="guestCount" label="Odhadovaný počet hostí" error={errors.guestCount}>
          <input
            id="guestCount"
            name="guestCount"
            type="number"
            inputMode="numeric"
            min={1}
            max={100000}
            aria-invalid={errors.guestCount ? true : undefined}
            aria-describedby={describedBy([errors.guestCount ? "guestCount-error" : undefined])}
            className={inquiryControlClassName}
          />
        </Field>
      </div>

      <fieldset
        data-invalid={errors.services ? true : undefined}
        onChange={(event) => {
          const target = event.target;
          if (
            target instanceof HTMLInputElement &&
            target.name === "services" &&
            target.value === "moderovanie"
          ) {
            setWantsModerator(target.checked);
          }
        }}
      >
        <legend className="font-display text-[0.7rem] tracking-[0.24em] text-muted uppercase">
          Požadované služby <span className="text-gold">*</span>
        </legend>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {inquiryServiceOptions.map((service) => (
            <label
              key={service.value}
              className="flex min-h-13 cursor-pointer items-center gap-4 border border-border-strong px-5 py-3 font-display text-[0.8rem] tracking-[0.16em] text-foreground uppercase transition-colors duration-300 hover:border-muted has-checked:border-accent has-checked:text-accent"
            >
              <input
                type="checkbox"
                name="services"
                value={service.value}
                defaultChecked={defaultServices.has(service.value)}
                className="size-4 accent-gold"
              />
              {service.label}
            </label>
          ))}
        </div>
        {errors.services ? (
          <p id="services-error" role="alert" className="mt-3 text-sm text-gold-bright">
            {errors.services}
          </p>
        ) : null}
      </fieldset>

      {showModeratorPicker ? (
        <div className="space-y-6">
          <Field
            id="presenterSlug"
            label={inquiryPageCopy.moderatorLabel}
            hint={inquiryPageCopy.moderatorHint}
          >
            <select
              id="presenterSlug"
              name="presenterSlug"
              defaultValue={defaults.presenterSlug ?? ""}
              aria-describedby="presenterSlug-hint"
              className={inquiryControlClassName}
            >
              <option value="">{inquiryPageCopy.moderatorNoneLabel}</option>
              {defaults.moderatorOptions.map((option) => (
                <option key={option.slug} value={option.slug}>
                  {option.fullName}
                </option>
              ))}
            </select>
          </Field>
          <Button href={moderatorsHref} variant="ghost">
            {inquiryPageCopy.moderatorBrowseLabel}
          </Button>
        </div>
      ) : null}

      <Field id="details" label="Ďalšie podrobnosti" required error={errors.details}>
        <textarea
          id="details"
          name="details"
          required
          rows={6}
          maxLength={4000}
          defaultValue={defaults.details}
          aria-invalid={errors.details ? true : undefined}
          aria-describedby={describedBy([errors.details ? "details-error" : undefined])}
          className={cx(inquiryControlClassName, "min-h-40 resize-y")}
        />
      </Field>

      <div className="space-y-2">
        <p className="font-display text-[0.7rem] tracking-[0.24em] text-muted uppercase">
          Ochrana osobných údajov <span className="text-gold">*</span>
        </p>
        <label
          htmlFor="privacyAccepted"
          className="flex cursor-pointer items-start gap-3 text-sm text-foreground"
        >
          <input
            id="privacyAccepted"
            name="privacyAccepted"
            type="checkbox"
            value="on"
            required
            aria-invalid={errors.privacyAccepted ? true : undefined}
            aria-describedby={describedBy([
              errors.privacyAccepted ? "privacyAccepted-error" : undefined,
            ])}
            className="mt-1 size-4 accent-gold"
          />
          <span>{inquiryPageCopy.privacyLabel}</span>
        </label>
        {errors.privacyAccepted ? (
          <p id="privacyAccepted-error" role="alert" className="text-sm text-gold-bright">
            {errors.privacyAccepted}
          </p>
        ) : null}
      </div>

      {/* Honeypot — not for humans; keep unlabeled and inert for assistive tech */}
      <input
        name="companyWebsite"
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />
      <input ref={startedAtInputRef} type="hidden" name="formStartedAt" defaultValue="" />

      <Button type="submit" variant="primary" disabled={pending} aria-disabled={pending || undefined}>
        {pending ? inquiryPageCopy.submittingLabel : inquiryPageCopy.submitLabel}
      </Button>
    </form>
  );
}
