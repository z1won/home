import type { PageLoad } from './$types';
import type { GitHubRepository } from '$lib/github';

export interface DashboardData {
  repositories: GitHubRepository[];
  error: string | null;
}

export const load: PageLoad = async ({ fetch }) => {
  try {
    const response = await fetch(
      'https://api.github.com/users/z1won/repos?sort=updated&per_page=100&type=owner',
      { headers: { Accept: 'application/vnd.github+json' } }
    );
    if (!response.ok) throw new Error(`GitHub API returned ${response.status}`);
    const repositories = (await response.json()) as GitHubRepository[];
    return { repositories: repositories.filter((repo) => !repo.fork), error: null };
  } catch (error) {
    return {
      repositories: [],
      error: error instanceof Error ? error.message : 'Unable to load GitHub repositories.'
    };
  }
};
