import Ajv2020 from 'ajv/dist/2020.js';
import addFormats from 'ajv-formats';
import gameSchema from '../../schemas/game.schema.json' with { type: 'json' };

/** Validated game JSON; player instructions are displayed in array order. */
export interface GameJson {
	$schema?: string;
	title: string;
	description: string;
	tags?: string[];
	/** Publication timestamp in UTC, ending in Z. */
	publishedAt: string;
	source?: string | { name: string; url: string };
	instructions: {
		name: string;
		startingCondition: string;
		tasks: string;
		winConditions?: string;
		constraints?: string;
	}[];
}

type GameJsonValidation =
	| { valid: true; game: GameJson }
	| { valid: false; issues: { path: string; message: string }[] };

const gameJsonValidator = new Ajv2020({ allErrors: true, ownProperties: true });
addFormats(gameJsonValidator, ['date-time', 'uri']);
const matchesGameSchema = gameJsonValidator.compile<GameJson>(gameSchema);

/** Validates parsed game JSON against the checked-in schema, without fetching any user-supplied schema references. */
export function validateGameJson(input: unknown): GameJsonValidation {
	if (matchesGameSchema(input)) {
		const { source } = input;
		// A valid URI can still have a host or port that browsers reject.
		if (source && typeof source === 'object' && !URL.canParse(source.url)) {
			return {
				valid: false,
				issues: [{ path: '/source/url', message: 'Source URL must be a valid HTTPS link that browsers can open.' }],
			};
		}
		return { valid: true, game: input };
	}

	return {
		valid: false,
		issues: (matchesGameSchema.errors ?? []).map((issue) => ({
			path: issue.instancePath || '/',
			message: issue.message ?? 'Invalid value.',
		})),
	};
}
