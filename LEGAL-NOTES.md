# Notes for the lawyer (not published)

Pages to review: `/privacy` and `/terms` (source in `src/app/(inner)/`). Drafted 14 December 2026. Not legal advice.

## Facts given by the owner
- "Bytecraft" is not a registered company. Law: England and Wales.
- Tasbihly: no account, donations in the app. PagePocket: iCloud sync, a monthly or annual auto-renewing subscription to save more than 3 websites. When it ends, extra saved websites are locked, not deleted, until renewal.
- Crash reports and analytics are Apple’s only (shared by users through iOS settings). No third-party tools. Worth confirming against the app code.
- Hosting: Vercel. Newsletter: Resend (not connected yet). Minimum age 13. Client work is offered.

## Facts still missing
- Legal name(s) and contact address of whoever trades as Bytecraft.
- Which company provides the support email.
- Retention periods.
- Donation route and what it unlocks. PagePocket: any free trial.

## To check before publishing
- Neither app contains its own analytics or crash code.
- Tasbihly donations never give us card details.
- Both apps use Apple’s standard licence (no custom one set in App Store Connect).
- PagePocket really keeps locked websites after a subscription ends.
- Client work: payment, ownership and liability terms in your own agreement.

## Questions for review
1. Trading under a business name: must owners' names and an address be shown?
2. Is the ICO data protection fee due?
3. Crash and usage data comes only through Apple’s opt-in sharing. Is our stated legal basis right, and does PECR apply to us at all?
4. Users aged 13 to 17: does the Children's Code apply?
5. EU users: is an EU representative (GDPR Art. 27) needed?
6. Client-work data processing agreement: is a standard one needed?
7. Complaints procedure (Data (Use and Access) Act 2025, from 19 June 2026): the page promises acknowledgement within 30 days. Someone must actually do it.
8. Terms: is the consumer and business liability wording fair and enforceable? Should business users have a money cap?
9. Terms rely on Apple’s standard licence for the apps. It is written for the US (“as is” warranty, $50 liability cap, California law outside some countries), which sits awkwardly with our England and Wales wording. Is a custom licence better?
10. Terms say under-18s need a parent’s permission. Is “by using our services you agree” enough to form a contract, especially in the apps?
11. Subscriptions: do the Digital Markets, Competition and Consumers Act 2024 subscription rules (reminders, cooling-off) apply to us or to Apple, and from when?

## Also check outside the pages
- Apple requires the policy link in App Store Connect and inside each app, and App Privacy answers that match it.
- With auto-renewing subscriptions, Apple also requires working privacy and terms links inside PagePocket and its App Store listing, and the price and period shown before purchase (guideline 3.1.2).
- Vercel's Hobby plan is for non-commercial use only, so this site needs a paid plan.

## Sources used
- ICO, right to be informed: https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/individual-rights/right-to-be-informed/
- Apple guideline 5.1.1: https://developer.apple.com/app-store/review/guidelines/
- DUAA complaints duty: https://www.mishcon.com/news/is-your-data-protection-complaints-process-ready-for-19-june-2026
- Apple, App Analytics and privacy: https://www.apple.com/legal/privacy/data/en/app-analytics/
- Apple standard licence agreement: https://www.apple.com/legal/internet-services/itunes/dev/stdeula/
- Consumer Rights Act 2015, digital content: https://www.legislation.gov.uk/ukpga/2015/15/part/1/chapter/3
- Business Companion guidance on digital content: https://www.businesscompanion.info/sites/default/files/CRA-Digital-Content-Guidance-for-Business-Sep-2015.pdf
- Resend DPA (US processing, UK Extension): https://resend.com/legal/dpa
- Vercel privacy notice and terms: https://vercel.com/legal/privacy-notice, https://vercel.com/legal/terms
