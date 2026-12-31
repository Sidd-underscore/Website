import { notFound } from "next/navigation";
import { Work } from "@/components/home/work";
import { WorkDetails } from "@/components/home/work-listings";
import { Frame, PageTitle } from "@/components/site/text";
import { Facts, Fact } from "@/components/ui/facts";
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
        <Facts className="grid-cols-[5rem_minmax(0,1fr)] lg:sticky lg:top-24">
          <Fact label="Where" plain>
            {workItem.location}
          </Fact>
          <Fact label="When">{workItem.dates}</Fact>
          <Fact label="Type">{workItem.type.join(", ")}</Fact>
        </Facts>

        <div className="flex min-w-0 flex-col gap-y-6">
          <div className="text-body-lg text-paper">
            <WorkDetails details={workItem.details} />
          </div>
          {workItem.description ? (
            <div className="text-mute leading-relaxed">
              {workItem.description}
            </div>
          ) : null}
        </div>
      </div>

      <Work title="Other work" exclude={workItem.id} className="pt-8" />
    </Frame>
  );
}
