import { useMemo, useRef, useState } from 'react'

import Repositories from './Repositories'

const projects = [
  {
    title: 'Luces Out Blog', course: 'WEBPROG', category: 'Web',
    tags: ['HTML', 'CSS', 'CSS Grid'],
    description: 'A responsive film review blog for readers on phones and desktops.',
    detail: 'I used CSS Grid to arrange the reviews so that the layout adapts to the width of the reader’s screen.',
  },
  {
    title: 'Taguig Scholarship Portal', course: 'USERDES', category: 'Web',
    tags: ['JavaScript', 'CSS'],
    description: 'An interactive website based on our team’s scholarship portal design.',
    detail: 'The challenge was translating our USERDES screens into a working site where students could navigate between sections.',
    source: 'https://github.com/leinardluces/IT252-webprog-taguig-scholarship-portal',
  },
  {
    title: 'The Matrix', course: 'DASTRUCT', category: 'Python',
    tags: ['Python', 'Streamlit'],
    description: 'A hospital queue management system built for data structures class.',
    detail: 'This project applies the queue data structure to a hospital waiting line. Streamlit provides the interface for the Python program.',
  },
]

function ProjectCard({ title, course, tags, description, detail, source }) {
  const dialog = useRef(null)
  return (
    <article className="flex flex-col border p-6">
      <p className="label accent">{course}</p>
      <h3 className="mt-5 text-3xl font-black tracking-tight">{title}</h3>
      <p className="my-4 grow">{description}</p>
      <ul className="mb-6 flex flex-wrap gap-2">
        {tags.map(tag => <li className="rounded-full border px-3 py-1 text-sm" key={tag}>{tag}</li>)}
      </ul>
      <div className="label flex flex-wrap justify-between gap-4 border-t pt-5">
        <button onClick={() => dialog.current.showModal()}>View details +</button>
        {source ? <a href={source}>Source ↗</a> :
          <a href={`mailto:lucesleinard@gmail.com?subject=${encodeURIComponent('Demo request for ' + title)}`}>Request demo ↗</a>}
      </div>
      <dialog ref={dialog} aria-label={title} className="m-auto max-w-[min(90vw,30rem)] bg-(--paper) p-8 text-inherit backdrop:bg-black/65">
        <h3 className="text-3xl font-bold">{title}</h3>
        <p className="my-6">{detail}</p>
        <form method="dialog"><button className="cta label">Close</button></form>
      </dialog>
    </article>
  )
}

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const visible = useMemo(() => projects.filter(project =>
    filter === 'All' || project.category === filter
  ), [filter])

  return (
    <section id="projects" className="border-t py-16">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-6">
        <h2>Projects<span className="accent">.</span></h2>
        <div className="flex flex-wrap gap-2">
          {['All', 'Web', 'Python'].map(category => (
            <button className="label rounded-full border px-4 py-3 aria-pressed:bg-(--ink) aria-pressed:text-(--paper)"
              key={category} aria-pressed={category === filter}
              onClick={() => setFilter(category)}>{category}</button>
          ))}
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {visible.map(project => <ProjectCard key={project.title} {...project} />)}
      </div>
      <Repositories />
    </section>
  )
}

