'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { useLanguage } from '@/contexts/language-context';

type CostCategory = {
  hardware: number;
  software: number;
  setup: number;
};

type OpexCategory = {
  year1: number;
  year2: number;
  year3: number;
  year4: number;
  year5: number;
};

type SolutionCosts = {
  capex: CostCategory;
  opex: OpexCategory;
};

const initialCosts: SolutionCosts = {
  capex: { hardware: 0, software: 0, setup: 0 },
  opex: { year1: 0, year2: 0, year3: 0, year4: 0, year5: 0 },
};

export function TcoCalculator() {
  const { t, language } = useLanguage();

  const formatCurrency = (value: number) => {
    const locale = language === 'ar' ? 'ar-AE' : 'en-US';
    const currency = 'AED';
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: currency,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const [current, setCurrent] = useState<SolutionCosts>(JSON.parse(JSON.stringify(initialCosts)));
  const [proposed, setProposed] = useState<SolutionCosts>(JSON.parse(JSON.stringify(initialCosts)));

  const handleCurrentChange = (
    type: 'capex' | 'opex',
    field: keyof CostCategory | keyof OpexCategory,
    value: string
  ) => {
    setCurrent(prev => ({
      ...prev,
      [type]: { ...prev[type], [field]: Number(value) || 0 },
    }));
  };

  const handleProposedChange = (
    type: 'capex' | 'opex',
    field: keyof CostCategory | keyof OpexCategory,
    value: string
  ) => {
    setProposed(prev => ({
      ...prev,
      [type]: { ...prev[type], [field]: Number(value) || 0 },
    }));
  };

  const totals = useMemo(() => {
    const calculateTotal = (costs: SolutionCosts) => {
      const totalCapex = Object.values(costs.capex).reduce((a, b) => a + b, 0);
      const totalOpex = Object.values(costs.opex).reduce((a, b) => a + b, 0);
      return totalCapex + totalOpex;
    };
    return {
      current: calculateTotal(current),
      proposed: calculateTotal(proposed),
    };
  }, [current, proposed]);
  
  const chartData = [
    { name: t('fiveYearTcoComparison'), current: totals.current, proposed: totals.proposed },
  ];

  const chartConfig = {
    current: {
      label: t('currentSolution'),
      color: 'hsl(var(--secondary-foreground))',
    },
    proposed: {
      label: t('proposedSolution'),
      color: 'hsl(var(--primary))',
    },
  } satisfies ChartConfig;

  const CostInputSection = ({
    title,
    costs,
    handler,
  }: {
    title: string;
    costs: SolutionCosts;
    handler: (type: 'capex' | 'opex', field: any, value: string) => void;
  }) => (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <h3 className="font-semibold mb-2">{t('capex')}</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-1">
              <Label htmlFor={`hardware-${title}`}>{t('hardware')}</Label>
              <Input id={`hardware-${title}`} type="number" value={costs.capex.hardware} onChange={e => handler('capex', 'hardware', e.target.value)} />
            </div>
            <div className="space-y-1">
              <Label htmlFor={`software-${title}`}>{t('software')}</Label>
              <Input id={`software-${title}`} type="number" value={costs.capex.software} onChange={e => handler('capex', 'software', e.target.value)} />
            </div>
            <div className="space-y-1">
              <Label htmlFor={`setup-${title}`}>{t('initialSetup')}</Label>
              <Input id={`setup-${title}`} type="number" value={costs.capex.setup} onChange={e => handler('capex', 'setup', e.target.value)} />
            </div>
          </div>
        </div>
        <Separator />
        <div>
          <h3 className="font-semibold mb-2">{t('opex')}</h3>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {Object.keys(costs.opex).map((year, i) => (
               <div className="space-y-1" key={year}>
                <Label htmlFor={`${year}-${title}`}>{t('year')} {i + 1}</Label>
                <Input id={`${year}-${title}`} type="number" value={costs.opex[year as keyof OpexCategory]} onChange={e => handler('opex', year, e.target.value)} />
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <CostInputSection title={t('currentSolution')} costs={current} handler={handleCurrentChange} />
        <CostInputSection title={t('proposedSolution')} costs={proposed} handler={handleProposedChange} />
      </div>
      <Card>
        <CardHeader>
          <CardTitle>{t('fiveYearTcoSummary')}</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex flex-col items-center justify-center p-6 bg-muted rounded-lg">
            <h3 className="text-muted-foreground">{t('currentSolutionTco')}</h3>
            <p className="text-3xl font-bold">{formatCurrency(totals.current)}</p>
          </div>
          <div className="flex flex-col items-center justify-center p-6 bg-primary/10 rounded-lg">
            <h3 className="text-primary font-semibold">{t('proposedSolutionTco')}</h3>
            <p className="text-3xl font-bold text-primary">{formatCurrency(totals.proposed)}</p>
          </div>
           <div className="flex flex-col items-center justify-center p-6 bg-accent/10 rounded-lg">
            <h3 className="text-accent-foreground font-semibold">{t('potentialSavings')}</h3>
            <p className={`text-3xl font-bold ${totals.current - totals.proposed > 0 ? 'text-green-600' : 'text-red-600'}`}>
                {formatCurrency(totals.current - totals.proposed)}
            </p>
          </div>
        </CardContent>
        <CardFooter>
            <ChartContainer config={chartConfig} className="w-full h-[250px]">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} margin={{ top: 20, right: 20, left: 20, bottom: 5 }}>
                        <CartesianGrid vertical={false} />
                        <XAxis dataKey="name" tickLine={false} axisLine={false} />
                        <YAxis tickLine={false} axisLine={false} tickFormatter={(value) => formatCurrency(value as number)} />
                        <Tooltip content={<ChartTooltipContent formatter={value => formatCurrency(value as number)} />} />
                        <Legend />
                        <Bar dataKey="current" fill="var(--color-current)" radius={4} />
                        <Bar dataKey="proposed" fill="var(--color-proposed)" radius={4} />
                    </BarChart>
                </ResponsiveContainer>
            </ChartContainer>
        </CardFooter>
      </Card>
    </div>
  );
}
