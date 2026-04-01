/**
 * AI Diet Plan Generator - Application Settings
 * 
 * @author Fazilkhan Malek
 * @email malekfazilkhan07@gmail.com
 * @github https://github.com/fazilkhan0786
 * @created 2026
 * @license MIT with Attribution
 * @description Configuration for environment variables and global settings
 */

import { z } from 'zod';

export const ZServerSettings = z.object({
    groqApiKey: z.string().min(1, "Groq API Key is required")
});

export const SERVER_SETTINGS = ZServerSettings.parse({
    groqApiKey: process.env['GROQ_API_KEY'] || ''
});
