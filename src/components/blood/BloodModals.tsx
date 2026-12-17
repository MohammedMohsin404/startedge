"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  useEffect,
  useRef,
  useState,
  type ClipboardEvent,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import {
  BLOOD_COMMUNITY_DATA,
  BLOOD_GROUPS,
  PATIENT_RELATIONSHIPS,
} from "@/data/blood-community";
import { ActionButton } from "@/components/ui/Buttons";

export type BloodModalType = "request" | "donor" | null;
type ModalStage = "form" | "otp" | "success";

interface BloodModalsProps {
  openModal: BloodModalType;
  onClose: () => void;
}

const INPUT_CLASS =
  "w-full h-[46px] bg-white border border-[#f2f2f2] rounded-[8px] px-[12px] text-[14px] text-[#121212] placeholder:text-[#a4a4a4] transition-[border-color,box-shadow] duration-200 focus:outline-none focus:border-[#ff672c] focus:ring-1 focus:ring-[#ff672c] hover:border-[#e0e0e0] focus:hover:border-[#ff672c]";

const LABEL_CLASS =
  "font-display font-medium text-[16px] leading-[1.1] tracking-[-0.032px] text-[#121212]";

export function BloodModals({ openModal, onClose }: BloodModalsProps) {
  return (
    <AnimatePresence>
      {openModal && (
        <BloodModalContent
          key={openModal}
          modalType={openModal}
          onClose={onClose}
        />
      )}
    </AnimatePresence>
  );
}

function BloodModalContent({
  modalType: openModal,
  onClose,
}: {
  modalType: Exclude<BloodModalType, null>;
  onClose: () => void;
}) {
  const [stage, setStage] = useState<ModalStage>("form");
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Request flow state
  const [requesterName, setRequesterName] = useState("");
  const [requesterMobile, setRequesterMobile] = useState("");
  const [relationship, setRelationship] = useState("");
  const [requesterLocation, setRequesterLocation] = useState("");
  const [patientName, setPatientName] = useState("");
  const [bloodGroupNeeded, setBloodGroupNeeded] = useState("");
  const [unitsRequired, setUnitsRequired] = useState("");
  const [hospitalLocation, setHospitalLocation] = useState("");
  const [requestConsent, setRequestConsent] = useState(false);

  // Donor flow state
  const [donorName, setDonorName] = useState("");
  const [donorMobile, setDonorMobile] = useState("");
  const [donorBloodGroup, setDonorBloodGroup] = useState("");
  const [donorLocation, setDonorLocation] = useState("");
  const [donorConsent, setDonorConsent] = useState(false);
  const [honeypot, setHoneypot] = useState("");

  // OTP state
  const [challengeId, setChallengeId] = useState<string | null>(null);
  const [maskedPhone, setMaskedPhone] = useState("");
  const [otpDigits, setOtpDigits] = useState<string[]>(["", "", "", "", "", ""]);
  const [resendCooldown, setResendCooldown] = useState(0);
  const [devPreviewCode, setDevPreviewCode] = useState<string | null>(null);

  const reduceMotion = useReducedMotion();
  const otpInputRefs = useRef<Array<HTMLInputElement | null>>([]);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  // Body scroll lock & Escape dismissal
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  // Resend cooldown timer
  useEffect(() => {
    if (resendCooldown <= 0) return;
    const timer = window.setInterval(() => {
      setResendCooldown((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [resendCooldown]);

  const activeConfig =
    openModal === "donor"
      ? BLOOD_COMMUNITY_DATA.modals.donor
      : BLOOD_COMMUNITY_DATA.modals.request;

  const handleFormSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!openModal || submitting) return;

    setErrorMessage(null);
    setSubmitting(true);

    try {
      const payload =
        openModal === "request"
          ? {
              flow: "request",
              requesterName,
              mobile: requesterMobile,
              relationship,
              requesterLocation,
              patientName,
              bloodGroup: bloodGroupNeeded,
              unitsRequired: Number(unitsRequired),
              hospitalLocation,
              consent: requestConsent,
              website: honeypot,
            }
          : {
              flow: "donor",
              donorName,
              mobile: donorMobile,
              bloodGroup: donorBloodGroup,
              donorLocation,
              consent: donorConsent,
              website: honeypot,
            };

      const res = await fetch("/api/blood/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.ok) {
        setErrorMessage(
          data?.message || "Please verify your details and try again."
        );
        return;
      }

      setChallengeId(data.challengeId);
      setMaskedPhone(data.maskedPhone || "");
      setResendCooldown(data.resendAvailableInSeconds || 30);
      setDevPreviewCode(data.devOtpPreview || null);
      setOtpDigits(["", "", "", "", "", ""]);
      setStage("otp");

      window.setTimeout(() => {
        otpInputRefs.current[0]?.focus();
      }, 60);
    } catch {
      setErrorMessage("Network error while sending verification code.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleOtpDigitChange = (index: number, value: string) => {
    const clean = value.replace(/\D/g, "");
    if (!clean) {
      const updated = [...otpDigits];
      updated[index] = "";
      setOtpDigits(updated);
      return;
    }

    if (clean.length > 1) {
      const nextDigits = [...otpDigits];
      for (let i = 0; i < 6; i += 1) {
        if (index + i < 6 && clean[i]) {
          nextDigits[index + i] = clean[i];
        }
      }
      setOtpDigits(nextDigits);
      const nextFocus = Math.min(5, index + clean.length);
      otpInputRefs.current[nextFocus]?.focus();
      return;
    }

    const updated = [...otpDigits];
    updated[index] = clean;
    setOtpDigits(updated);
    if (index < 5) {
      otpInputRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Backspace" && !otpDigits[index] && index > 0) {
      otpInputRefs.current[index - 1]?.focus();
    } else if (event.key === "ArrowLeft" && index > 0) {
      otpInputRefs.current[index - 1]?.focus();
    } else if (event.key === "ArrowRight" && index < 5) {
      otpInputRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpPaste = (event: ClipboardEvent<HTMLInputElement>) => {
    event.preventDefault();
    const pasted = event.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (!pasted) return;
    const next = ["", "", "", "", "", ""];
    for (let i = 0; i < pasted.length; i += 1) {
      next[i] = pasted[i];
    }
    setOtpDigits(next);
    const focusIdx = Math.min(5, pasted.length);
    otpInputRefs.current[focusIdx]?.focus();
  };

  const handleVerifyOtp = async (event: FormEvent) => {
    event.preventDefault();
    if (!challengeId || submitting) return;

    const code = otpDigits.join("");
    if (code.length !== 6) {
      setErrorMessage("Please enter all 6 verification digits.");
      return;
    }

    setErrorMessage(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/blood/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ challengeId, code }),
      });

      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.ok) {
        setErrorMessage(data?.message || "Invalid or expired verification code.");
        return;
      }

      setStage("success");
    } catch {
      setErrorMessage("Network error while verifying code.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleResendOtp = async () => {
    if (!challengeId || resendCooldown > 0 || submitting) return;

    setErrorMessage(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/blood/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ challengeId }),
      });

      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.ok) {
        setErrorMessage(data?.message || "Unable to resend verification code.");
        if (data?.retryAfterSeconds) {
          setResendCooldown(data.retryAfterSeconds);
        }
        return;
      }

      setResendCooldown(data.resendAvailableInSeconds || 30);
      setDevPreviewCode(data.devOtpPreview || null);
      setOtpDigits(["", "", "", "", "", ""]);
      otpInputRefs.current[0]?.focus();
    } catch {
      setErrorMessage("Network error while resending verification code.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <motion.div
      key="blood-modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.2 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#171717]/65 backdrop-blur-[2px] overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="blood-modal-title"
        initial={{ opacity: 0, scale: 0.97, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 12 }}
        transition={{ duration: reduceMotion ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-[660px] max-h-[92vh] overflow-y-auto bg-[#fafafa] rounded-[24px] p-[24px] sm:p-[32px] shadow-xl flex flex-col gap-[24px] my-auto"
      >
            <div className="flex justify-end w-full">
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="w-[36px] h-[36px] -mr-2 -mt-2 rounded-full inline-flex items-center justify-center hover:bg-black/5 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff672c]"
              >
                <Image
                  src="/icons/modal-close.svg"
                  alt=""
                  width={24}
                  height={24}
                  unoptimized
                  className="w-[24px] h-[24px]"
                />
              </button>
            </div>

            {stage === "form" && (
              <form onSubmit={handleFormSubmit} className="flex flex-col gap-[32px]">
                <div className="flex flex-col items-start text-left gap-[16px]">
                  <h2
                    id="blood-modal-title"
                    className="font-display font-medium text-[clamp(2rem,4vw,3rem)] leading-[1.1] tracking-[-1.2px] text-[#121212]"
                  >
                    {activeConfig.title}
                  </h2>
                  <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#45474d] max-w-[537px]">
                    {activeConfig.subtitle}
                  </p>
                </div>

                {/* Honeypot anti-spam */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="blood-website-trap">Leave blank</label>
                  <input
                    id="blood-website-trap"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                {openModal === "request" ? (
                  <>
                    <div className="flex flex-col gap-[20px] pb-[28px] border-b border-[#f2f2f2]">
                      <h3 className="font-display font-medium text-[24px] leading-[1.1] tracking-[-0.24px] text-[#ff672c]">
                        Your Information
                      </h3>

                      <div className="flex flex-col gap-[8px]">
                        <label htmlFor="req-name" className={LABEL_CLASS}>
                          Your Name
                        </label>
                        <input
                          id="req-name"
                          type="text"
                          required
                          placeholder="Enter your full name"
                          value={requesterName}
                          onChange={(e) => setRequesterName(e.target.value)}
                          className={INPUT_CLASS}
                        />
                      </div>

                      <div className="flex flex-col gap-[8px]">
                        <label htmlFor="req-mobile" className={LABEL_CLASS}>
                          Mobile Number
                        </label>
                        <input
                          id="req-mobile"
                          type="tel"
                          required
                          placeholder="Enter your active mobile number (e.g. 017XXXXXXXX)"
                          value={requesterMobile}
                          onChange={(e) => setRequesterMobile(e.target.value)}
                          className={INPUT_CLASS}
                        />
                      </div>

                      <div className="flex flex-col gap-[8px]">
                        <label htmlFor="req-relationship" className={LABEL_CLASS}>
                          Your Relationship with Patient
                        </label>
                        <div className="relative">
                          <select
                            id="req-relationship"
                            required
                            value={relationship}
                            onChange={(e) => setRelationship(e.target.value)}
                            className={`${INPUT_CLASS} appearance-none pr-[40px] ${
                              !relationship ? "text-[#a4a4a4]" : "text-[#121212]"
                            }`}
                          >
                            <option value="">Select</option>
                            {PATIENT_RELATIONSHIPS.map((rel) => (
                              <option key={rel} value={rel} className="text-[#121212]">
                                {rel}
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
                        <label htmlFor="req-location" className={LABEL_CLASS}>
                          Your Location
                        </label>
                        <input
                          id="req-location"
                          type="text"
                          required
                          placeholder="Enter your current location"
                          value={requesterLocation}
                          onChange={(e) => setRequesterLocation(e.target.value)}
                          className={INPUT_CLASS}
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-[20px]">
                      <h3 className="font-display font-medium text-[24px] leading-[1.1] tracking-[-0.24px] text-[#ff672c]">
                        Patient Information
                      </h3>

                      <div className="flex flex-col gap-[8px]">
                        <label htmlFor="pat-name" className={LABEL_CLASS}>
                          Patient Name
                        </label>
                        <input
                          id="pat-name"
                          type="text"
                          required
                          placeholder="Enter patient's full name"
                          value={patientName}
                          onChange={(e) => setPatientName(e.target.value)}
                          className={INPUT_CLASS}
                        />
                      </div>

                      <div className="flex flex-col gap-[8px]">
                        <label htmlFor="pat-group" className={LABEL_CLASS}>
                          Blood Group Needed
                        </label>
                        <div className="relative">
                          <select
                            id="pat-group"
                            required
                            value={bloodGroupNeeded}
                            onChange={(e) => setBloodGroupNeeded(e.target.value)}
                            className={`${INPUT_CLASS} appearance-none pr-[40px] ${
                              !bloodGroupNeeded ? "text-[#a4a4a4]" : "text-[#121212]"
                            }`}
                          >
                            <option value="">Select blood group</option>
                            {BLOOD_GROUPS.map((group) => (
                              <option key={group} value={group} className="text-[#121212]">
                                {group}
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
                        <label htmlFor="pat-units" className={LABEL_CLASS}>
                          Units Required
                        </label>
                        <input
                          id="pat-units"
                          type="number"
                          min={1}
                          max={20}
                          required
                          placeholder="Enter number of blood bags needed"
                          value={unitsRequired}
                          onChange={(e) => setUnitsRequired(e.target.value)}
                          className={INPUT_CLASS}
                        />
                      </div>

                      <div className="flex flex-col gap-[8px]">
                        <label htmlFor="pat-hospital" className={LABEL_CLASS}>
                          Hospital / Treatment Location
                        </label>
                        <input
                          id="pat-hospital"
                          type="text"
                          required
                          placeholder="Enter hospital or treatment location"
                          value={hospitalLocation}
                          onChange={(e) => setHospitalLocation(e.target.value)}
                          className={INPUT_CLASS}
                        />
                      </div>
                    </div>

                    <label className="flex items-start gap-[10px] text-[14px] text-[#45474d] cursor-pointer">
                      <input
                        type="checkbox"
                        required
                        checked={requestConsent}
                        onChange={(e) => setRequestConsent(e.target.checked)}
                        className="mt-1 h-4 w-4 rounded border-[#e0e0e0] accent-[#ff672c] transition-shadow duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff672c] cursor-pointer"
                      />
                      <span>
                        I confirm this is a genuine request and consent to mobile OTP verification for donor coordination.
                      </span>
                    </label>
                  </>
                ) : (
                  <div className="flex flex-col gap-[20px]">
                    <h3 className="font-display font-medium text-[24px] leading-[1.1] tracking-[-0.24px] text-[#ff672c]">
                      Your Information
                    </h3>

                    <div className="flex flex-col gap-[8px]">
                      <label htmlFor="donor-name" className={LABEL_CLASS}>
                        Your Name
                      </label>
                      <input
                        id="donor-name"
                        type="text"
                        required
                        placeholder="Enter your full name"
                        value={donorName}
                        onChange={(e) => setDonorName(e.target.value)}
                        className={INPUT_CLASS}
                      />
                    </div>

                    <div className="flex flex-col gap-[8px]">
                      <label htmlFor="donor-mobile" className={LABEL_CLASS}>
                        Mobile Number
                      </label>
                      <input
                        id="donor-mobile"
                        type="tel"
                        required
                        placeholder="Enter your active mobile number (e.g. 017XXXXXXXX)"
                        value={donorMobile}
                        onChange={(e) => setDonorMobile(e.target.value)}
                        className={INPUT_CLASS}
                      />
                    </div>

                    <div className="flex flex-col gap-[8px]">
                      <label htmlFor="donor-group" className={LABEL_CLASS}>
                        Blood Group
                      </label>
                      <div className="relative">
                        <select
                          id="donor-group"
                          required
                          value={donorBloodGroup}
                          onChange={(e) => setDonorBloodGroup(e.target.value)}
                          className={`${INPUT_CLASS} appearance-none pr-[40px] ${
                            !donorBloodGroup ? "text-[#a4a4a4]" : "text-[#121212]"
                          }`}
                        >
                          <option value="">Select your blood group</option>
                          {BLOOD_GROUPS.map((group) => (
                            <option key={group} value={group} className="text-[#121212]">
                              {group}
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
                      <label htmlFor="donor-location" className={LABEL_CLASS}>
                        Your Location
                      </label>
                      <input
                        id="donor-location"
                        type="text"
                        required
                        placeholder="Enter your current location"
                        value={donorLocation}
                        onChange={(e) => setDonorLocation(e.target.value)}
                        className={INPUT_CLASS}
                      />
                    </div>

                    <label className="flex items-start gap-[10px] text-[14px] text-[#45474d] cursor-pointer">
                      <input
                        type="checkbox"
                        required
                        checked={donorConsent}
                        onChange={(e) => setDonorConsent(e.target.checked)}
                        className="mt-1 h-4 w-4 rounded border-[#e0e0e0] accent-[#ff672c] transition-shadow duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff672c] cursor-pointer"
                      />
                      <span>
                        I consent to verifying my mobile number and being contacted privately when my blood group is needed.
                      </span>
                    </label>
                  </div>
                )}

                {errorMessage && (
                  <p role="alert" className="text-[14px] font-medium text-[#d9381e] bg-[#fff0ec] border border-[#ffd2c6] rounded-[8px] px-[12px] py-[10px]">
                    {errorMessage}
                  </p>
                )}

                <div className="flex flex-col items-start gap-[12px]">
                  <ActionButton
                    type="submit"
                    variant="primary"
                    size="lg"
                    disabled={submitting}
                    className="w-full h-[45px]"
                  >
                    {submitting ? "Sending verification code..." : activeConfig.submitLabel}
                  </ActionButton>
                  <p className="text-[14px] leading-[1.5] text-[#45474d] text-left">
                    {activeConfig.privacyNote}
                  </p>
                </div>
              </form>
            )}

            {stage === "otp" && (
              <form
                onSubmit={handleVerifyOtp}
                className="flex flex-col items-center justify-center gap-[32px] py-[12px]"
              >
                <div className="flex flex-col items-center text-center gap-[16px]">
                  <h2
                    id="blood-modal-title"
                    className="font-display font-medium text-[clamp(2rem,4vw,3rem)] leading-[1.1] tracking-[-1.2px] text-[#121212]"
                  >
                    {BLOOD_COMMUNITY_DATA.modals.otp.title}
                  </h2>
                  <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#45474d] max-w-[500px]">
                    {BLOOD_COMMUNITY_DATA.modals.otp.subtitle}
                    {maskedPhone ? (
                      <span className="block mt-1 text-[#121212] font-semibold tabular-nums">
                        {maskedPhone}
                      </span>
                    ) : null}
                  </p>
                </div>

                {devPreviewCode && (
                  <p className="text-[13px] font-medium text-[#5e626d] bg-white border border-[#e7ebed] rounded-[8px] px-[12px] py-[8px]">
                    Development SMS Adapter Code:{" "}
                    <span className="font-semibold text-[#121212] tabular-nums">
                      {devPreviewCode}
                    </span>
                  </p>
                )}

                <fieldset className="flex items-center justify-center gap-[8px] sm:gap-[16px]">
                  <legend className="sr-only">6-digit verification code</legend>
                  {otpDigits.map((digit, index) => (
                    <input
                      key={index}
                      ref={(el) => {
                        otpInputRefs.current[index] = el;
                      }}
                      type="text"
                      inputMode="numeric"
                      autoComplete={index === 0 ? "one-time-code" : "off"}
                      maxLength={6}
                      aria-label={`Verification digit ${index + 1}`}
                      value={digit}
                      onChange={(e) => handleOtpDigitChange(index, e.target.value)}
                      onKeyDown={(e) => handleOtpKeyDown(index, e)}
                      onPaste={handleOtpPaste}
                      className="w-[44px] h-[48px] sm:w-[48px] sm:h-[48px] bg-white border border-[#e7ebed] rounded-[8px] text-center text-[20px] font-semibold text-[#121212] tabular-nums transition-[border-color,box-shadow] duration-200 hover:border-[#d9d9d9] focus:outline-none focus:border-[#ff672c] focus:ring-1 focus:ring-[#ff672c]"
                    />
                  ))}
                </fieldset>

                {errorMessage && (
                  <p role="alert" className="w-full text-[14px] font-medium text-[#d9381e] bg-[#fff0ec] border border-[#ffd2c6] rounded-[8px] px-[12px] py-[10px] text-center">
                    {errorMessage}
                  </p>
                )}

                <div className="flex flex-col items-center gap-[16px] w-full">
                  <ActionButton
                    type="submit"
                    variant="primary"
                    size="lg"
                    disabled={submitting}
                    className="w-full h-[45px]"
                  >
                    {submitting ? "Verifying..." : activeConfig.verifyButtonLabel}
                  </ActionButton>

                  <p className="text-[14px] font-medium text-[#45474d] text-center">
                    {BLOOD_COMMUNITY_DATA.modals.otp.resendPrefix}{" "}
                    <button
                      type="button"
                      disabled={resendCooldown > 0 || submitting}
                      onClick={handleResendOtp}
                      className="text-[#ff672c] font-medium transition-colors duration-200 hover:underline hover:text-[#f2581d] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff672c]"
                    >
                      {resendCooldown > 0
                        ? `${BLOOD_COMMUNITY_DATA.modals.otp.resendAction} (${resendCooldown}s)`
                        : BLOOD_COMMUNITY_DATA.modals.otp.resendAction}
                    </button>
                  </p>
                </div>
              </form>
            )}

            {stage === "success" && (
              <div className="flex flex-col items-center justify-center text-center gap-[32px] py-[12px]">
                <Image
                  src="/icons/modal-check-circle.svg"
                  alt=""
                  width={165}
                  height={165}
                  unoptimized
                  className="w-[140px] h-[140px] sm:w-[165px] sm:h-[165px]"
                />
                <div className="flex flex-col items-center gap-[16px]">
                  <h2
                    id="blood-modal-title"
                    className="font-display font-medium text-[clamp(2rem,4vw,3rem)] leading-[1.1] tracking-[-1.2px] text-[#121212]"
                  >
                    {activeConfig.successTitle}
                  </h2>
                  <p className="text-[16px] font-medium leading-[1.5] tracking-[-0.032px] text-[#45474d] max-w-[500px]">
                    {activeConfig.successMessage}
                  </p>
                </div>
                <ActionButton
                  type="button"
                  variant="primary"
                  size="lg"
                  onClick={onClose}
                  className="w-full h-[45px]"
                >
                  Done
                </ActionButton>
              </div>
            )}
      </motion.div>
    </motion.div>
  );
}
