import ScrollNav from "@/components/ScrollNav";
import { Contact, HeatSeaFinal, HeatSeaHero, HeatSeaScoreboard, HeatSeaStages, HeatSeaTeams } from "@/components/sections";
import { loadPage, type PageProps } from "@/content/page";
import { heatSea, heatSeaGroups } from "@/content/site";

export async function generateMetadata(props: PageProps) {
  const { t } = await loadPage(props);
  return { title: `${heatSea.name} · ${heatSea.organizer}`, description: t.heatSea.lead };
}

export default async function HeatSeaDetail(props: PageProps) {
  const { t, lang } = await loadPage(props);
  const groupIds = ["group-a", "group-b", "group-c"];

  return (
    <>
      <ScrollNav
        sections={[
          { id: "overview", label: heatSea.name },
          ...heatSeaGroups.map((group, index) => ({ id: groupIds[index], label: group.name })),
          { id: "chung-ket-vn", label: t.heatSea.vnFinalTitle },
          { id: "teams", label: t.heatSea.teamsTitle },
          { id: "stages", label: t.heatSea.stagesTitle },
          { id: "contact", label: t.nav.contact },
        ]}
      />
      <main id="top">
        <HeatSeaHero t={t} lang={lang} />
        {heatSeaGroups.map((group, index) => (
          <HeatSeaScoreboard
            key={group.name}
            t={t}
            id={groupIds[index]}
            group={group}
            lead={index === 0 ? t.heatSea.groupStageLead : undefined}
          />
        ))}
        <HeatSeaFinal t={t} />
        <HeatSeaTeams t={t} />
        <HeatSeaStages t={t} />
        <Contact t={t} />
      </main>
    </>
  );
}
