import { useState } from "react";
import { useForm, ValidationError } from "@formspree/react";

export default function ContactForm() {
  const [state, handleSubmit] = useForm("mjvqqbak");
  const [error, setError] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const form = e.target as HTMLFormElement;
    for (const el of Array.from(form.elements) as HTMLInputElement[]) {
      if (el.type !== "submit" && el.name && el.value.trim() === "") {
        setError(`The ${el.name} field is empty. Fill it in to send your message.`);
        return;
      }
    }
    await handleSubmit(e);
  };

  if (state.succeeded) {
    return (
      <p className="form-success" role="status">
        Thanks, your message is sent. I will reply shortly.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="contact-form" method="POST" noValidate>
      <label htmlFor="email">Email address</label>
      <input id="email" type="email" name="email" autoComplete="email" />
      <ValidationError prefix="Email" field="email" errors={state.errors} />

      <label htmlFor="phone">Telephone</label>
      <input id="phone" type="tel" name="phone" autoComplete="tel" />
      <ValidationError prefix="Phone" field="phone" errors={state.errors} />

      <label htmlFor="title">Message title</label>
      <input id="title" type="text" name="title" />
      <ValidationError prefix="Title" field="title" errors={state.errors} />

      <label htmlFor="message">Message body</label>
      <textarea id="message" name="message" rows={7} />
      <ValidationError prefix="Message" field="message" errors={state.errors} />

      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
      <button type="submit" className="btn btn-primary" disabled={state.submitting}>
        {state.submitting ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
