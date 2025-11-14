// Tech icon mapping
const techIcons: { [key: string]: string } = {
  'TypeScript/JS': 'devicon-typescript-plain colored',
  'Java': 'devicon-java-plain colored',
  'Playwright': 'devicon-playwright-plain colored',
  'Cypress': 'devicon-cypressio-plain colored',
  'React': 'devicon-react-original colored',
  'MongoDB': 'devicon-mongodb-plain colored',
  'API Testing': 'devicon-postman-plain colored',
  'Docker': 'devicon-docker-plain colored',
  'GitHub Actions': 'devicon-githubactions-plain colored',
  'Git': 'devicon-git-plain colored',
}

export default function About() {
  const skills = [
    'TypeScript/JS',
    'Java',
    'Playwright',
    'Cypress',
    'React',
    'MongoDB',
    'API Testing',
    'Docker',
    'GitHub Actions',
    'Git'
  ]

  return (
    <section id="about" className="section">
      <div className="container">
        <h2 className="section-title">My Engineering Philosophy</h2>
        <div className="about-content">
          <div className="about-text">
            <p>
              I'm Noam, a QA Automation Engineer who believes great technology is built <strong>by people, for people</strong>.
            </p>
            <p>
              My job isn't just finding bugs – it's asking: "How will this affect the person using it? Are we actually solving their problem?"
            </p>
            <p>
              I bring strong technical skills and development experience, but what drives me is combining <strong>empathy</strong> with <strong>creative problem-solving</strong>. Whether I'm building automation frameworks or writing tests, I keep two things in focus: the <strong>teammate</strong> working beside me, and the <strong>user</strong> on the other side of the screen.
            </p>
            <p>
              When I write a test, I'm not just checking if a button works. I'm thinking: "What happens if a tired parent tries this at midnight? What if someone's connection drops halfway through?"
            </p>
            <p>
              Because quality isn't just about code that works – it's about understanding the <strong>humans</strong> who will use it.
            </p>

            {/* Three Pillars */}
            <div className="philosophy-pillars">
              <div className="pillar">
                <h4 className="pillar-title">1. Beyond the Checklist: Creative Problem-Solving</h4>
                <p className="pillar-text">
                  For me, QA Automation is a creative engineering challenge, not a mere validation step. I don't just run scenarios; I anticipate failure. This means asking <strong>'what if?'</strong>—exploring edge cases that mirror real-life frustration, architecting tests that withstand flaky environments, and building self-healing components to ensure test stability.
                </p>
              </div>

              <div className="pillar">
                <h4 className="pillar-title">2. Full-Stack Ownership & Initiative</h4>
                <p className="pillar-text">
                  I operate with a sense of <strong>Full-Stack Ownership</strong>. My responsibility doesn't end when the test passes; it begins there. I dive into the code (Java/TS), understand the architecture (Monorepo/APIs), and independently design solutions that elevate the overall quality bar. I believe in proactive, code-level contributions—not just reporting bugs, but often proposing or implementing the fix.
                </p>
              </div>

              <div className="pillar">
                <h4 className="pillar-title">3. The Human Metric: Quality as Experience</h4>
                <p className="pillar-text">
                  The true measure of quality is the human experience. I advocate relentlessly for the user, from the tired parent logging in late at night to the teammate depending on clean test results. My focus is on delivering <strong>stability that builds trust</strong>, and ensuring our technology is not just functional, but thoughtful—giving people time and peace of mind back for what truly matters.
                </p>
              </div>
            </div>
          </div>
          <div className="skills">
            <h3>My Technologies</h3>
            <p className="technologies-intro">
              My toolkit is based on <strong>reliability</strong> and <strong>scale</strong>, leveraging the power of JavaScript and Java ecosystems to build robust, maintainable automation and full-stack solutions.
            </p>
            <div className="skills-grid">
              {skills.map((skill) => (
                <div key={skill} className="skill">
                  <i className={techIcons[skill]}></i>
                  <span>{skill}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}