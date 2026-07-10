"use client";
import { useApp } from "../../providers";
import SectionPage from "../../components/SectionPage";
import ProjectCard from "../../components/ProjectCard";

export default function ProjectsPage() {
  const { t } = useApp();
  return (
    <SectionPage title={t.projects.title} wide>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-7">
        {t.projects.items.map((item) => (
          <ProjectCard key={item.id} item={item} image={item.image} />
        ))}
      </div>
    </SectionPage>
  );
}
