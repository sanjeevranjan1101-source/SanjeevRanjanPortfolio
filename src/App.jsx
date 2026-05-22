import profileImage from './assets/profile.png';

const skills = ['Agentic AI', 'React', 'LLM Orchestration', 'RAG Pipeline'];
const interests = ['Travel', 'Photography', 'Coffee Culture', 'Open Source'];

function App() {
  return (
    <main className="profile-shell">
      <section className="profile-hero">
        <div className="profile-image-wrapper">
          <img src={profileImage} alt="Profile avatar" className="profile-image" />
        </div>
        <div className="profile-copy">
          <h1>Sanjeev Ranjan</h1>
          <p className="bio">
           I design and build intelligent, agentic AI experiences that combine autonomous decision-making, LLM orchestration, and thoughtful interaction design. I love crafting AI-powered products that feel intuitive, adaptive, and seamlessly assist users through complex workflows.
          </p>
          <div className="profile-actions">
            <a href="#about" className="button button-primary">About me</a>
            <a href="#contact" className="button button-secondary">Contact(TBD)</a>
          </div>
        </div>
      </section>

      <section id="about" className="profile-section">
        <div className="section-header">
          <span className="section-label">About</span>
          <h2>Passionate about building meaningful digital journeys.</h2>
        </div>
        <p>
         I specialize in building intelligent Agentic AI applications that combine autonomous workflows, scalable AI orchestration, and seamless user experiences. My approach emphasizes adaptive AI interactions, modular agent architecture, and responsive interfaces that enable efficient, engaging, and human-centric AI solutions.
        </p>
      </section>

      <section className="profile-grid">
        <article className="profile-card">
          <h3>Skills</h3>
          <ul>
            {skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </article>
        <article className="profile-card">
          <h3>Interests</h3>
          <ul>
            {interests.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      </section>

      <section id="contact" className="contact-card">
        <h2>Let's build something together</h2>
        <p>Reach out to explore how we can bring your next web project to life.</p>
        <a href="mailto:hello@sanjeevranjan.com" className="button button-primary">hello@sanjeevranjan.com</a>
      </section>
    </main>
  );
}

export default App;
