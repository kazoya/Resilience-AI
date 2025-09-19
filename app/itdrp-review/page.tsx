'use client';

import { ITDRPForm } from '@/components/itdrp-form';
import { PageHeader } from '@/components/page-header';
import { useLanguage } from '@/contexts/language-context';

export default function ItdrpReviewPage() {
  const { t } = useLanguage();
  return (
    <div className="flex flex-col h-full">
      <PageHeader
        title={t('itdrpReviewTitle')}
        description={t('itdrpReviewDesc')}
      />
      <main className="flex-1 overflow-auto p-4 md:p-6">
        <ITDRPForm />
      </main>
    </div>
  );
}
