import { useEffect, useState } from 'react'
import { GITHUB_API } from '../data/site'
import type { GitHubRepository, GitHubStatus } from '../types'

export function useGithubData() {
  const [repoCount, setRepoCount] = useState<number | null>(null)
  const [recentRepos, setRecentRepos] = useState<GitHubRepository[]>([])
  const [languageTotals, setLanguageTotals] = useState<[string, number][]>([])
  const [status, setStatus] = useState<GitHubStatus>('loading')

  useEffect(() => {
    const controller = new AbortController()

    async function loadRepositories() {
      try {
        const response = await fetch(
          GITHUB_API + '/repos?per_page=100&sort=updated',
          {
            headers: { Accept: 'application/vnd.github+json' },
            signal: controller.signal,
          },
        )
        if (!response.ok) throw new Error('GitHub API unavailable')

        const repositories = await response.json() as GitHubRepository[]
        const originalRepositories = repositories.filter((repository) => !repository.fork)
        setRepoCount(originalRepositories.length)
        setRecentRepos(originalRepositories.slice(0, 4))

        const languageCounts = new Map<string, number>()
        originalRepositories.forEach((repository) => {
          if (repository.language) {
            languageCounts.set(repository.language, (languageCounts.get(repository.language) || 0) + 1)
          }
        })
        setLanguageTotals(
          Array.from(languageCounts.entries())
            .sort((first, second) => second[1] - first[1])
            .slice(0, 5),
        )
        setStatus('ready')
      } catch {
        if (!controller.signal.aborted) setStatus('error')
      }
    }

    void loadRepositories()
    return () => controller.abort()
  }, [])

  return { repoCount, recentRepos, languageTotals, status }
}
