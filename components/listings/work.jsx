import { FilteredList } from "@/components/listings/listing";
import { Bullets } from "@/components/ui/bullets";
import { EntryLink } from "@/components/ui/link";
import { roles } from "@/data/roles";
import { pageNumber, workPath } from "@/lib/pages";

export function WorkDetails({ details }) {
  const isGrouped = Boolean(details[0].title);
  if (!isGrouped) return <Bullets items={details} />;

  return (
    <div className="flex flex-col gap-y-3">
      {details.map((group) => (
        <div key={group.title}>
          <p className="text-paper font-bold">{group.title}</p>
          <Bullets items={group.items} />
        </div>
      ))}
    </div>
  );
}

function WorkRow({ role, heading: Heading }) {
  const path = workPath(role);
  return (
    <li className="group border-line relative grid gap-x-8 gap-y-3 border-b py-5 last:border-b-0 md:grid-cols-[minmax(0,1fr)_auto]">
      <div className="min-w-0">
        <Heading className="text-entry-title leading-tight font-bold">
          <EntryLink href={path}>{role.name}</EntryLink>
        </Heading>
        <p className="text-muted">{role.location}</p>
      </div>
      <p className="pixel text-muted flex gap-x-3 uppercase md:justify-end">
        <span className="text-paper">{role.dates}</span>
        <span>P{pageNumber(path)}</span>
      </p>
      <div className="text-muted max-w-xl md:col-span-2 [&_a]:relative [&_a]:z-10">
        <WorkDetails details={role.details} />
      </div>
    </li>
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
