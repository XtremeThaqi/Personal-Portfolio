"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { FiAlertCircle, FiArrowUpRight, FiMail, FiSend } from "react-icons/fi";
import emailjs from "@emailjs/browser";

const EMAIL = "erblinthaqi40@gmail.com";
const [EMAIL_LOCAL, EMAIL_DOMAIN] = EMAIL.split("@");
const INITIAL_FORM = { name: "", email: "", message: "" };
const SEND_TIMEOUT_MS = 15000;
const FIELD_ORDER = ["name", "email", "message"];

function validateField(name, value) {
  const trimmed = value.trim();
  switch (name) {
    case "name":
      if (!trimmed) return "Please enter your name.";
      if (trimmed.length < 2) return "Your name needs at least 2 characters.";
      return "";
    case "email":
      if (!trimmed) return "Please enter your email address.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
        return "Please enter a valid email address, like you@example.com.";
      }
      return "";
    case "message":
      if (!trimmed) return "Please enter a message.";
      if (trimmed.length < 10) return "Your message needs at least 10 characters.";
      return "";
    default:
      return "";
  }
}

export default function Contact() {
  const form = useRef(null);
  const reduceMotion = useReducedMotion();
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [website, setWebsite] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    emailjs.init("D8iqse_Hvt9TS8Tcs");
  }, []);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
    // Once a field shows an error, re-check it live so the message clears as soon as it's fixed.
    setErrors((current) => (current[name] ? { ...current, [name]: validateField(name, value) } : current));
    setFeedback(null);
  }

  function handleBlur(event) {
    const { name, value } = event.target;
    // Don't nag about empty fields the user just tabbed through, until they try to submit.
    if (!value.trim() && !submitted) return;
    setErrors((current) => ({ ...current, [name]: validateField(name, value) }));
  }

  function validateForm() {
    const nextErrors = {};
    for (const name of FIELD_ORDER) {
      const message = validateField(name, formData[name]);
      if (message) nextErrors[name] = message;
    }
    setErrors(nextErrors);

    const firstInvalid = FIELD_ORDER.find((name) => nextErrors[name]);
    if (firstInvalid) {
      form.current?.elements.namedItem(firstInvalid)?.focus();
      return false;
    }
    return true;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (isSubmitting || !form.current) return;
    if (website) return;
    setSubmitted(true);
    if (!validateForm()) return;

    setIsSubmitting(true);
    setFeedback(null);
    let timer;
    try {
      const timeout = new Promise((_, reject) => {
        timer = setTimeout(() => reject(new Error("timeout")), SEND_TIMEOUT_MS);
      });
      await Promise.race([
        emailjs.sendForm("service_x7ad9n2", "template_dtq8b0u", form.current),
        timeout,
      ]);
      setFormData(INITIAL_FORM);
      setErrors({});
      setSubmitted(false);
      setFeedback({ type: "success", text: "Message sent. Thanks for getting in touch!" });
    } catch (error) {
      console.error("EmailJS send failed:", error);
      setFeedback({
        type: "error",
        text:
          error?.message === "timeout"
            ? `This is taking too long, so your message may not have been sent. You can email me at ${EMAIL}.`
            : "Your message couldn't be sent. Please try again or email me directly.",
      });
    } finally {
      clearTimeout(timer);
      setIsSubmitting(false);
    }
  }

  const fieldClass = (name) =>
    "w-full min-h-11 border-0 border-b bg-transparent px-0 py-3 text-base text-white " +
    "placeholder:text-zinc-400 outline-none transition-colors duration-200 " +
    "focus:border-red-500 focus-visible:border-red-500 " +
    (errors[name] ? "border-red-500" : "border-zinc-700 hover:border-zinc-500");

  return (
    <section id="contact" aria-labelledby="contact-heading" className="bg-black px-5 py-16 text-white sm:px-8 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: reduceMotion ? 0 : 0.55, ease: "easeOut" }}
          className="grid gap-2 rounded-3xl border border-zinc-800 bg-[#0a0a0a] p-2 sm:gap-3 sm:p-3 lg:grid-cols-12"
        >
          <div className="flex flex-col items-start justify-center p-6 lg:col-span-5 lg:p-8">
            <h2
              id="contact-heading"
              className="max-w-lg text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl"
            >
              Have a project in mind?
            </h2>
            <p className="mt-8 max-w-sm text-base leading-relaxed text-zinc-400">
              Whether it&apos;s a job, a website or an app idea, let&apos;s talk.
            </p>

            <a
              href={"mailto:" + EMAIL}
              className="group mt-8 inline-flex min-h-11 max-w-full items-start gap-2 rounded-xl border border-zinc-700 bg-zinc-900/70 px-4 py-3 text-left text-sm font-medium text-zinc-100 transition-colors duration-200 hover:border-red-500/70 hover:bg-zinc-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-500"
            >
              {/* h-5 matches the text-sm line height, so the icon lines up with the first line */}
              <span aria-hidden="true" className="flex h-5 shrink-0 items-center text-red-500">
                <FiMail />
              </span>
              {/* "Email me" and the address share a line where they fit; otherwise the address
                  moves to a second line under "Email me", always keeping the arrow beside it. */}
              <span className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
                <span>Email me</span>
                {/* If even the address can't fit (very narrow screens), it may only break after
                    the "@", and the arrow is glued to the domain so it never ends up alone. */}
                <span className="min-w-0 font-normal text-zinc-400">
                  {EMAIL_LOCAL}@<wbr />
                  <span className="whitespace-nowrap">
                    {EMAIL_DOMAIN}
                    <FiArrowUpRight aria-hidden="true" className="ml-2 inline-block align-middle text-zinc-100 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none" />
                  </span>
                </span>
              </span>
            </a>
          </div>

          <div className="rounded-2xl border border-zinc-900 bg-[#121212] p-6 lg:col-span-7 lg:p-8">
            <h3 className="text-2xl font-semibold tracking-tight text-white">
              Send me a message
            </h3>

            <form ref={form} method="post" onSubmit={handleSubmit} noValidate className="mt-8 space-y-6">
              <div className="absolute h-0 w-0 overflow-hidden" aria-hidden="true">
                <label htmlFor="contact-website">Leave this field blank</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(event) => setWebsite(event.target.value)}
                />
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-zinc-300">Your name <span aria-hidden="true" className="text-red-500">*</span></label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    required
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "contact-name-error" : undefined}
                    className={fieldClass("name")}
                  />
                  <FieldError id="contact-name-error" message={errors.name} />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-zinc-300">Email address <span aria-hidden="true" className="text-red-500">*</span></label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    required
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "contact-email-error" : undefined}
                    className={fieldClass("email")}
                  />
                  <FieldError id="contact-email-error" message={errors.email} />
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-zinc-300">Your message <span aria-hidden="true" className="text-red-500">*</span></label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  placeholder="Tell me about the job or project..."
                  value={formData.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  required
                  minLength={10}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "contact-message-error" : undefined}
                  className={fieldClass("message") + " resize-y"}
                />
                <FieldError id="contact-message-error" message={errors.message} />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="group inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-xl bg-red-600 px-6 py-3.5 text-sm font-semibold text-white transition-[background-color,transform] duration-200 hover:bg-red-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto motion-reduce:transform-none"
              >
                {isSubmitting ? (
                  "Sending..."
                ) : (
                  <>
                    <span>Send message</span>
                    <FiSend aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none" />
                  </>
                )}
              </button>

              {feedback && (
                <p
                  role={feedback.type === "error" ? "alert" : "status"}
                  aria-live="polite"
                  className={feedback.type === "error" ? "text-sm text-red-400" : "text-sm text-green-400"}
                >
                  {feedback.text}
                </p>
              )}
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function FieldError({ id, message }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 flex items-start gap-1.5 text-sm text-red-400">
      <FiAlertCircle aria-hidden="true" className="mt-0.5 shrink-0" />
      <span>{message}</span>
    </p>
  );
}
