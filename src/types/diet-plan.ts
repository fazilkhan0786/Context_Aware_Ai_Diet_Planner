/**
 * AI Diet Plan Generator - Types & Interfaces
 * 
 * @author Fazilkhan Malek
 * @email malekfazilkhan07@gmail.com
 * @github https://github.com/fazilkhan0786
 * @created 2026
 * @license MIT with Attribution
 * @description Type definitions for form data and generated diet plans
 */

export interface DietMeal {
    time: string;
    type: string;
    mealName: string;
    ingredients: string[];
    instructions: string;
    nutrition: {
        calories: number;
        protein: string;
    };
}

export interface DayPlan {
    day: string;
    meals: DietMeal[];
}

export interface DietPlanResult {
    title: string;
    summary: string;
    bmiInfo: {
        bmi: number;
        category: string;
        targetWeightRange: string;
    };
    dailyMacroTargets: {
        calories: number;
        protein: string;
        carbs: string;
        fats: string;
    };
    weeklySchedule: DayPlan[];
    tips: string[];
    shoppingList: string[];
    warnings: string[];
}

export interface DietFormData {
    age: string;
    gender: string;
    weight: string;
    height: string;
    dietType: string;
    nonVegDays?: string[]; // Array of days they eat non-veg
    allergies: string;
    activityLevel: string;
    goal: string;
    cuisine: string;
    skipTimes: string;
    budget: string;
    additionalContext: string;
}
