import { Link } from "@/components/ui/link";
import { PhotoGallery } from "@/components/ui/photo-gallery";
import { VideoEmbed } from "@/components/ui/video-embed";
import { TECHNOLOGIES } from "@/data/technologies";
import checklist from "@/public/images/projects/prep/prep-checklist-light.png";
import emergencyDialog from "@/public/images/projects/prep/prep-emergency-dialog-light.png";
import fullMap from "@/public/images/projects/prep/prep-full-map-light.png";
import mainPage from "@/public/images/projects/prep/prep-main-page-light.png";
import shelterMap from "@/public/images/projects/prep/prep-map.png";

export const prep = {
  id: "prep",
  name: "Preparedness & Response for Emergency Planning (PREP)",
  description:
    "Congressional App Challenge Honorable Mention, PREP helps communities prepare for emergencies by providing real-time weather and wildfire alerts, hospital and shelter locators with turn-by-turn directions, and more.",
  types: ["web app", "design", "coding"],
  technologies: [TECHNOLOGIES.nextJs, TECHNOLOGIES.tailwindCss],
  url: "https://prep.sidd.studio",
  featuredImage: mainPage,
  featuredImageAlt:
    "PREP's map of Portland with hospitals and shelters marked, an area shaded orange, and an air stagnation advisory open in the sidebar",
  story: (
    <>
      <p className="bg-indigo-9 text-paper focus-solid-paper px-2">
        <strong>HONORABLE MENTION</strong> in the 2025 Congressional App
        Challenge, Oregon&apos;s First Congressional District.{" "}
        <Link
          className="text-paper"
          href="https://bonamici.house.gov/media/press-releases/bonamici-announces-winner-oregons-first-congressional-districts-2025"
        >
          Read the announcement
        </Link>
      </p>

      <p>
        With the looming risk of a major Cascadia earthquake in the Pacific
        Northwest, my colleague Brian Wei and I created PREP to empower anyone,
        anytime, on any device with access to emergency warnings, nearby
        shelters and hospitals, and other preparedness information at the moment
        they might need it most. Because it&apos;s a web application, there is
        no need to download anything. Users simply open it in a browser from a
        phone, tablet, or laptop and are ready to go. This means accessibility
        from anywhere.
      </p>

      <h2>Screenshots</h2>
      <PhotoGallery
        photos={[
          {
            src: mainPage,
            alt: "PREP's map of Portland with hospitals and shelters marked, an area shaded orange, and an air stagnation advisory open in the sidebar",
          },
          {
            src: shelterMap,
            alt: "A map of Portland marked with hospitals and emergency shelters",
          },
          {
            src: fullMap,
            alt: "PREP's map of the western United States, with weather alert areas colored by severity and fire icons marking wildfires",
          },
          {
            src: checklist,
            alt: "PREP's emergency preparedness checklist, 29% complete, split into essential, important and recommended items",
          },
          {
            src: emergencyDialog,
            alt: "A weather alert opened in PREP, listing the affected area, instructions, timing and impacts",
          },
        ]}
      />

      <h2>Features</h2>

      <h3>Emergency Resources Directory</h3>
      <p>
        From the resource menu, users can access a list of hospitals and
        emergency shelters ordered by distance. On the map itself, users can tap
        overlaid hospital and shelter icons, and in the sidebar, by clicking
        directions, users can obtain turn-by-turn directions from their current
        location. These directions also support walking and biking. This allows
        users who are evacuating or seeking care after an emergency to know
        exactly how to reach their destination. Users can utilize this feature
        to plan ahead in the event of an emergency.
      </p>
      <ul>
        <li>
          For hospitals, the application uses{" "}
          <strong>Google Maps Places API</strong> to pull in information
          including name, address, and rating.
        </li>
        <li>
          For shelters, we integrate publicly available shelter data from the
          official <strong>City of Portland database</strong>. In the future,
          this can be expanded to other cities as most large cities have similar
          databases available.
        </li>
        <li>
          Directions are powered by <strong>Google Routes API</strong> with
          support for driving, walking, and biking so users can get help no
          matter what situation they are in.
        </li>
      </ul>

      <h3>Real-Time National Weather Service Alerts</h3>
      <p>
        Colored polygons on the map represent National Weather Service alerts
        from the official <strong>NWS API</strong>. The polygons take the shape
        of the affected areas. By clicking on them, users can see essential
        information clearly, including the type of advisory, when it was issued,
        when it expires, a summary, and instructions for how to respond. When a
        disaster is imminent (such as a tsunami risk, earthquake aftershock, or
        other hazards), users will be able to see it immediately on the map.
      </p>

      <h3>Wildfire Alerts</h3>
      <p>
        PREP pulls in alerts from the{" "}
        <strong>National Interagency Fire Center</strong> through WFIGS.
        Wildfires are displayed on the map with fire icons. By clicking on them,
        users can view essential information in the sidebar including the burn
        area and containment progress.
      </p>

      <h3>Preparedness Checklist</h3>
      <p>
        Survival after a major event depends on preparation. PREP includes a
        comprehensive checklist compiled from various sources. Users can mark
        off items, review what they still need, and print the checklist as well.
        The checklist can be put into full-screen mode for focused planning.
      </p>

      <h3>Offline Access</h3>
      <p>
        Every feature in PREP is printable. Users can print directions, shelter
        information, hospital details, the entire resource directory, and the
        preparedness checklist. This ensures that users have printed information
        sheets accessible during an emergency when digital devices may not be
        available.
      </p>

      <h2>Technical Details</h2>
      <p>
        This web application was developed using Next.js, the same framework
        that enterprise-grade applications such as Nike, OpenAI, and Netflix
        rely on.
      </p>
      <p>
        We have implemented an <strong>intelligent caching system</strong> that
        stores data on the user&apos;s device so the website remains operational
        even with network disruptions. This ensures that the application works
        smoothly and is ready for real-world scenarios.
      </p>
      <p>
        In any disaster scenario, infrastructure may be damaged and cell
        networks may go down. Having device-agnostic, offline, printable, and
        location-aware preparedness tools means users are not caught unprepared.
      </p>

      <h2>Community Impact</h2>
      <p>
        Anyone living or working in a region at risk of natural disaster,
        especially in the Pacific Northwest with the threat of a potential
        Cascadia earthquake, needs an easy, reliable way to access emergency
        preparedness information. PREP provides clear, actionable information
        when it matters most.
      </p>
      <p>
        With PREP, we hope to empower users in the Portland area to stay
        prepared—not just in the moment of crisis, but ahead of it.
      </p>

      <h2>Data Sources & APIs</h2>
      <ul>
        <li>Google Cloud Places API: Hospital information</li>
        <li>Google Routes API: Turn-by-turn directions</li>
        <li>City of Portland Open Data: Emergency shelter locations</li>
        <li>National Weather Service API: Real-time weather alerts</li>
        <li>
          National Interagency Fire Center (WFIGS): Wildfire tracking and alerts
        </li>
      </ul>

      <h2>Video Overview</h2>

      <VideoEmbed
        id="TyQanUBuZEQ"
        title="PREP - Congressional App Challenge Submission"
        poster="https://i.ytimg.com/vi/TyQanUBuZEQ/maxresdefault.jpg"
        className="my-8"
      />

      <p className="text-cyan-11">
        Developed by Brian Wei and Siddharth Modha for the 2025 Congressional
        App Challenge.{" "}
        <Link href="https://bonamici.house.gov/media/press-releases/bonamici-announces-winner-oregons-first-congressional-districts-2025">
          Recognized by Congresswoman Suzanne Bonamici.
        </Link>
      </p>
    </>
  ),
};
