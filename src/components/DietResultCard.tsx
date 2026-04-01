/**
 * AI Diet Plan Generator - Diet Result Card Component
 * 
 * @author Fazilkhan Malek
 * @email malekfazilkhan07@gmail.com
 * @github https://github.com/fazilkhan0786
 * @created 2026
 * @license MIT with Attribution
 * @description Component for displaying the generated diet plan with export options
 */

"use client";

import React from "react";
import { motion } from "framer-motion";
import {
    Flame,
    Target,
    ShoppingCart,
    Lightbulb,
    AlertTriangle,
    Printer,
    ChevronDown,
    Calendar,
    Layers,
    Zap
} from "lucide-react";
import { DietPlanResult, DayPlan, DietMeal } from "@/types/diet-plan";

interface DietResultCardProps {
    data: DietPlanResult;
}

export function DietResultCard({ data }: DietResultCardProps) {
    if (!data) return null;

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-4xl mx-auto space-y-8 pb-20"
        >
            {/* Header & Print */}
            <div className="flex justify-between items-end px-4">
                <div>
                    <h1 className="text-4xl font-black bg-gradient-to-r from-emerald-600 to-green-500 bg-clip-text text-transparent">
                        {data.title}
                    </h1>
                    <p className="text-gray-500 max-w-md mt-2">{data.summary}</p>
                </div>
                <button
                    onClick={() => window.print()}
                    className="p-3 bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-all active:scale-95"
                >
                    <Printer className="w-5 h-5" />
                </button>
            </div>

            {/* Top Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-4">
                <div className="glass-card p-6 rounded-3xl flex items-center gap-4 border-l-4 border-l-orange-500">
                    <div className="p-3 bg-orange-100 dark:bg-orange-900/30 rounded-2xl text-orange-600">
                        <Flame className="w-6 h-6" />
                    </div>
                    <div>
                        <div className="text-xs font-bold text-gray-400">DAILY CALORIES</div>
                        <div className="text-2xl font-black">{data.dailyMacroTargets.calories} <span className="text-sm font-normal text-gray-500">kcal</span></div>
                    </div>
                </div>

                <div className="glass-card p-6 rounded-3xl flex items-center gap-4 border-l-4 border-l-emerald-500">
                    <div className="p-3 bg-emerald-100 dark:bg-emerald-900/30 rounded-2xl text-emerald-600">
                        <Target className="w-6 h-6" />
                    </div>
                    <div>
                        <div className="text-xs font-bold text-gray-400">BMI STATUS</div>
                        <div className="text-2xl font-black">{data.bmiInfo.category} <span className="text-sm font-normal text-gray-500">({data.bmiInfo.bmi})</span></div>
                    </div>
                </div>

                <div className="glass-card p-6 rounded-3xl flex items-center gap-4 border-l-4 border-l-blue-500">
                    <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-2xl text-blue-600">
                        <Layers className="w-6 h-6" />
                    </div>
                    <div>
                        <div className="text-xs font-bold text-gray-400">MACROS</div>
                        <div className="text-sm font-bold flex gap-2">
                            <span className="text-blue-600">P: {data.dailyMacroTargets.protein}</span>
                            <span className="text-orange-600">C: {data.dailyMacroTargets.carbs}</span>
                            <span className="text-emerald-600">F: {data.dailyMacroTargets.fats}</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Weekly Schedule */}
            <div className="space-y-6 px-4">
                <h2 className="text-2xl font-black flex items-center gap-2">
                    <Calendar className="text-primary w-6 h-6" /> Weekly Meal Plan
                </h2>

                <div className="space-y-4">
                    {data.weeklySchedule.map((dayPlan: DayPlan, idx: number) => (
                        <details key={idx} className="group glass-card rounded-3xl overflow-hidden" open={idx === 0}>
                            <summary className="flex justify-between items-center p-6 cursor-pointer hover:bg-gray-50 dark:hover:bg-white/5 transition-all list-none">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold">
                                        {idx + 1}
                                    </div>
                                    <span className="text-xl font-bold">{dayPlan.day}</span>
                                </div>
                                <ChevronDown className="w-5 h-5 transition-transform group-open:rotate-180" />
                            </summary>
                            <div className="p-6 pt-0 space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {dayPlan.meals.map((meal: DietMeal, midx: number) => (
                                        <div key={midx} className="p-5 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10 flex flex-col gap-3">
                                            <div className="flex justify-between items-start">
                                                <span className="px-3 py-1 bg-white dark:bg-gray-800 rounded-full text-[10px] font-black uppercase tracking-wider shadow-sm">
                                                    {meal.type} • {meal.time}
                                                </span>
                                                <span className="text-xs font-bold text-emerald-600">{meal.nutrition.calories} kcal</span>
                                            </div>
                                            <h4 className="font-bold text-gray-800 dark:text-gray-100">{meal.mealName}</h4>
                                            <div className="text-xs text-gray-500 dark:text-gray-400">
                                                <h5 className="font-black mb-1 opacity-50 uppercase tracking-tighter">Ingredients</h5>
                                                <ul className="list-disc list-inside">
                                                    {meal.ingredients.slice(0, 3).map((ing: string, i: number) => <li key={i}>{ing}</li>)}
                                                    {meal.ingredients.length > 3 && <li>+ {meal.ingredients.length - 3} more</li>}
                                                </ul>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </details>
                    ))}
                </div>
            </div>

            {/* Shopping List & Tips */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 px-4 pb-12">
                <div className="space-y-4">
                    <h3 className="text-xl font-black flex items-center gap-2">
                        <ShoppingCart className="text-blue-500" /> Shopping List
                    </h3>
                    <div className="glass-card p-6 rounded-3xl">
                        <ul className="space-y-2">
                            {data.shoppingList.map((item: string, i: number) => (
                                <li key={i} className="flex gap-3 items-center text-sm font-medium">
                                    <div className="w-2 h-2 rounded-full bg-blue-500" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="space-y-4">
                    <h3 className="text-xl font-black flex items-center gap-2">
                        <Lightbulb className="text-orange-500" /> Expert Tips
                    </h3>
                    <div className="glass-card p-6 rounded-3xl">
                        <ul className="space-y-3">
                            {data.tips.map((tip: string, i: number) => (
                                <li key={i} className="flex gap-3 text-sm text-gray-600 dark:text-gray-400 font-medium leading-relaxed">
                                    <Zap className="w-5 h-5 text-orange-500 flex-none" />
                                    {tip}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>

            {/* Warnings */}
            {data.warnings && data.warnings.length > 0 && (
                <div className="mx-4 p-6 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-3xl flex gap-4">
                    <AlertTriangle className="text-red-500 w-8 h-8 flex-none" />
                    <div className="space-y-1">
                        <h4 className="font-bold text-red-800 dark:text-red-400">Health & Safety Warnings</h4>
                        <ul className="text-sm text-red-700 dark:text-red-300 list-disc list-inside">
                            {data.warnings.map((warn: string, i: number) => <li key={i}>{warn}</li>)}
                        </ul>
                    </div>
                </div>
            )}
        </motion.div>
    );
}
