import type { Metadata } from "next";
import { email, Legal, type LegalSection } from "@/components/legal";

export const metadata: Metadata = {
  title: "Six & Out: Privacy Policy",
  description: "Six & Out: Tape Ball Cricket collects nothing. What stays on your device and how to contact us.",
};

const sections: LegalSection[] = [
  { id: "collect", title: "What we collect", body: <p>Nothing. The game has no accounts, ads, analytics or tracking, and it sends no data about you to us or anyone else.</p> },
  { id: "device", title: "What stays on your device", body: <p>Your settings, scores and unlocks are saved only on your device. Deleting the game removes them. Your device’s own backup service may include them.</p> },
  { id: "sharing", title: "Sharing", body: <p>When you choose to share a score or challenge code, your device’s share sheet sends the message with the app you pick. That app’s own privacy policy applies.</p> },
  { id: "stores", title: "App stores", body: <p>Apple or Google may collect information about downloads, ratings and crashes under their own policies and your device settings.</p> },
  { id: "email", title: "Email", body: <p>If you email us, we use your address and message only to reply, and delete them when you ask.</p> },
  { id: "children", title: "Children", body: <p>The game is suitable for all ages and collects no information from children.</p> },
  { id: "changes", title: "Changes and contact", body: <p>If this policy changes, this page and its date change with it. Questions: {email}</p> },
];

export default function SixAndOutPrivacy() {
  return <Legal heading="Privacy." updated="24 December 2026" intro={<p>Six &amp; Out: Tape Ball Cricket is made by Bytecraft. This policy is for the game.</p>} sections={sections} />;
}
