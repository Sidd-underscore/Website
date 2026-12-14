import { work } from "@/data/work";
import { workNumber } from "@/lib/pages";
import { formatArrayIntoSentence } from "@/lib/utils";
import { WorkListings } from "@/components/home/work-listings";

/*
  P600 WORK
*/
export function Work({
  className,
  defaultWorkTypes,
  title,
  intro,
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

  const types = defaultWorkTypes ?? [];
  const prefix = formatArrayIntoSentence(
    types,
    ", ",
    types.length === 2 ? " and " : ", and ",
    true,
  );

  return (
    <WorkListings
      items={items}
      title={title ?? `${prefix ? prefix + " " : ""}Work`}
      intro={intro}
      defaultTypes={defaultWorkTypes ?? []}
      headingLevel={headingLevel}
      className={className}
    />
  );
}
