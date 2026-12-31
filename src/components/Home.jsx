import { Award, BriefcaseBusiness, Code2, Mail, Network } from 'lucide-react'
import { motion } from 'framer-motion'
import Hero from './Hero'
import ProjectCard from './ProjectCard'
import SkillGalaxy from './SkillGalaxy'
import { projects } from '../data/projects'

const certifications = [
  'RHCSA – Red Hat Certified System Administrator',
  'NPTEL – Programming in Java',
  'NPTEL – Database Management Systems',
  'MongoDB Fundamentals',
  'HackerRank – SQL Basic',
  'Salesforce Trailhead – Fundamentals',
]

export default function Home() {
  return (
    <>
      <Hero />

      <section className="about-section content-section" id="about">
        <div className="section-heading">
          <span>01 / About</span>
          <h2>Full-stack thinking, human-first design.</h2>
          <p>
            I am a Full-Stack Developer and final-year B.Tech Computer Science student
            focused on scalable web applications, intelligent platforms, and digital
            experiences built around real user needs.
          </p>
        </div>
        <div className="profile-grid">
          <div className="profile-card primary-profile">
            <span>Raj Sharma</span>
            <h3>Full-Stack Developer</h3>
            <p>Building practical digital products with a focus on clear interfaces and reliable systems.</p>
          </div>
          <div className="profile-card">
            <span>Education</span>
            <h3>B.Tech Computer Science &amp; Engineering</h3>
            <p>Arya College of Engineering &amp; Information Technology, RTU</p>
            <div className="education-meta">
              <span>2023–2027</span>
              <strong>CGPA 9.65</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="skills-section content-section" id="skills">
        <div className="section-heading compact">
          <span>02 / Technical skills</span>
          <h2>My technical galaxy.</h2>
          <p>Select a constellation to explore the tools and technologies I work with.</p>
        </div>
        <SkillGalaxy />
      </section>

      <section className="work-section content-section" id="work">
        <div className="section-heading">
          <span>03 / Selected projects</span>
          <h2>Built for real-world problems.</h2>
          <p>Four full-stack and intelligent platform projects with detailed technology and feature breakdowns.</p>
        </div>
        <div className="project-grid">
          {projects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>
      </section>

      <section className="experience-section content-section" id="experience">
        <div className="section-heading">
          <span>04 / Experience</span>
          <h2>From learning to building.</h2>
        </div>
        <motion.article
          className="experience-card"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
        >
          <div className="experience-icon"><BriefcaseBusiness size={28} /></div>
          <div className="experience-heading">
            <div>
              <span>Web Development Intern</span>
              <h3>Xntrova Technologies</h3>
            </div>
            <time>1 June 2026 – 15 July 2026</time>
          </div>
          <ul>
            <li>Developed full-stack e-commerce and CMS applications.</li>
            <li>Built REST APIs and integrated frontend and backend services.</li>
            <li>Implemented authentication and database-driven features.</li>
            <li>Worked with JWT, RBAC and Cloudinary.</li>
            <li>Debugged application issues and collaborated using Git and GitHub.</li>
          </ul>
        </motion.article>
      </section>

      <section className="certifications-section content-section" id="certifications">
        <div className="section-heading compact">
          <span>05 / Certifications &amp; achievement</span>
          <h2>Continuous growth.</h2>
        </div>
        <div className="certification-grid">
          {certifications.map((item, index) => (
            <motion.article
              key={item}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: index * 0.06 }}
            >
              <Award size={22} />
              <p>{item}</p>
            </motion.article>
          ))}
          <motion.article
            className="achievement-card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <Award size={22} />
            <p>3rd Position – Scintillation, college-level competition</p>
          </motion.article>
        </div>
      </section>

      <section className="contact-section content-section" id="contact">
        <div className="contact-orb" />
        <span>06 / Contact</span>
        <h2>Let’s build the next useful thing.</h2>
        <p>Open to full-stack development opportunities and thoughtful technical collaborations.</p>
        <a className="contact-email" href="mailto:rajsharma931555@gmail.com">
          rajsharma931555@gmail.com
        </a>
        <div className="contact-actions">
          <a className="contact-link" href="mailto:rajsharma931555@gmail.com">
            <Mail size={18} /> Email Raj
          </a>
          <a className="contact-link" href="https://github.com/rajsharma266" target="_blank" rel="noreferrer">
            <Code2 size={18} /> GitHub
          </a>
          <a className="contact-link" href="https://linkedin.com/in/raj-sharma-a50776290" target="_blank" rel="noreferrer">
            <Network size={18} /> LinkedIn
          </a>
        </div>
      </section>
    </>
  )
}
