import { ArrowUpRight } from 'lucide-react'
import { GITHUB } from '../../data/site'
import { useGithubData } from '../../hooks/useGithubData'

type Props = { data: ReturnType<typeof useGithubData> }

export default function GithubSection({ data }: Props) {
  const { repoCount, recentRepos, languageTotals, status } = data
  const largestLanguageCount = languageTotals[0]?.[1] ?? 1
  return (
    <section className="section github-section">
      <div className="container reveal">
        <div className="github-intro"><div><p className="eyebrow">06 — GITHUB / LIVE</p><h2>Evidence in the <span>open.</span></h2></div><a className="button button-secondary" href={GITHUB} target="_blank" rel="noreferrer">Visit GitHub <ArrowUpRight size={18} /></a></div>
        <div className="github-grid">
          <article className="github-stat"><span>PUBLIC REPOSITORIES</span><b>{repoCount ?? '—'}</b><p>{status === 'loading' ? 'Checking GitHub…' : status === 'error' ? 'Live data is temporarily unavailable.' : 'Live count from GitHub’s public API.'}</p></article>
          <article className="github-calendar"><div><span>PUBLIC CONTRIBUTION ACTIVITY</span><small>Live GitHub contribution chart</small></div><img src="https://ghchart.rshah.org/shaikfayaz14-fs" alt="Shaik Fayaz public GitHub contribution activity" loading="lazy" /></article>
          <article className="repo-activity"><div><span>RECENTLY UPDATED</span><small>Public API</small></div>{status === 'ready' ? <ul>{recentRepos.map((repo) => <li key={repo.name}><a href={repo.html_url} target="_blank" rel="noreferrer"><b>{repo.name}</b><span>{repo.language || 'Code'} <ArrowUpRight size={13} /></span></a><time>{new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric' }).format(new Date(repo.updated_at))}</time></li>)}</ul> : <p className="github-fallback">{status === 'error' ? 'GitHub’s API is currently unavailable. Use the profile link for live activity.' : 'Loading recent activity…'}</p>}</article>
          <article className="language-stats"><div><span>LANGUAGE SIGNALS</span><small>Primary language · repo count</small></div>{languageTotals.length ? <ul>{languageTotals.map(([language, count]) => <li key={language}><b>{language}</b><i style={{ width: `${Math.max(8, (count / largestLanguageCount) * 100)}%` }} /><span>{count} {count === 1 ? 'repo' : 'repos'}</span></li>)}</ul> : <p className="github-fallback">{status === 'error' ? 'Unavailable while GitHub is rate-limited.' : 'Reading public repository metadata…'}</p>}</article>
        </div>
      </div>
    </section>
  )
}
