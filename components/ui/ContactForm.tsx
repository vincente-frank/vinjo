'use client';

import { useForm } from "@formspree/react"
import { useEffect, useState, type FormEvent, useRef } from 'react';

/**
 * The contact form. It only checks the fields and shows a line: nothing is sent anywhere yet.
 * To receive messages, post the form data to your endpoint (Formspree or your own API) inside submit(), or remove the form.
 */
export default function ContactForm() {

  // form spree configuration
    const [state, handleSubmit] = useForm('xnpdodar');
    const formRef = useRef<HTMLFormElement>(null);
    const [showSuccess, setShowSuccess] = useState(false);

  const [sent, setSent] = useState(false);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) { form.reportValidity(); return; }
    setSent(true);
    form.reset();
  };

  useEffect( ()=> {
      if (state.succeeded) {
        formRef.current?.reset();

        const showTimer = setTimeout(() => setShowSuccess(true), 0);
        const hideTimer = setTimeout(() => {
            setShowSuccess(false);
        }, 3000);

        return () => {
          clearTimeout(showTimer);
          clearTimeout(hideTimer);
        };

      }
    }, [state.succeeded]);

  return (
    <form data-8b-placeholder="form" className="ct-form"
    action="#contact" ref={formRef} onSubmit={handleSubmit}>
      {/* name field */}
      <label className="m-field">
        <span className="m-field__label">Your name</span>
        <input className="m-field__input" name="name" type="text"
        autoComplete="name" required />
      </label>
      {" "}

      {/* email field */}
      <label className="m-field">
        <span className="m-field__label">Email</span>
        <input className="m-field__input" name="email"
        type="email" autoComplete="email" required />
      </label>
      {" "}

      {/* phone number field */}
      <label className="m-field">
        <span className="m-field__label">Phone Number</span>
        <input className="m-field__input" name="phone"
        type="tel" autoComplete="phone" required />
      </label>
      {" "}

      {/* what your business do */}
      <label className="m-field ct-wide">
        <span className="m-field__label">
        What does your business do?</span>
        <input className="m-field__input" name="business"
        type="text" />
      </label>
      {" "}

      {/* short message */}
      <label className="m-field ct-wide">
        <span className="m-field__label">
        Anything we should know</span>
        <textarea className="m-field__input" name="message"
        rows={3} />
      </label>
      {" "}

      {/* send button */}
      <div className="ct-send">
        <button className="m-btn" type="submit">
          <span className="m-btn__label">Book the call</span>
        </button>
        {" "}
        <p className="m-text-3 ct-thanks" role="status"
        hidden={!sent}>
        Thank you — we will call you within oneworking day.</p>
      </div>
    </form>
  );
}
