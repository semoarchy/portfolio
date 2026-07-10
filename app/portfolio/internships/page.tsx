"use client";
import { useApp } from "../../providers";
import SectionPage from "../../components/SectionPage";
import InternshipCard from "../../components/InternshipCard";

export default function InternshipsPage() {
  const { t } = useApp();
  const m = t.internships;
  return (
    <SectionPage title={m.title} sub={m.sub} wide>
      <div className="grid md:grid-cols-2 gap-7 items-start">
        {m.items.map((item) => (
          <InternshipCard
            key={item.id}
            title={item.title}
            role={item.role}
            desc={item.desc}
            tags={[...item.tags]}
            status={item.status}
            logo={item.logo}
            logoDark={item.logoDark}
            footer={item.status === "completed" ? m.handsOnLab : undefined}
            projects={item.projects.map((proj) => ({ ...proj }))}
          />
        ))}
      </div>
    </SectionPage>
  );
}
