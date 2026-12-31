import { Collapsible } from "radix-ui";
import { ButtonOrLink } from "@/components/ui/button-or-link";
import { ROOM_FOR_HAND } from "@/components/ui/link";
import { PixelIcon } from "@/components/ui/pixel-icon";
import { cn } from "@/lib/utils";

export function RowLink({ href, children }) {
  const external = href.startsWith("http");
  return (
    <ButtonOrLink
      href={href}
      newTab={external}
      className={cn(
        ROOM_FOR_HAND,
        "pixel text-accent hover:text-paper uppercase hover:underline",
      )}
    >
      {children}
      <PixelIcon name={external ? "external" : "arrow"} className="ml-1.5" />
    </ButtonOrLink>
  );
}

export function CollapsibleRow({
  date,
  title,
  subtitle,
  heading: Heading,
  aside,
  children,
}) {
  return (
    <Collapsible.Root asChild>
      <li className="group border-line border-b last:border-b-0">
        <div className="relative grid grid-cols-[minmax(0,1fr)_1.5rem] items-center gap-x-6 gap-y-1 py-5 lg:grid-cols-[9rem_minmax(0,1fr)_auto_1.5rem]">
          <span className="pixel text-muted col-span-2 mb-2 uppercase lg:col-span-1 lg:row-span-2 lg:mb-0">
            {date}
          </span>
          <Heading className="text-entry-title group-hover:text-accent-hover col-start-1 leading-tight font-bold lg:col-start-2 lg:self-end">
            <Collapsible.Trigger className="focus-visible:after:outline-indigo-11 cursor-pointer text-left after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2">
              {title}
            </Collapsible.Trigger>
          </Heading>
          <span className="font-pixel text-caption text-muted col-start-1 text-balance uppercase lg:col-start-2 lg:self-start">
            {subtitle}
          </span>
          {aside}

          <span
            aria-hidden="true"
            className="text-muted group-hover:text-paper pointer-events-none col-start-2 row-span-2 row-start-2 flex justify-self-end lg:col-start-4 lg:row-start-1"
          >
            <PixelIcon
              name="down"
              size={1}
              className="group-hover:translate-y-0.5 group-data-[state=open]:rotate-180 group-data-[state=open]:group-hover:-translate-y-0.5"
            />
          </span>
        </div>

        <Collapsible.Content
          forceMount
          className="grid pt-1 pb-6 data-[state=closed]:hidden lg:grid-cols-[9rem_minmax(0,1fr)] lg:gap-x-6"
        >
          <div className="text-muted flex min-w-0 flex-col gap-y-4 leading-relaxed lg:col-start-2">
            {children}
          </div>
        </Collapsible.Content>
      </li>
    </Collapsible.Root>
  );
}
