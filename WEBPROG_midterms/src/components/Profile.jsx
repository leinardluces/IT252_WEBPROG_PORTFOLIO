import portrait from '../assets/portrait.jpg'

const skills = [
  { group: 'Front end', tools: 'HTML, CSS, JavaScript, React' },
  { group: 'Styling', tools: 'Tailwind CSS, Sass, Bootstrap' },
  { group: 'Programming', tools: 'Python, Java' },
  { group: 'Tools', tools: 'Figma, Git, Power Automate' },
]

export function Hero() {
  return (
    <section id="profile" className="grid items-center gap-10 py-12 md:grid-cols-[1.5fr_1fr] md:py-20">
      <div>
        <p className="label flex items-center gap-3"><span className="h-0.5 w-9 bg-(--red)"/>Front-end developer</p>
        <h1 className="my-7">Leinard<br/><span className="accent">B. Luces</span></h1>
        <p className="max-w-md text-xl">I build accessible websites that feel simple to use, from the first click to the last.</p>
        <div className="mt-8 flex flex-wrap items-center gap-6">
          <a className="cta label" href="#projects">View projects ↓</a>
          <a className="label underline underline-offset-5" href="#contact">Get in touch ↗</a>
        </div>
      </div>
      <figure className="relative mx-auto w-[92%] max-w-100">
        <img className="aspect-[4/5] w-full object-cover grayscale shadow-[12px_12px_0_var(--red)]"
          src={portrait} alt="Leinard Luces"/>
        <span aria-hidden="true" className="accent absolute -bottom-9 -left-6 text-9xl leading-none">✳</span>
      </figure>
    </section>
  )
}

export function About() {
  return (
    <section id="about" className="grid gap-8 border-t py-14 md:grid-cols-2">
      <div>
        <h2>About me<span className="accent">.</span></h2>
        <p className="mt-5 max-w-md text-lg">I’m a second-year Information Technology student at Asia Pacific College. I enjoy turning designs into responsive pages and figuring out how to make them easier to navigate.</p>
      </div>
      <div>
        <h3 className="label accent mb-4">Skills & tools</h3>
        {skills.map(({ group, tools }) => (
          <div key={group} className="grid gap-1 border-t border-current/25 py-3 sm:grid-cols-[9rem_1fr]">
            <strong>{group}</strong>{tools}
          </div>
        ))}
      </div>
    </section>
  )
}

export function Contact() {
  return (
    <footer id="contact" className="bg-[#a61120] py-14 text-white">
      <div className="wrap">
        <h2>Get in touch.</h2>
        <div className="my-8 flex flex-wrap gap-6 text-lg underline underline-offset-5">
          <a href="mailto:lucesleinard@gmail.com">lucesleinard@gmail.com</a>
          <a href="https://github.com/leinardluces">GitHub ↗</a>
          <a href="https://www.linkedin.com/in/leinard-luces-590680378">LinkedIn ↗</a>
        </div>
        <div className="label flex justify-between border-t pt-6">
          © 2026 Leinard Luces <a href="#profile">Back to top ↑</a>
        </div>
      </div>
    </footer>
  )
}
