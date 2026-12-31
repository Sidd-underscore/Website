import { Link } from "@/components/ui/link";
import { PhotoGallery } from "@/components/ui/photo-gallery";
import { Caption } from "@/components/ui/prose";
import { TECHNOLOGIES } from "@/data/technologies";
import about from "@/public/images/projects/resolved/about.png";
import allProducts from "@/public/images/projects/resolved/all-products.png";
import becomeACreator from "@/public/images/projects/resolved/become-a-creator.png";
import beforeAfter from "@/public/images/projects/resolved/before-after.png";
import cart from "@/public/images/projects/resolved/cart.png";
import creatorProfile from "@/public/images/projects/resolved/creator-profile.png";
import creators from "@/public/images/projects/resolved/creators.png";
import featured from "@/public/images/projects/resolved/featured.png";
import hero from "@/public/images/projects/resolved/hero.png";
import mobileAllProducts from "@/public/images/projects/resolved/mobile-all-products.png";
import mobileCreatorProfile from "@/public/images/projects/resolved/mobile-creator-profile.png";
import mobileFeatured from "@/public/images/projects/resolved/mobile-featured.png";
import mobileHero from "@/public/images/projects/resolved/mobile-hero.png";
import mobileMenu from "@/public/images/projects/resolved/mobile-menu.png";
import mobileProduct from "@/public/images/projects/resolved/mobile-product.png";
import productDetail from "@/public/images/projects/resolved/product-detail.png";
import reviews from "@/public/images/projects/resolved/reviews.png";
import workflow from "@/public/images/projects/resolved/workflow.png";

export const resolved = {
  id: "resolved",
  name: "RESOLVED Marketplace",
  description:
    "A curated, multi-creator marketplace for DaVinci Resolve tools. I designed and developed the platform with Next.js and GraphQL, bringing presets, PowerGrades, plugins and more from independent creators together in one place for a community of 700k+ editors.",
  types: ["web app", "e-commerce", "design", "coding"],
  technologies: [TECHNOLOGIES.nextJs, TECHNOLOGIES.tailwindCss],
  url: "https://resolvedtools.com",
  featuredImage: hero,
  featuredImageAlt:
    "RESOLVED's home page, titled “The Marketplace for DaVinci Resolve Tools”, with a search bar and category buttons",
  story: (
    <>
      <h2>Highlights</h2>
      <PhotoGallery
        photos={[
          {
            src: hero,
            alt: "RESOLVED's home page, titled “The Marketplace for DaVinci Resolve Tools”, with a search bar and category buttons",
          },
          {
            src: featured,
            alt: "The featured products and the footer of RESOLVED's home page",
          },
          {
            src: allProducts,
            alt: "The All Products page, with category filters above a grid of products with their ratings and prices",
          },
          {
            src: productDetail,
            alt: "The product page for the NeoEditFX Animated Text Pack, with a demo video, its price and an Add To Cart button",
          },
          {
            src: workflow,
            alt: "A section titled “From Start To Finish. Faster.” that compares raw footage, the RESOLVED step and the finished edit",
          },
          {
            src: beforeAfter,
            alt: "A before and after slider on a color graded portrait, above waveform previews of a sound effects pack",
          },
          {
            src: reviews,
            alt: "Three customer reviews below a 4.9 out of 5 average rating",
          },
          {
            src: cart,
            alt: "The cart drawer open over a product page, with one $179 bundle and a checkout button",
          },
          {
            src: creators,
            alt: "The Creators page, a grid of creators with the number of products each one sells",
          },
          {
            src: creatorProfile,
            alt: "NeoEditFX's creator profile, with a short description and its products",
          },
          {
            src: about,
            alt: "The About page, with community numbers and an invitation to share your tools",
          },
          {
            src: becomeACreator,
            alt: "The Become a Creator application form, next to the benefits for sellers",
          },
          {
            src: mobileHero,
            alt: "RESOLVED's home page on a phone, with the title, search bar and category buttons",
          },
          {
            src: mobileMenu,
            alt: "The full-screen menu on a phone, with a search bar and four links",
          },
          {
            src: mobileFeatured,
            alt: "The featured products on a phone, in two columns",
          },
          {
            src: mobileAllProducts,
            alt: "The All Products page on a phone, with filter buttons above two columns of products",
          },
          {
            src: mobileProduct,
            alt: "The product page for the RESOLVED Complete Bundle on a phone, with a video player and an Add To Cart button",
          },
          {
            src: mobileCreatorProfile,
            alt: "NeoEditFX's creator profile on a phone, with its products in two columns",
          },
        ]}
      />
      <Caption>
        <Link href="https://resolvedtools.com">resolvedtools.com</Link>
      </Caption>

      <p>
        RESOLVED started as a single editing toolkit for DaVinci Resolve,
        trusted by thousands of professional editors. As the brand grew, we
        pivoted from selling only our own products to building a curated
        marketplace, where independent colorists, editors, and developers can
        sell their presets, PowerGrades, plugins, titles, and more under one
        roof. I designed and engineered the platform from the ground up to
        support that shift, from discovery and checkout to creator onboarding.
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
          grades, waveform previews for sound effects, and step-by-step workflow
          demos.
        </li>
        <li>
          Mobile-first layouts throughout, from the slide-out menu and swipeable
          product rows to the cart drawer.
        </li>
        <li>
          Shopify&apos;s GraphQL integration for real-time product management
          across many creators, along with secure checkout.
        </li>
        <li>
          A creator application flow so the RESOLVED team can review, onboard,
          and showcase new creators and their tools.
        </li>
        <li>
          Designed a unique, professional identity and visual experience that
          keeps a growing, varied catalog feeling cohesive.
        </li>
      </ul>
      <p>
        Turning a single-brand store into a marketplace was a much larger
        technical and design challenge than I could have anticipated, but was
        ultimately very rewarding for me and the RESOLVED team. RESOLVED now
        brings together dozens of creators for a community of 700k+ editors,
        with 2,500+ customers and a 4.9/5 average rating across its products,
        and I am incredibly proud of the work we have done.
      </p>
    </>
  ),
};
