import { useEffect, useState } from 'react'

const pushTime = new Intl.DateTimeFormat(undefined, {
  dateStyle: 'medium',
  timeStyle: 'short',
})

export default function Repositories() {
  const [repos, setRepos] = useState([])
  const [status, setStatus] = useState('Loading repositories…')

  useEffect(() => {
    const controller = new AbortController()
    async function loadRepositories() {
      try {
        const response = await fetch(
          'https://api.github.com/users/leinardluces/repos?sort=pushed&per_page=3',
          { signal: controller.signal }
        )
        if (!response.ok) throw new Error('GitHub unavailable')
        const data = await response.json()
        setRepos(data)
        setStatus(data.length ? '' : 'No public repositories yet.')
      } catch {
        if (!controller.signal.aborted) setStatus('Unable to load recent repositories.')
      }
    }
    loadRepositories()
    return () => controller.abort()
  }, [])

  return (
    <aside className="mt-12">
      <div className="label mb-4 flex flex-wrap justify-between gap-4">
        <h3 className="label">Latest repositories</h3>
        <a className="accent" href="https://github.com/leinardluces?tab=repositories">All repositories ↗</a>
      </div>
      <p role="status">{status}</p>
      <ul>
        {repos.map(({ id, html_url, name, language, pushed_at }) => (
          <li key={id} className="border-t border-current/25">
            <a href={html_url} className="flex flex-wrap items-center justify-between gap-2 py-4">
              <strong className="wrap-anywhere">{name} ↗</strong>
              {language && language !== 'JavaScript' && <span className="label">{language}</span>}
              {pushed_at && (
                <time dateTime={pushed_at} className="text-sm sm:ml-auto sm:text-right">
                  Last pushed {pushTime.format(new Date(pushed_at))}
                </time>
              )}
            </a>
          </li>
        ))}
      </ul>
    </aside>
  )
}
