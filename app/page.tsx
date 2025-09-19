'use client';

import Link from 'next/link';
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  FileText,
  Network,
  DatabaseZap,
  LineChart,
  ShieldAlert,
} from 'lucide-react';
import { PageHeader } from '@/components/page-header';
import { useLanguage } from '@/contexts/language-context';

export default function Home() {
  const { t } = useLanguage();

  const features = [
    {
      href: '/itdrp-review',
      icon: <FileText className="size-8 text-primary" />,
      title: t('itdrpReview'),
      description: t('itdrpReviewDesc'),
    },
    {
      href: '/architecture-diagram',
      icon: <Network className="size-8 text-primary" />,
      title: t('architectureDiagram'),
      description: t('architectureDiagramDesc'),
    },
    {
      href: '/secure-backup',
      icon: <DatabaseZap className="size-8 text-primary" />,
      title: t('secureBackup'),
      description: t('secureBackupDesc'),
    },
    {
      href: '/tco-analysis',
      icon: <LineChart className="size-8 text-primary" />,
      title: t('tcoAnalysis'),
      description: t('tcoAnalysisDesc'),
    },
    {
      href: '/vulnerability-analysis',
      icon: <ShieldAlert className="size-8 text-primary" />,
      title: t('vulnerabilityAnalysis'),
      description: t('vulnerabilityAnalysisDesc'),
    },
  ];

  return (
    <div className="flex flex-col h-full">
      <PageHeader
        title={t('welcome')}
        description={t('welcomeDesc')}
      />
      <main className="flex-1 overflow-auto p-4 md:p-6">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 fade-in">
          {features.map((feature, index) => (
            <Link href={feature.href} key={feature.href}>
              <Card 
                className="h-full hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-card/50 backdrop-blur-sm border-border/50"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <div className="bg-primary/10 p-2 rounded-lg">
                      {feature.icon}
                    </div>
                    <div className="flex-1">
                      <CardTitle>{feature.title}</CardTitle>
                      <CardDescription className="mt-1">{feature.description}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
