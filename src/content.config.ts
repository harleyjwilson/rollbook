import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { validateGameJson } from './data/game-json-validation';

const games = defineCollection({
	loader: glob({
		base: './src/data/games',
		pattern: '*.json',
		generateId: ({ entry }) => {
			const slug = entry.replace(/\.json$/, '');
			if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
				throw new Error(`Invalid game filename: ${entry}. Use lowercase words separated by hyphens.`);
			}
			return slug;
		},
	}),
	schema: z.unknown().transform((input, context) => {
		const result = validateGameJson(input);
		if (result.valid) return result.game;

		for (const { path, message } of result.issues) {
			context.addIssue({ code: 'custom', message: `${path}: ${message}` });
		}
		return z.NEVER;
	}),
});

/** Public games are loaded and validated at build time from one JSON file per game. */
export const collections = { games };
