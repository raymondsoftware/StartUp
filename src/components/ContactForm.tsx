import { useState, type FormEvent } from 'react';
import { cn } from '@/lib/utils';

type FormStatus = 'idle' | 'sending' | 'success' | 'error';

const INTEREST_OPTIONS = [
  { value: 'AI Agents', label: 'AI Agents' },
  { value: 'Document Processing', label: 'Intelligent Document Processing' },
  { value: 'Workflow Automation', label: 'Workflow Automation' },
  { value: 'Full Platform', label: 'Full Platform' },
  { value: 'Other', label: 'Other' },
];

const fieldClass =
  'px-4 py-3 rounded-md border border-[hsl(var(--border))] bg-[hsl(var(--muted))] text-sm text-[hsl(var(--foreground))] placeholder:text-[hsl(var(--muted-foreground))] focus:outline-none focus:ring-2 focus:ring-[hsl(var(--accent))] transition';
const labelClass = 'text-sm font-medium text-[hsl(var(--foreground))]';

export interface ContactFormProps {
  /** Prefix for input ids, so two forms never share an id. */
  idPrefix: string;
  /** Sent to the API as the form title, to tell submissions apart. */
  formTitle: string;
  ctaLabel: string;
  /** Show the "Area of Interest" select (contact page). */
  showInterest?: boolean;
  /** Mark required fields with an asterisk. */
  markRequired?: boolean;
  /** Draw a border on the status messages. */
  borderedStatus?: boolean;
  messageRows?: number;
  messagePlaceholder?: string;
}

function Field({ id, label, required, mark, children }: { id: string; label: string; required?: boolean; mark?: boolean; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className={labelClass}>
        {label}
        {required && mark && <> <span className="text-[hsl(var(--accent))]">*</span></>}
      </label>
      {children}
    </div>
  );
}

export default function ContactForm({
  idPrefix,
  formTitle,
  ctaLabel,
  showInterest = false,
  markRequired = false,
  borderedStatus = false,
  messageRows = 4,
  messagePlaceholder = "Tell us about your automation goals or the challenges you're looking to solve...",
}: ContactFormProps) {
  const [status, setStatus] = useState<FormStatus>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const id = (name: string) => `${idPrefix}-${name}`;

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    if (formData.get('_gotcha')) return;

    const get = (key: string) => String(formData.get(key) ?? '').trim();
    const name = get('name');
    const email = get('email');
    const company = get('company');
    const message = get('message');

    const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT;
    if (!endpoint) {
      setStatus('error');
      setErrorMsg('The contact service is not configured for this local preview. Please email hello@mentrelis.com.');
      return;
    }

    setStatus('sending');
    setErrorMsg('');

    const data: Record<string, string> = { __gd_contact_form_title: formTitle, Company: company };
    if (showInterest) data['Area of Interest'] = get('interest');

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          conversation: {
            messages_attributes: [{ body: message || 'New contact form submission' }],
            data,
          },
          user: { email, name },
        }),
      });
      const json = await res.json();
      if (json.success) {
        setStatus('success');
        form.reset();
      } else {
        throw new Error(json.error || 'Something went wrong.');
      }
    } catch (err) {
      setStatus('error');
      setErrorMsg(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    }
  }

  const companyField = (
    <Field id={id('company')} label="Company" required mark={markRequired}>
      <input id={id('company')} name="company" required placeholder="Acme Corporation" className={fieldClass} />
    </Field>
  );

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <input
        type="text"
        name="_gotcha"
        tabIndex={-1}
        autoComplete="off"
        style={{ position: 'absolute', left: '-9999px' }}
        aria-hidden="true"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Field id={id('name')} label="Full Name" required mark={markRequired}>
          <input id={id('name')} name="name" required placeholder="Jane Smith" className={fieldClass} />
        </Field>
        <Field id={id('email')} label="Work Email" required mark={markRequired}>
          <input id={id('email')} name="email" type="email" required placeholder="jane@company.com" className={fieldClass} />
        </Field>
      </div>

      {showInterest ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {companyField}
          <Field id={id('interest')} label="Area of Interest">
            <select id={id('interest')} name="interest" className={fieldClass}>
              <option value="">Select one…</option>
              {INTEREST_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </Field>
        </div>
      ) : (
        companyField
      )}

      <Field id={id('message')} label="How can we help?" required mark={markRequired}>
        <textarea
          id={id('message')}
          name="message"
          rows={messageRows}
          required
          placeholder={messagePlaceholder}
          className={cn(fieldClass, 'resize-none')}
        />
      </Field>

      {status === 'error' && (
        <p role="alert" className={cn('text-sm text-red-600 bg-red-50 px-4 py-3 rounded-md', borderedStatus && 'border border-red-200')}>
          {errorMsg}
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="self-start px-8 py-3.5 rounded-md bg-[hsl(var(--primary))] text-white text-sm font-semibold hover:bg-[hsl(var(--secondary))] disabled:opacity-60 transition-colors duration-200"
      >
        {status === 'sending' ? 'Sending…' : ctaLabel}
      </button>

      {status === 'success' && (
        <p role="status" className={cn('text-sm text-green-700 bg-green-50 px-4 py-3 rounded-md', borderedStatus && 'border border-green-200')}>
          Thank you — we'll be in touch within one business day.
        </p>
      )}
    </form>
  );
}
