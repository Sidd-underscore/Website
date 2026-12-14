import { notFound } from "next/navigation";
import { Work } from "@/components/home/work";
import { WorkDetails } from "@/components/home/work-listings";
import { Frame, PageTitle } from "@/components/site/text";
import { workNumber } from "@/lib/pages";
import { work } from "@/data/work";

export function generateStaticParams() {
  return work.map((workItem) => ({ workId: workItem.id }));
}

export async function generateMetadata(props) {
  const { workId } = await props.params;
  const workItem = work.find((e) => e.id === workId);

  if (!workItem) {
    return {
      title: "Role not found",
      description: "There's no role at this address.",
    };
  }

  return {
    title: workItem.name + " / Work",
    description: `${workItem.name}, ${workItem.location}, ${workItem.dates}.`,
  };
}

export default async function WorkPage(props) {
  const { workId } = await props.params;
  const workItem = work.find((e) => e.id === workId);

  if (!workItem) notFound();

  return (
    <Frame className="flex flex-col gap-y-12 pt-8">
      <PageTitle number={workNumber(workItem)} title={workItem.name} color="paper" />

      <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-x-12 gap-y-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
        <dl className="grid grid-cols-[5rem_minmax(0,1fr)] gap-x-4 gap-y-2 border-y border-line py-4 lg:sticky lg:top-24">
          <dt className="text-sm font-bold text-mute">Where</dt>
          <dd className="text-paper">{workItem.location}</dd>
          <dt className="text-sm font-bold text-mute">When</dt>
          <dd className="pixel text-paper">{workItem.dates.toUpperCase()}</dd>
          <dt className="text-sm font-bold text-mute">Type</dt>
          <dd className="pixel text-paper uppercase">{workItem.type.join(", ")}</dd>
        </dl>

        <div className="flex min-w-0 flex-col gap-y-6">
          <div className="text-body-lg text-paper">
            <WorkDetails details={workItem.details} />
          </div>
          {workItem.description ? (
            <div className="write-up leading-relaxed text-mute [&_p+p]:mt-4">
              {workItem.description}
            </div>
          ) : null}
        </div>
      </div>

      <Work title="Other work" exclude={workItem.id} className="pt-8" />
    </Frame>
  );
}
