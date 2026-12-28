import Link from "next/link";
import { Contact, DocumentPage } from "../site";

export const metadata = {
  title: "Terms of use",
  description: "FleetFlow’s role as a supplemental race display, operator responsibilities and limits of AIS and GPS data.",
};

export default function Terms() {
  return (
    <DocumentPage title="Terms of use">
      <p>Last updated December 28, 2026</p>
      <p className="lead">FleetFlow is a supplemental race display. By using it, you agree to remain responsible for navigation and safety decisions.</p>
      <h2>Use on the water</h2>
      <p>Never rely solely on FleetFlow for navigation, collision avoidance, or emergency decisions. Keep a proper lookout and use official charts, primary navigation instruments, and appropriate safety equipment. The skipper and crew remain responsible for safe operation, local regulations, and race rules.</p>
      <h2>Data quality and availability</h2>
      <p>Reports can be late, inaccurate, incomplete, or missing. Filters can hide vessels, and some boats do not transmit AIS. Verify critical information independently. A clear display does not mean the water is clear.</p>
      <p>Service depends on the connected instruments, network, device, and map provider. Continuous availability is not guaranteed. The race scene and speeds on this website are illustrative.</p>
      <h2>Maps and licenses</h2>
      <p>Map data © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>. To review the software licenses in the app, open Settings and select Open Source Licenses.</p>
      <h2>Contact</h2>
      <p>Read the <Link href="/privacy">privacy policy</Link>, visit <Link href="/support">app support</Link>, or email <Contact subject="terms of use"/>.</p>
    </DocumentPage>
  );
}
