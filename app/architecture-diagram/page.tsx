'use client';

import { ArchitectureForm } from "@/components/architecture-form";
import { PageHeader } from "@/components/page-header";
import { useLanguage } from "@/contexts/language-context";

export default function ArchitectureDiagramPage() {
  const { t } = useLanguage();
  return (
    <div className="flex flex-col h-full">
      <PageHeader
        title={t('architectureDiagramTitle')}
        description={t('architectureDiagramDesc')}
      />
      <main className="flex-1 overflow-auto p-4 md:p-6">
        <ArchitectureForm />
      </main>
    </div>
  );
}
