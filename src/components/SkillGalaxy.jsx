import { useState } from 'react'
import { motion } from 'framer-motion'

const groups = [
  {
    name: 'Languages',
    accent: '#8b5cf6',
    skills: ['C', 'C++', 'JavaScript', 'Python', 'SQL'],
  },
  {
    name: 'Frontend',
    accent: '#38bdf8',
    skills: ['HTML5', 'CSS3', 'Tailwind CSS', 'React.js', 'Next.js'],
  },
  {
    name: 'Backend',
    accent: '#c084fc',
    skills: ['Node.js', 'Express.js', 'REST APIs', 'JWT'],
  },
  {
    name: 'Databases',
    accent: '#22d3ee',
    skills: ['MongoDB', 'MySQL', 'PostgreSQL'],
  },
  {
    name: 'Core CS',
    accent: '#a78bfa',
    skills: ['DSA', 'OOP', 'DBMS', 'Operating Systems', 'Computer Networks'],
  },
  {
    name: 'Tools',
    accent: '#60a5fa',
    skills: ['Git', 'GitHub', 'VS Code', 'Postman', 'Cloudinary', 'Razorpay'],
  },
]

export default function SkillGalaxy() {
  const [active, setActive] = useState(groups[0].name)

  return (
    <div className="skill-galaxy">
      <div className="constellation" aria-label="Technical skill groups">
        <span className="constellation-core">RAJ<br />STACK</span>
        {groups.map((group, index) => (
          <button
            key={group.name}
            type="button"
            className={active === group.name ? 'constellation-node active' : 'constellation-node'}
            style={{
              '--node-accent': group.accent,
              '--node-x': `${20 + (index % 3) * 30}%`,
              '--node-y': `${16 + Math.floor(index / 3) * 42}%`,
            }}
            onClick={() => setActive(group.name)}
            aria-pressed={active === group.name}
          >
            <span>{group.name}</span>
          </button>
        ))}
        <svg className="constellation-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {groups.map((group, index) => (
            <line
              key={group.name}
              x1="50"
              y1="50"
              x2={20 + (index % 3) * 30}
              y2={16 + Math.floor(index / 3) * 42}
              stroke={group.accent}
              strokeOpacity={active === group.name ? 0.72 : 0.16}
            />
          ))}
        </svg>
      </div>

      <motion.div
        className="skill-details"
        key={active}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28 }}
      >
        <span>Selected constellation</span>
        <h3>{active}</h3>
        <div className="skill-pill-grid">
          {groups.find((group) => group.name === active)?.skills.map((skill) => (
            <span key={skill}>{skill}</span>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
