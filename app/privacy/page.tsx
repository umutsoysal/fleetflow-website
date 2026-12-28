import { Contact, DocumentPage } from "../site";

export const metadata = {
  title: "Privacy policy",
  description: "How FleetFlow uses location, vessel information, maps, settings and support email, and how to remove your data.",
};

export default function Privacy() {
  return (
    <DocumentPage title="Privacy policy">
      <p>Last updated December 28, 2026</p>
      <p className="lead">This policy covers the FleetFlow app and this website. FleetFlow works without an account. The app has no cloud sync, advertising, or analytics SDK.</p>
      <h2>Onboard data</h2>
      <p>When you start a connection, FleetFlow reads AIS and NMEA messages from the host you choose. These can include vessel names, MMSIs, call signs, positions, speeds, courses, and headings. FleetFlow processes these on your device to display the map, boat list, and recent speed history. It does not upload the feed to a FleetFlow server.</p>
      <p>The instrument connection uses plain TCP without encryption. Connect only to a trusted source on a network you control or trust.</p>
      <h2>Device location</h2>
      <p>The app can request location permission at startup. If granted, it can read precise position, speed, and course while running, even when AIS is your preferred source. It uses these readings to display your boat or provide a fallback when AIS is unavailable. You can deny or revoke permission in your device settings. This disables the GPS fallback.</p>
      <h2>Map requests</h2>
      <p>FleetFlow requests map tiles over HTTPS from OpenStreetMap. The provider receives your IP address, app identification, and the map areas and zoom levels requested. These areas can reveal your approximate location. The app does not send your raw AIS feed or GPS track with these requests. The provider handles its logs under the <a href="https://osmfoundation.org/wiki/Privacy_Policy">OpenStreetMap Foundation privacy policy</a>.</p>
      <h2 id="deletion">Storage and deletion</h2>
      <p>Live positions and recent speed samples are held in memory. Ending the app process clears them. FleetFlow saves connection details, your vessel profile, selected vessel IDs, display and GPS preferences, and tour status on the device between sessions.</p>
      <p>Change these preferences in Settings or Fleet Manager. To remove all local app data, clear FleetFlow’s app storage on Android or choose Delete App on iOS. Offloading the app can preserve data. Device backups may retain copies according to your operating system settings. There is no FleetFlow account to delete.</p>
      <h2>Website and email</h2>
      <p>This site does not set advertising or analytics cookies. The site runs on GitHub Pages. GitHub logs visitors’ IP addresses for security. See the <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub Privacy Statement</a> for details. External links open services with their own privacy policies.</p>
      <p>If you email us, your email address, message, and attachments go to the FleetFlow support inbox hosted by Google. We use the information to respond to your request. Contact us to request deletion of correspondence. Please avoid sending sensitive vessel or location information.</p>
      <h2>Contact</h2>
      <p>For privacy questions or deletion requests, contact the FleetFlow team at <Contact subject="privacy request"/>.</p>
    </DocumentPage>
  );
}
