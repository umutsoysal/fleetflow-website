import Link from "next/link";
import { Contact, DocumentPage, releases } from "../site";

export const metadata = {
  title: "App support",
  description: "Contact FleetFlow support, connect your boat’s AIS feed and troubleshoot maps, GPS and fleet data.",
};

const questions = [
  ["What equipment do I need?", "Use a phone or tablet and a source that sends AIS messages in NMEA 0183 format over TCP, such as a configured B&G Zeus3 or Cortex. A compatible simulator also works for testing ashore."],
  ["Why won’t FleetFlow connect?", "Check that the device is still on the boat’s Wi-Fi. Allow local network access if prompted. Confirm that the TCP server is running and that the host and port match the instrument settings. Disconnect and reconnect after changing networks."],
  ["Why is the map blank?", "The map background loads from OpenStreetMap over the internet. A boat’s local Wi-Fi can carry AIS data without providing internet access. Check the message count in Settings to see whether the instrument feed is arriving."],
  ["Why are boats missing?", "Check that the feed includes AIS position messages and that the dashboard is scanning. Turn off the fleet-only filter in Fleet Manager, then use Fit all boats on the map. Boats without fresh reports may drop out of the active view."],
  ["How do I show my own boat?", "Set your vessel’s MMSI in Settings to match the AIS feed. To use the device’s GPS instead, allow location access in your device settings and choose GPS for your own boat. Check the active source in Settings."],
  ["Can I see the introduction again?", "Open Settings and tap Replay Help Tour for a walkthrough of the dashboard controls."],
];

export default function Support() {
  return (
    <DocumentPage title="App support">
      <p className="lead">Need help with FleetFlow? Email <Contact subject="support"/> with your device model, app version, and what happened. Leave out passwords and private location details.</p>
      <h2>Connect to your boat</h2>
      <ol>
        <li>Enable the NMEA TCP feed on your instrument and join its Wi-Fi network.</li>
        <li>In FleetFlow, open <strong>Settings → Connection</strong>. Enter the instrument’s IP address and port. The app defaults to <code>192.168.1.1</code> and <code>10110</code>. Your hardware may use different values.</li>
        <li>Tap <strong>Connect</strong>. Check that the message count increases, then return to the dashboard. Use <strong>Start</strong> to begin a new scan with saved settings.</li>
      </ol>
      <h2>Common questions</h2>
      {questions.map(([title, body]) => (
        <details key={title}><summary>{title}</summary><p>{body}</p></details>
      ))}
      <h2>Other resources</h2>
      <p>Check <a href={releases}>GitHub for release notes</a> or read about <Link href="/privacy#deletion">removing your saved data</Link>.</p>
    </DocumentPage>
  );
}
