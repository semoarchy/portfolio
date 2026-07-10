"use client";
import { useApp } from "../../providers";
import SectionPage from "../../components/SectionPage";
import CertificateCard from "../../components/CertificateCard";

export default function CertificatesPage() {
  const { t } = useApp();
  return (
    <SectionPage title={t.certificates.title} wide>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-7">
        {t.certificates.items.map((item) => (
          <CertificateCard key={item.id} item={{ ...item, tags: [...item.tags], status: "completed" }} />
        ))}
      </div>
    </SectionPage>
  );
}
