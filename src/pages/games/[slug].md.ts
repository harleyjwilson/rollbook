import type { APIRoute } from 'astro';
import { formatGameMarkdown } from '../../data/game-markdown';
import { getGameStaticPaths, type GameStaticProps } from '../../data/game-static-paths';

/** Generate a Markdown file at each game slug with a .md suffix. */
export const getStaticPaths = getGameStaticPaths;

/** Serve the raw game Markdown as plain text so browsers can display it inline. */
export const GET: APIRoute<GameStaticProps> = ({ props: { game } }) => {
	return new Response(formatGameMarkdown(game), {
		headers: { 'Content-Type': 'text/plain; charset=utf-8' },
	});
};
