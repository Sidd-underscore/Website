import { CollapsibleRow, RowLink } from "@/components/listings/collapsible-row";
import { FilteredList } from "@/components/listings/listing";
import { Bullets } from "@/components/ui/bullets";
import { roles } from "@/data/roles";
import { pageNumber, workPath } from "@/lib/pages";
import { cn } from "@/lib/utils";

export function WorkDetails({ details, className }) {
  const isGrouped = Boolean(details[0].title);
  if (!isGrouped) return <Bullets items={details} className={className} />;

  return (
    <div className={cn("flex flex-col gap-y-3", className)}>
      {details.map((group) => (
        <div key={group.title}>
          <p className="text-paper font-bold">{group.title}</p>
          <Bullets items={group.items} />
        </div>
      ))}
    </div>
  );
}

function WorkRow({ role, heading }) {
  const path = workPath(role);
  return (
    <CollapsibleRow
      date={role.dates}
      title={role.name}
      subtitle={role.location}
      heading={heading}
    >
      <WorkDetails details={role.details} className="gap-y-3" />
      <RowLink href={path}>
        Open P{pageNumber(path)}
        <span className="sr-only">, {role.name}</span>
      </RowLink>
    </CollapsibleRow>
  );
}

export function Work({
  title = "Work",
  types = [],
  headingLevel = "h2",
  exclude,
  ...listing
}) {
  const rowHeading = headingLevel === "h1" ? "h2" : "h3";
  const entries = roles
    .filter((role) => role.id !== exclude)
    .map((role) => ({
      types: role.types,
      row: <WorkRow key={role.id} role={role} heading={rowHeading} />,
    }));

  return (
    <FilteredList
      {...listing}
      id="work-heading"
      number={600}
      title={title}
      noun="roles"
      headingLevel={headingLevel}
      types={types}
      entries={entries}
    />
  );
}
