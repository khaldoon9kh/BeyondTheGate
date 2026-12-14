import { Link } from "react-router";
import { useState } from "react";
import { z } from "zod";
import { AlertTriangle, ArrowRight } from "lucide-react";

const ENQUIRIES_EMAIL = "beyondthegate@grcompliance.org";

const ENQUIRY_TYPES = {
  founding: "Founding membership",
  briefs: "Evidence briefs",
  partnership: "Partnership",
  media: "Media",
  other: "Other",
};

const ENQUIRY_KEYS = Object.keys(ENQUIRY_TYPES);
const COUNTRIES = ["Pakistan", "Cambodia", "Both"];

const formSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100),
  organisation: z.string().trim().min(1, "Please enter your organisation").max(150),
  country: z.enum(COUNTRIES, { error: "Please choose a country" }),
  type: z.enum(ENQUIRY_KEYS, { error: "Please choose an enquiry type" }),
  email: z.string().trim().email("Please enter a valid email").max(255),
  message: z.string().trim().min(1, "Please enter a message").max(2000),
});

const field = "mt-1 w-full rounded-md border bg-background px-3 py-2.5 text-base";

/**
 * Enquiry form for organisations. On submit it opens the visitor's email app with a
 * pre-filled message to ENQUIRIES_EMAIL. `defaultType` pre-selects the enquiry type
 * (one of the ENQUIRY_TYPES keys; anything else is ignored).
 */
export function ContactForm({ defaultType }) {
  const [errors, setErrors] = useState({});
  const initialType = ENQUIRY_KEYS.includes(defaultType) ? defaultType : "";

  function onSubmit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const parsed = formSchema.safeParse(data);
    if (!parsed.success) {
      const errs = {};
      for (const issue of parsed.error.issues) errs[String(issue.path[0])] ??= issue.message;
      setErrors(errs);
      return;
    }
    setErrors({});
    const v = parsed.data;
    const subject = `${ENQUIRY_TYPES[v.type]} enquiry — ${v.organisation}`;
    const body = `Name: ${v.name}\nOrganisation: ${v.organisation}\nCountry of interest: ${v.country}\nEmail: ${v.email}\n\n${v.message}`;
    window.location.href = `mailto:${ENQUIRIES_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  const err = (k) =>
    errors[k] ? (
      <p id={`${k}-error`} className="mt-1 text-sm font-semibold text-destructive">
        {errors[k]}
      </p>
    ) : null;

  return (
    <>
      <div className="card-surface flex gap-3 border-s-4 border-s-accent p-4">
        <AlertTriangle className="mt-0.5 size-5 shrink-0 text-ink-soft" />
        <p className="font-semibold">
          Workers: please don't use this form. Contact a local trade union or partner organisation
          directly so your concern can be recorded safely.{" "}
          <Link to="/partners" className="underline">
            Find a partner organisation
          </Link>
        </p>
      </div>

      <form onSubmit={onSubmit} noValidate className="mt-8 space-y-5">
        <div>
          <label htmlFor="name" className="font-semibold">
            Name
          </label>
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
          <label htmlFor="organisation" className="font-semibold">
            Organisation
          </label>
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
          <label htmlFor="country" className="font-semibold">
            Country of interest
          </label>
          <select
            id="country"
            name="country"
            defaultValue=""
            className={field}
            aria-invalid={!!errors["country"]}
          >
            <option value="" disabled>
              Choose…
            </option>
            {COUNTRIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          {err("country")}
        </div>
        <div>
          <label htmlFor="type" className="font-semibold">
            Enquiry type
          </label>
          <select
            id="type"
            name="type"
            key={initialType || "none"}
            defaultValue={initialType}
            className={field}
            aria-invalid={!!errors["type"]}
          >
            <option value="" disabled>
              Choose…
            </option>
            {Object.entries(ENQUIRY_TYPES).map(([k, label]) => (
              <option key={k} value={k}>
                {label}
              </option>
            ))}
          </select>
          {err("type")}
        </div>
        <div>
          <label htmlFor="email" className="font-semibold">
            Email
          </label>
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
          <label htmlFor="message" className="font-semibold">
            Message
          </label>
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
          Send enquiry <ArrowRight className="size-4" />
        </button>
        <p className="text-sm text-muted-foreground">
          Read our{" "}
          <Link to="/privacy" className="underline">
            privacy notice
          </Link>{" "}
          to see how we use your details.
        </p>
      </form>
    </>
  );
}
