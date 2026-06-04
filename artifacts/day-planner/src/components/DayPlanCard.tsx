import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DayPlan } from "@workspace/api-client-react";

export function DayPlanCard({ plan, delay }: { plan: DayPlan; delay: number }) {
  return (
    <Card 
      className="overflow-hidden border-2 shadow-sm animate-in fade-in slide-in-from-bottom-8 duration-700 fill-mode-both hover:shadow-md transition-shadow"
      style={{ animationDelay: `${delay}ms` }}
    >
      <CardHeader className="bg-orange-50/50 pb-4 border-b border-orange-100">
        <div className="flex justify-between items-start gap-4">
          <div>
            <Badge variant="secondary" className="mb-2 bg-yellow-200 text-yellow-900 hover:bg-yellow-300 transition-colors border-0">
              {plan.vibe}
            </Badge>
            <CardTitle className="text-2xl text-orange-950">{plan.title}</CardTitle>
          </div>
          <Badge variant="outline" className="text-orange-800 border-orange-200 bg-white whitespace-nowrap px-3 py-1 text-sm font-medium">
            {plan.estimatedCost}
          </Badge>
        </div>
        <CardDescription className="text-orange-900/80 font-medium mt-2 leading-relaxed text-base">
          {plan.description}
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-6">
        <ul className="space-y-4">
          {plan.activities.map((activity, i) => (
            <li key={i} className="flex items-start gap-4">
              <span className="flex-shrink-0 w-7 h-7 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center text-sm font-bold mt-0.5">
                {i + 1}
              </span>
              <span className="text-gray-700 leading-relaxed pt-0.5">{activity}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
