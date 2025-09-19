'use client';

import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import {
  designSecureBackupSolution,
  type DesignSecureBackupSolutionOutput,
} from '@/ai/flows/design-secure-backup-solution';
import { useLanguage } from '@/contexts/language-context';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, ShieldPlus } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  description: z.string().min(30, {
    message: 'Please provide a more detailed description of the data and procedures.',
  }),
  retentionPeriodMonths: z.coerce.number().min(1, {
    message: 'Retention period must be at least 1 month.',
  }),
  encryptionRequirements: z.string().min(10, {
    message: 'Please specify encryption requirements.',
  }),
  accessControlRequirements: z.string().min(10, {
    message: 'Please specify access control requirements.',
  }),
});

export function BackupForm() {
  const { t } = useLanguage();
  const [loading, setLoading] = useState(false);
  const [result, setResult] =
    useState<DesignSecureBackupSolutionOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      description: '',
      retentionPeriodMonths: 12,
      encryptionRequirements: '',
      accessControlRequirements: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setResult(null);
    try {
      const solution = await designSecureBackupSolution(values);
      setResult(solution);
    } catch (error) {
      console.error(error);
      toast({
        title: t('errorTitle'),
        description: t('errorBackup'),
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>{t('backupSolutionRequirements')}</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('dataDescription')}</FormLabel>
                    <FormControl>
                      <Textarea placeholder={t('dataDescriptionPlaceholder')} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="retentionPeriodMonths"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('retentionPeriod')}</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="12" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="encryptionRequirements"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('encryptionRequirements')}</FormLabel>
                    <FormControl>
                      <Textarea placeholder={t('encryptionPlaceholder')} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="accessControlRequirements"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('accessControlRequirements')}</FormLabel>
                    <FormControl>
                      <Textarea placeholder={t('accessControlPlaceholder')} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={loading}>
                {loading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <ShieldPlus className="mr-2 h-4 w-4" />
                )}
                {t('designSolution')}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      {loading && (
        <div className="flex items-center justify-center py-10">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="ml-2">{t('designingSolution')}</p>
        </div>
      )}

      {result && (
        <div className="space-y-6">
          <Card>
            <CardHeader>
                <CardTitle>{t('solutionOverview')}</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-sm max-w-none dark:prose-invert whitespace-pre-wrap">
                {result.solutionOverview}
            </CardContent>
          </Card>
           <Card>
            <CardHeader>
                <CardTitle>{t('retentionStrategy')}</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-sm max-w-none dark:prose-invert whitespace-pre-wrap">
                {result.retentionStrategy}
            </CardContent>
          </Card>
           <Card>
            <CardHeader>
                <CardTitle>{t('encryptionDetails')}</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-sm max-w-none dark:prose-invert whitespace-pre-wrap">
                {result.encryptionDetails}
            </CardContent>
          </Card>
           <Card>
            <CardHeader>
                <CardTitle>{t('accessControlDetails')}</CardTitle>
            </CardHeader>
            <CardContent className="prose prose-sm max-w-none dark:prose-invert whitespace-pre-wrap">
                {result.accessControlDetails}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
