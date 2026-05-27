import profileImage from './assets/profile.png';

const coreExpertise = [
  'Engineering Leadership & Organizational Scaling',
  'Cloud-Native Architecture (AWS, Azure, Kubernetes)',
  'Microservices & Distributed Systems',
  'Agentic AI, LangChain, RAG Pipelines',
  'Agile, DevOps & SRE Practices',
];

const techStack = [
  'Agentic AI, LLM, LangChain, RAG Pipelines',
  '.NET Core, C#',
  'Python, FastAPI',
  'React, Angular',
  'Azure, AWS, Kubernetes (AKS/EKS)',
  'SQL Server, MongoDB',
];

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
            Software consulting leader with 17+ years guiding enterprise teams through cloud-native transformation, AI adoption, and platform modernization. I partner with organizations to turn strategy into resilient architecture, trusted automation, and measurable business impact.
          </p>
          <div className="profile-actions">
            <a href="#about" className="button button-primary">About</a>
            <a href="#contact" className="button button-secondary">Contact</a>
          </div>
        </div>
      </section>

      <section id="about" className="profile-section">
        <div className="section-header">
          <span className="section-label">Professional Profile</span>
          <h2>Software consulting for cloud-native platforms and AI-driven workflows</h2>
        </div>
        <p>
          I help senior leaders simplify complex technology decisions and deliver platforms that are resilient, scalable, and aligned to business goals. My approach combines executive-level clarity with hands-on technical execution.
        </p>

        <p>
          I have supported teams at Wells Fargo, PwC and Availity across financial services, healthcare, and innovation programs.
        </p>

        <h3>Consulting Focus</h3>
        <ul>
          {coreExpertise.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <h3>Impact Highlights</h3>
        <ul>
          <li>Accelerated platform modernization with practical cloud-native architecture and reliable delivery practices.</li>
          <li>Enabled AI-enabled automation with guardrails, observability, and secure operational controls.</li>
          <li>Scaled engineering organizations through leadership, governance, and pragmatic process design.</li>
        </ul>

        <h3>Technology Stack</h3>
        <ul>
          {techStack.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </section>

      <section id="contact" className="contact-card">
        <h2>Contact</h2>
        <p>
          <a href="mailto:hello@sanjeevranjan.com" className="button button-primary">hello@sanjeevranjan.com</a>
          &nbsp; &nbsp;
          <a href="tel:+919611164455" className="button button-secondary">+91-9611164455</a>
        </p>
      </section>
    </main>
  );
}

export default App;
