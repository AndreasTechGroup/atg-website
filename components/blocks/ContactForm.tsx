"use client";

import { useActionState } from "react";
import { submitContactForm, type ContactFormState } from "@/lib/actions/contact";
import { industryChoices, helpTopicChoices } from "@/lib/contact-options";

const initialState: ContactFormState = { status: "idle" };

const inputClass =
  "w-full rounded-sm border border-border-strong bg-bg px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-3 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-accent";
const labelClass = "block text-sm font-medium text-ink mb-1.5";
const errorClass = "mt-1.5 text-sm text-accent-ink";

function FieldError({ errors }: { errors?: string[] }) {
  if (!errors?.length) return null;
  return <p className={errorClass}>{errors[0]}</p>;
}

export function ContactForm() {
  const [state, formAction, isPending] = useActionState(submitContactForm, initialState);

  if (state.status === "success") {
    return (
      <div className="rounded-sm border border-border-strong bg-panel p-8">
        <p className="font-semibold text-ink">Message sent.</p>
        <p className="mt-2 text-sm text-ink-2 leading-relaxed">
          Thanks for reaching out — we&rsquo;ll get back to you shortly. If it&rsquo;s urgent, email{" "}
          <a href="mailto:contact@andreastechgroup.com" className="text-accent-ink hover:underline">
            contact@andreastechgroup.com
          </a>{" "}
          directly.
        </p>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-5" noValidate>
      {/* Honeypot — hidden from real visitors, left empty by them */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="company_website">Company website</label>
        <input type="text" id="company_website" name="company_website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className={labelClass}>
            Name
          </label>
          <input id="name" name="name" type="text" required className={inputClass} />
          <FieldError errors={state.fieldErrors?.name} />
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>
            Work email
          </label>
          <input id="email" name="email" type="email" required className={inputClass} />
          <FieldError errors={state.fieldErrors?.email} />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="company" className={labelClass}>
            Company
          </label>
          <input id="company" name="company" type="text" required className={inputClass} />
          <FieldError errors={state.fieldErrors?.company} />
        </div>
        <div>
          <label htmlFor="industry" className={labelClass}>
            Industry
          </label>
          <select id="industry" name="industry" required defaultValue="" className={inputClass}>
            <option value="" disabled>
              Select an industry
            </option>
            {industryChoices.map((choice) => (
              <option key={choice} value={choice}>
                {choice}
              </option>
            ))}
          </select>
          <FieldError errors={state.fieldErrors?.industry} />
        </div>
      </div>

      <div>
        <label htmlFor="helpTopic" className={labelClass}>
          What do you need help with?
        </label>
        <select id="helpTopic" name="helpTopic" required defaultValue="" className={inputClass}>
          <option value="" disabled>
            Select an option
          </option>
          {helpTopicChoices.map((choice) => (
            <option key={choice} value={choice}>
              {choice}
            </option>
          ))}
        </select>
        <FieldError errors={state.fieldErrors?.helpTopic} />
      </div>

      <div>
        <label htmlFor="message" className={labelClass}>
          Message
        </label>
        <textarea id="message" name="message" required rows={5} className={inputClass} />
        <FieldError errors={state.fieldErrors?.message} />
      </div>

      {state.status === "error" && state.message ? (
        <p className="text-sm text-accent-ink">{state.message}</p>
      ) : null}

      <div className="border-t border-border pt-5">
        {/* No founder name here on purpose. The name appears nowhere else on
            the site, so using it at the point of submission would raise
            "who's that?" instead of reassuring. State the benefit instead. */}
        <p className="font-mono text-[0.7rem] uppercase tracking-[0.065em] text-accent mb-1.5">
          No sales team. No handoffs.
        </p>
        <p className="text-sm text-ink-2">
          Just a direct conversation about your operation.
        </p>
        <button
          type="submit"
          disabled={isPending}
          className="mt-5 inline-flex items-center justify-center rounded-sm bg-ink text-bg px-6 py-3 text-sm font-medium hover:bg-ink/90 transition-colors disabled:opacity-60"
        >
          {isPending ? "Sending…" : "Send Message"}
        </button>
      </div>
    </form>
  );
}
