import Head from "next/head";

const sections = [
  { id: "information-we-collect", title: "Information we collect", paragraphs: [
    "When you send a business enquiry, we collect the name, mobile number, email address and industry you provide.",
    "When you apply for a role, we collect the details requested in that role's application. Depending on the role, these may include your name, phone number, email address, city, notice period, experience, portfolio or resume links, tools and work categories, and your answers to role-related questions. We may derive screening labels from your answers to help organize applications. The application also records campaign source details when present and the page from which you applied.",
    "The site stores your display-theme preference in your browser's local storage. This preference is used to remember whether you selected the light or dark theme.",
  ] },
  { id: "how-we-use-information", title: "How we use information", paragraphs: [
    "We use enquiry details to respond to you and assess the business request. We use career application details to review applications, contact candidates and manage recruitment. Campaign and landing-page details help us understand which channels bring visitors and applicants.",
    "We use analytics and advertising measurement tools to understand site use and measure marketing. The site currently loads Microsoft Clarity and Meta Pixel. These providers may use cookies or similar technologies and receive information about your browser and activity. Their processing is also governed by their own privacy terms.",
  ] },
  { id: "sharing", title: "How information is shared", paragraphs: [
    "Enquiries are sent to the Invictus enquiries service configured for this website. Career applications are sent to our application service and may be forwarded to a configured spreadsheet or webhook for recruitment administration. We may also share information with service providers that host, secure, analyze or support the website and our communications.",
    "We may disclose information when required by law or when reasonably needed to protect people, our rights, or the security of our services.",
  ] },
  { id: "retention-security", title: "Retention and security", paragraphs: [
    "We keep personal information for as long as it is reasonably needed for the purposes described here, including responding to enquiries, recruitment administration, legal obligations and resolving disputes. Retention periods depend on the information and purpose.",
    "We use reasonable safeguards for information handled through our services. No website or transmission method can be guaranteed completely secure.",
  ] },
  { id: "your-choices", title: "Your choices and requests", paragraphs: [
    "You can control cookies through your browser settings. Blocking some cookies or storage may affect site features. You may contact us to ask about personal information you have provided, request correction or deletion where available, or raise a privacy concern. We may need to verify your identity and may retain information where a lawful reason applies.",
    "For privacy requests, contact contact@invictusglobaltech.com. Please do not include sensitive personal information in an initial email.",
  ] },
  { id: "third-party-services", title: "External services and links", paragraphs: [
    "Our pages may link to external services, including WhatsNexus and social media platforms. When you follow an external link, that service's terms and privacy practices apply. We do not control those services.",
  ] },
  { id: "changes-contact", title: "Changes and contact", paragraphs: [
    "We may update this policy as our practices or services change. The date at the top indicates when this page was last updated. If a change materially affects how information is handled, we will take reasonable steps to make the updated policy available.",
    "This policy applies to the Invictus Global Tech website. For questions, contact contact@invictusglobaltech.com.",
  ] },
];

export default function PrivacyPolicy() {
  return <>
    <Head>
      <title>Privacy Policy | Invictus Global Tech Pvt Ltd</title>
      <meta name="description" content="How Invictus Global Tech collects, uses and protects information through this website." />
    </Head>
    <main className="pt-32 pb-20 px-6 md:px-12 min-h-screen text-[var(--text-primary)]">
      <article className="max-w-4xl mx-auto">
        <p className="font-body text-sm uppercase tracking-[0.2em] text-[#2AB182] mb-5">Your information</p>
        <h1 className="font-display font-bold text-4xl md:text-6xl uppercase mb-5">Privacy Policy</h1>
        <p className="font-body text-sm text-[var(--text-muted)] mb-12">Last updated: 26 December 2026</p>
        <p className="font-body text-lg leading-relaxed text-[var(--text-secondary)] mb-12">Invictus Global Tech Pvt Ltd ("Invictus", "we", "us" or "our") explains in this policy how information is handled when you use this website, contact us, or apply for a role through it.</p>
        <nav aria-label="Policy contents" className="border-y border-[var(--border-subtle)] py-6 mb-12">
          <h2 className="font-display font-bold uppercase text-sm tracking-widest mb-4">On this page</h2>
          <ul className="grid sm:grid-cols-2 gap-3 font-body text-sm">{sections.map((s) => <li key={s.id}><a className="hover:text-[#2AB182]" href={`#${s.id}`}>{s.title}</a></li>)}</ul>
        </nav>
        <div className="space-y-12">{sections.map((s) => <section id={s.id} key={s.id} className="scroll-mt-32">
          <h2 className="font-display font-bold text-2xl uppercase mb-4">{s.title}</h2>
          <div className="space-y-4 font-body leading-relaxed text-[var(--text-secondary)]">{s.paragraphs.map((p) => <p key={p}>{p}</p>)}</div>
        </section>)}</div>
      </article>
    </main>
  </>;
}
