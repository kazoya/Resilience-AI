'use client';

import { BackupForm } from "@/components/backup-form";
import { PageHeader } from "@/components/page-header";
import { useLanguage } from "@/contexts/language-context";

export default function SecureBackupPage() {
  const { t } = useLanguage();
  return (
    <div className="flex flex-col h-full">
      <PageHeader
        title={t('secureBackupTitle')}
        description={t('secureBackupDesc')}
      />
      <main className="flex-1 overflow-auto p-4 md:p-6">
        <BackupForm />
      </main>
    </div>
  );
}
