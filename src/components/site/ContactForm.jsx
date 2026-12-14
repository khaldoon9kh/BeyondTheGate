import { Link } from "react-router";
import { useMemo, useState } from "react";
import { z } from "zod";
import { AlertTriangle, ArrowRight } from "lucide-react";
import { ENQUIRIES_EMAIL } from "@/content/links";
import { tf, useGlobal } from "@/content/site";

/** Validation rules. The error messages come from the content ("Site-wide" → "Contact form"). */
function buildSchema(f, countryOptions, enquiryKeys) {
  return z.object({
    name: z.string().trim().min(1, f.errorName).max(100),
    organisation: z.string().trim().min(1, f.errorOrganisation).max(150),
    country: z.enum(countryOptions, { error: f.errorCountry }),
    type: z.enum(enquiryKeys, { error: f.errorType }),
    email: z.string().trim().email(f.errorEmail).max(255),
    message: z.string().trim().min(1, f.errorMessage).max(2000),
  });
}

const field = "mt-1 w-full rounded-md border bg-background px-3 py-2.5 text-base";

/**
 * Enquiry form for organisations. On submit it opens the visitor's email app with a
 * pre-filled message to ENQUIRIES_EMAIL. `defaultType` pre-selects the enquiry type
 * (one of the enquiry type keys, e.g. "founding"; anything else is ignored).
 */
export function ContactForm({ defaultType }) {
  const { contactForm: f } = useGlobal();
  const [errors, setErrors] = useState({});

  const countryOptions = useMemo(
    () => (f.countryOptions ?? []).filter(Boolean),
    [f.countryOptions],
  );
  const enquiryTypes = useMemo(() => f.enquiryTypes ?? [], [f.enquiryTypes]);
  const enquiryKeys = enquiryTypes.map((t) => t.key);
  const initialType = enquiryKeys.includes(defaultType) ? defaultType : "";

  function onSubmit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const parsed = buildSchema(f, countryOptions, enquiryKeys).safeParse(data);
    if (!parsed.success) {
      const errs = {};
      for (const issue of parsed.error.issues) errs[String(issue.path[0])] ??= issue.message;
      setErrors(errs);
      return;
    }
    setErrors({});
    const v = parsed.data;
    const typeLabel = enquiryTypes.find((t) => t.key === v.type)?.label ?? v.type;
    const subject = `${typeLabel} enquiry — ${v.organisation}`;
    const body = `${f.nameLabel}: ${v.name}\n${f.organisationLabel}: ${v.organisation}\n${f.countryLabel}: ${v.country}\n${f.emailLabel}: ${v.email}\n\n${v.message}`;
    window.location.href = `mailto:${ENQUIRIES_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  const errorKeys = {
    name: "errorName",
    organisation: "errorOrganisation",
    country: "errorCountry",
    type: "errorType",
    email: "errorEmail",
    message: "errorMessage",
  };
  const err = (k) =>
    errors[k] ? (
      <p
        id={`${k}-error`}
        className="mt-1 text-sm font-semibold text-destructive"
        data-tina-field={tf(f, errorKeys[k])}
      >
        {errors[k]}
      </p>
    ) : null;

  const label = (id, key) => (
    <label htmlFor={id} className="font-semibold" data-tina-field={tf(f, key)}>
      {f[key]}
    </label>
  );

  return (
    <>
      <div className="card-surface flex gap-3 border-s-4 border-s-accent p-4">
        <AlertTriangle className="mt-0.5 size-5 shrink-0 text-ink-soft" />
        <p className="font-semibold">
          <span data-tina-field={tf(f, "workerNotice")}>{f.workerNotice}</span>{" "}
          <Link to="/partners" className="underline" data-tina-field={tf(f, "workerNoticeLink")}>
            {f.workerNoticeLink}
          </Link>
        </p>
      </div>

      <form onSubmit={onSubmit} noValidate className="mt-8 space-y-5">
        <div>
          {label("name", "nameLabel")}
          <input
            id="name"
            name="name"
            autoComplete="name"
            maxLength={100}
            className={field}
            aria-invalid={!!errors["name"]}
          />
          {err("name")}
        </div>
        <div>
          {label("organisation", "organisationLabel")}
          <input
            id="organisation"
            name="organisation"
            autoComplete="organization"
            maxLength={150}
            className={field}
            aria-invalid={!!errors["organisation"]}
          />
          {err("organisation")}
        </div>
        <div>
          {label("country", "countryLabel")}
          <select
            id="country"
            name="country"
            defaultValue=""
            className={field}
            aria-invalid={!!errors["country"]}
            data-tina-field={tf(f, "countryOptions")}
          >
            <option value="" disabled>
              {f.choose}
            </option>
            {countryOptions.map((c, i) => (
              <option key={i} value={c}>
                {c}
              </option>
            ))}
          </select>
          {err("country")}
        </div>
        <div>
          {label("type", "typeLabel")}
          <select
            id="type"
            name="type"
            key={initialType || "none"}
            defaultValue={initialType}
            className={field}
            aria-invalid={!!errors["type"]}
            data-tina-field={tf(f, "enquiryTypes")}
          >
            <option value="" disabled>
              {f.choose}
            </option>
            {enquiryTypes.map((t) => (
              <option key={t.key} value={t.key}>
                {t.label}
              </option>
            ))}
          </select>
          {err("type")}
        </div>
        <div>
          {label("email", "emailLabel")}
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={255}
            className={field}
            aria-invalid={!!errors["email"]}
          />
          {err("email")}
        </div>
        <div>
          {label("message", "messageLabel")}
          <textarea
            id="message"
            name="message"
            rows={6}
            maxLength={2000}
            className={field}
            aria-invalid={!!errors["message"]}
          />
          {err("message")}
        </div>
        <button type="submit" className="btn btn-primary">
          <span data-tina-field={tf(f, "submit")}>{f.submit}</span>{" "}
          <ArrowRight className="size-4" />
        </button>
        <p className="text-sm text-muted-foreground">
          <span data-tina-field={tf(f, "privacyBefore")}>{f.privacyBefore}</span>{" "}
          <Link to="/privacy" className="underline" data-tina-field={tf(f, "privacyLink")}>
            {f.privacyLink}
          </Link>{" "}
          <span data-tina-field={tf(f, "privacyAfter")}>{f.privacyAfter}</span>
        </p>
      </form>
    </>
  );
}
