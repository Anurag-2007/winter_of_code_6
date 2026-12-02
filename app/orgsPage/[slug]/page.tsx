
import { notFound } from "next/navigation";
import { orgs } from "@/data/orgs";
import OrgShowcase from "@/components/OrgShowcase";

export default function OrganisationPage({
    params,
}: {
    params: { slug: string };
}) {
    const org = orgs[params.slug];

    if (!org) {
        notFound();
    }

    return (
        <main>
            <OrgShowcase org={org} />
        </main>
    );
}
