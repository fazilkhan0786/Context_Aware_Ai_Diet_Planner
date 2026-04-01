/**
 * AI Diet Plan Generator - Diet Input Component
 * 
 * @author Fazilkhan Malek
 * @email malekfazilkhan07@gmail.com
 * @github https://github.com/fazilkhan0786
 * @created 2026
 * @license MIT with Attribution
 * @description Multi-step form for collecting comprehensive user diet context
 */

"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    User,
    Dumbbell,
    Utensils,
    Clock,
    ChevronRight,
    ChevronLeft,
    Sparkles,
    Loader2,
    Leaf,
    Apple
} from "lucide-react";
import { cn } from "@/lib/utils";
import { DietFormData } from "@/types/diet-plan";

interface DietInputProps {
    onGenerate: (data: DietFormData) => void;
    loading: boolean;
}

const steps = [
    { id: 1, title: "Physical Profile", icon: User },
    { id: 2, title: "Dietary Preferences", icon: Utensils },
    { id: 3, title: "Goals & Lifestyle", icon: Dumbbell },
    { id: 4, title: "Timing & Context", icon: Clock },
];

export function DietInput({ onGenerate, loading }: DietInputProps) {
    const [currentStep, setCurrentStep] = useState(1);
    const [formData, setFormData] = useState<DietFormData>({
        age: "",
        gender: "male",
        weight: "",
        height: "",
        dietType: "veg",
        nonVegDays: [],
        allergies: "",
        activityLevel: "moderate",
        goal: "maintenance",
        cuisine: "any",
        skipTimes: "",
        budget: "",
        additionalContext: ""
    });

    const updateFormData = (field: keyof DietFormData, value: string | string[]) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, steps.length));
    const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 1));

    const isStepValid = () => {
        if (currentStep === 1) return formData.age && formData.weight && formData.height;
        return true;
    };

    return (
        <div className="w-full max-w-2xl mx-auto">
            {/* Progress Bar */}
            <div className="mb-8 flex justify-between items-center px-4">
                {steps.map((step) => {
                    const Icon = step.icon;
                    const isActive = currentStep >= step.id;
                    return (
                        <div key={step.id} className="flex flex-col items-center gap-2">
                            <div className={cn(
                                "w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500",
                                isActive ? "bg-primary text-white shadow-lg shadow-emerald-200 dark:shadow-emerald-900/20" : "bg-gray-100 dark:bg-gray-800 text-gray-400"
                            )}>
                                <Icon className="w-5 h-5" />
                            </div>
                            <span className={cn("text-xs font-medium", isActive ? "text-primary" : "text-gray-400")}>
                                {step.title}
                            </span>
                        </div>
                    );
                })}
            </div>

            <div className="glass-card rounded-[2rem] p-8 min-h-[450px] flex flex-col relative overflow-hidden">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentStep}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.4, ease: "easeInOut" }}
                        className="flex-grow"
                    >
                        {currentStep === 1 && (
                            <div className="space-y-6">
                                <h2 className="text-2xl font-bold flex items-center gap-2">
                                    <User className="text-primary" /> Basic Information
                                </h2>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-600 dark:text-gray-400">Age</label>
                                        <input
                                            type="number"
                                            placeholder="e.g. 25"
                                            className="w-full bg-white/50 dark:bg-black/20 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 outline-none focus:border-primary transition-all"
                                            value={formData.age}
                                            onChange={(e) => updateFormData("age", e.target.value)}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-600 dark:text-gray-400">Gender</label>
                                        <select
                                            className="w-full bg-white/50 dark:bg-black/20 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 outline-none focus:border-primary transition-all"
                                            value={formData.gender}
                                            onChange={(e) => updateFormData("gender", e.target.value)}
                                        >
                                            <option value="male">Male</option>
                                            <option value="female">Female</option>
                                            <option value="other">Other</option>
                                        </select>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-600 dark:text-gray-400">Weight (kg)</label>
                                        <input
                                            type="number"
                                            placeholder="70"
                                            className="w-full bg-white/50 dark:bg-black/20 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 outline-none focus:border-primary transition-all"
                                            value={formData.weight}
                                            onChange={(e) => updateFormData("weight", e.target.value)}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-600 dark:text-gray-400">Height (cm)</label>
                                        <input
                                            type="number"
                                            placeholder="175"
                                            className="w-full bg-white/50 dark:bg-black/20 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 outline-none focus:border-primary transition-all"
                                            value={formData.height}
                                            onChange={(e) => updateFormData("height", e.target.value)}
                                        />
                                    </div>
                                </div>
                            </div>
                        )}

                        {currentStep === 2 && (
                            <div className="space-y-6">
                                <h2 className="text-2xl font-bold flex items-center gap-2">
                                    <Utensils className="text-primary" /> Dietary Preferences
                                </h2>
                                <div className="space-y-4">
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                                        {[
                                            { id: "veg", label: "Vegetarian", icon: Leaf },
                                            { id: "non-veg", label: "Non-Veg", icon: Apple },
                                            { id: "both", label: "Both (Veg & Non-Veg)", icon: Sparkles },
                                        ].map((type) => (
                                            <button
                                                key={type.id}
                                                onClick={() => updateFormData("dietType", type.id)}
                                                className={cn(
                                                    "flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all",
                                                    formData.dietType === type.id
                                                        ? "border-primary bg-primary/5 text-primary"
                                                        : "border-gray-100 dark:border-white/10 hover:border-primary/50 text-gray-500"
                                                )}
                                            >
                                                <type.icon className="w-6 h-6" />
                                                <span className="text-xs font-bold">{type.label}</span>
                                            </button>
                                        ))}
                                    </div>

                                    {(formData.dietType === "non-veg" || formData.dietType === "both") && (
                                        <motion.div
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: "auto" }}
                                            className="space-y-3 p-4 bg-gray-50 dark:bg-white/5 rounded-2xl border border-dashed border-gray-200 dark:border-white/10"
                                        >
                                            <label className="text-xs font-black uppercase tracking-wider text-gray-400">Which days do you eat Non-Veg?</label>
                                            <div className="flex flex-wrap gap-2">
                                                {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (
                                                    <button
                                                        key={day}
                                                        onClick={() => {
                                                            const currentDays = formData.nonVegDays || [];
                                                            const newDays = currentDays.includes(day)
                                                                ? currentDays.filter(d => d !== day)
                                                                : [...currentDays, day];
                                                            updateFormData("nonVegDays", newDays);
                                                        }}
                                                        className={cn(
                                                            "px-3 py-1.5 rounded-lg border transition-all text-[11px] font-bold uppercase",
                                                            formData.nonVegDays?.includes(day)
                                                                ? "bg-primary text-white border-primary shadow-sm"
                                                                : "bg-white dark:bg-black/40 border-gray-200 dark:border-gray-700 text-gray-500 hover:border-primary/50"
                                                        )}
                                                    >
                                                        {day}
                                                    </button>
                                                ))}
                                            </div>
                                            <p className="text-[10px] text-gray-400 italic">Leave empty if it varies daily.</p>
                                        </motion.div>
                                    )}

                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-600 dark:text-gray-400">Allergies / Medical Conditions</label>
                                        <textarea
                                            placeholder="e.g. Peanuts, Gluten, Dairy intolerace, Diabetes..."
                                            className="w-full bg-white/50 dark:bg-black/20 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 outline-none focus:border-primary transition-all min-h-[100px] resize-none"
                                            value={formData.allergies}
                                            onChange={(e) => updateFormData("allergies", e.target.value)}
                                        />
                                    </div>
                                </div>
                            </div>
                        )}

                        {currentStep === 3 && (
                            <div className="space-y-6">
                                <h2 className="text-2xl font-bold flex items-center gap-2">
                                    <Dumbbell className="text-primary" /> Health Goals
                                </h2>
                                <div className="space-y-4">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-600 dark:text-gray-400">Activity Level</label>
                                        <select
                                            className="w-full bg-white/50 dark:bg-black/20 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 outline-none focus:border-primary transition-all"
                                            value={formData.activityLevel}
                                            onChange={(e) => updateFormData("activityLevel", e.target.value)}
                                        >
                                            <option value="sedentary">Sedentary (Office job, little exercise)</option>
                                            <option value="moderate">Moderate (Active 3-4 days a week)</option>
                                            <option value="heavy">Heavy Athlete (Daily hard training)</option>
                                        </select>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-600 dark:text-gray-400">Primary Goal</label>
                                        <div className="grid grid-cols-1 gap-2">
                                            {[
                                                { id: "weight-loss", label: "Lose Weight", desc: "Burn fat and get leaner" },
                                                { id: "maintenance", label: "Maintain Weight", desc: "Stay fit and healthy" },
                                                { id: "muscle-gain", label: "Muscle Gain", desc: "Build strength and mass" },
                                            ].map(goal => (
                                                <button
                                                    key={goal.id}
                                                    onClick={() => updateFormData("goal", goal.id)}
                                                    className={cn(
                                                        "w-full p-4 rounded-2xl border text-left transition-all",
                                                        formData.goal === goal.id
                                                            ? "bg-emerald-50 dark:bg-emerald-900/20 border-primary"
                                                            : "bg-white/50 dark:bg-black/20 border-gray-200 dark:border-gray-700"
                                                    )}
                                                >
                                                    <div className="font-bold text-gray-800 dark:text-gray-100">{goal.label}</div>
                                                    <div className="text-xs text-gray-500 dark:text-gray-400">{goal.desc}</div>
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {currentStep === 4 && (
                            <div className="space-y-6">
                                <h2 className="text-2xl font-bold flex items-center gap-2">
                                    <Clock className="text-primary" /> Timing & Context
                                </h2>
                                <div className="space-y-4">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-600 dark:text-gray-400">Meal Timing / Skip Times</label>
                                        <input
                                            type="text"
                                            placeholder="e.g. Skip Breakfast, Intermittent Fasting 16:8"
                                            className="w-full bg-white/50 dark:bg-black/20 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 outline-none focus:border-primary transition-all"
                                            value={formData.skipTimes}
                                            onChange={(e) => updateFormData("skipTimes", e.target.value)}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-600 dark:text-gray-400">Monthly Budget for Groceries / Food</label>
                                        <input
                                            type="text"
                                            placeholder="e.g. Low, Moderate, High, or specific amount like $500"
                                            className="w-full bg-white/50 dark:bg-black/20 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 outline-none focus:border-primary transition-all"
                                            value={formData.budget}
                                            onChange={(e) => updateFormData("budget", e.target.value)}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-600 dark:text-gray-400">Anything Else? (Context-Aware)</label>
                                        <textarea
                                            placeholder="Additional details that would help the AI provide a better plan..."
                                            className="w-full bg-white/50 dark:bg-black/20 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 outline-none focus:border-primary transition-all min-h-[120px] resize-none"
                                            value={formData.additionalContext}
                                            onChange={(e) => updateFormData("additionalContext", e.target.value)}
                                        />
                                    </div>
                                </div>
                            </div>
                        )}
                    </motion.div>
                </AnimatePresence>

                <div className="mt-auto pt-8 flex gap-3">
                    {currentStep > 1 && (
                        <button
                            onClick={prevStep}
                            className="flex-none p-4 rounded-2xl bg-gray-100 dark:bg-gray-800 text-gray-600 hover:bg-gray-200 transition-all"
                        >
                            <ChevronLeft />
                        </button>
                    )}

                    {currentStep < steps.length ? (
                        <button
                            onClick={nextStep}
                            disabled={!isStepValid()}
                            className="flex-grow py-4 rounded-2xl bg-primary text-white font-bold flex items-center justify-center gap-2 disabled:opacity-50 disabled:grayscale transition-all hover:shadow-lg hover:shadow-emerald-200 dark:hover:shadow-emerald-900/20 active:scale-95"
                        >
                            Continue <ChevronRight className="w-5 h-5" />
                        </button>
                    ) : (
                        <button
                            onClick={() => onGenerate(formData)}
                            disabled={loading}
                            className="flex-grow py-4 rounded-2xl bg-gradient-to-r from-emerald-600 to-green-500 text-white font-bold flex items-center justify-center gap-2 disabled:opacity-50 transition-all hover:shadow-xl active:scale-95"
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="w-5 h-5 animate-spin" /> Generating Plan...
                                </>
                            ) : (
                                <>
                                    <Sparkles className="w-5 h-5" /> Generate My Diet Plan
                                </>
                            )}
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}
