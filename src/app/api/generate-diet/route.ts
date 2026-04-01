/**
 * AI Diet Plan Generator - Diet Generation API
 * 
 * @author Fazilkhan Malek
 * @email malekfazilkhan07@gmail.com
 * @github https://github.com/fazilkhan0786
 * @created 2026
 * @license MIT with Attribution
 * @description API endpoint to generate personalized diet plans using Groq AI
 */

import { NextRequest, NextResponse } from 'next/server';
import Groq from 'groq-sdk';
import { z } from 'zod';
import { SERVER_SETTINGS } from '@/settings';
import { DietPlanResult } from '@/types/diet-plan';

const DietPlanSchema = z.object({
    title: z.string(),
    summary: z.string(),
    bmiInfo: z.object({
        bmi: z.number(),
        category: z.string(),
        targetWeightRange: z.string(),
    }),
    dailyMacroTargets: z.object({
        calories: z.number(),
        protein: z.string(),
        carbs: z.string(),
        fats: z.string(),
    }),
    weeklySchedule: z.array(z.object({
        day: z.string(),
        meals: z.array(z.object({
            time: z.string(),
            type: z.string(), // Breakfast, Lunch, Snack, Dinner
            mealName: z.string(),
            ingredients: z.array(z.string()),
            instructions: z.string(),
            nutrition: z.object({
                calories: z.number(),
                protein: z.string(),
            })
        }))
    })),
    tips: z.array(z.string()),
    shoppingList: z.array(z.string()),
    warnings: z.array(z.string()),
});

const groq = new Groq({
    apiKey: SERVER_SETTINGS.groqApiKey,
});

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const {
            age,
            gender,
            weight,
            height,
            activityLevel,
            goal,
            dietType, // Veg, Non-Veg, Both
            nonVegDays, // Specific days for non-veg
            allergies,
            cuisine,
            skipTimes, // e.g., "Breakfast", "Intermittent Fasting"
            budget,
            additionalContext
        } = body;

        // Basic validation
        if (!weight || !height || !age) {
            return NextResponse.json({ error: 'Physical metrics (weight, height, age) are required' }, { status: 400 });
        }

        const prompt = `
You are an expert nutritionist and AI dietician. Generate a highly personalized and context-aware diet plan for the following user:

USER CONTEXT:
- Age: ${age}
- Gender: ${gender}
- Weight: ${weight} kg
- Height: ${height} cm
- Activity Level: ${activityLevel}
- Goal: ${goal}
- Diet Preference: ${dietType} ${nonVegDays && nonVegDays.length > 0 ? `(Non-Veg only on: ${nonVegDays.join(', ')})` : ''}
- Allergies/Intolerances: ${allergies || 'None'}
- Preferred Cuisine: ${cuisine || 'Any'}
- Meal Timings/Skip Times: ${skipTimes || 'None'}
- Monthly Budget: ${budget || 'Not specified'}
- Additional Info: ${additionalContext || 'None'}

INSTRUCTIONS:
1. Calculate BMI and recommend a target weight range.
2. Calculate Daily Caloric Needs (TDEE) based on user goal.
3. Provide a 7-day meal plan (weeklySchedule) following the diet type, allergies, and budget.
4. **NON-VEG LOGIC**:
   - If Diet Preference is "veg", provide ONLY vegetarian meals.
   - If Diet Preference is "non-veg" or "both", ONLY include non-veg meals on the days specified: ${nonVegDays && nonVegDays.length > 0 ? nonVegDays.join(', ') : 'If no days are specified, distribute non-veg meals balanceably (2-3 times a week)'}. 
   - All other days MUST be strictly vegetarian.
5. **CRITICAL MEAL LOGIC**: Even if the user specifies a "skip time", you MUST still provide a total of **THREE** main meals per day by shifting the timings.
6. **SNACK LOGIC**: Occasionally (2-3 times a week), add healthy snacks.
6. Include a shopping list and specific tips for the goal and budget.
6. Provide specific warnings if the user has allergies.
7. SEVERITY: If the goal is extreme, provide health warnings.

Output ONLY in JSON format following this structure:
{
  "title": "personalized plan title",
  "summary": "concise overview of the strategy",
  "bmiInfo": { "bmi": number, "category": "string", "targetWeightRange": "string" },
  "dailyMacroTargets": { "calories": number, "protein": "string", "carbs": "string", "fats": "string" },
  "weeklySchedule": [
    {
      "day": "Day 1",
      "meals": [
        { "time": "8:00 AM", "type": "Breakfast", "mealName": "string", "ingredients": ["string"], "instructions": "string", "nutrition": { "calories": number, "protein": "string" } }
      ]
    }
  ],
  "tips": ["string"],
  "shoppingList": ["string"],
  "warnings": ["string"]
}

FINAL RULES:
- Use realistic portion sizes.
- Ensure variety across days.
- Respond ONLY with JSON.
    `;

        const chatCompletion = await groq.chat.completions.create({
            messages: [{ role: 'user', content: prompt }],
            model: 'llama-3.1-8b-instant',
            temperature: 0.3,
            max_completion_tokens: 3000,
            response_format: { type: 'json_object' },
        });

        const content = chatCompletion.choices?.[0]?.message?.content;
        if (!content) {
            throw new Error('No content returned from AI');
        }

        const parsedData = DietPlanSchema.parse(JSON.parse(content)) as DietPlanResult;
        return NextResponse.json(parsedData, { status: 200 });

    } catch (error: unknown) {
        const errorMessage = error instanceof Error ? error.message : 'Failed to generate diet plan';
        return NextResponse.json(
            { error: errorMessage },
            { status: 500 }
        );
    }
}
