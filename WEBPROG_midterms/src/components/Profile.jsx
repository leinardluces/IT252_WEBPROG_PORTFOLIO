import linkedinLogo from '../assets/linkedin-logo.png'
import githubLogo from '../assets/github-logo.png'
import html from '../assets/logos_html-5.svg'
import css from '../assets/devicon_css3-wordmark.svg'
import javascript from '../assets/vscode-icons_file-type-js-official.svg'
import react from '../assets/devicon_react.svg'
import sass from '../assets/vscode-icons_file-type-scss.svg'
import git from '../assets/boxicons_git-branch-filled.svg'
import tailwind from '../assets/thesvg-color_tailwind-css.svg'
import bootstrap from '../assets/logos_bootstrap.svg'
import python from '../assets/logos_python.svg'
import java from '../assets/devicon_java-wordmark.svg'
import figma from '../assets/devicon_figma.svg'
import powerAutomate from '../assets/selfhst_microsoft-power-automate.svg'
import portrait from '../assets/ProfilePicture.png'

const skills = [
  { name: 'HTML', icon: html },
  { name: 'CSS', icon: css },
  { name: 'JavaScript', icon: javascript },
  { name: 'React', icon: react },
  { name: 'SASS', icon: sass },
  { name: 'Git', icon: git },
  { name: 'Tailwind', icon: tailwind },
  { name: 'Bootstrap', icon: bootstrap },
  { name: 'Python', icon: python },
  { name: 'Java', icon: java },
  { name: 'Figma', icon: figma },
  { name: 'Power Automate', icon: powerAutomate },
]

export function Hero() {
  return (
    <section id="profile" className="op-hero container">
      <div className="op-hero-text">
        <h1 className="display">I AM <span className="accent">LEINARD B. LUCES,</span></h1>
        <p className="op-intro">A 2nd Year Information Technology Student At Asia Pacific College Who Likes Creating Clean, Friendly, And Accessible Websites With A Focus On Simplicity And Functionality.</p>
        <h2 className="section-title display">SKILLS</h2>
        <ul className="skill-list">
          {skills.map(({ name, icon }) => (
            <li className="skill-pill" key={name}><img src={icon} alt="" className="size-5 shrink-0 object-contain" />{name}</li>
          ))}
        </ul>
      </div>
      <div className="op-photo">
        <img src={portrait} alt="Portrait of Leinard Luces" />
        <a href="#contact" className="btn display op-cta">LET’S WORK TOGETHER</a>
      </div>
    </section>
  )
}

export function Contact() {
  function composeEmail(event) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const subject = encodeURIComponent('Portfolio enquiry from ' + data.get('name'))
    const body = encodeURIComponent(data.get('message') + '\n\n' + data.get('name') + ' <' + data.get('email') + '>')
    window.location.href = 'mailto:lucesleinard@gmail.com?subject=' + subject + '&body=' + body
  }

  return (
    <section id="contact" className="op-section op-section--last container">
      <h2 className="section-title display">CONTACT</h2>
      <div className="contact-grid">
        <section className="contact-info card">
          <h3 className="display">GET IN TOUCH</h3>
          <dl>
            <div><dt className="display">EMAIL</dt><dd><a href="mailto:lucesleinard@gmail.com">lucesleinard@gmail.com</a><br/><a href="mailto:lbluces@student.apc.edu.ph">lbluces@student.apc.edu.ph</a></dd></div>
            <div><dt className="display">PHONE</dt><dd><a href="tel:+639150562980">09150562980</a></dd></div>
            <div><dt className="display">LINKEDIN</dt><dd><a href="https://www.linkedin.com/in/leinard-luces-590680378" target="_blank" rel="noopener">Leinard Luces ↗</a></dd></div>
            <div><dt className="display">GITHUB</dt><dd><a href="https://github.com/leinardluces" target="_blank" rel="noopener">github.com/leinardluces ↗</a></dd></div>
          </dl>
        </section>
        <section className="contact-form-card card" aria-label="Send a message">
          <form className="contact-form" onSubmit={composeEmail}>
            <div className="form-row">
              <div className="field"><label htmlFor="name" className="display">NAME</label><input id="name" name="name" type="text" autoComplete="name" required /></div>
              <div className="field"><label htmlFor="email" className="display">EMAIL</label><input id="email" name="email" type="email" autoComplete="email" required /></div>
            </div>
            <div className="field field--grow"><label htmlFor="message" className="display">MESSAGE</label><textarea id="message" name="message" rows="6" required></textarea></div>
            <small>Send opens your email app with a draft.</small>
            <button type="submit" className="btn display">SEND</button>
          </form>
        </section>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <a href="#top" className="footer-logo" aria-label="光源 – home">光源</a>
        <div className="footer-links">
          <div className="socials display">
            <a href="https://github.com/leinardluces" target="_blank" rel="noopener">
              <img src={githubLogo} alt="" className="size-4 object-contain brightness-0 invert" />
              GITHUB</a>
            <span aria-hidden="true">/</span>
            <a href="https://www.linkedin.com/in/leinard-luces-590680378" target="_blank" rel="noopener">
              <img src={linkedinLogo} alt="" className="size-4 object-contain brightness-0 invert" />
              LINKEDIN</a>
          </div>
          <a href="#top" className="back-to-top">Back To Top
            <svg width="16" height="18" viewBox="0 0 16 18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 16V2M2.5 7.5 8 2l5.5 5.5"/></svg>
          </a>
        </div>
      </div>
      <div className="footer-rule" aria-hidden="true"></div>
      <p className="copyright">© 2026 Leinard Luces.</p>
    </footer>
  )
}
