import { useState } from "react";
import { useGeneratePlans } from "@workspace/api-client-react";
import { DayPlanCard } from "../components/DayPlanCard";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Loader2, Sparkles, Sun, CloudRain, Cloud, Compass, Coffee, Moon, Users, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";

const MOODS = [
  { id: "happy", label: "Happy", icon: Sparkles, color: "text-yellow-500", bg: "bg-yellow-100", border: "border-yellow-200" },
  { id: "relaxed", label: "Relaxed", icon: Coffee, color: "text-blue-500", bg: "bg-blue-100", border: "border-blue-200" },
  { id: "adventurous", label: "Adventurous", icon: Compass, color: "text-orange-500", bg: "bg-orange-100", border: "border-orange-200" },
  { id: "tired", label: "Tired", icon: Moon, color: "text-indigo-500", bg: "bg-indigo-100", border: "border-indigo-200" },
  { id: "social", label: "Social", icon: Users, color: "text-pink-500", bg: "bg-pink-100", border: "border-pink-200" },
];

const WEATHERS = [
  { id: "sunny", label: "Sunny", icon: Sun, color: "text-yellow-500" },
  { id: "rainy", label: "Rainy", icon: CloudRain, color: "text-blue-500" },
  { id: "cloudy", label: "Cloudy", icon: Cloud, color: "text-slate-500" },
];

const BUDGETS = [
  { id: "low", label: "Low", desc: "$0 - $20" },
  { id: "medium", label: "Medium", desc: "$20 - $50" },
  { id: "high", label: "High", desc: "$50+" },
];

export default function Home() {
  const [mood, setMood] = useState("");
  const [weather, setWeather] = useState("");
  const [budget, setBudget] = useState("");

  const generatePlans = useGeneratePlans();

  const handleGenerate = () => {
    if (!mood || !weather || !budget) return;
    generatePlans.mutate({
      data: { mood, weather, budget }
    });
  };

  const isFormValid = mood && weather && budget;

  return (
    <div className="min-h-screen w-full pb-20">
      {/* Hero Section */}
      <div className="pt-20 pb-16 px-4 md:px-8 text-center max-w-3xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="inline-flex items-center justify-center p-3 bg-white rounded-2xl shadow-sm border-2 border-orange-100 mb-6 text-orange-500">
          <Sparkles className="w-8 h-8" />
        </div>
        <h1 className="text-5xl md:text-6xl font-extrabold text-orange-950 mb-6 tracking-tight">
          Curate Your Perfect Day
        </h1>
        <p className="text-xl text-orange-900/70 font-medium max-w-xl mx-auto">
          Tell us how you're feeling, what it's like outside, and your budget. We'll craft three tailored plans just for you.
        </p>
      </div>

      <div className="max-w-4xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Form Column */}
          <div className="md:col-span-1 space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-150 fill-mode-both">
            
            {/* Mood Selection */}
            <div className="space-y-4">
              <Label className="text-lg font-outfit font-semibold text-orange-950">How are you feeling?</Label>
              <div className="grid grid-cols-2 gap-3">
                {MOODS.map((m) => {
                  const Icon = m.icon;
                  const isSelected = mood === m.id;
                  return (
                    <button
                      key={m.id}
                      onClick={() => setMood(m.id)}
                      className={cn(
                        "flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all duration-200",
                        isSelected 
                          ? `bg-white border-primary shadow-md ring-2 ring-primary/20` 
                          : `bg-white border-transparent shadow-sm hover:border-orange-200 hover:shadow-md text-gray-500`
                      )}
                    >
                      <div className={cn("p-2 rounded-full mb-2", isSelected ? m.bg : "bg-gray-100")}>
                        <Icon className={cn("w-5 h-5", isSelected ? m.color : "text-gray-500")} />
                      </div>
                      <span className={cn("text-sm font-semibold", isSelected ? "text-orange-950" : "text-gray-600")}>
                        {m.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Weather Selection */}
            <div className="space-y-4">
              <Label className="text-lg font-outfit font-semibold text-orange-950">What's the weather?</Label>
              <div className="grid grid-cols-3 gap-3">
                {WEATHERS.map((w) => {
                  const Icon = w.icon;
                  const isSelected = weather === w.id;
                  return (
                    <button
                      key={w.id}
                      onClick={() => setWeather(w.id)}
                      className={cn(
                        "flex flex-col items-center justify-center p-3 rounded-xl border-2 transition-all duration-200",
                        isSelected 
                          ? "bg-white border-primary shadow-md ring-2 ring-primary/20" 
                          : "bg-white border-transparent shadow-sm hover:border-orange-200 hover:shadow-md text-gray-500"
                      )}
                    >
                      <Icon className={cn("w-6 h-6 mb-2", isSelected ? w.color : "text-gray-400")} />
                      <span className={cn("text-xs font-semibold", isSelected ? "text-orange-950" : "text-gray-600")}>
                        {w.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Budget Selection */}
            <div className="space-y-4">
              <Label className="text-lg font-outfit font-semibold text-orange-950">Your budget</Label>
              <div className="space-y-3">
                {BUDGETS.map((b) => {
                  const isSelected = budget === b.id;
                  return (
                    <button
                      key={b.id}
                      onClick={() => setBudget(b.id)}
                      className={cn(
                        "w-full flex items-center justify-between p-4 rounded-xl border-2 transition-all duration-200 text-left",
                        isSelected 
                          ? "bg-white border-primary shadow-md ring-2 ring-primary/20" 
                          : "bg-white border-transparent shadow-sm hover:border-orange-200 hover:shadow-md"
                      )}
                    >
                      <span className={cn("font-semibold", isSelected ? "text-orange-950" : "text-gray-700")}>
                        {b.label}
                      </span>
                      <span className={cn("text-sm", isSelected ? "text-primary font-medium" : "text-gray-500")}>
                        {b.desc}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <Button 
              size="lg" 
              className="w-full h-14 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200"
              disabled={!isFormValid || generatePlans.isPending}
              onClick={handleGenerate}
            >
              {generatePlans.isPending ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Crafting your day...
                </>
              ) : (
                <>
                  Plan My Day
                  <Sparkles className="w-5 h-5 ml-2" />
                </>
              )}
            </Button>
          </div>

          {/* Results Column */}
          <div className="md:col-span-2">
            {!generatePlans.data && !generatePlans.isPending && (
              <div className="h-full flex flex-col items-center justify-center p-12 text-center border-2 border-dashed border-orange-200 rounded-3xl bg-white/50 backdrop-blur-sm animate-in fade-in duration-700">
                <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mb-6 text-orange-400">
                  <Compass className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-outfit font-bold text-orange-950 mb-3">Ready for an adventure?</h3>
                <p className="text-orange-900/60 font-medium max-w-sm">
                  Select your current mood, the weather outside, and your budget to discover your perfect day plans.
                </p>
              </div>
            )}

            {generatePlans.isPending && (
              <div className="h-full flex flex-col items-center justify-center p-12 text-center animate-in fade-in duration-500">
                <div className="relative w-24 h-24 mb-8">
                  <div className="absolute inset-0 bg-primary/20 rounded-full animate-ping [animation-duration:3s]" />
                  <div className="absolute inset-2 bg-primary/40 rounded-full animate-ping [animation-duration:2s]" />
                  <div className="absolute inset-4 bg-primary text-white rounded-full flex items-center justify-center shadow-lg">
                    <Sparkles className="w-8 h-8 animate-pulse" />
                  </div>
                </div>
                <h3 className="text-2xl font-outfit font-bold text-orange-950 mb-2 animate-pulse">
                  Dreaming up the perfect day...
                </h3>
                <p className="text-orange-900/60 font-medium">Mixing your mood with the weather</p>
              </div>
            )}

            {generatePlans.isError && !generatePlans.isPending && (
              <div className="h-full flex flex-col items-center justify-center p-12 text-center border-2 border-dashed border-red-200 rounded-3xl bg-red-50/50 animate-in fade-in duration-500">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4 text-red-400">
                  <AlertTriangle className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-outfit font-bold text-red-800 mb-2">Something went wrong</h3>
                <p className="text-red-700/70 font-medium max-w-sm mb-6">
                  We couldn't generate your plans. Please check your connection and try again.
                </p>
                <Button variant="outline" onClick={handleGenerate} className="border-red-200 text-red-700 hover:bg-red-50">
                  Try again
                </Button>
              </div>
            )}

            {generatePlans.data && !generatePlans.isPending && (
              <div className="space-y-6">
                <div className="flex items-center justify-between mb-2 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <h2 className="text-2xl font-outfit font-bold text-orange-950">Your Curated Plans</h2>
                  <Badge variant="secondary" className="bg-orange-100 text-orange-800">
                    {generatePlans.data.length} Options
                  </Badge>
                </div>
                {generatePlans.data.map((plan, i) => (
                  <DayPlanCard key={plan.id || i} plan={plan} delay={i * 150} />
                ))}
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
