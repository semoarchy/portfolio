"use client";
import { useApp } from "../../providers";
import SectionPage from "../../components/SectionPage";
import CtfCard from "../../components/CtfCard";

const BADGES = [
  { badgeBg: "#3B82F6", badgeColor: "#fff" },
  { badgeBg: "#EF4444", badgeColor: "#fff" },
];

export default function CtfPage() {
  const { t } = useApp();
  return (
    <SectionPage title={t.ctf.title}>
      <div className="flex flex-col gap-6">
        {t.ctf.items.map((item, i) => (
          <CtfCard
            key={item.id}
            item={{ ...item, tags: [...item.tags], status: "completed", ...BADGES[i % BADGES.length] }}
          />
        ))}
      </div>
    </SectionPage>
  );
}
