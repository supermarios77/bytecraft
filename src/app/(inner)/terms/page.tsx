import type { Metadata } from "next";
import Link from "next/link";
import { email, Legal, legalLink, type LegalSection } from "@/components/legal";

const description = "The terms for using Bytecraft’s website, apps and services, what you can expect from us and what your legal rights are.";
export const metadata: Metadata = { title: "Terms", description };

const out = (href: string, text: string) => (
  <a href={href} className={legalLink}>
    {text}
  </a>
);

const privacy = (
  <Link href="/privacy" className={legalLink}>
    privacy policy
  </Link>
);

const sections: LegalSection[] = [
  {
    id: "use",
    title: "Who can use our services",
    body: (
      <>
        <p>You need to be at least 13. If you are under 18, you need a parent or guardian’s permission, especially before paying for anything.</p>
        <p>By using our services you agree to these terms. If you do not agree, please do not use them.</p>
      </>
    ),
  },
  {
    id: "rules",
    title: "What you must not do",
    body: (
      <ul>
        <li>break the law, or use our services to harm someone else;</li>
        <li>attack, overload or probe our services, or get around their limits or payments;</li>
        <li>get at other people’s data;</li>
        <li>copy, resell or take apart our software, except where the law or an open-source licence allows it.</li>
      </ul>
    ),
  },
  {
    id: "website",
    title: "This website",
    body: (
      <>
        <p>The site is for information. We may change it or take it down at any time, and what it says about a project is not a promise that it will ship or stay.</p>
        <p>The words, design and code are ours unless we say otherwise. Open-source projects we link to are covered by their own licences. We are not responsible for other people’s websites.</p>
      </>
    ),
  },
  {
    id: "apps",
    title: "Tasbihly and PagePocket",
    body: (
      <>
        <p>
          The apps are licensed, not sold, under {out("https://www.apple.com/legal/internet-services/itunes/dev/stdeula/", "Apple’s standard app licence agreement")}. These terms add to it. Where the two conflict about the licence itself, Apple’s applies.
        </p>
        <p>Apple is not responsible for supporting the apps. We are: email {email}.</p>
        <h3>Saving web pages in PagePocket</h3>
        <p>Pages you save belong to whoever made them. Save them for your own use, and do not share or republish them without permission. A saved copy may not look or work like the original, so keep another copy of anything you cannot afford to lose.</p>
        <h3>Tasbihly</h3>
        <p>Tasbihly is an aid for counting. It does not give religious rulings or advice.</p>
      </>
    ),
  },
  {
    id: "payments",
    title: "Payments and refunds",
    body: (
      <>
        <p>PagePocket saves up to 3 websites for free. Saving more needs a subscription, billed monthly or annually. Donations in Tasbihly are optional.</p>
        <p>The price and billing period are shown before you pay. Apple takes payment for App Store purchases and handles refunds under its own terms. Ask for one at {out("https://reportaproblem.apple.com", "reportaproblem.apple.com")}, and email us if something does not work.</p>
        <h3>PagePocket subscription</h3>
        <ul>
          <li>It is charged to your Apple account when you confirm.</li>
          <li>It renews automatically for the same period until you cancel.</li>
          <li>To avoid the next charge, cancel at least a day before the renewal date.</li>
          <li>Cancel on your iPhone: Settings, then your name, then Subscriptions. Deleting the app does not cancel it.</li>
          <li>After cancelling, you keep the subscription until the end of the period you paid for.</li>
          <li>When it ends, saved websites beyond the free 3 are locked, not deleted, until you renew.</li>
          <li>If the price changes, Apple tells you beforehand and, where the law or Apple’s rules require it, asks you to agree.</li>
        </ul>
      </>
    ),
  },
  {
    id: "rights",
    title: "Your consumer rights",
    body: (
      <>
        <p>If you are a consumer, the law says digital content must be of satisfactory quality, fit for purpose and as described, and services must be carried out with reasonable care and skill.</p>
        <p>If something we supply is faulty, you can ask for it to be repaired or replaced. If that is not possible or takes too long, you may be entitled to some or all of your money back.</p>
        <p>If our digital content damages your device or other files because we did not take reasonable care, you may be entitled to a repair or compensation. This can apply even when it was free.</p>
        <p>Nothing in these terms takes away these rights. Citizens Advice explains them at {out("https://www.citizensadvice.org.uk/consumer/", "citizensadvice.org.uk")}.</p>
      </>
    ),
  },
  {
    id: "altyzo",
    title: "Altyzo",
    body: <p>Altyzo has its own {out("https://www.altyzo.com/terms", "terms of service")}. Licences and managed services are governed by the order form or agreement you sign.</p>,
  },
  {
    id: "clients",
    title: "Client work",
    body: <p>What we build for you, what it costs, when it is due, who owns it and what we are liable for are what we agree with you in writing. That agreement comes first if it conflicts with these terms.</p>,
  },
  {
    id: "newsletter",
    title: "Newsletter",
    body: <p>The newsletter is free and you can unsubscribe at any time. How we handle your address is in the {privacy}.</p>,
  },
  {
    id: "liability",
    title: "Our responsibility to you",
    body: (
      <>
        <p>We take reasonable care, but we cannot promise our services will always be available or free of errors.</p>
        <p>If you are a consumer and we break these terms or fail to take reasonable care, we are responsible for loss or damage you suffer that was a foreseeable result. We are not responsible for loss that nobody could reasonably have expected, or for business losses if you use our services at home and for yourself.</p>
        <p>If you use our services for a business, as far as the law allows we are not liable for lost profit, lost business, lost data or indirect loss.</p>
        <p>Nothing here limits liability for death or personal injury caused by negligence, for fraud, or for anything else the law does not allow us to limit.</p>
      </>
    ),
  },
  {
    id: "ending",
    title: "Changes and ending",
    body: (
      <>
        <p>You can stop at any time: delete the app, unsubscribe or stop visiting. Deleting an app does not cancel a subscription or refund a purchase.</p>
        <p>We may change or stop offering an app or service. We may also refuse access to someone who seriously or repeatedly breaks these terms. Your legal rights about anything you paid for still apply.</p>
        <p>We may update these terms, and the date at the top shows when. Changes do not apply backwards to something you have already bought.</p>
      </>
    ),
  },
  {
    id: "law",
    title: "Complaints and law",
    body: (
      <>
        <p>If something has gone wrong, email {email} first. Tell us what happened and what you would like us to do, and we will try to put it right.</p>
        <p>These terms are governed by the law of England and Wales, and its courts have jurisdiction. If you are a consumer living elsewhere, you keep the protections your local law gives you and can use your local courts.</p>
        <p>If a court finds part of these terms unenforceable, the rest still applies. If we do not enforce something straight away, we can still do so later.</p>
      </>
    ),
  },
];

export default function Terms() {
  return (
    <Legal
      heading="Terms."
      intro={
        <>
          <p>
            These terms are between you and Bytecraft and apply when you use our website, apps or services. What we do with personal data is in the {privacy}. Contact us at {email}.
          </p>
          <h2 className="mt-8 text-2xl font-black tracking-[-.02em]">The short version</h2>
          <ul className="mt-3 list-disc pl-6">
            <li>Use our things fairly and lawfully.</li>
            <li>PagePocket subscriptions renew until you cancel. Apple handles payments and refunds.</li>
            <li>If something is faulty, your legal rights still apply.</li>
            <li>Client work follows the agreement we sign with you.</li>
          </ul>
        </>
      }
      sections={sections}
    />
  );
}
