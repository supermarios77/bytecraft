import type { Metadata } from "next";
import { email, Legal, legalLink, type LegalSection } from "@/components/legal";
import { signupOpen } from "@/lib/newsletter";

const description = "What Bytecraft’s website, apps and services collect, why, how long we keep it and what you can ask us to do.";
export const metadata: Metadata = { title: "Privacy", description };

const out = (href: string, text: string) => (
  <a href={href} className={legalLink}>
    {text}
  </a>
);

/** One thing we do with data, answering the same four questions every time. */
function Use({ name, what, why, basis, kept }: { name: string; what: string; why: string; basis: string; kept: string }) {
  return (
    <div>
      <h3>{name}</h3>
      <dl className="mt-2 grid gap-x-6 border-t border-current/15 text-base md:grid-cols-[140px_1fr] md:text-lg">
        {[
          ["What", what],
          ["Why", why],
          ["Legal basis", basis],
          ["How long", kept],
        ].map(([term, text]) => (
          <div key={term} className="border-b border-current/15 py-2 md:col-span-2 md:grid md:grid-cols-subgrid">
            <dt className="text-muted">{term}</dt>
            <dd>{text}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

// Apple's own reporting only: neither app has a crash or analytics tool of its own.
const fromApple = (
  <>
    <Use
      name="Crash reports and usage figures, only if you share them"
      what="Technical details of crashes and figures on how the app is used, from Apple. They are aggregated, or in a form that does not identify you."
      why="To find and fix what broke, and to decide what to improve."
      basis="Apple sends them only if you have chosen to share with app developers. We use them in our legitimate interest in an app that works."
      kept="Apple holds them in its developer tools. We keep our own copies only as long as we need them."
    />
    <p>You control this on your iPhone: Settings, then Privacy &amp; Security, then Analytics &amp; Improvements, then Share With App Developers. The app works the same if it is off.</p>
  </>
);

const sections: LegalSection[] = [
  {
    id: "website",
    title: "Visiting this website",
    body: (
      <>
        <p>We set no cookies and run no analytics or advertising on bytecraft.cc. Links to other sites, such as GitHub or altyzo.com, take you to services with their own policies.</p>
        <Use
          name="Server logs"
          what="IP address, browser type, the page asked for and the time."
          why="To deliver the site and keep it secure. Our host, Vercel, handles this."
          basis="Our legitimate interest in a working, secure website."
          kept="For as long as Vercel keeps its logs. We do not build profiles from them."
        />
      </>
    ),
  },
  {
    id: "email",
    title: "Contacting us",
    body: (
      <Use
        name="Support, enquiries and the Hire us form"
        what="Your email address, your name if you give it, and whatever you send us, including screenshots."
        why="To answer you and fix your problem."
        basis="Our legitimate interest in helping people who write to us, or steps towards a contract if you want to hire us."
        kept="Until the matter is closed, and longer only if we need the record for a dispute or a legal duty."
      />
    ),
  },
  {
    id: "newsletter",
    title: "Newsletter",
    body: (
      <>
        <p>
          {!signupOpen() && "Signup is not open yet. When it is, this is how it will work. "}You confirm by email before you receive anything, and every issue has an unsubscribe link.
        </p>
        <Use name="Sending the newsletter" what="Your email address and when you confirmed." why="To send you the newsletter." basis="Your consent." kept="Until you unsubscribe. We may keep a note of your address only to make sure we do not email you again." />
      </>
    ),
  },
  {
    id: "tasbihly",
    title: "Tasbihly",
    body: (
      <>
        <p>There is no account and there are no ads.</p>
        {fromApple}
        <h3>Donations</h3>
        <p>Donating is optional. We do not ask for or store your card details.</p>
      </>
    ),
  },
  {
    id: "pagepocket",
    title: "PagePocket",
    body: (
      <>
        {fromApple}
        <h3>iCloud sync</h3>
        <p>The app can sync your saved pages between your devices through your iCloud account. Apple provides iCloud under its own privacy policy. You control it in your iPhone settings, and you can delete saved pages in the app.</p>
        <h3>Web pages you open</h3>
        <p>When you open or save a page, the website you are visiting receives the request, as it would in any browser. That website’s own policy applies.</p>
        <h3>Purchases</h3>
        <p>Apple processes payments. We do not receive your card details.</p>
      </>
    ),
  },
  {
    id: "altyzo",
    title: "Altyzo",
    body: <p>Altyzo has its own {out("https://www.altyzo.com/privacy", "privacy policy")}, which covers its website, forms and software. Where it differs from this page, it applies to Altyzo.</p>,
  },
  {
    id: "clients",
    title: "Client work",
    body: (
      <>
        <Use name="Working for you" what="Contact details, what you tell us about the project, and billing records." why="To do the work and get paid for it." basis="Our contract with you, and our legal duty to keep financial records." kept="For the length of the project, then as long as the law requires for business records." />
        <p>If the work involves other people’s personal data, you stay responsible for it and we act on your instructions. Data protection law requires a written agreement between us that says how it is handled.</p>
      </>
    ),
  },
  {
    id: "sharing",
    title: "Who else sees it",
    body: (
      <>
        <p>We do not sell personal data, and we do not share it for advertising. These companies help us run things:</p>
        <ul>
          <li>Vercel, which hosts this website ({out("https://vercel.com/legal/privacy-notice", "its privacy notice")});</li>
          <li>Resend, which delivers messages from the Hire us form and {signupOpen() ? "sends" : "will send"} the newsletter ({out("https://resend.com/legal/privacy-policy", "its privacy policy")});</li>
          <li>Apple, for the App Store, payments, iCloud and app crash and usage reporting ({out("https://www.apple.com/legal/privacy/", "its privacy policy")});</li>
          <li>the company that provides our email.</li>
        </ul>
        <p>Our apps contain no other companies’ analytics, advertising or crash tools. Anyone who handles app data for us must protect it at least as well as this policy says. We may also disclose data where the law requires it.</p>
      </>
    ),
  },
  {
    id: "transfers",
    title: "Data outside the UK",
    body: <p>Vercel and Resend process data in the United States. Both are certified under the UK Extension to the EU-US Data Privacy Framework, which UK law recognises as protecting it. Where another provider processes data outside the UK, we rely on a safeguard that UK law accepts, such as standard contract clauses. Ask us for details.</p>,
  },
  {
    id: "security",
    title: "Security",
    body: <p>We limit who can see personal data to the people who need it and use established providers. No system is perfectly secure. If a breach puts you at high risk, we will tell you.</p>,
  },
  {
    id: "rights",
    title: "Your rights",
    body: (
      <>
        <p>
          <strong className="font-black">You can object to anything we do because of a legitimate interest.</strong> Email {email} and say what you object to.
        </p>
        <p>You can also ask us to:</p>
        <ul>
          <li>give you a copy of your data;</li>
          <li>correct it or delete it;</li>
          <li>limit how we use it;</li>
          <li>hand it to you, or someone else, in a portable form.</li>
        </ul>
        <p>Where we rely on consent, you can withdraw it at any time: unsubscribe or email us. To stop Apple sharing app data, turn off Share With App Developers.</p>
        <p>Asking is free. We reply within one month, or tell you why we need longer, and may need to check that you are you.</p>
        <p>You do not have to give us personal data, but we cannot reply without an address or send a newsletter without one. We make no automated decisions about you that have legal or similarly serious effects.</p>
      </>
    ),
  },
  {
    id: "complaints",
    title: "Complaints",
    body: (
      <>
        <p>Tell us first: email {email} with the subject “Data protection complaint”. We will acknowledge it within 30 days, look into it without undue delay and tell you the outcome.</p>
        <p>You can also complain to the Information Commissioner’s Office at {out("https://ico.org.uk/make-a-complaint/", "ico.org.uk")}. If you live in the EU, you can complain to your local data protection authority.</p>
      </>
    ),
  },
  {
    id: "children",
    title: "Children",
    body: <p>Our services are for people aged 13 and over and contain no adult content. If you think a child under 13 has given us personal data, email us and we will delete it.</p>,
  },
  {
    id: "changes",
    title: "Changes",
    body: <p>When this policy changes we update this page and the date at the top. If a change matters to you, we will say so more plainly than that, in the app or by email.</p>,
  },
];

export default function Privacy() {
  return (
    <Legal
      heading="Privacy."
      intro={
        <>
          <p>Bytecraft is responsible for the personal data described here (in legal terms, the controller). Contact us at {email}.</p>
          <h2 className="mt-8 text-2xl font-black tracking-[-.02em]">The short version</h2>
          <ul className="mt-3 list-disc pl-6">
            <li>No ads, and we do not sell your data.</li>
            <li>No cookies or analytics on this website.</li>
            <li>Our apps have no tracking tools. Apple shares crash and usage figures with us only if you let it.</li>
            <li>You can ask to see or delete what we hold.</li>
          </ul>
        </>
      }
      sections={sections}
    />
  );
}
