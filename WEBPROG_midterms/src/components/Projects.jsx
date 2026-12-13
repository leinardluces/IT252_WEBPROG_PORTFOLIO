import { useMemo, useRef, useState } from 'react'

import tsaMockup from '../assets/TSAMockup_Image.png'
import tsReact from '../assets/TSReact_Image.jpg'
import weekend from '../assets/WWIDFTLW_Image.jpg'
import personal from '../assets/personalprofile_Image.jpg'
import blog from '../assets/LucesOut_Image.jpg'
import bootstrap from '../assets/TaguigScholarshipBootstrap_Image.jpg'
import expenses from '../assets/MiniExpenseTracker_Image.jpg'
import Repositories from './Repositories'

function activityFolder(number) {
  return `https://asiapacificcollege-my.sharepoint.com/my?id=%2Fpersonal%2Flbluces%5Fstudent%5Fapc%5Fedu%5Fph%2FDocuments%2FWEBPROG%2FLuces%20%2D%20Activity%20${number}&viewid=1e14c6af%2Daf89%2D4558%2Db137%2D368f2a936c55&ga=1`
}

const projects = [
  {
    title: 'Taguig Scholarship Portal App', category: 'Design',
    image: tsaMockup,
    source: 'https://www.figma.com/design/1pKs7Oi4IidBQauIoydGc4/MOBPROG---Personal-Profile--Copy-?node-id=0-1&t=IQdKa1V4Hh7nb4jc-1',
    linkLabel: 'Figma',
    tags: ['Figma'],
    description: 'A UI/UX prototype designed to simplify the scholarship application process for Taguig students.',
    detail: 'Designed as part of my USERDES project, the Taguig Scholarship Portal App is a digital platform concept that allows students to apply for scholarships, track their application progress, access requirements, and stay updated on announcements and disbursements. The project focuses on usability, accessibility, and improving the overall scholarship application experience.',
  },
  {
    title: 'What Will I Do for the Long Weekend?', category: 'Application',
    image: weekend,
    source: activityFolder(1),
    tags: ['HTML5', 'CSS'],
    description: 'A personal essay webpage created using HTML5 and inline CSS, sharing my plans for the long weekend.',
    detail: 'A personal essay about rest, family time, hobbies, and academic responsibilities. The project focuses on fundamental HTML elements, content organization, creative presentation, and basic web styling.',
  },
  {
    title: 'Personal Profile Page', category: 'Application',
    image: personal,
    source: activityFolder(2),
    tags: ['HTML5', 'CSS'],
    description: 'A multi-page personal website showcasing my background, skills, interests, and contact information.',
    detail: 'A personal profile website consisting of About Me, Skills, and Contact pages. The project explores the three types of CSS—inline, internal, and external—while applying website navigation, structured layouts, and visual styling.',
  },
  {
    title: 'Luces Out', category: 'Application',
    image: blog,
    source: activityFolder(3),
    tags: ['HTML5', 'CSS'],
    description: 'A mobile-responsive entertainment review blog featuring personal insights and interpretations of films and anime.',
    detail: 'Luces Out combines my interest in cinema and anime with web development. The website features review articles, categorized content, featured stories, and recommendations. It utilizes CSS Grid to organize content into a responsive editorial-style layout that adapts to different screen sizes.',
  },
  {
    title: 'Taguig Scholarship Portal (Bootstrap)', category: 'Application',
    image: bootstrap,
    source: activityFolder(4),
    tags: ['HTML5', 'CSS', 'Bootstrap', 'JavaScript'],
    description: 'A web-based implementation of my original USERDES scholarship portal prototype using Bootstrap.',
    detail: 'The second iteration of the Taguig Scholarship Portal, transforming the original Figma prototype into a multi-page website. It features scholarship application forms, student records, announcements, requirements, disbursement information, and account settings. The project utilizes Bootstrap components and utilities alongside custom CSS and JavaScript to recreate the original design.',
  },
  {
    title: 'Mini Expense Tracker', category: 'Application',
    image: expenses,
    source: activityFolder(5),
    tags: ['HTML5', 'CSS', 'JavaScript', 'ES6'],
    description: 'An interactive daily expense tracker that allows users to add, remove, and categorize expenses while monitoring their total spending.',
    detail: <>A lightweight Vanilla JavaScript application featuring an expense table, an interactive add-expense modal, category filtering, input validation, and automatic total calculation. The project demonstrates modern JavaScript concepts such as object destructuring, spread operators, DOM manipulation, and array methods including <code>.filter()</code>, <code>.map()</code>, and <code>.reduce()</code>.</>,
  },
  {
    title: 'Taguig Scholarship Portal (Vite+React+Tailwind)', category: 'Application',
    image: tsReact,
    tags: ['React', 'Vite', 'Tailwind CSS', 'JavaScript'],
    description: 'An interactive, component-based redevelopment of my Taguig Scholarship Portal using React, Vite, and Tailwind CSS.',
    detail: 'The third iteration of the Taguig Scholarship Portal, rebuilding the previous Bootstrap implementation into a more interactive and responsive web application. It features simulated account registration and login, scholarship application forms, application progress tracking, editable student records, searchable requirements, announcements, disbursement information, and notification management.\n\nThe project demonstrates reusable React components, props destructuring, state management, dynamic rendering, conditional rendering, and hash-based navigation.',
    linkLabel: 'GitHub',
    source: 'https://github.com/leinardluces/IT252-webprog-taguig-scholarship-portal',
  },
]

const filters = ['All', ...new Set(projects.map(({ category }) => category))]

function TechTags({ tags }) {
  return (
    <ul className="mt-4 flex flex-wrap gap-2 text-xs">
      {tags.map(tag => <li className="rounded-full border px-3 py-1" key={tag}>{tag}</li>)}
    </ul>
  )
}

function ProjectCard({ title, image, tags, description, detail, source, linkLabel = 'Project files', reversed }) {
  const dialog = useRef(null)
  return (
    <article className={reversed ? 'project-row is-reversed' : 'project-row'}>
      <div className="project-media">
        <h3 className="display uppercase">{title}</h3>
        <figure>
          <img className="project-shot" src={image} alt={title + ' screenshot'} loading="lazy" />
        </figure>
        <div className="mini-stripes" aria-hidden="true" />
      </div>
      <div className="project-text">
        <p>{description}</p>
        <TechTags tags={tags} />
        <button className="btn display" onClick={() => dialog.current.showModal()}>VIEW DETAILS</button>
      </div>
      <dialog ref={dialog} aria-label={title}
        className="m-auto w-[min(90vw,32rem)] rounded-lg bg-(--card) p-7 text-(--text) backdrop:bg-black/60">
        <h3 className="display text-2xl">{title}</h3>
        <TechTags tags={tags} />
        <p className="my-6 text-justify leading-relaxed whitespace-pre-line">{detail}</p>
        <form method="dialog" className="flex flex-wrap items-center justify-between gap-4">
          <a href={source} target="_blank" rel="noopener noreferrer">{linkLabel} {'\u2197'}</a>
          <button className="btn display">CLOSE</button>
        </form>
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
    <section id="projects" className="op-section container">
      <div className="mb-6 flex flex-wrap items-start justify-between gap-x-6">
        <h2 className="section-title display">PROJECTS</h2>
        <div className="flex flex-wrap gap-2">
          {filters.map(category => (
            <button className="label rounded-full border px-2 py-3 sm:px-4 aria-pressed:bg-(--button) aria-pressed:text-white"
              key={category} aria-pressed={category === filter}
              onClick={() => setFilter(category)}>{category}</button>
          ))}
        </div>
      </div>
      <div className="project-rows">
        {visible.map((project, index) => <ProjectCard reversed={index % 2 === 1} key={project.title} {...project} />)}
      </div>
      <details className="mt-10">
        <summary className="label cursor-pointer">Recent GitHub activity</summary>
        <Repositories />
      </details>
    </section>
  )
}
