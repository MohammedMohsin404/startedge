"use client";

import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { ActionButton } from "@/components/ui/Buttons";

const SERVICE_OPTIONS = [
  { value: "Web Development", label: "Web Development" },
  { value: "E-commerce Website Development", label: "E-commerce Website Development" },
  { value: "UI/UX Design", label: "UI/UX Design" },
  { value: "Digital Marketing", label: "Digital Marketing" },
  { value: "SEO Optimization", label: "SEO Optimization" },
  { value: "Website Maintenance", label: "Website Maintenance" },
];

const PLAN_TO_DEFAULT_MESSAGE: Record<string, { service: string; message: string }> = {
  basic: {
    service: "Web Development",
    message: "I am interested in the Basic Website Development package (৳15,000).",
  },
  professional: {
    service: "Web Development",
    message:
      "I am interested in the Professional Website Development package (৳35,000). Please confirm final details.",
  },
  "marketing-custom": {
    service: "Digital Marketing",
    message: "I would like a tailored Digital Marketing proposal.",
  },
};

const SERVICE_PARAM_MAP: Record<string, string> = {
  "web-development": "Web Development",
  "ecommerce-website-development": "E-commerce Website Development",
  "digital-marketing": "Digital Marketing",
  "website-maintenance": "Website Maintenance",
  "seo-optimization": "SEO Optimization",
  "seo-services": "SEO Optimization",
  "ui-ux-design": "UI/UX Design",
};

const INPUT_CLASS =
  "w-full h-[46px] bg-[#fafafa] border border-[#f2f2f2] rounded-[8px] px-[12px] text-[14px] text-[#121212] placeholder:text-[#a4a4a4] transition-[border-color,box-shadow] duration-200 hover:border-[#e0e0e0] focus:outline-none focus:border-[#ff672c] focus:ring-1 focus:ring-[#ff672c] focus:hover:border-[#ff672c]";

const LABEL_CLASS =
  "font-display font-medium text-[16px] leading-[1.1] tracking-[-0.032px] text-[#121212]";

export function ContactForm() {
  const searchParams = useSearchParams();
  const planParam = searchParams.get("plan");
  const serviceParam = searchParams.get("service");
  const projectParam = searchParams.get("project");

  const initialService =
    (planParam && PLAN_TO_DEFAULT_MESSAGE[planParam]?.service) ||
    (serviceParam && SERVICE_PARAM_MAP[serviceParam]) ||
    "";

  const initialMessage =
    (planParam && PLAN_TO_DEFAULT_MESSAGE[planParam]?.message) ||
    (projectParam
      ? `I would like to discuss a project similar to your ${projectParam} work.`
      : "");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(initialService);
  const [message, setMessage] = useState(initialMessage);
  const [website, setWebsite] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (submitting) return;

    setErrorMessage(null);
    setSuccessMessage(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          service,
          message,
          website,
        }),
      });

      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.ok) {
        setErrorMessage(
          data?.message || "Please check all fields and try again."
        );
        return;
      }

      setSuccessMessage(
        data.message || "Thank you for contacting Startedge."
      );
      setName("");
      setEmail("");
      setPhone("");
      setService("");
      setMessage("");
    } catch {
      setErrorMessage("Network error while sending your message. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-[16px] p-[20px] md:p-[24px] flex flex-col gap-[20px] w-full"
    >
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website-trap">Website</label>
        <input
          id="contact-website-trap"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="flex flex-col gap-[8px]">
        <label htmlFor="contact-name" className={LABEL_CLASS}>
          Name
        </label>
        <input
          id="contact-name"
          type="text"
          required
          placeholder="Enter your full name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={INPUT_CLASS}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-[16px]">
        <div className="flex flex-col gap-[8px]">
          <label htmlFor="contact-email" className={LABEL_CLASS}>
            Email Address
          </label>
          <input
            id="contact-email"
            type="email"
            required
            placeholder="Enter full email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={INPUT_CLASS}
          />
        </div>

        <div className="flex flex-col gap-[8px]">
          <label htmlFor="contact-phone" className={LABEL_CLASS}>
            Phone Number
          </label>
          <input
            id="contact-phone"
            type="tel"
            required
            placeholder="+xxx xxx xxx xxxx"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className={INPUT_CLASS}
          />
        </div>
      </div>

      <div className="flex flex-col gap-[8px]">
        <label htmlFor="contact-service" className={LABEL_CLASS}>
          Service You&apos;re Interested In
        </label>
        <div className="relative">
          <select
            id="contact-service"
            required
            value={service}
            onChange={(e) => setService(e.target.value)}
            className={`${INPUT_CLASS} appearance-none pr-[40px] ${
              !service ? "text-[#a4a4a4]" : "text-[#121212]"
            }`}
          >
            <option value="">Select your service</option>
            {SERVICE_OPTIONS.map((option) => (
              <option
                key={option.value}
                value={option.value}
                className="text-[#121212]"
              >
                {option.label}
              </option>
            ))}
          </select>
          <Image
            src="/icons/caret-down.svg"
            alt=""
            width={18}
            height={18}
            unoptimized
            className="pointer-events-none absolute right-[12px] top-1/2 -translate-y-1/2 w-[18px] h-[18px]"
          />
        </div>
      </div>

      <div className="flex flex-col gap-[8px]">
        <label htmlFor="contact-message" className={LABEL_CLASS}>
          Message
        </label>
        <textarea
          id="contact-message"
          required
          rows={5}
          placeholder="How can we assist you"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full bg-[#fafafa] border border-[#f2f2f2] rounded-[8px] p-[12px] text-[14px] text-[#121212] placeholder:text-[#a4a4a4] transition-[border-color,box-shadow] duration-200 hover:border-[#e0e0e0] focus:outline-none focus:border-[#ff672c] focus:ring-1 focus:ring-[#ff672c] focus:hover:border-[#ff672c] resize-y min-h-[146px]"
        />
      </div>

      {errorMessage && (
        <p
          role="alert"
          className="text-[14px] font-medium text-[#d9381e] bg-[#fff0ec] border border-[#ffd2c6] rounded-[8px] px-[12px] py-[10px]"
        >
          {errorMessage}
        </p>
      )}

      {successMessage && (
        <p
          role="status"
          className="text-[14px] font-medium text-[#166534] bg-[#ecfdf5] border border-[#bbf7d0] rounded-[8px] px-[12px] py-[10px]"
        >
          {successMessage}
        </p>
      )}

      <div className="flex flex-col items-start gap-[12px]">
        <ActionButton
          type="submit"
          variant="primary"
          size="md"
          disabled={submitting}
          className="w-full h-[45px]"
        >
          {submitting ? "Submitting..." : "Submit"}
        </ActionButton>
        <p className="text-[14px] leading-[1.5] tracking-[-0.028px] text-[#45474d] text-left">
          Your information will only be used to respond to your inquiry.
        </p>
      </div>
    </form>
  );
}
