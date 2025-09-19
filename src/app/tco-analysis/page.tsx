'use client';

import { TcoCalculator } from "@/components/tco-calculator";
import { PageHeader } from "@/components/page-header";
import { useLanguage } from "@/contexts/language-context";

export default function TcoAnalysisPage() {
  const { t } = useLanguage();
  return (
    <div className="flex flex-col h-full">
      <PageHeader
        title={t('tcoAnalysisTitle')}
        description={t('tcoAnalysisDesc')}
      />
      <main className="flex-1 overflow-auto p-4 md:p-6">
        <TcoCalculator />
      </main>
    </div>
  );
}
