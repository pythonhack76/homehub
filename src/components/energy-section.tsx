"use client";

import { useFormState, useFormStatus } from "react-dom";
import { energyConsumptionForecasts } from "@/ai/flows/energy-consumption-forecasts";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { chartConfig, energyData, historicalDataJSON, currentUsageJSON } from "@/lib/data";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { Bot, Loader2 } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "./ui/alert";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "./ui/chart";

const initialState = {
  projectedBillEstimate: null,
  potentialSavings: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto">
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Bot className="mr-2 h-4 w-4" />}
      Get Forecast
    </Button>
  );
}

export function EnergySection() {
  const [state, formAction] = useFormState(energyConsumptionForecasts, initialState);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Energy Monitoring</CardTitle>
          <CardDescription>Track real-time and historical usage.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-6">
            <p className="text-sm text-muted-foreground">This Month's Consumption</p>
            <p className="text-3xl font-bold">330 kWh</p>
          </div>
          <ChartContainer config={chartConfig} className="h-[150px] w-full">
            <BarChart accessibilityLayer data={energyData} margin={{ top: 5, right: 0, left: -20, bottom: 5 }}>
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="month"
                tickLine={false}
                tickMargin={10}
                axisLine={false}
                tickFormatter={(value) => value.slice(0, 3)}
              />
              <YAxis tickLine={false} axisLine={false} tickMargin={10} />
              <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="dot" />} />
              <Bar dataKey="consumption" fill="var(--color-consumption)" radius={4} />
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Consumption Forecasts</CardTitle>
          <CardDescription>Get AI-powered bill estimates and savings tips.</CardDescription>
        </CardHeader>
        <form action={formAction}>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="historicalData">Historical Data</Label>
              <Textarea id="historicalData" name="historicalData" defaultValue={historicalDataJSON} rows={7} className="text-xs" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="currentUsagePatterns">Current Usage</Label>
              <Textarea id="currentUsagePatterns" name="currentUsagePatterns" defaultValue={currentUsageJSON} rows={7} className="text-xs" />
            </div>
          </CardContent>
          <CardFooter className="flex-col items-start gap-4">
            <SubmitButton />
            {state?.projectedBillEstimate && state?.potentialSavings && (
              <Alert className="w-full">
                <Bot className="h-4 w-4" />
                <AlertTitle>AI Forecast</AlertTitle>
                <AlertDescription className="space-y-2">
                  <p><strong>Projected Bill:</strong> ${state.projectedBillEstimate.toFixed(2)}</p>
                  <p><strong>Savings Advice:</strong> {state.potentialSavings}</p>
                </AlertDescription>
              </Alert>
            )}
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
