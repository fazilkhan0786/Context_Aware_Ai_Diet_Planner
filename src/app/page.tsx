/**
 * AI Diet Plan Generator - Main Application Page
 * 
 * @author Fazilkhan Malek
 * @email malekfazilkhan07@gmail.com
 * @github https://github.com/fazilkhan0786
 * @created 2026
 * @license MIT with Attribution
 * @description Main entry point for the Context-Aware AI Diet Planner
 */

"use client";

import React, { useState } from "react";
import { DietInput } from "@/components/DietInput";
import { DietResultCard } from "@/components/DietResultCard";
import {
  Sparkles,
  Apple,
  Leaf,
  ChevronLeft
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { DietFormData, DietPlanResult } from "@/types/diet-plan";

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<DietPlanResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (formData: DietFormData) => {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch("/api/generate-diet", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to generate plan");
      }

      setResult(data);
      // Scroll to result after generation
      setTimeout(() => {
        window.scrollTo({ top: window.innerHeight * 0.5, behavior: "smooth" });
      }, 100);
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : "An unexpected error occurred";
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative min-h-screen bg-gradient-to-br from-emerald-50 via-white to-green-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 overflow-x-hidden">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
            x: [0, 50, 0],
            y: [0, 30, 0]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-200/30 dark:bg-emerald-900/10 rounded-full blur-[100px]"
        />
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            rotate: [0, -45, 0],
            x: [0, -30, 0],
            y: [0, 60, 0]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-green-200/30 dark:bg-green-900/10 rounded-full blur-[100px]"
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 py-12 md:py-20">
        {/* Header */}
        <header className="text-center mb-16 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-center gap-3"
          >
            <div className="relative">
              <div className="absolute -inset-2 bg-emerald-400 blur-lg opacity-30 animate-pulse rounded-full" />
              <Apple className="w-12 h-12 text-emerald-600 dark:text-emerald-400 relative" />
              <Sparkles className="absolute -top-2 -right-2 w-6 h-6 text-yellow-400 animate-bounce" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <h1 className="text-5xl md:text-7xl font-black tracking-tight text-gray-900 dark:text-white mb-4">
              Context-Aware <br />
              <span className="bg-gradient-to-r from-emerald-600 to-green-500 bg-clip-text text-transparent italic">
                AI Diet Planner
              </span>
            </h1>
            <p className="text-gray-500 dark:text-gray-400 text-lg max-w-2xl mx-auto font-medium">
              Precision nutrition powered by your lifestyle. Tell us everything,
              and we&apos;ll build the perfect fuel for your journey.
            </p>
          </motion.div>
        </header>

        {/* Error Message */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="max-w-2xl mx-auto mb-8 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-2xl flex items-center gap-3 text-red-700 dark:text-red-400 font-bold"
            >
              <div className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
              {error}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Content Section */}
        <div className="space-y-20">
          {!result ? (
            <DietInput onGenerate={handleGenerate} loading={loading} />
          ) : (
            <div className="space-y-12">
              <div className="flex justify-center">
                <button
                  onClick={() => setResult(null)}
                  className="flex items-center gap-2 text-sm font-black uppercase tracking-widest text-emerald-600 hover:text-emerald-700 transition-all group"
                >
                  <ChevronLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                  Generate New Plan
                </button>
              </div>
              <DietResultCard data={result} />
            </div>
          )}
        </div>

        {/* Footer */}
        <footer className="mt-32 pt-12 border-t border-gray-100 dark:border-gray-800 text-center">
          <div className="flex items-center justify-center gap-2 text-gray-400 font-bold uppercase tracking-tighter text-sm mb-4">
            <Leaf className="w-4 h-4" /> Built with Precision AI
          </div>
          <p className="text-xs text-gray-400">
            Consult with a doctor before starting any new diet or exercise program.
          </p>
        </footer>
      </div>
    </main>
  );
}
