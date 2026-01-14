"use client";
import Image from "next/image";
import { useState } from "react";

const services = [
  {
    title: "Service One",
    description: "Short description of what you do and why it matters.",
  },
  {
    title: "Service Two",
    description: "Short description of what you do and why it matters.",
  },
  {
    title: "Service Three",
    description: "Short description of what you do and why it matters.",
  },
];

const testimonials = [
  {
    name: "Sarah M.",
    location: "Durango, CO",
    quote:
      "Fast scheduling, clear pricing, and the work was done perfectly. I’ll definitely call again.",
  },
  {
    name: "James T.",
    location: "Grand Junction, CO",
    quote:
      "Professional, on time, and the results were better than expected. Highly recommended.",
  },
  {
    name: "Emily R.",
    location: "Cortez, CO",
    quote:
      "Great communication from start to finish. The team was clean, respectful, and efficient.",
  },
];

const pricing = [
  {
    name: "Starter",
    price: "$99",
    note: "Best for small, one-time jobs",
    features: ["On-site estimate", "Standard materials", "1-week scheduling"],
    featured: false,
  },
  {
    name: "Standard",
    price: "$199",
    note: "Most popular for homeowners",
    features: [
      "Priority scheduling",
      "Premium materials",
      "Clean-up included",
      "Work guarantee",
    ],
    featured: true,
  },
  {
    name: "Premium",
    price: "$349",
    note: "For larger or urgent projects",
    features: [
      "Same-week availability",
      "Premium materials",
      "Dedicated support",
      "Extended guarantee",
    ],
    featured: false,
  },
];

const faqs = [
  {
    question: "How quickly can you schedule?",
    answer:
      "Most jobs can be scheduled within the same week. For urgent requests, choose the Premium option or contact us directly.",
  },
  {
    question: "Do you provide free estimates?",
    answer:
      "Yes. We offer a free estimate for most local projects. Larger jobs may require an on-site visit.",
  },
  {
    question: "Are you insured?",
    answer:
      "Yes. We carry insurance and follow standard safety practices for every job.",
  },
  {
    question: "What areas do you serve?",
    answer:
      "We serve the local region within approximately 30 miles. If you're outside that area, reach out and we’ll confirm availability.",
  },
];

export default function HomePage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    message?: string;
  }>({});
  const [submitted, setSubmitted] = useState(false);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Optional: clear that field’s error as the user types
    setErrors((prev) => ({
      ...prev,
      [name]: undefined,
    }));
  }
  function validate() {
    const nextErrors: { name?: string; email?: string; message?: string } = {};

    if (!form.name.trim()) nextErrors.name = "Name is required.";
    if (!form.email.trim()) nextErrors.email = "Email is required.";
    else if (!form.email.includes("@"))
      nextErrors.email = "Email must include '@'.";
    if (!form.message.trim()) nextErrors.message = "Message is required.";

    setErrors(nextErrors);

    return Object.keys(nextErrors).length === 0;
  }
  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(false);

    const ok = validate();
    if (!ok) return;

    // “Success” experience (client-side only)
    setSubmitted(true);

    // Optional: clear the form after success
    setForm({ name: "", email: "", message: "" });
  }

  return (
    <div className="min-h-screen bg-white text-zinc-900">
      <header className="border-b">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
          <p className="font-semibold">LocalBiz</p>
          <nav className="hidden gap-6 text-sm md:flex">
            <a href="#services" className="hover:underline">
              Services
            </a>
            <a href="#testimonials" className="hover:underline">
              Testimonials
            </a>
            <a href="#pricing" className="hover:underline">
              Pricing
            </a>
            <a href="#faq" className="hover:underline">
              FAQ
            </a>
            <a href="#contact" className="hover:underline">
              Contact
            </a>
          </nav>

          <a
            href="#contact"
            className="rounded-xl bg-zinc-900 px-4 py-2 text-sm font-semibold text-white hover:bg-zinc-800"
          >
            Get a quote
          </a>
        </div>
      </header>

      <main>
        <section className="border-b">
          <h1 className="text-4xl font-semibold tracking-tight md:text-6xl">
            Reliable home services, done right.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-zinc-600 md:text-lg">
            LocalBiz helps homeowners with fast, professional
            service—transparent pricing, quick scheduling, and clean results.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#contact"
              className="rounded-xl bg-zinc-900 px-5 py-3 text-center text-sm font-semibold text-white hover:bg-zinc-800"
            >
              Get a free estimate
            </a>
            <a
              href="#services"
              className="rounded-xl border border-zinc-300 bg-white px-5 py-3 text-center text-sm font-semibold text-zinc-900 hover:bg-zinc-50"
            >
              See services
            </a>
          </div>

          <div className="mt-10 grid gap-3 sm:grid-cols-3">
            {[
              { label: "Fast scheduling", value: "Same-week availability" },
              { label: "Transparent pricing", value: "No surprise fees" },
              { label: "Trusted locally", value: "5-star reviews" },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4"
              >
                <p className="text-sm font-semibold">{item.label}</p>
                <p className="mt-1 text-sm text-zinc-600">{item.value}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="services" className="border-b">
          <p className="mt-2 max-w-2xl text-zinc-600">
            Simple options, professional results. Pick what you need and we’ll
            handle the rest.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <article
                key={s.title}
                className="rounded-2xl border border-zinc-200 bg-white p-5"
              >
                <h3 className="text-base font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm leading-6 text-zinc-600">
                  {s.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section id="testimonials" className="border-b">
          <p className="mt-2 max-w-2xl text-zinc-600">
            Trusted by homeowners across the region. Real feedback from recent
            customers.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t) => (
              <figure
                key={t.name}
                className="rounded-2xl border border-zinc-200 bg-white p-5"
              >
                <blockquote className="text-sm leading-6 text-zinc-700">
                  “{t.quote}”
                </blockquote>

                <figcaption className="mt-4 text-sm">
                  <span className="font-semibold text-zinc-900">{t.name}</span>
                  <span className="text-zinc-500"> · {t.location}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section id="pricing" className="border-b">
          <p className="mt-2 max-w-2xl text-zinc-600">
            Simple, transparent options. Choose the package that matches your
            needs.
          </p>

          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {pricing.map((plan) => (
              <article
                key={plan.name}
                className={[
                  "rounded-2xl border p-6",
                  plan.featured
                    ? "border-zinc-900 bg-zinc-900 text-white"
                    : "border-zinc-200 bg-white text-zinc-900",
                ].join(" ")}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-semibold">{plan.name}</h3>
                    <p
                      className={
                        plan.featured
                          ? "mt-1 text-sm text-white/70"
                          : "mt-1 text-sm text-zinc-600"
                      }
                    >
                      {plan.note}
                    </p>
                  </div>

                  {plan.featured && (
                    <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold">
                      Most popular
                    </span>
                  )}
                </div>

                <div className="mt-6 flex items-end gap-2">
                  <p className="text-4xl font-semibold tracking-tight">
                    {plan.price}
                  </p>
                  <p
                    className={
                      plan.featured
                        ? "pb-1 text-sm text-white/70"
                        : "pb-1 text-sm text-zinc-600"
                    }
                  >
                    / starting
                  </p>
                </div>

                <ul className="mt-6 space-y-2 text-sm">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <span
                        className={
                          plan.featured
                            ? "mt-0.5 text-white/80"
                            : "mt-0.5 text-zinc-500"
                        }
                      >
                        ✓
                      </span>
                      <span
                        className={
                          plan.featured ? "text-white/85" : "text-zinc-700"
                        }
                      >
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className={[
                    "mt-8 inline-block w-full rounded-xl px-4 py-3 text-center text-sm font-semibold transition",
                    plan.featured
                      ? "bg-white text-zinc-900 hover:bg-white/90"
                      : "bg-zinc-900 text-white hover:bg-zinc-800",
                  ].join(" ")}
                >
                  Get started
                </a>
              </article>
            ))}
          </div>
        </section>

        <section id="faq" className="border-b">
          <p className="mt-2 max-w-2xl text-zinc-600">
            Quick answers to common questions. If you don’t see your question
            here, contact us.
          </p>

          <div className="mt-8 space-y-3">
            {faqs.map((item) => (
              <details
                key={item.question}
                className="rounded-2xl border border-zinc-200 bg-white p-5"
              >
                <summary className="cursor-pointer list-none font-semibold">
                  {item.question}
                </summary>
                <p className="mt-3 text-sm leading-6 text-zinc-600">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </section>

        <section id="contact">
          <div className="rounded-3xl border border-zinc-200 bg-zinc-50 p-6 md:p-10">
            <h2 className="text-2xl font-semibold">Contact</h2>
            <p className="mt-2 max-w-2xl text-zinc-600">
              Tell us what you need and we’ll reply with next steps. Email is
              best for fast turnaround.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="mailto:hello@localbiz.com?subject=Estimate%20Request"
                className="rounded-xl bg-zinc-900 px-5 py-3 text-center text-sm font-semibold text-white hover:bg-zinc-800"
              >
                Email for an estimate
              </a>

              <a
                href="tel:+19701234567"
                className="rounded-xl border border-zinc-300 bg-white px-5 py-3 text-center text-sm font-semibold text-zinc-900 hover:bg-zinc-100"
              >
                Call (970) 123-4567
              </a>

              <p className="text-sm text-zinc-500 sm:ml-auto">
                Mon–Fri · 8am–5pm
              </p>
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-zinc-200 bg-white p-5">
                <p className="text-sm font-semibold">What to include</p>
                <ul className="mt-3 space-y-2 text-sm text-zinc-600">
                  <li>• What service you need</li>
                  <li>• Your location</li>
                  <li>• Timeline / urgency</li>
                  <li>• Photos if helpful</li>
                </ul>
              </div>

              <form
                onSubmit={handleSubmit}
                className="rounded-2xl border border-zinc-200 bg-white p-5"
              >
                <p className="text-sm font-semibold">Quick request form</p>
                {submitted && (
                  <div className="mt-3 rounded-xl border border-green-200 bg-green-50 px-3 py-2 text-sm text-green-800">
                    Message received. We’ll get back to you soon.
                  </div>
                )}

                <div className="mt-4 space-y-3">
                  <label className="block">
                    <span className="text-xs font-semibold text-zinc-700">
                      Name
                    </span>
                    <input
                      className="mt-1 w-full rounded-xl border border-zinc-300 px-3 py-2 text-sm"
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your name"
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-red-600">{errors.name}</p>
                    )}
                  </label>

                  <label className="block">
                    <span className="text-xs font-semibold text-zinc-700">
                      Email
                    </span>
                    <input
                      className="mt-1 w-full rounded-xl border border-zinc-300 px-3 py-2 text-sm"
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-600">
                        {errors.email}
                      </p>
                    )}
                  </label>

                  <label className="block">
                    <span className="text-xs font-semibold text-zinc-700">
                      Message
                    </span>
                    <textarea
                      className="mt-1 w-full rounded-xl border border-zinc-300 px-3 py-2 text-sm"
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows={4}
                      placeholder="What do you need help with?"
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-red-600">
                        {errors.message}
                      </p>
                    )}
                  </label>

                  <button
                    type="submit"
                    className="w-full rounded-xl bg-zinc-900 px-4 py-3 text-sm font-semibold text-white hover:bg-zinc-800"
                  >
                    Send message
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t">
        <div className="mx-auto max-w-5xl px-4 py-8 text-sm text-zinc-500">
          © {new Date().getFullYear()} LocalBiz. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
