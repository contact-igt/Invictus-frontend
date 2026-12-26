import Head from "next/head";

const sections = [
  { id: "using-this-website", title: "Using this website", paragraphs: [
    "This website is operated by Invictus Global Tech Pvt Ltd (\"Invictus\", \"we\" or \"us\"). By accessing or using it, you agree to these terms. If you do not agree, please stop using the website.",
    "You agree to use the website lawfully, provide accurate information when submitting a form, and avoid interfering with the website, its security or other visitors' use of it.",
  ] },
  { id: "website-content", title: "Website content and services", paragraphs: [
    "The website describes Invictus, its services, clients, locations, career opportunities and products. The content is general information and does not create a service agreement, employment offer, guarantee of results or other commitment. Any engagement is subject to separate written terms agreed with Invictus.",
    "We aim to keep the content useful and current, but details may change. We may update, suspend or remove website content or features at any time.",
  ] },
  { id: "enquiries-applications", title: "Enquiries and applications", paragraphs: [
    "Submitting an enquiry does not guarantee that we will accept work or respond within a particular period. You are responsible for ensuring the information you submit is accurate and that you have the right to provide it.",
    "Submitting a career application does not guarantee an interview, assessment, offer or employment. Recruitment decisions are made separately. Do not submit confidential information that is not requested by the application.",
  ] },
  { id: "intellectual-property", title: "Intellectual property", paragraphs: [
    "Unless otherwise identified, the website's text, design, graphics, logos and other materials belong to Invictus or are used with permission. You may view and use the website for personal or business evaluation. You must not reproduce, republish, distribute or commercially exploit its materials without prior written permission, except where the law permits.",
    "Third-party names, logos and marks remain the property of their respective owners. Their appearance on this website does not by itself imply endorsement or a broader relationship.",
  ] },
  { id: "external-links", title: "External links and services", paragraphs: [
    "The website links to third-party sites and services, including WhatsNexus, social platforms and map services. Those services operate under their own terms and policies. Invictus is not responsible for their content, availability or practices.",
  ] },
  { id: "availability-responsibility", title: "Availability and responsibility", paragraphs: [
    "We provide the website on an available basis and do not promise uninterrupted or error-free operation. To the extent permitted by applicable law, Invictus is not responsible for indirect or consequential loss arising from use of, or inability to use, this informational website. Nothing in these terms excludes a responsibility that cannot legally be excluded.",
    "You are responsible for protecting your devices and accounts and for checking that information is suitable for your intended purpose before relying on it.",
  ] },
  { id: "privacy", title: "Privacy", paragraphs: [
    "Our handling of information submitted through this website is described in the Privacy Policy. Please read it before sending us personal information.",
  ] },
  { id: "updates-contact", title: "Updates and contact", paragraphs: [
    "We may revise these terms by publishing an updated version on this page. The date below shows when this page was last updated. Updated terms apply from their stated date, subject to applicable law.",
    "These terms are subject to applicable laws. If you have a question about them, contact contact@invictusglobaltech.com.",
  ] },
];

export default function TermsAndConditions() {
  return <>
    <Head>
      <title>Terms and Conditions | Invictus Global Tech Pvt Ltd</title>
      <meta name="description" content="Terms governing use of the Invictus Global Tech website." />
    </Head>
    <main className="pt-32 pb-20 px-6 md:px-12 min-h-screen text-[var(--text-primary)]">
      <article className="max-w-4xl mx-auto">
        <p className="font-body text-sm uppercase tracking-[0.2em] text-[#2AB182] mb-5">Website terms</p>
        <h1 className="font-display font-bold text-4xl md:text-6xl uppercase mb-5">Terms and Conditions</h1>
        <p className="font-body text-sm text-[var(--text-muted)] mb-12">Last updated: 26 December 2026</p>
        <p className="font-body text-lg leading-relaxed text-[var(--text-secondary)] mb-12">These terms apply to your access to and use of the Invictus Global Tech Pvt Ltd website. They cover this website and its informational content.</p>
        <nav aria-label="Terms contents" className="border-y border-[var(--border-subtle)] py-6 mb-12">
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
