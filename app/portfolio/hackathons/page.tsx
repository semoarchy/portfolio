"use client";
import { useApp } from "../../providers";
import SectionPage from "../../components/SectionPage";
import HackathonCard from "../../components/HackathonCard";

export default function HackathonsPage() {
  const { t } = useApp();
  const h = t.hackathons;
  return (
    <SectionPage title={h.title} sub={h.sub} wide>
      <div className="flex flex-col gap-7">
        {h.items.map((item) => (
          <HackathonCard key={item.id} item={{ ...item, tags: [...item.tags] }} />
        ))}
      </div>
    </SectionPage>
  );
}
