import type { APIRoute } from 'astro';
import { getGameStaticPaths, type GameStaticProps } from '../../data/game-static-paths';

/** Generate a JSON file at each game slug with a .json suffix. */
export const getStaticPaths = getGameStaticPaths;

/** Return the validated game JSON without the repository-local schema hint. */
export const GET: APIRoute<GameStaticProps> = ({ props: { game } }) => {
	const { $schema: _schema, ...gameData } = game;
	return new Response(`${JSON.stringify(gameData, null, 2)}\n`, {
		headers: { 'Content-Type': 'application/json; charset=utf-8' },
	});
};
