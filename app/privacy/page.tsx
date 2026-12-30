import type { Metadata } from "next"
import { LegalPage, MailLink, type LegalSection } from "@/components/legal-page"

export const metadata: Metadata = {
  title: "Privacy Policy – Nexauva",
  alternates: { canonical: "/privacy", languages: { de: "/datenschutz", en: "/privacy" } },
}

// Keep in sync with app/datenschutz/page.tsx
const sections: LegalSection[] = [
  {
    title: "1. Controller",
    body: [
      <>
        Abdelfettah Latrache, Nexauva (sole proprietorship), Alte Spinnerei 15, 77652 Offenburg, Germany. Email:{" "}
        <MailLink />
      </>,
    ],
  },
  {
    title: "2. Visiting the website and hosting",
    body: [
      "This website is hosted by Vercel Inc., USA. When you visit it, Vercel processes connection data that is technically necessary: IP address, date and time, page requested, previously visited page, browser and operating system.",
      "We need this data to deliver the website and protect it from attacks. The legal basis is Art. 6(1)(f) GDPR. Our legitimate interest is running the website securely and reliably.",
      "Fonts and images are delivered through our own domain. Your browser does not connect to other providers to load them.",
    ],
  },
  {
    title: "3. Audience and performance measurement",
    body: [
      "We use Vercel Web Analytics and Vercel Speed Insights. They record, for example, the page visited, the referring page, country, device type, browser, operating system and loading times.",
      "Web Analytics does not set cookies. Visitors are told apart by a hash created from the request, which Vercel says is discarded after 24 hours. We only see aggregated statistics and cannot identify you from them.",
      "The legal basis is Art. 6(1)(f) GDPR. Our legitimate interest is improving the website. You can object to this processing (see section 10).",
    ],
  },
  {
    title: "4. Contact form and email",
    body: [
      "If you write to us, we process your name, email address, subject and message to answer your enquiry. We cannot process the form without a name, email address and message. You are not obliged to provide them.",
      "The form is sent through the service EmailJS, run by EmailJS Pte. Ltd. When you submit it, your browser sends the details directly to EmailJS, including your IP address. EmailJS uses service providers in the USA, including Amazon Web Services. If you do not want this, please email us directly instead.",
      "The legal basis is Art. 6(1)(b) GDPR where your enquiry concerns a contract or steps before one, and otherwise Art. 6(1)(f) GDPR. Our legitimate interest is answering your enquiry.",
    ],
  },
  {
    title: "5. Booking appointments with Calendly",
    body: [
      "We link to Calendly (Calendly LLC, USA) for booking appointments. Data is only sent to Calendly once you click the link. If you book, we receive the details you enter there, such as your name, email address and appointment.",
      "The legal basis is Art. 6(1)(b) GDPR, or Art. 6(1)(f) GDPR for general conversations. Our legitimate interest is making appointments easy to arrange. You can also arrange one by email.",
    ],
  },
  {
    title: "6. Payment with Stripe",
    body: [
      "You can pay for some services and digital products through Stripe (Stripe Payments Europe, Ltd., Ireland). Data is only sent to Stripe once you click the payment link. You enter your payment details directly with Stripe. We do not receive full card details, only the order information, such as your name, email address, billing address and payment status.",
      "The legal basis is Art. 6(1)(b) GDPR (contract) and Art. 6(1)(c) GDPR (statutory retention duties). Stripe processes some data as a controller in its own right, for example to prevent fraud.",
    ],
  },
  {
    title: "7. Links and local storage",
    body: [
      "Our links to LinkedIn and X are plain links. Data is only sent once you click them. The provider's own privacy information then applies.",
      "We do not set cookies for advertising or analytics. Only on the “Indie App AI Kit” page does your browser store your choice of light or dark design, if you change it (section 25(2) no. 2 TDDDG). This setting is not sent to us.",
    ],
  },
  {
    title: "8. Transfers outside the EU",
    body: [
      "Vercel and Calendly also process data in the USA. Both state that they are certified under the EU-US Data Privacy Framework, which is covered by an adequacy decision of the European Commission (Art. 45 GDPR).",
      "EmailJS may process data outside the EU, in particular in the USA. This is based on the data processing agreement with EmailJS. Contact us for information about the safeguards.",
    ],
  },
  {
    title: "9. How long we keep data",
    body: [
      "We delete enquiries once they are fully resolved, unless legal duties or legitimate interests prevent this. We keep business letters for 6 years, invoices and other accounting records for 8 years, and books and annual accounts for 10 years (section 147 AO, section 257 HGB).",
    ],
  },
  {
    title: "10. Your rights",
    body: [
      "You have the right of access (Art. 15 GDPR), rectification (Art. 16), erasure (Art. 17), restriction of processing (Art. 18) and data portability (Art. 20). You can withdraw any consent at any time for the future.",
      <strong key="o" className="font-medium text-foreground">
        Right to object: where we process data on the basis of Art. 6(1)(f) GDPR, you can object at any time on grounds
        relating to your particular situation (Art. 21 GDPR).
      </strong>,
      <>
        An email to <MailLink /> is enough.
      </>,
      "You can also complain to a data protection supervisory authority (Art. 77 GDPR). The authority responsible for us is the Landesbeauftragte für den Datenschutz und die Informationsfreiheit Baden-Württemberg, Postfach 10 29 32, 70025 Stuttgart, Germany, poststelle@lfdi.bwl.de.",
    ],
  },
  {
    title: "11. Automated decisions",
    body: ["We do not make automated decisions or create profiles within the meaning of Art. 22 GDPR."],
  },
]

export default function PrivacyPage() {
  return (
    <LegalPage
      lang="en"
      title="Privacy Policy"
      updated="Last updated: December 2026"
      sections={sections}
      other={{ href: "/datenschutz", lang: "de", label: "Deutsche Version" }}
    />
  )
}
