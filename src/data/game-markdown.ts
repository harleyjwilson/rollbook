import type { GameJson } from './game-json-validation';

function escapeGameMarkdownText(text: string): string {
	return text
		.replace(/\r\n?/g, '\n')
		.trim()
		.replace(/^[ \t]+/gm, '')
		.replace(/[\\`*_[\]<>#&|~]/g, '\\$&')
		.replace(/^([-+=]|\d+[.)])/gm, (marker) => marker.replace(/.$/, '\\$&'));
}

function gameMarkdownInlineText(text: string): string {
	return escapeGameMarkdownText(text.replace(/\s+/g, ' '));
}

function gameMarkdownField(label: string, text: string): string {
	return `**${label}**\n\n${escapeGameMarkdownText(text)}`;
}

/** Format the public game details as Markdown, treating game text as literal text. */
export function formatGameMarkdown(game: GameJson): string {
	const blocks = [`# ${gameMarkdownInlineText(game.title)}`, escapeGameMarkdownText(game.description)];

	if (game.tags?.length) {
		blocks.push('## Tags', game.tags.map((tag) => `- ${gameMarkdownInlineText(tag)}`).join('\n'));
	}

	blocks.push('## How to play');
	for (const instruction of game.instructions) {
		blocks.push(
			`### ${gameMarkdownInlineText(instruction.name)}`,
			gameMarkdownField('Starting condition', instruction.startingCondition),
			gameMarkdownField('Tasks', instruction.tasks),
		);
		if (instruction.winConditions) {
			blocks.push(gameMarkdownField('Win conditions', instruction.winConditions));
		}
		if (instruction.constraints) {
			blocks.push(gameMarkdownField('Constraints', instruction.constraints));
		}
	}

	if (game.source) {
		const credit = typeof game.source === 'string'
			? escapeGameMarkdownText(game.source)
			: `[${gameMarkdownInlineText(game.source.name)}](<${game.source.url.replace(/&/g, '&amp;')}>)`;
		blocks.push('## Source', credit);
	}

	return `${blocks.join('\n\n')}\n`;
}
