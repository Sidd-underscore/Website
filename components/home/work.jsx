import { work } from "@/data/work";
import { workNumber } from "@/lib/pages";
import { WorkListings } from "@/components/home/work-listings";

export function Work({
  className,
  defaultWorkTypes = [],
  title = "Work",
  exclude,
  headingLevel = "h2",
}) {
  const items = work
    .filter((workItem) => workItem.id !== exclude)
    .map((workItem) => ({
      id: workItem.id,
      number: workNumber(workItem),
      name: workItem.name,
      location: workItem.location,
      dates: workItem.dates,
      types: workItem.type,
      details: workItem.details,
    }));

  return (
    <WorkListings
      items={items}
      title={title}
      defaultTypes={defaultWorkTypes}
      headingLevel={headingLevel}
      className={className}
    />
  );
}
