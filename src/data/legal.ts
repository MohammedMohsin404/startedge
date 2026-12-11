export interface LegalListItem {
  label?: string;
  text: string;
}

export interface LegalSection {
  title: string;
  paragraphs?: string[];
  list?: LegalListItem[];
  closingParagraph?: string;
  showContactBlock?: boolean;
}

export const PRIVACY_POLICY_DATA = {
  title: "Privacy Policy",
  lastUpdated: "October 17, 2026",
  sections: [
    {
      title: "01. Information We Collect",
      paragraphs: [
        "We may collect the following information when you interact with our website:",
      ],
      list: [
        {
          label: "Personal Information:",
          text: "Your name, email address, phone number, and company name.",
        },
        {
          label: "Project Information:",
          text: "Details about your business, project requirements, budget, and requested services.",
        },
        {
          label: "Technical Information:",
          text: "Basic information such as your browser type, device, and website usage data, where applicable.",
        },
      ],
    },
    {
      title: "02. How We Use Your Information",
      paragraphs: ["We use the information we collect to:"],
      list: [
        { text: "Respond to inquiries and consultation requests." },
        {
          text: "Understand your business needs and recommend suitable services.",
        },
        {
          text: "Prepare proposals and communicate about potential or ongoing projects.",
        },
        { text: "Improve our website, services, and user experience." },
        { text: "Maintain website security and prevent misuse." },
      ],
    },
    {
      title: "03. How We Protect Your Information",
      paragraphs: [
        "We take reasonable measures to protect your personal information against unauthorized access, loss, misuse, or disclosure. However, no method of online transmission or electronic storage can be guaranteed to be completely secure.",
      ],
    },
    {
      title: "04. Sharing Your Information",
      paragraphs: [
        "We do not sell your personal information. We may share relevant information with trusted service providers when necessary to operate our website, communicate with you, or deliver our services. We may also disclose information when required by applicable law.",
      ],
    },
    {
      title: "05. Cookies and Analytics",
      paragraphs: [
        "Our website may use cookies or analytics tools to understand website performance and improve your browsing experience. You can manage cookies through your browser settings. Where required, we will seek consent for non-essential cookies.",
      ],
    },
    {
      title: "06. Third-Party Links",
      paragraphs: [
        "Our website may contain links to third-party websites or services. We are not responsible for their privacy practices or content. We encourage you to review their privacy policies before sharing personal information.",
      ],
    },
    {
      title: "07. Changes to This Policy",
      paragraphs: [
        "We may update this Privacy Policy from time to time. Any changes will be published on this page with an updated revision date.",
      ],
    },
    {
      title: "08. Contact Us",
      paragraphs: [
        "If you have questions about this Privacy Policy or how your information is handled, please contact us.",
      ],
      showContactBlock: true,
    },
  ] satisfies LegalSection[],
};

export const TERMS_AND_CONDITIONS_DATA = {
  title: "Terms & Conditions",
  lastUpdated: "October 17, 2026",
  sections: [
    {
      title: "01. About Start Edge",
      paragraphs: [
        "Start Edge provides digital services, including website development, UI/UX design, digital marketing, search engine optimization (SEO), YouTube marketing, website maintenance, and related consultancy.",
      ],
    },
    {
      title: "02. Use of Our Website",
      paragraphs: [
        "You agree to use this website lawfully and responsibly. You must not:",
      ],
      list: [
        {
          text: "Use the website for fraudulent, unlawful, or harmful activities.",
        },
        {
          text: "Attempt to gain unauthorized access to our website, systems, or data.",
        },
        {
          text: "Disrupt website functionality or introduce malicious code.",
        },
        {
          text: "Submit false, misleading, or unauthorized information through our forms.",
        },
      ],
      closingParagraph:
        "We reserve the right to restrict access where misuse or security concerns arise.",
    },
    {
      title: "03. Our Services",
      paragraphs: [
        "Our services are provided according to the scope, deliverables, timeline, and terms agreed upon with each client.",
        "Project requirements, pricing, deadlines, revisions, and other conditions will be confirmed separately through a proposal, quotation, agreement, or other written communication.",
        "Any information published on this website is for general informational purposes and does not guarantee a particular business outcome.",
      ],
    },
    {
      title: "04. Pricing and Payments",
      paragraphs: [
        "Service fees, payment schedules, and any applicable additional costs will be communicated before work begins.",
        "Clients are responsible for making payments according to the agreed terms. Delayed payments may affect project timelines or result in a temporary suspension of work, subject to the applicable agreement.",
        "Any refund, cancellation, or rescheduling arrangements will be governed by the terms agreed upon for the relevant project.",
      ],
    },
    {
      title: "05. Client Responsibilities",
      paragraphs: [
        "To help us deliver services effectively, clients agree to:",
      ],
      list: [
        { text: "Provide accurate project information and requirements." },
        { text: "Supply necessary content, assets, credentials, and approvals." },
        { text: "Ensure they have the rights to materials provided to us." },
        {
          text: "Review deliverables and provide feedback within agreed timelines.",
        },
        { text: "Make payments according to the agreed schedule." },
      ],
      closingParagraph:
        "Delays in receiving required information, approvals, or payments may affect delivery timelines.",
    },
    {
      title: "06. Project Scope and Revisions",
      paragraphs: [
        "Project deliverables and included revisions will be defined in the relevant proposal or agreement.",
        "Requests outside the agreed scope may require additional fees or an adjusted timeline. Any changes to project scope should be mutually agreed upon before additional work begins.",
      ],
    },
    {
      title: "07. Intellectual Property",
      paragraphs: [
        "Unless otherwise agreed in writing, Start Edge retains ownership of its pre-existing materials, internal tools, reusable components, processes, and proprietary resources.",
        "Ownership or licensing of final deliverables, including website designs, code, graphics, and other project assets, will be determined by the relevant client agreement and applicable payment terms.",
        "Clients must not use third-party materials without appropriate permission or licensing.",
      ],
    },
    {
      title: "08. Limitation of Liability",
      paragraphs: [
        "To the extent permitted by applicable law, Start Edge will not be liable for indirect, incidental, or consequential losses arising from the use of our website or services.",
        "Nothing in these terms excludes or limits liability where such exclusion or limitation is prohibited by law. Any additional liability terms agreed with a client will apply as specified in the relevant agreement.",
      ],
    },
    {
      title: "09. Confidentiality",
      paragraphs: [
        "We will take reasonable steps to handle confidential business and project information responsibly. Any specific confidentiality obligations, including non-disclosure requirements, should be documented in a separate agreement where appropriate.",
      ],
    },
    {
      title: "10. Changes to These Terms",
      paragraphs: [
        "We may update these Terms & Conditions from time to time. Updates will be published on this page with a revised date. Continued use of the website after changes take effect constitutes acceptance where permitted by applicable law.",
      ],
    },
    {
      title: "11. Contact Us",
      paragraphs: [
        "If you have questions about these Terms & Conditions, please contact us.",
      ],
      showContactBlock: true,
    },
  ] satisfies LegalSection[],
};
