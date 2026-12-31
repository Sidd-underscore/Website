import { notFound } from "next/navigation";
import { Work, WorkDetails } from "@/components/listings/work";
import { PageFrame } from "@/components/site/page-frame";
import { PageTitle } from "@/components/site/page-title";
import { Fact, Facts } from "@/components/ui/facts";
import { roles } from "@/data/roles";
import { pageNumber, workPath } from "@/lib/pages";

export function generateStaticParams() {
  return roles.map((role) => ({ workId: role.id }));
}

async function findRole(params) {
  const { workId } = await params;
  return roles.find((role) => role.id === workId);
}

export async function generateMetadata({ params }) {
  const role = await findRole(params);

  if (!role) {
    return {
      title: "Role not found",
      description: "There's no role at this address.",
    };
  }

  return {
    title: `${role.name} / Work`,
    description: `${role.name}, ${role.location}, ${role.dates}.`,
  };
}

export default async function RolePage({ params }) {
  const role = await findRole(params);
  if (!role) notFound();

  return (
    <PageFrame className="flex flex-col gap-y-12 pt-8">
      <PageTitle
        subpage
        number={pageNumber(workPath(role))}
        title={role.name}
      />

      <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-x-12 gap-y-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
        <Facts className="grid-cols-[5rem_minmax(0,1fr)] lg:sticky lg:top-24">
          <Fact label="Where" plain>
            {role.location}
          </Fact>
          <Fact label="When">{role.dates}</Fact>
          <Fact label="Type">{role.types.join(", ")}</Fact>
        </Facts>

        <div className="flex min-w-0 flex-col gap-y-6">
          <div className="text-body-large text-paper">
            <WorkDetails details={role.details} />
          </div>
          {role.description ? (
            <div className="text-muted leading-relaxed">{role.description}</div>
          ) : null}
        </div>
      </div>

      <Work title="Other work" exclude={role.id} className="pt-8" />
    </PageFrame>
  );
}
