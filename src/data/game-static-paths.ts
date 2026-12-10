import type { GetStaticPaths, InferGetStaticPropsType } from 'astro';
import { getCollection } from 'astro:content';

/** Use the same validated game data and filename slug for each static representation. */
export const getGameStaticPaths = (async () => {
	const games = await getCollection('games');
	return games.map(({ id, data }) => ({
		params: { slug: id },
		props: { game: data },
	}));
}) satisfies GetStaticPaths;

/** Props passed to static game endpoints by getGameStaticPaths. */
export type GameStaticProps = InferGetStaticPropsType<typeof getGameStaticPaths>;
