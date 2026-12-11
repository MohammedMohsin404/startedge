export const BLOOD_GROUPS = [
  "A+",
  "A-",
  "B+",
  "B-",
  "AB+",
  "AB-",
  "O+",
  "O-",
] as const;

export type BloodGroup = (typeof BLOOD_GROUPS)[number];

export const PATIENT_RELATIONSHIPS = [
  "Self",
  "Parent",
  "Sibling",
  "Relative",
  "Friend",
  "Other",
] as const;

export type PatientRelationship = (typeof PATIENT_RELATIONSHIPS)[number];

export const BLOOD_COMMUNITY_DATA = {
  hero: {
    eyebrow: "Startedge Blood Community",
    heading: "One Registration Could Help Save a Life",
    subtitle:
      "Join our growing community of blood donors and help people find the right blood when they need it most.",
    needBloodLabel: "I need blood",
    becomeDonorLabel: "Become a donor",
    image: "/images/blood-hero-ribbon.png",
  },
  howWeHelp: {
    eyebrow: "How We Help",
    heading: "Connecting People When Every Minute Matters",
    subtitle:
      "Our blood community helps connect people who need blood with registered donors based on blood group and location.",
    cards: [
      {
        id: "need-blood",
        title: "Need Blood?",
        description:
          "Submit a blood request with the essential patient and requester information. Our team will review your request and contact you on your verified number.",
        buttonLabel: "I need blood",
        image: "/images/blood-need-bag.png",
        modalType: "request" as const,
      },
      {
        id: "become-donor",
        title: "Want to Donate?",
        description:
          "Register your blood group and location to become part of our donor community and help someone in need.",
        buttonLabel: "Become a Donor",
        image: "/images/blood-donate-arm.png",
        modalType: "donor" as const,
      },
    ],
  },
  process: {
    eyebrow: "Simple Process",
    heading: "From Request to Connection",
    subtitle:
      "A simple process designed to connect blood requests with potential donors quickly and responsibly.",
    steps: [
      {
        id: "submit-request",
        title: "01 — Submit Your Request",
        description:
          "Submit your patient, blood group, hospital, and contact details.",
        icon: "/icons/blood-clipboard.svg",
      },
      {
        id: "find-match",
        title: "02 — We Find a Match",
        description:
          "We find potential donors based on blood group and location.",
        icon: "/icons/blood-user-check.svg",
      },
      {
        id: "get-connected",
        title: "03 — Get Connected",
        description:
          "Our team contacts you and helps connect you with a donor.",
        icon: "/icons/blood-phone-call.svg",
      },
    ],
  },
  guidelines: {
    eyebrow: "Community Guidelines",
    heading: "Built on Trust & Responsibility",
    subtitle:
      "A trusted community starts with accurate information, responsible requests, and respect for everyone's privacy.",
    items: [
      {
        id: "verified-contact",
        title: "Verified Contact",
        description:
          "Mobile numbers are verified before requests are submitted.",
        icon: "/icons/guideline-seal-check.svg",
      },
      {
        id: "privacy-first",
        title: "Privacy First",
        description:
          "Personal information is kept private and used only for communication.",
        icon: "/icons/guideline-shield-check.svg",
      },
      {
        id: "real-requests-only",
        title: "Real Requests Only",
        description:
          "Please submit genuine blood requests and keep information accurate.",
        icon: "/icons/guideline-files.svg",
      },
      {
        id: "medical-verification",
        title: "Medical Verification",
        description:
          "Blood compatibility and transfusion decisions should always be confirmed by medical professionals.",
        icon: "/icons/guideline-stethoscope.svg",
      },
    ],
  },
  impact: {
    leadPhrase: "We bring blood donors and people in need",
    restPhrase:
      "together through a simple, trusted, and accessible community built around timely support.",
    stats: [
      { value: "100+", label: "Registered Donors" },
      { value: "500+", label: "Blood Requests" },
      { value: "24/7", label: "Community Access" },
    ],
  },
  modals: {
    request: {
      title: "I Need Blood",
      subtitle:
        "Get connected with a suitable blood donor when you need it most.",
      submitLabel: "Request Blood",
      privacyNote:
        "Your information will only be used to connect you with suitable blood donors.",
      verifyButtonLabel: "Verify & Continue",
      successTitle: "Request Received",
      successMessage:
        "Thank you for reaching out. We're checking for suitable donors and someone from our team will contact you shortly on your registered number.",
    },
    donor: {
      title: "Become a Blood Donor",
      subtitle:
        "Register today and be there for someone when they need blood the most.",
      submitLabel: "Register as a Donor",
      privacyNote:
        "We'll use your information only to contact you when your blood group is needed.",
      verifyButtonLabel: "Verify & Register",
      successTitle: "You're Now a Blood Donor",
      successMessage:
        "Thank you for joining our donor community. We'll contact you on your registered number when someone needs your blood group.",
    },
    otp: {
      title: "Verify Your Number",
      subtitle: "We've sent a 6-digit verification code to your mobile number.",
      resendPrefix: "Didn't receive the code?",
      resendAction: "Resend OTP",
    },
  },
} as const;
