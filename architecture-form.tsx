'use client';

import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import {
  generateArchitectureDiagram,
  type GenerateArchitectureDiagramOutput,
} from '@/ai/flows/generate-architecture-diagram';
import Image from 'next/image';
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
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Loader2, Wand2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  requirements: z.string().min(30, {
    message: 'Please provide more detailed architecture requirements.',
  }),
});

export function ArchitectureForm() {
  const { t } = useLanguage();
  const [loading, setLoading] = useState(false);
  const [result, setResult] =
    useState<GenerateArchitectureDiagramOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      requirements: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setResult(null);
    try {
      const diagram = await generateArchitectureDiagram(values);
      setResult(diagram);
    } catch (error) {
      console.error(error);
      toast({
        title: t('errorTitle'),
        description: t('errorDiagram'),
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
            <CardTitle>{t('architectureRequirements')}</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="requirements"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      {t('describeRequirements')}
                    </FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder={t('requirementsPlaceholder')}
                        className="min-h-[150px]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={loading}>
                {loading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Wand2 className="mr-2 h-4 w-4" />
                )}
                {t('generateDiagram')}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {loading && (
        <div className="flex items-center justify-center py-10">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="ml-2">{t('generatingDiagram')}</p>
        </div>
      )}

      {result && (
        <Card>
          <CardHeader>
            <CardTitle>{t('generatedDiagram')}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="border rounded-lg overflow-hidden bg-muted">
              <Image
                src={result.diagramUrl || "https://picsum.photos/seed/arch1/1024/768"}
                alt="Generated architecture diagram"
                width={1024}
                height={768}
                className="w-full h-auto object-contain"
                data-ai-hint="network diagram"
              />
            </div>
            <CardDescription className="prose prose-sm max-w-none dark:prose-invert whitespace-pre-wrap">
              <h3 className="font-semibold text-foreground">{t('diagramDescription')}</h3>
              {result.diagramDescription}
            </CardDescription>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
