import Image from "next/image";
import { LoopVideo } from "@/components/ui/loop-video";
import { ChicagoPlayer } from "@/components/film/chicago-player";
import { CHICAGO, HOLE_IN_THE_SOCK_URL } from "@/data/films";
import { technologyInformation } from "@/data/technologies";

import purai_homepage_light from "@/public/images/projects/purai/purai-homepage-light.png";
import purai_homepage_dark from "@/public/images/projects/purai/purai-homepage-dark.png";
import purai_chat_completions_light from "@/public/images/projects/purai/purai-chat-completions-light.png";
import purai_chat_completions_dark from "@/public/images/projects/purai/purai-chat-completions-dark.png";
import purai_python_initializing_light from "@/public/images/projects/purai/purai-python-initializing-light.png";
import purai_python_initializing_dark from "@/public/images/projects/purai/purai-python-initializing-dark.png";
import purai_features_light from "@/public/images/projects/purai/purai-features-light.png";
import purai_features_dark from "@/public/images/projects/purai/purai-features-dark.png";
import purai_audio_footer_light from "@/public/images/projects/purai/purai-audio-footer-light.png";
import purai_audio_footer_dark from "@/public/images/projects/purai/purai-audio-footer-dark.png";
import purai_flexible_usage_light from "@/public/images/projects/purai/purai-flexible-usage-light.png";
import purai_flexible_usage_dark from "@/public/images/projects/purai/purai-flexible-usage-dark.png";
import purai_error_reference_light from "@/public/images/projects/purai/purai-error-reference-light.png";
import purai_error_reference_dark from "@/public/images/projects/purai/purai-error-reference-dark.png";
import purai_model_list_light from "@/public/images/projects/purai/purai-model-list-light.png";
import purai_model_list_dark from "@/public/images/projects/purai/purai-model-list-dark.png";

import lhscsa_splash from "@/public/images/projects/lhscsa/lhscsa-splash-light.png";
import lhscsa_bento from "@/public/images/projects/lhscsa/lhscsa-bento-light.png";
import lhscsa_about from "@/public/images/projects/lhscsa/lhscsa-about-light.png";

import cobalt_ext from "@/public/images/projects/cobalt-ext/cobalt-ext-splash.png";

import lightshows_teaser from "@/public/images/projects/lightshows/snapshots/2-pulpo-rainbow.jpg";

import amelie_confetti from "@/public/images/projects/2025-amelie-projections/amelie-confetti.jpg";
import amelie_dufayel from "@/public/images/projects/2025-amelie-projections/a-dufayel.jpg";
import amelie_apartment from "@/public/images/projects/2025-amelie-projections/apartment.jpg";
import amelie_booth_went_bright from "@/public/images/projects/2025-amelie-projections/booth-went-bright.png";
import amelie_elton_john from "@/public/images/projects/2025-amelie-projections/elton-john.png";
import amelie_final_photo from "@/public/images/projects/2025-amelie-projections/final-photo.png";
import amelie_final_works from "@/public/images/projects/2025-amelie-projections/final-works.jpg";
import amelie_fish_dead from "@/public/images/projects/2025-amelie-projections/fish-dead.jpg";
import amelie_flyers from "@/public/images/projects/2025-amelie-projections/flyers.jpg";
import amelie_flyers_2 from "@/public/images/projects/2025-amelie-projections/flyers-2.png";
import amelie_girl_with_the_glass from "@/public/images/projects/2025-amelie-projections/girl-with-the-glass.png";
import amelie_halfway from "@/public/images/projects/2025-amelie-projections/halfway.png";
import amelie_hipolito from "@/public/images/projects/2025-amelie-projections/hipolito.png";
import amelie_map_gnome from "@/public/images/projects/2025-amelie-projections/map-gnome.jpg";
import amelie_memorial_vid from "@/public/images/projects/2025-amelie-projections/memorial-vid.jpg";
import amelie_metro_station from "@/public/images/projects/2025-amelie-projections/metro-station.png";
import amelie_notre_dame from "@/public/images/projects/2025-amelie-projections/notre-dame.png";
import amelie_two_windmills from "@/public/images/projects/2025-amelie-projections/two-windmills.png";

import resolved_hero from "@/public/images/projects/resolved/hero.png";
import resolved_featured from "@/public/images/projects/resolved/featured.png";
import resolved_all_products from "@/public/images/projects/resolved/all-products.png";
import resolved_product_detail from "@/public/images/projects/resolved/product-detail.png";
import resolved_workflow from "@/public/images/projects/resolved/workflow.png";
import resolved_before_after from "@/public/images/projects/resolved/before-after.png";
import resolved_reviews from "@/public/images/projects/resolved/reviews.png";
import resolved_cart from "@/public/images/projects/resolved/cart.png";
import resolved_creators from "@/public/images/projects/resolved/creators.png";
import resolved_creator_profile from "@/public/images/projects/resolved/creator-profile.png";
import resolved_about from "@/public/images/projects/resolved/about.png";
import resolved_become_a_creator from "@/public/images/projects/resolved/become-a-creator.png";
import resolved_mobile_hero from "@/public/images/projects/resolved/mobile-hero.png";
import resolved_mobile_menu from "@/public/images/projects/resolved/mobile-menu.png";
import resolved_mobile_featured from "@/public/images/projects/resolved/mobile-featured.png";
import resolved_mobile_all_products from "@/public/images/projects/resolved/mobile-all-products.png";
import resolved_mobile_product from "@/public/images/projects/resolved/mobile-product.png";
import resolved_mobile_creator_profile from "@/public/images/projects/resolved/mobile-creator-profile.png";

import prep_map from "@/public/images/projects/prep/prep-map.png";
import prep_checklist from "@/public/images/projects/prep/prep-checklist-light.png";
import prep_emergency_dialog from "@/public/images/projects/prep/prep-emergency-dialog-light.png";
import prep_full_map from "@/public/images/projects/prep/prep-full-map-light.png";
import prep_main_page from "@/public/images/projects/prep/prep-main-page-light.png";

import { PhotoGallery } from "@/components/ui/photo-gallery";
import { ProductImage } from "@/components/ui/product-image";
import { Link } from "@/components/ui/link";


export const projects = [
  {
    name: "Preparedness & Response for Emergency Planning (PREP)",
    id: "prep",
    description:
      "Congressional App Challenge Honorable Mention, PREP helps communities prepare for emergencies by providing real-time weather and wildfire alerts, hospital and shelter locators with turn-by-turn directions, and more.",
    technologies: [
      technologyInformation.nextjs,
      technologyInformation.tailwindcss,
    ],
    url: "https://prep.sidd.studio",
    type: ["web app", "design", "coding"],
    featuredImage: prep_map,
    longDescription: (
      <>
        <div className="prose prose-neutral prose-blockquote:before:content-[''] prose-blockquote:after:content-[''] prose-code:before:content-[''] prose-code:after:content-['']">
          <p className="bg-blue text-paper px-[1ch]">
            <strong>HONORABLE MENTION</strong> in the 2025 Congressional App
            Challenge, Oregon&apos;s First Congressional District.{" "}
            <Link
              className="text-paper hover:bg-paper hover:text-ink"
              href="https://bonamici.house.gov/media/press-releases/bonamici-announces-winner-oregons-first-congressional-districts-2025"
            >
              Read the announcement
            </Link>
          </p>

          <p>
            With the looming risk of a major Cascadia earthquake in the Pacific
            Northwest, my colleague Brian Wei and I created PREP to empower
            anyone, anytime, on any device with access to emergency warnings,
            nearby shelters and hospitals, and other preparedness information at
            the moment they might need it most Because it&apos;s a web
            application, there is no need to download anything. Users simply
            open it in a browser from a phone, tablet, or laptop and are ready
            to go. This means accessibility from anywhere.
          </p>

          <h2>Screenshots (click to enlarge)</h2>
          <PhotoGallery
            photos={[
              <ProductImage
                size="large"
                key="prep_main_page"
                src={prep_main_page}
              />,
              <ProductImage
                size="large"
                key="prep_full_map"
                src={prep_full_map}
              />,
              <ProductImage
                size="large"
                key="prep_checklist"
                src={prep_checklist}
              />,
              <ProductImage
                size="large"
                key="prep_emergency_dialog"
                src={prep_emergency_dialog}
              />,
            ]}
          />

          <h2>Features</h2>

          <h3>Emergency Resources Directory</h3>
          <p>
            From the resource menu, users can access a list of hospitals and
            emergency shelters ordered by distance. On the map itself, users can
            tap overlaid hospital and shelter icons, and in the sidebar, by
            clicking directions, users can obtain turn-by-turn directions from
            their current location. These directions also support walking and
            biking. This allows users who are evacuating or seeking care after
            an emergency to know exactly how to reach their destination. Users
            can utilize this feature to plan ahead in the event of an emergency.
          </p>
          <ul>
            <li>
              For hospitals, the application uses{" "}
              <strong>Google Maps Places API</strong> to pull in information
              including name, address, and rating.
            </li>
            <li>
              For shelters, we integrate publicly available shelter data from
              the official <strong>City of Portland database</strong>. In the
              future, this can be expanded to other cities as most large cities
              have similar databases available.
            </li>
            <li>
              Directions are powered by <strong>Google Routes API</strong> with
              support for driving, walking, and biking so users can get help no
              matter what situation they are in.
            </li>
          </ul>

          <h3>Real-Time National Weather Service Alerts</h3>
          <p>
            Colored polygons on the map represent National Weather Service
            alerts from the official <strong>NWS API</strong>. The polygons take
            the shape of the affected areas. By clicking on them, users can see
            essential information clearly, including the type of advisory, when
            it was issued, when it expires, a summary, and instructions for how
            to respond. When a disaster is imminent (such as a tsunami risk,
            earthquake aftershock, or other hazards), users will be able to see
            it immediately on the map.
          </p>

          <h3>Wildfire Alerts</h3>
          <p>
            PREP pulls in alerts from the{" "}
            <strong>National Interagency Fire Center</strong> through WFIGs.
            Wildfires are displayed on the map with fire icons. By clicking on
            them, users can view essential information in the sidebar including
            the burn area and containment progress.
          </p>

          <h3>Preparedness Checklist</h3>
          <p>
            Survival after a major event depends on preparation. PREP includes a
            comprehensive checklist compiled from various sources. Users can
            mark off items, review what they still need, and print the checklist
            as well. The checklist can be put into full-screen mode for focused
            planning.
          </p>

          <h3>Offline Access</h3>
          <p>
            Every feature in PREP is printable. Users can print directions,
            shelter information, hospital details, the entire resource
            directory, and the preparedness checklist. This ensures that users
            have printed information sheets accessible during an emergency when
            digital devices may not be available.
          </p>

          <h2>Technical Details</h2>
          <p>
            This web application was developed using Next.js—the same framework
            that enterprise-grade applications rely on every day, such as
            Instagram, Facebook, and Netflix.
          </p>
          <p>
            We have implemented an <strong>intelligent caching system</strong>{" "}
            that stores data on the user&apos;s device so the website remains
            operational even with network disruptions. This ensures that the
            application works smoothly and is ready for real-world scenarios.
          </p>
          <p>
            In any disaster scenario, infrastructure may be damaged and cell
            networks may go down. Having device-agnostic, offline, printable,
            and location-aware preparedness tools means users are not caught
            unprepared.
          </p>

          <h2>Community Impact</h2>
          <p>
            Anyone living or working in a region at risk of natural disaster,
            especially in the Pacific Northwest with the threat of a potential
            Cascadia earthquake, needs an easy, reliable way to access emergency
            preparedness information. PREP provides clear, actionable
            information when it matters most.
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
              National Interagency Fire Center (WFIGs): Wildfire tracking and
              alerts
            </li>
          </ul>

          <h2>Video Overview</h2>

          <div className="border-paper my-8 aspect-video w-full overflow-hidden border-2">
            <iframe
              className="h-full w-full"
              src="https://www.youtube.com/embed/TyQanUBuZEQ"
              title="PREP - Congressional App Challenge Submission"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>

          <p className="text-cyan">
            Developed by Brian Wei and Siddharth Modha for the 2025
            Congressional App Challenge.{" "}
            <Link href="https://bonamici.house.gov/media/press-releases/bonamici-announces-winner-oregons-first-congressional-districts-2025">
              Recognized by Congresswoman Suzanne Bonamici.
            </Link>
          </p>
        </div>
      </>
    ),
  },
  {
    name: "RESOLVED Marketplace",
    id: "resolved",
    description:
      "A curated, multi-creator marketplace for DaVinci Resolve tools. I designed and developed the platform with Next.js and GraphQL, bringing presets, PowerGrades, plugins and more from independent creators together in one place for a community of 700k+ editors.",
    technologies: [
      technologyInformation.nextjs,
      technologyInformation.tailwindcss,
    ],
    url: "https://resolvedtools.com",
    type: ["web app", "e-commerce", "design", "coding"],
    longDescription: (
      <>
        <h2>Highlights</h2>
        <div className="mb-4 w-full space-x-4">
          <PhotoGallery
            photos={[
              <ProductImage
                size="large"
                key="resolved_hero"
                src={resolved_hero}
              />,
              <ProductImage
                size="large"
                key="resolved_featured"
                src={resolved_featured}
              />,
              <ProductImage
                size="large"
                key="resolved_all_products"
                src={resolved_all_products}
              />,
              <ProductImage
                size="large"
                key="resolved_product_detail"
                src={resolved_product_detail}
              />,
              <ProductImage
                size="large"
                key="resolved_workflow"
                src={resolved_workflow}
              />,
              <ProductImage
                size="large"
                key="resolved_before_after"
                src={resolved_before_after}
              />,
              <ProductImage
                size="large"
                key="resolved_reviews"
                src={resolved_reviews}
              />,
              <ProductImage
                size="large"
                key="resolved_cart"
                src={resolved_cart}
              />,
              <ProductImage
                size="large"
                key="resolved_creators"
                src={resolved_creators}
              />,
              <ProductImage
                size="large"
                key="resolved_creator_profile"
                src={resolved_creator_profile}
              />,
              <ProductImage
                size="large"
                key="resolved_about"
                src={resolved_about}
              />,
              <ProductImage
                size="large"
                key="resolved_become_a_creator"
                src={resolved_become_a_creator}
              />,
              <ProductImage
                size="large"
                key="resolved_mobile_hero"
                src={resolved_mobile_hero}
              />,
              <ProductImage
                size="large"
                key="resolved_mobile_menu"
                src={resolved_mobile_menu}
              />,
              <ProductImage
                size="large"
                key="resolved_mobile_featured"
                src={resolved_mobile_featured}
              />,
              <ProductImage
                size="large"
                key="resolved_mobile_all_products"
                src={resolved_mobile_all_products}
              />,
              <ProductImage
                size="large"
                key="resolved_mobile_product"
                src={resolved_mobile_product}
              />,
              <ProductImage
                size="large"
                key="resolved_mobile_creator_profile"
                src={resolved_mobile_creator_profile}
              />,
            ]}
          />
          <p className="caption">
            <Link href="https://resolvedtools.com">resolvedtools.com</Link>
          </p>
        </div>

        <div className="prose prose-neutral prose-blockquote:before:content-[''] prose-blockquote:after:content-[''] prose-code:before:content-[''] prose-code:after:content-['']">
          <p>
            RESOLVED started as a single editing toolkit for DaVinci Resolve,
            trusted by thousands of professional editors. As the brand grew, we
            pivoted from selling only our own products to building a curated
            marketplace, where independent colorists, editors, and developers
            can sell their presets, PowerGrades, plugins, titles, and more under
            one roof. I designed and engineered the platform from the ground up
            to support that shift, from discovery and checkout to creator
            onboarding.
          </p>
          <ul>
            <li>
              Full-stack development using Next.js and TailwindCSS for a
              lightning-fast, responsive UI.
            </li>
            <li>
              Multi-creator catalog with dedicated creator profiles, category
              browsing, search, and per-product pages built around demo videos.
            </li>
            <li>
              Interactive product showcases, like before/after sliders for color
              grades, waveform previews for sound effects, and step-by-step
              workflow demos.
            </li>
            <li>
              Mobile-first layouts throughout, from the slide-out menu and
              swipeable product rows to the cart drawer.
            </li>
            <li>
              Shopify&apos;s GraphQL integration for real-time product
              management across many creators, along with secure checkout.
            </li>
            <li>
              A creator application flow so the RESOLVED team can review,
              onboard, and showcase new creators and their tools.
            </li>
            <li>
              Designed a unique, professional identity and visual experience
              that keeps a growing, varied catalog feeling cohesive.
            </li>
          </ul>
          <p>
            Turning a single-brand store into a marketplace was a much larger
            technical and design challenge than I could have anticipated, but
            was ultimately very rewarding for me and the RESOLVED team. RESOLVED
            now brings together dozens of creators for a community of 700k+
            editors, with 2,500+ customers and a 4.9/5 average rating across its
            products, and I am incredibly proud of the work we have done.
          </p>
        </div>
      </>
    ),
    featuredImage: resolved_hero,
  },
  {
    name: 'Projections for Lincoln High School\'s "Amélie"',
    id: "amelie",
    description:
      'I established the projections department, designed all the media, and installed the equipment for Lincoln High School\'s theatrical production of "Amélie".',
    technologies: [
      technologyInformation.davinciresolve,
      technologyInformation.qlab,
    ],
    type: ["technical theatre", "video"],
    longDescription: (
      <>
        <h2>Highlights</h2>
        <div className="w-full space-x-4">
          <PhotoGallery
            photos={[
              <ProductImage key="amelie_fish_dead" src={amelie_fish_dead} />,
              <ProductImage key="amelie_dufayel" src={amelie_dufayel} />,
              <ProductImage key="amelie_confetti" src={amelie_confetti} />,
              <ProductImage key="amelie_apartment" src={amelie_apartment} />,
              <ProductImage
                key="amelie_booth_went_bright"
                src={amelie_booth_went_bright}
              />,
              <ProductImage key="amelie_elton_john" src={amelie_elton_john} />,
              <ProductImage key="amelie_flyers" src={amelie_flyers} />,
              <ProductImage
                key="amelie_final_photo"
                src={amelie_final_photo}
              />,
              <ProductImage
                key="amelie_final_works"
                src={amelie_final_works}
              />,

              <ProductImage key="amelie_flyers_2" src={amelie_flyers_2} />,
              <ProductImage
                key="amelie_girl_with_the_glass"
                src={amelie_girl_with_the_glass}
              />,

              <ProductImage key="amelie_halfway" src={amelie_halfway} />,
              <ProductImage key="amelie_hipolito" src={amelie_hipolito} />,
              <ProductImage key="amelie_map_gnome" src={amelie_map_gnome} />,
              <ProductImage
                key="amelie_memorial_vid"
                src={amelie_memorial_vid}
              />,
              <ProductImage
                key="amelie_metro_station"
                src={amelie_metro_station}
              />,
              <ProductImage key="amelie_notre_dame" src={amelie_notre_dame} />,
              <ProductImage
                key="amelie_two_windmills"
                src={amelie_two_windmills}
              />,
            ]}
          />
          <p className="caption">
            Some photos by{" "}
            <Link href="https://www.instagram.com/maximillion_photos/">
              the incredible Max Hurwitz
            </Link>
            !
          </p>
        </div>

        <div className="prose prose-neutral prose-blockquote:before:content-[''] prose-blockquote:after:content-[''] prose-code:before:content-[''] prose-code:after:content-['']">
          <p>
            This was probably the most complicated project I&apos;ve ever taken
            charge of.{" "}
          </p>
          <p>
            Because of the nature of the technical theatre program at my high
            school, all of the technical aspects of the shows we put on are
            managed by student leaders. Therefore, when the technical theatre
            director approached me to try and see how viable it would be to run
            projections in this show for the first time in our high school&#39;s
            history, I was so honored and excited to get to work.
          </p>
          <p>
            Over the next month, I went through many, many different hurdles. It
            seemed like everything was working against this project. Anything
            from the placement of the projectors, to the computers crashing, to
            the projectors disconnecting mid show... It was a ton of trial and
            error to try and make this happen. But, at the end of the day, the
            shows happened and I learned the most things I have ever learned in
            a project before. I am eternally grateful to my tech theatre
            director for presenting me with such a valuable hands-on
            opportunity, and oh my god I hate projectors.
          </p>

          <h3>Designing</h3>

          <p>
            Three types of projections were used in this show: animations,
            scenery, and miscellaneous. I used DaVinci Resolve to create all
            three.
          </p>

          <ol>
            <li>
              <p>
                For the animations, I relied on Resolve&apos;s Fusion page to
                hand animate whatever that needed to move. These ranged from
                drawings meant to emulate a child&apos;s style of drawing, to
                boats sailing the sea, to realistic fireworks. For the drawings,
                I hand animated each frame using Fusion&apos;s Paint node in
                order to recreate that hand-drawn feel. These drawings were used
                during the scenes when Amélie is a child, so it was crucial for
                them to be imperfect, just like a child&apos;s drawing, as if it
                was the mind of Amélie being projected. For polygons that had to
                move in repeatable patterns, like the boat sailing the sea, I
                drew out the polygons of the waves and boat. Then, I relied on
                keyframes to do the heavy lifting; they took care of moving the
                boat smoothly and repeatedly. Finally, for &quot;Goodbye
                Amélie&quot;, I really wanted to make the vibe feel like a
                concert, so I spent a couple days making confetti and emulating
                pyrotechnic effects. To make some fireworks, for example, I
                watched many tutorials and made my own custom particle system to
                look like fireworks exploding. This gave me complete creative
                control of the colors, placement, shapes, and sizes of each
                firework (at the expense of my computer exploding).
              </p>
            </li>

            <li>
              <p>
                To create the scenery, I used free stock photos and videos,
                overlaid them together, and created the scenes of the Two
                Windmills Cafe, Amélie&apos;s apartment, and the Metro Station.
                Below is an animation demonstrating how this process works:
              </p>

              <LoopVideo
                src="/images/projects/2025-amelie-projections/scenery-animation-example.mp4"
                poster="/images/projects/2025-amelie-projections/scenery-animation-example-poster.jpg"
                label="An animation of how the scenery was layered together"
                width={854}
                height={480}
                className="border-paper h-auto w-full border-2"
              />
            </li>

            <li>
              <p>
                Finally, all the random projections that needed to be included
                fall into the miscellaneous topic. These were the most fun to
                design, as they were used to play specific roles. This means
                that their purpose was clear, but the way in which they were
                designed was up to me! My favorite example of this is during
                &quot;Thin Air&quot;, when I created a 3D scene to try and make
                a parallax effect of the flyers flying towards the camera. I
                used a bunch of MediaIn nodes connected to ImagePlanes in the
                Fusion page, connected those to a 3D Merge node, and finally
                keyframed the camera to slowly move through them and I think the
                effect really paid off!
              </p>

              <Image
                src="/images/projects/2025-amelie-projections/thin-air-flyers-fusion.png"
                alt="Screenshot of the Fusion page in DaVinci Resolve"
                width={2559}
                height={1391}
                className="border-paper h-auto w-full border-2"
              />

              <p className="caption">
                Please excuse the messy nodes, I did this literally opening
                night!
              </p>

              <LoopVideo
                src="/images/projects/2025-amelie-projections/thin-air-flyers-live.mp4"
                poster="/images/projects/2025-amelie-projections/thin-air-flyers-live-poster.jpg"
                label="The finished flyers animation when projected"
                width={854}
                height={480}
                className="border-paper h-auto w-full border-2"
              />

              <p className="caption">
                Thank you to Richard Mills for taking this video!
              </p>
            </li>
          </ol>

          <h3>Installing</h3>

          <p>
            After all the media was designed, I had to install the projectors
            and computers. This was a huge challenge, as I had to figure out how
            to mount the projectors, where to place them, and how to connect
            them to the computers. Thankfully, my friend{" "}
            <Link href="https://brook3.works">Brooke</Link> was able to help me
            a ton with this step. She took care of the patching and networking
            of the projectors for me!
          </p>

          <p>
            I ended up using two projectors: a giant 18 000 lumen watercooled
            laser projector to hit the entire set, and a smaller 8 000 lumen
            projector focused purely on backwards projection for the center
            window. The smaller projector was easy enough to set up, but we
            spent many, many days trying to mount the bigger projector in
            various configurations (on the balcony rail? not enough room! in the
            spot booth? not enough range! on stage? too many shadows! in the
            walkway? fire hazard!), but eventually we simply placed it in the
            balcony seating itself. Unfortunately, this meant that we had to
            move the projector when another group needed to use the balcony, but
            it was the only way to get it to work nicely.
          </p>

          <p>
            Once all the projectors were mounted, I felt like I was finally able
            to start...
          </p>

          <h3>Projecting!</h3>

          <p>
            After everything was designed and ready, I used QLab&apos;s mapping
            system to block out (map out) every important part of the stage I
            would potentially project on. This included the scrim, floating
            rectangles, back window, smaller windows, trim, and whole set. Below
            is a reenactment of how the maps, called &quot;surfaces&quot; by
            QLab, looked:
          </p>
          <Image
            src="/images/projects/2025-amelie-projections/qlab-maps.png"
            alt="QLab Maps"
            width={1948}
            height={1154}
            className="border-paper h-auto w-full border-2"
          />

          <p>
            Using these surfaces, I could easily assign the location of each of
            my video cues. None of these surfaces needed to be used at all, but
            having them easily available made the mapping process faster and
            more consistent. Additionally, this ended up being my saving grace
            the day of our opening night when we had to buy a new Mac Mini in
            order to reduce some rendering issues we were experiencing (since we
            were previously using an older M1 Mac Mini, the upgrade to an M4 Mac
            Mini was necessary!!). Even though QLab had reworked the entire
            video system in the newer version of QLab I had to use, I was able
            to quickly rework the maps and reassign each cue to the updated
            surface. This saved me loads of time, as I didn&apos;t have to
            manually remap each cue&apos;s location indivdually.
          </p>

          <p>
            Overall, this was an incredible experience that I am, again, so
            grateful to have been a part of. I learned so much about projectors,
            video editing, animation, collaboration, QLab, and the horrors of
            giant projectors. I am so thankful to my tech theatre director for
            giving me this opportunity, and the entire cast & amazing crew for
            doing this show with me!!!
          </p>
        </div>
      </>
    ),
    featuredImage: amelie_confetti,
  },
  {
    name: "Lincoln HS Computer Science Association",
    id: "lhscsa",
    description:
      "I designed and coded the website of Lincoln High School's Computer Science Association.",
    technologies: [
      technologyInformation.nextjs,
      technologyInformation.tailwindcss,
    ],
    type: ["design", "coding", "web app"],
    url: "https://lhscsa.sidd.studio",
    longDescription: (
      <>
        <p>
          I designed and coded the website of Lincoln High School&apos;s
          Computer Science Association. This was a fun exercise to try and blend
          brutalist design with a modern website, and I think it turned out
          pretty well.
        </p>

        <p className="mt-2">
          The website includes an interactive features section, or
          &quot;bento&quot; section, an email collection system (that runs using
          Discord webhooks), an about page, and more (including a secret page!).
        </p>

        <h2 className="mt-12">Screenshots</h2>
        <div className="w-full space-x-4">
          <PhotoGallery
            photos={[
              <ProductImage key="lhscsa_splash_dark" src={lhscsa_splash} />,
              <ProductImage key="lhscsa_bento_dark" src={lhscsa_bento} />,
              <ProductImage key="lhscsa_about_dark" src={lhscsa_about} />,
            ]}
          />
        </div>
      </>
    ),
    featuredImage: lhscsa_splash,
  },
  {
    name: "PurAI's Website",
    id: "pur-ai",
    description:
      "I designed a documentation-first website for PurAI with a polished visual system, strong hierarchy, and a more distinctive brand presence.",
    technologies: [
      technologyInformation.tailwindcss,
      technologyInformation.nextjs,
    ],
    type: ["design", "coding", "web app"],
    url: "https://purai.sidd.studio",
    longDescription: (
      <div className="prose prose-neutral prose-blockquote:before:content-[''] prose-blockquote:after:content-[''] prose-code:before:content-[''] prose-code:after:content-['']">
        <blockquote>
          This project has been shutdown. The website is still up and running,
          but the service advertised no longer exists.
        </blockquote>

        <p>
          PurAI was designed as a documentation-first product experience: clear
          navigation, predictable content hierarchy, and a layout that made
          technical information feel approachable without losing precision. I
          wanted it to feel calm and refined, with subtle cues inspired by
          Apple&apos;s attention to spacing, typography, and restraint, while
          still keeping a strong visual identity of its own.
        </p>

        <p>
          The system leans on soft depth, rounded surfaces, and careful contrast
          so the interface stays readable in both light and dark modes. I also
          paid close attention to the smaller details that make a docs site feel
          credible: consistent code presentation, clear sectioning, and a simple
          presentation style to present information clearly.
        </p>

        <h2>Screenshots</h2>
        <div className="w-full space-x-4">
          <PhotoGallery
            photos={[
              <ProductImage
                size="large"
                key="purai_homepage_light"
                src={purai_homepage_light}
              />,
              <ProductImage
                size="large"
                key="purai_homepage_dark"
                src={purai_homepage_dark}
              />,
              <ProductImage
                size="large"
                key="purai_chat_completions_light"
                src={purai_chat_completions_light}
              />,
              <ProductImage
                size="large"
                key="purai_chat_completions_dark"
                src={purai_chat_completions_dark}
              />,
              <ProductImage
                size="large"
                key="purai_python_initializing_light"
                src={purai_python_initializing_light}
              />,
              <ProductImage
                size="large"
                key="purai_python_initializing_dark"
                src={purai_python_initializing_dark}
              />,
              <ProductImage
                size="large"
                key="purai_features_light"
                src={purai_features_light}
              />,
              <ProductImage
                size="large"
                key="purai_features_dark"
                src={purai_features_dark}
              />,
              <ProductImage
                size="large"
                key="purai_audio_footer_light"
                src={purai_audio_footer_light}
              />,
              <ProductImage
                size="large"
                key="purai_audio_footer_dark"
                src={purai_audio_footer_dark}
              />,
              <ProductImage
                size="large"
                key="purai_flexible_usage_light"
                src={purai_flexible_usage_light}
              />,
              <ProductImage
                size="large"
                key="purai_flexible_usage_dark"
                src={purai_flexible_usage_dark}
              />,
              <ProductImage
                size="large"
                key="purai_error_reference_light"
                src={purai_error_reference_light}
              />,
              <ProductImage
                size="large"
                key="purai_error_reference_dark"
                src={purai_error_reference_dark}
              />,
              <ProductImage
                size="large"
                key="purai_model_list_light"
                src={purai_model_list_light}
              />,
              <ProductImage
                size="large"
                key="purai_model_list_dark"
                src={purai_model_list_dark}
              />,
            ]}
          />
        </div>
      </div>
    ),
    featuredImage: purai_homepage_light,
  },
  {
    name: "cobalt-ext",
    id: "cobalt-ext",
    description:
      " a browser extension that allows you to conveniently download Instagram reels, YouTube videos/shorts, and videos on Twitter, with a thoughtful design. Powered, but not affiliated with, cobalt.tools ",
    technologies: [technologyInformation.js, technologyInformation.html],
    type: ["browser extension", "coding"],
    url: "https://github.com/Sidd-underscore/cobalt-ext",
    longDescription: (
      <div className="prose prose-neutral prose-blockquote:before:content-[''] prose-blockquote:after:content-[''] prose-code:before:content-[''] prose-code:after:content-['']">
        <blockquote>
          the most convenient way to save what you love, right where you need it
        </blockquote>
        <p>
          <code>cobalt-ext</code> a browser extension that allows you to
          conveniently download Instagram reels, YouTube videos/shorts, and
          videos on Twitter. it uses the design system of each{" "}
          <a href="#supported-services">service it supports</a> to create
          beautiful and functional interfaces that fit right in
        </p>
        <blockquote>
          WARNING
          <br />
          although <code>cobalt-ext</code> redirects you to{" "}
          <a href="https://cobalt.tools">cobalt.tools</a> in order to download
          your content, it is not affiliated with cobalt.tools
        </blockquote>
        <h2 id="usage">usage</h2>
        <blockquote>
          NOTE
          <br />
          <code>cobalt-ext</code> will not be available on the Chrome Web Store
          or Firefox Add-ons store. therefore, you must install it manually.
        </blockquote>
        <ol>
          <li>
            download the latest release from{" "}
            <a href="https://github.com/Sidd-underscore/cobalt-ext/releases/latest">
              the releases tab
            </a>
          </li>
          <li>unzip the folder and place it somewhere you will remember</li>
          <li>
            <p>
              this varies depending on your browser: on Firefox (or forks of it,
              such as Zen):
            </p>
            <ul>
              <li>
                go to &quot;<a href="about:debugging">about:debugging</a>&quot;,
                click on &quot;This Firefox&quot;, and click on &quot;Load
                Temporary Add-on&quot;
              </li>
              <li>
                <p>
                  in the window that opens, navigate to the folder you unzipped
                  and open &quot;manifest.json&quot;
                </p>
              </li>
            </ul>
            <p>
              on Chromium-based browsers (such as Google Chrome, Brave, Opera,
              Arc):
            </p>
            <ul>
              <li>
                go to &quot;
                <a href="chrome://extensions">chrome://extensions</a>&quot;,
                enable developer mode, and click on &quot;Load unpacked&quot;
              </li>
              <li>in the window that opens, select the folder you unzipped</li>
            </ul>
          </li>
          <li>
            that&#39;s it! find an instagram reel, a twitter video, or a youtube
            video, and click on the download button :)
          </li>
        </ol>
        <h2 id="supported-services">supported services</h2>
        <ul>
          <li>
            <input type="checkbox" readOnly checked /> Instagram Reels
          </li>
          <li>
            <input type="checkbox" readOnly checked /> Twitter Videos
          </li>
          <li>
            <input type="checkbox" readOnly checked /> YouTube Shorts
          </li>
          <li>
            <input type="checkbox" readOnly checked /> YouTube Videos
          </li>
          <li>
            <input type="checkbox" readOnly /> SoundCloud
          </li>
          <li>
            <input type="checkbox" readOnly /> TikTok
          </li>
          <li>
            <input type="checkbox" readOnly /> Facebook Videos
          </li>
        </ul>
        <h2 id="screenshots">screenshots</h2>
        <PhotoGallery
          photos={[
            <ProductImage
              key="cobalt-ext_intro"
              src="https://github.com/Sidd-underscore/cobalt-ext/blob/main/screenshots/intro.png?raw=true"
              alt="cobalt-ext integrates directly with services you already use to make your experience with cobalt.tools even more seamless"
              staticImage={true}
            />,
            <ProductImage
              key="cobalt-ext_instagram"
              src="https://github.com/Sidd-underscore/cobalt-ext/blob/main/screenshots/yt-videos.png?raw=true"
              alt="supports downloading youtube videos"
              staticImage={true}
            />,
            <ProductImage
              key="cobalt-ext_yt-shorts"
              src="https://github.com/Sidd-underscore/cobalt-ext/blob/main/screenshots/yt-shorts.png?raw=true"
              alt="supports downloading youtube shorts"
              staticImage={true}
            />,
            <ProductImage
              key="cobalt-ext_instagram-reels"
              src="https://github.com/Sidd-underscore/cobalt-ext/blob/main/screenshots/instagram-reels.png?raw=true"
              alt="supports downloading instagram reels"
              staticImage={true}
            />,
            <ProductImage
              key="cobalt-ext_twitter"
              src="https://github.com/Sidd-underscore/cobalt-ext/blob/main/screenshots/twitter-videos.png?raw=true"
              alt="supports downloading twitter videos"
              staticImage={true}
            />,
          ]}
        />
        <h2 id="contributing">contributing</h2>
        <p>
          <code>cobalt-ext</code> is open source, and contributions are welcome!
          if you have any ideas, suggestions, or bugs to report, please{" "}
          <a href="https://github.com/Sidd-underscore/cobalt-ext/issues/new">
            open an issue
          </a>{" "}
          or{" "}
          <a href="https://github.com/Sidd-underscore/cobalt-ext/pulls">
            make a pull request
          </a>
        </p>
        <h2 id="license">license</h2>
        <p>
          <code>cobalt-ext</code> is licensed under the{" "}
          <a href="https://choosealicense.com/licenses/mit/">MIT license</a>
        </p>
      </div>
    ),
    featuredImage: cobalt_ext,
  },
  {
    name: "Chicago the Musical",
    id: "chicago-the-musical",
    description:
      CHICAGO.description,
    technologies: [],
    type: ["video", "film"],
    url: HOLE_IN_THE_SOCK_URL + "/chicago",
    longDescription: (
      <>
        <h2>Watch the film</h2>
        <div className="not-prose pb-6">
          <ChicagoPlayer />
        </div>
        <div className="prose prose-neutral">
          <p>
            The full movie is free to{" "}
            <a href={CHICAGO.download.url}>download from Dropbox</a> (
            {CHICAGO.download.size}).
          </p>
        </div>
      </>
    ),
    featuredImage: { src: CHICAGO.poster, width: 1280, height: 720 },
    featuredImageName: "chicago-poster.jpg",
  },
  {
    name: "Lightshows",
    id: "lightshows",
    description: "Making lights sync to music.",
    technologies: [
      technologyInformation.capture,
      technologyInformation.etceos,
      technologyInformation.davinciresolve,
    ],
    type: ["lighting", "video"],
    url: "",
    projectPath: "/lightshows",
    featuredImage: lightshows_teaser,
  },
];
