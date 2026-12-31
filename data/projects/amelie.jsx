import { Link } from "@/components/ui/link";
import { PhotoGallery } from "@/components/ui/photo-gallery";
import { Caption, Figure } from "@/components/ui/prose";
import { TECHNOLOGIES } from "@/data/technologies";
import dufayel from "@/public/images/projects/2025-amelie-projections/a-dufayel.jpg";
import confetti from "@/public/images/projects/2025-amelie-projections/amelie-confetti.jpg";
import apartment from "@/public/images/projects/2025-amelie-projections/apartment.jpg";
import boothWentBright from "@/public/images/projects/2025-amelie-projections/booth-went-bright.png";
import eltonJohn from "@/public/images/projects/2025-amelie-projections/elton-john.png";
import finalPhoto from "@/public/images/projects/2025-amelie-projections/final-photo.png";
import finalWorks from "@/public/images/projects/2025-amelie-projections/final-works.jpg";
import fishDead from "@/public/images/projects/2025-amelie-projections/fish-dead.jpg";
import moreFlyers from "@/public/images/projects/2025-amelie-projections/flyers-2.png";
import flyers from "@/public/images/projects/2025-amelie-projections/flyers.jpg";
import girlWithTheGlass from "@/public/images/projects/2025-amelie-projections/girl-with-the-glass.png";
import halfway from "@/public/images/projects/2025-amelie-projections/halfway.png";
import hipolito from "@/public/images/projects/2025-amelie-projections/hipolito.png";
import mapGnome from "@/public/images/projects/2025-amelie-projections/map-gnome.jpg";
import memorialVideo from "@/public/images/projects/2025-amelie-projections/memorial-vid.jpg";
import metroStation from "@/public/images/projects/2025-amelie-projections/metro-station.png";
import notreDame from "@/public/images/projects/2025-amelie-projections/notre-dame.png";
import twoWindmills from "@/public/images/projects/2025-amelie-projections/two-windmills.png";

export const amelie = {
  id: "amelie",
  name: 'Projections for Lincoln High School\'s "Amélie"',
  description:
    'I established the projections department, designed all the media, and installed the equipment for Lincoln High School\'s theatrical production of "Amélie".',
  types: ["technical theatre", "video"],
  technologies: [TECHNOLOGIES.daVinciResolve, TECHNOLOGIES.qlab],
  featuredImage: confetti,
  featuredImageAlt:
    "Amélie strides along the balcony past her name, “Amélie Poulain”, projected with falling confetti",
  story: (
    <>
      <h2>Highlights</h2>
      <PhotoGallery
        photos={[
          {
            src: fishDead,
            alt: "An actor in a goldfish hat and orange sequins, in front of a child's drawing of a house projected on the set",
          },
          {
            src: dufayel,
            alt: "A painted portrait projected beside the stage while Amélie looks out from the balcony",
          },
          {
            src: confetti,
            alt: "Amélie strides along the balcony past her name, “Amélie Poulain”, projected with falling confetti",
          },
          {
            src: apartment,
            alt: "Amélie in silhouette before a projection of the Eiffel Tower, with another actor in a spotlight below",
          },
          {
            src: boothWentBright,
            alt: "Photo booth pictures of a couple projected on three screens, above a photo booth at center stage",
          },
          {
            src: eltonJohn,
            alt: "An actor in a silver suit and orange glasses at a grand piano, with the cast in white robes and “Amélie Poulain” projected behind them",
          },
          {
            src: flyers,
            alt: "“Have you seen this woman?” flyers projected across the windows, above an actor holding a stack of papers",
          },
          {
            src: finalPhoto,
            alt: "Two actors lean together inside a photo booth frame, with their photo booth pictures projected on the screens above",
          },
          {
            src: finalWorks,
            alt: "Projected fireworks around Amélie, who stands in a tiara while the cast reaches up to her",
          },
          {
            src: moreFlyers,
            alt: "Flyers fill the screens and windows of a set lit in blue while an actor dances",
          },
          {
            src: girlWithTheGlass,
            alt: "Renoir's painting “Luncheon of the Boating Party” projected over the entire set, with two actors seated in front of it",
          },
          {
            src: halfway,
            alt: "Amélie in a spotlight under a projected diagram of the halfway point between A and B",
          },
          {
            src: hipolito,
            alt: "The café under a projected quote from Hipolito: “If gods were trees, cognac would be the sap”",
          },
          {
            src: mapGnome,
            alt: "An actor dressed as a garden gnome poses next to a flight attendant with a camera, in front of a projected world map",
          },
          {
            src: memorialVideo,
            alt: "A man in a blue suit stands in front of a projected video of a couple, above a woman holding a piece of paper",
          },
          {
            src: metroStation,
            alt: "A train station projected in the windows, above a photo booth and waiting passengers",
          },
          {
            src: notreDame,
            alt: "The cast in front of a projection of the inside of Notre-Dame",
          },
          {
            src: twoWindmills,
            alt: "The Two Windmills café, with its name projected in the windows and customers at checkered tables",
          },
        ]}
      />
      <Caption>
        Some photos by{" "}
        <Link href="https://www.instagram.com/maximillion_photos/">
          the incredible Max Hurwitz
        </Link>
        !
      </Caption>

      <p>
        This was probably the most complicated project I&apos;ve ever taken
        charge of.{" "}
      </p>
      <p>
        Because of the nature of the technical theatre program at my high
        school, all of the technical aspects of the shows we put on are managed
        by student leaders. Therefore, when the technical theatre director
        approached me to try and see how viable it would be to run projections
        in this show for the first time in our high school&#39;s history, I was
        so honored and excited to get to work.
      </p>
      <p>
        Over the next month, I went through many, many different hurdles. It
        seemed like everything was working against this project. Anything from
        the placement of the projectors, to the computers crashing, to the
        projectors disconnecting mid show... It was a ton of trial and error to
        try and make this happen. But, at the end of the day, the shows happened
        and I learned the most things I have ever learned in a project before. I
        am eternally grateful to my tech theatre director for presenting me with
        such a valuable hands-on opportunity, and oh my god I hate projectors.
      </p>

      <h3>Designing</h3>

      <p>
        Three types of projections were used in this show: animations, scenery,
        and miscellaneous. I used DaVinci Resolve to create all three.
      </p>

      <ol>
        <li>
          <p>
            For the animations, I relied on Resolve&apos;s Fusion page to hand
            animate whatever that needed to move. These ranged from drawings
            meant to emulate a child&apos;s style of drawing, to boats sailing
            the sea, to realistic fireworks. For the drawings, I hand animated
            each frame using Fusion&apos;s Paint node in order to recreate that
            hand-drawn feel. These drawings were used during the scenes when
            Amélie is a child, so it was crucial for them to be imperfect, just
            like a child&apos;s drawing, as if it was the mind of Amélie being
            projected. For polygons that had to move in repeatable patterns,
            like the boat sailing the sea, I drew out the polygons of the waves
            and boat. Then, I relied on keyframes to do the heavy lifting; they
            took care of moving the boat smoothly and repeatedly. Finally, for
            &quot;Goodbye Amélie&quot;, I really wanted to make the vibe feel
            like a concert, so I spent a couple days making confetti and
            emulating pyrotechnic effects. To make some fireworks, for example,
            I watched many tutorials and made my own custom particle system to
            look like fireworks exploding. This gave me complete creative
            control of the colors, placement, shapes, and sizes of each firework
            (at the expense of my computer exploding).
          </p>
        </li>

        <li>
          <p>
            To create the scenery, I used free stock photos and videos, overlaid
            them together, and created the scenes of the Two Windmills Cafe,
            Amélie&apos;s apartment, and the Metro Station. Below is an
            animation demonstrating how this process works:
          </p>

          <Figure
            video
            src="/images/projects/2025-amelie-projections/scenery-animation-example.mp4"
            poster="/images/projects/2025-amelie-projections/scenery-animation-example-poster.jpg"
            label="An animation of how the scenery was layered together"
            width={854}
            height={480}
          />
        </li>

        <li>
          <p>
            Finally, all the random projections that needed to be included fall
            into the miscellaneous topic. These were the most fun to design, as
            they were used to play specific roles. This means that their purpose
            was clear, but the way in which they were designed was up to me! My
            favorite example of this is during &quot;Thin Air&quot;, when I
            created a 3D scene to try and make a parallax effect of the flyers
            flying towards the camera. I used a bunch of MediaIn nodes connected
            to ImagePlanes in the Fusion page, connected those to a 3D Merge
            node, and finally keyframed the camera to slowly move through them
            and I think the effect really paid off!
          </p>

          <Figure
            src="/images/projects/2025-amelie-projections/thin-air-flyers-fusion.png"
            alt="Screenshot of the Fusion page in DaVinci Resolve"
            width={2559}
            height={1391}
            caption="Please excuse the messy nodes, I did this literally opening night!"
          />

          <Figure
            video
            src="/images/projects/2025-amelie-projections/thin-air-flyers-live.mp4"
            poster="/images/projects/2025-amelie-projections/thin-air-flyers-live-poster.jpg"
            label="The finished flyers animation when projected"
            width={813}
            height={480}
            caption="Thank you to Richard Mills for taking this video!"
          />
        </li>
      </ol>

      <h3>Installing</h3>

      <p>
        After all the media was designed, I had to install the projectors and
        computers. This was a huge challenge, as I had to figure out how to
        mount the projectors, where to place them, and how to connect them to
        the computers. Thankfully, my friend{" "}
        <Link href="https://brook3.works">Brooke</Link> was able to help me a
        ton with this step. She took care of the patching and networking of the
        projectors for me!
      </p>

      <p>
        I ended up using two projectors: a giant 18 000 lumen watercooled laser
        projector to hit the entire set, and a smaller 8 000 lumen projector
        focused purely on backwards projection for the center window. The
        smaller projector was easy enough to set up, but we spent many, many
        days trying to mount the bigger projector in various configurations (on
        the balcony rail? not enough room! in the spot booth? not enough range!
        on stage? too many shadows! in the walkway? fire hazard!), but
        eventually we simply placed it in the balcony seating itself.
        Unfortunately, this meant that we had to move the projector when another
        group needed to use the balcony, but it was the only way to get it to
        work nicely.
      </p>

      <p>
        Once all the projectors were mounted, I felt like I was finally able to
        start...
      </p>

      <h3>Projecting!</h3>

      <p>
        After everything was designed and ready, I used QLab&apos;s mapping
        system to block out (map out) every important part of the stage I would
        potentially project on. This included the scrim, floating rectangles,
        back window, smaller windows, trim, and whole set. Below is a
        reenactment of how the maps, called &quot;surfaces&quot; by QLab,
        looked:
      </p>
      <Figure
        src="/images/projects/2025-amelie-projections/qlab-maps.png"
        alt="QLab Maps"
        width={1948}
        height={1154}
      />

      <p>
        Using these surfaces, I could easily assign the location of each of my
        video cues. None of these surfaces needed to be used at all, but having
        them easily available made the mapping process faster and more
        consistent. Additionally, this ended up being my saving grace the day of
        our opening night when we had to buy a new Mac Mini in order to reduce
        some rendering issues we were experiencing (since we were previously
        using an older M1 Mac Mini, the upgrade to an M4 Mac Mini was
        necessary!!). Even though QLab had reworked the entire video system in
        the newer version of QLab I had to use, I was able to quickly rework the
        maps and reassign each cue to the updated surface. This saved me loads
        of time, as I didn&apos;t have to manually remap each cue&apos;s
        location indivdually.
      </p>

      <p>
        Overall, this was an incredible experience that I am, again, so grateful
        to have been a part of. I learned so much about projectors, video
        editing, animation, collaboration, QLab, and the horrors of giant
        projectors. I am so thankful to my tech theatre director for giving me
        this opportunity, and the entire cast & amazing crew for doing this show
        with me!!!
      </p>
    </>
  ),
};
