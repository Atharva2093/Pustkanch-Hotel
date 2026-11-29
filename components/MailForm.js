import Icon from "./Icon";
import { site } from "@/data/site";

// Plain HTML form posted straight to FormSubmit (formsubmit.co), which emails the hotel.
// Uses the FormSubmit alias (site.formsubmitId) so the email address isn't in the page. No JavaScript needed.
export default function MailForm({ subject, fields, submitLabel = "Send" }) {
  return (
    <form className="form" action={`https://formsubmit.co/${site.formsubmitId}`} method="POST">
      <input type="hidden" name="_subject" value={subject} />
      <input type="hidden" name="_template" value="table" />
      <input type="hidden" name="_next" value={`${site.url}/thank-you/`} />
      {/* Spam trap: hidden from people, filled in by bots. */}
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hp" />

      {fields.map(({ name, label, type = "text", ...rest }) => (
        <label key={name} className="field">
          <span>{label}{rest.required && <span aria-hidden="true"> *</span>}</span>
          {type === "textarea"
            ? <textarea name={name} rows={4} maxLength={2000} {...rest} />
            : <input name={name} type={type} maxLength={type === "email" ? 120 : 80} {...rest} />}
        </label>
      ))}

      <button type="submit" className="btn btn--primary btn--block"><Icon name="mail" size={18} /> {submitLabel}</button>
      <p className="form__note">Your message goes straight to the hotel.</p>
    </form>
  );
}
