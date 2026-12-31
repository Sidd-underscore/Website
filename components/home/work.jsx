import { work } from "@/data/work";
import { pageNumber, workPath } from "@/lib/pages";
import { FilteredList } from "@/components/home/listing";
import { Bullets } from "@/components/ui/bullets";
import { EntryLink } from "@/components/ui/link";

export function WorkDetails({ details }) {
  if (details[0].title) {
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
  return <Bullets items={details} />;
}

function WorkRow({ role, heading: Heading }) {
  const path = workPath(role);
  return (
    <li className="group border-line relative grid gap-x-8 gap-y-3 border-b py-5 last:border-b-0 md:grid-cols-[minmax(0,1fr)_auto]">
      <div className="min-w-0">
        <Heading className="text-title leading-tight font-bold">
          <EntryLink href={path}>{role.name}</EntryLink>
        </Heading>
        <p className="text-mute">{role.location}</p>
      </div>
      <p className="pixel text-mute flex gap-x-3 uppercase md:justify-end">
        <span className="text-paper">{role.dates}</span>
        <span>P{pageNumber(path)}</span>
      </p>
      <div className="text-mute max-w-xl md:col-span-2 [&_a]:relative [&_a]:z-10">
        <WorkDetails details={role.details} />
      </div>
    </li>
  );
}

export function Work({
  face,
  className,
  types = [],
  title = "Work",
  exclude,
  headingLevel = "h2",
}) {
  return (
    <FilteredList
      face={face}
      id="work-heading"
      number={600}
      title={title}
      noun="roles"
      headingLevel={headingLevel}
      className={className}
      types={types}
      entries={work
        .filter((role) => role.id !== exclude)
        .map((role) => ({
          types: role.type,
          row: (
            <WorkRow
              key={role.id}
              role={role}
              heading={headingLevel === "h1" ? "h2" : "h3"}
            />
          ),
        }))}
    />
  );
}
