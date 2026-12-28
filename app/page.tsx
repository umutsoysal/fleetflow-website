import { ArrowDown, ArrowRight, Gauge, Navigation, Radar, Sailboat } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { asset } from "./site";
import { Preview } from "./preview";

const features = [
  { Icon: Radar, title: "Live fleet tracking", body: "See boats from your onboard AIS feed on a single map that updates as they move." },
  { Icon: Gauge, title: "Speed & course", body: "Compare courses and see which boats are gaining speed." },
  { Icon: Sailboat, title: "Custom fleets", body: "Pick the boats in your class and filter out other traffic on the race dashboard." },
];

const steps = [
  ["Join the boat’s Wi-Fi", "Connect your phone or tablet to the same network as your chartplotter or AIS receiver."],
  ["Connect your instruments", "Enter the host and port in FleetFlow’s connection settings. Tap Connect to read the NMEA feed over TCP."],
  ["Choose your fleet", "Open Fleet Manager, select the boats you want to follow, then return to the map to compare their progress."],
];

function RacePhoto() {
  return (
    <div className="photo" aria-hidden="true">
      <Image src={asset("/regatta.webp")} alt="" fill unoptimized preload/>
      {/* Sample speeds are illustrative. Each leader is anchored to a hull in the photo. */}
      {["9.9", "8.4", "14.2"].map(speed => (
        <div key={speed} className="target">
          <span><Navigation size={15} fill="currentColor"/> {speed} <small>kn</small></span>
        </div>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <main id="main">
      <section className="hero">
        <RacePhoto/>
        <div className="wrap">
          <div className="hero-copy">
            <div className="eyebrow"><i/>Offshore race tracking</div>
            <h1>Your fleet,<br/>in <em>real time.</em></h1>
            <p>Follow each boat’s position, speed, and course on your phone or tablet with live AIS data.</p>
            <div className="actions flex flex-wrap gap-4">
              <a className="btn primary" href="#features">Explore features <ArrowDown size={18}/></a>
              <Preview/>
            </div>
          </div>
        </div>
      </section>
      <section id="features" aria-label="Features">
        <div className="wrap grid md:grid-cols-3">
          {features.map(({ Icon, title, body }) => (
            <article key={title}>
              <div className="feature-icon"><Icon size={29} strokeWidth={1.8}/></div>
              <h2>{title}</h2>
              <p>{body}</p>
            </article>
          ))}
        </div>
      </section>
      <section id="how-it-works">
        <div className="wrap grid items-center gap-12 md:grid-cols-2">
          <div>
            <div className="eyebrow">How it works</div>
            <h2>From chartplotter<br/>to crew.</h2>
            <ol>
              {steps.map(([title, body]) => (
                <li key={title}><h3>{title}</h3><p>{body}</p></li>
              ))}
            </ol>
            <Link href="/support" className="inline-flex items-center gap-2 text-link">Get setup help <ArrowRight size={18}/></Link>
          </div>
          <div className="devices">
            <Image className="tablet" src={asset("/dashboard-ipad.png")} alt="FleetFlow map and boat roster on a tablet" width={2048} height={2732} unoptimized/>
            <Image className="phone" src={asset("/fleet-manager-iphone.png")} alt="Selecting competitors in Fleet Manager on a phone" width={1320} height={2868} unoptimized/>
          </div>
        </div>
      </section>
    </main>
  );
}
