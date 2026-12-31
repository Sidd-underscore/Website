import { CheckMark } from "@/components/ui/check-mark";
import { Link } from "@/components/ui/link";
import { PhotoGallery } from "@/components/ui/photo-gallery";
import { TECHNOLOGIES } from "@/data/technologies";
import splash from "@/public/images/projects/cobalt-ext/cobalt-ext-splash.png";

function Service({ name, supported = false }) {
  return (
    <li>
      <CheckMark checked={supported} className="align-text-bottom" /> {name}
      <span className="sr-only">
        {supported ? " (supported)" : " (not supported)"}
      </span>
    </li>
  );
}

export const cobaltExtension = {
  id: "cobalt-ext",
  name: "cobalt-ext",
  description:
    "a browser extension that allows you to conveniently download Instagram reels, YouTube videos/shorts, and videos on Twitter, with a thoughtful design. Powered by, but not affiliated with, cobalt.tools",
  types: ["browser extension", "coding"],
  technologies: [TECHNOLOGIES.javaScript, TECHNOLOGIES.html],
  url: "https://github.com/Sidd-underscore/cobalt-ext",
  featuredImage: splash,
  featuredImageAlt:
    "cobalt-ext's download buttons inside YouTube and Instagram, titled “Intuitive, non-intrusive, convenient”",
  story: (
    <>
      <blockquote>
        the most convenient way to save what you love, right where you need it
      </blockquote>
      <p>
        <code>cobalt-ext</code> is a browser extension that allows you to
        conveniently download Instagram reels, YouTube videos/shorts, and videos
        on Twitter. it uses the design system of each{" "}
        <Link href="#supported-services">service it supports</Link> to create
        beautiful and functional interfaces that fit right in
      </p>
      <blockquote>
        WARNING
        <br />
        although <code>cobalt-ext</code> redirects you to{" "}
        <Link href="https://cobalt.tools">cobalt.tools</Link> in order to
        download your content, it is not affiliated with cobalt.tools
      </blockquote>
      <h2 id="usage">usage</h2>
      <blockquote>
        NOTE
        <br />
        <code>cobalt-ext</code> will not be available on the Chrome Web Store or
        Firefox Add-ons store. therefore, you must install it manually.
      </blockquote>
      <ol>
        <li>
          download the latest release from{" "}
          <Link href="https://github.com/Sidd-underscore/cobalt-ext/releases/latest">
            the releases tab
          </Link>
        </li>
        <li>unzip the folder and place it somewhere you will remember</li>
        <li>
          <p>
            this varies depending on your browser: on Firefox (or forks of it,
            such as Zen):
          </p>
          <ul>
            <li>
              go to &quot;<code>about:debugging</code>&quot;, click on
              &quot;This Firefox&quot;, and click on &quot;Load Temporary
              Add-on&quot;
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
              <code>chrome://extensions</code>&quot;, enable developer mode, and
              click on &quot;Load unpacked&quot;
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
        <Service name="Instagram Reels" supported />
        <Service name="Twitter Videos" supported />
        <Service name="YouTube Shorts" supported />
        <Service name="YouTube Videos" supported />
        <Service name="SoundCloud" />
        <Service name="TikTok" />
        <Service name="Facebook Videos" />
      </ul>
      <h2 id="screenshots">screenshots</h2>
      <PhotoGallery
        photos={[
          {
            src: "https://github.com/Sidd-underscore/cobalt-ext/blob/main/screenshots/intro.png?raw=true",
            alt: "cobalt-ext integrates directly with services you already use to make your experience with cobalt.tools even more seamless",
            width: 1280,
            height: 800,
          },
          {
            src: "https://github.com/Sidd-underscore/cobalt-ext/blob/main/screenshots/yt-videos.png?raw=true",
            alt: "supports downloading youtube videos",
            width: 1280,
            height: 800,
          },
          {
            src: "https://github.com/Sidd-underscore/cobalt-ext/blob/main/screenshots/yt-shorts.png?raw=true",
            alt: "supports downloading youtube shorts",
            width: 1280,
            height: 800,
          },
          {
            src: "https://github.com/Sidd-underscore/cobalt-ext/blob/main/screenshots/instagram-reels.png?raw=true",
            alt: "supports downloading instagram reels",
            width: 1280,
            height: 800,
          },
          {
            src: "https://github.com/Sidd-underscore/cobalt-ext/blob/main/screenshots/twitter-videos.png?raw=true",
            alt: "supports downloading twitter videos",
            width: 1280,
            height: 800,
          },
        ]}
      />
      <h2 id="contributing">contributing</h2>
      <p>
        <code>cobalt-ext</code> is open source, and contributions are welcome!
        if you have any ideas, suggestions, or bugs to report, please{" "}
        <Link href="https://github.com/Sidd-underscore/cobalt-ext/issues/new">
          open an issue
        </Link>{" "}
        or{" "}
        <Link href="https://github.com/Sidd-underscore/cobalt-ext/pulls">
          make a pull request
        </Link>
      </p>
      <h2 id="license">license</h2>
      <p>
        <code>cobalt-ext</code> is licensed under the{" "}
        <Link href="https://choosealicense.com/licenses/mit/">MIT license</Link>
      </p>
    </>
  ),
};
