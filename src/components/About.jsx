import { useEffect, useRef } from 'react';
import SectionMatrixBg from './SectionMatrixBg';

const ACHIEVEMENTS = [
  { icon: '🏆', title: 'Hackathon Finalist', desc: 'IIIT, 2025' },
  { icon: '🎓', title: 'Data Science & AI', desc: 'Advanced Program, FITA Academy — expected 2026' },
  { icon: '☕', title: 'Java Full Stack', desc: 'QSpiders — Mar 2023 to Sep 2024' },
  { icon: '💼', title: 'Zidio Internship', desc: '3 months full-stack at Zidio Software Development' },
  { icon: '💻', title: '380+ Problems Solved', desc: '100+ on LeetCode · 280+ on Unstop' },
  { icon: '🚀', title: '9 Projects Shipped', desc: '6 ML/AI & production builds, plus full-stack foundation work' },
  { icon: '⚽', title: 'Professional Football', desc: 'Tambaram 1st Division — competing at district level' },
];

export default function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const items = sectionRef.current?.querySelectorAll('.reveal');
    const obs = new IntersectionObserver(
      (e) => e.forEach((en) => en.isIntersecting && en.target.classList.add('visible')),
      { threshold: 0.1 }
    );
    items?.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section className="section about" id="about" ref={sectionRef}>
      <SectionMatrixBg blurPx={5} opacity={0.20} />
      <div className="container">
        <div className="about-grid">
          <div>
            <div className="section-label about-label reveal">About Me</div>
            <h2 className="about-heading reveal reveal-delay-1">
              I build the model.<br />
              And I <span style={{ color: 'var(--accent)' }}>ship</span> it.
            </h2>
            <p className="about-text reveal reveal-delay-2">
              I'm an <span className="about-highlight">ML/AI Engineer</span> based in Chennai, working across
              LLM and RAG applications, deep learning pipelines, and NLP. My work runs on measured results —
              <span className="about-highlight"> 81.5% ROC-AUC</span> on a deep learning diagnostic pipeline,
              <span className="about-highlight"> 100% retrieval hit@4</span> with 100% correct refusals on a
              locally-hosted RAG assistant — not on adjectives.
            </p>
            <p className="about-text reveal reveal-delay-2">
              I came to this from an unusual direction: a{' '}
              <span className="about-highlight">B.Tech in Civil Engineering</span> (Bharath Institute, 2018–2022),
              then a deliberate move into software. I'm currently completing an{' '}
              <span className="about-highlight">Advanced Program in Data Science &amp; AI at FITA Academy</span>{' '}
              (expected 2026). Engineering a structure and engineering a model demand the same thing —
              you respect the constraints, or it fails under load.
            </p>
            <p className="about-text reveal reveal-delay-3">
              Before ML, I trained as a full-stack developer through the{' '}
              <span className="about-highlight">Java Full Stack program at QSpiders</span>, then spent a{' '}
              <span className="about-highlight">3-month internship at Zidio Software Development</span>{' '}
              shipping a production task management app across both layers in an Agile team. Since then I've
              built with Spring Boot, React and Flutter — including a live e-commerce app serving real retail
              customers. That foundation is the reason my models don't stop at a notebook: I can serve them,
              secure them, and put them in front of users.
            </p>
            <p className="about-text reveal reveal-delay-3">
              I've solved <span className="about-highlight">100+ problems on LeetCode and 280+ on Unstop</span>,
              and reached the finals of an <span className="about-highlight">IIIT hackathon in 2025</span>.
              Outside of code I play football in the Tambaram 1st Division — the same discipline,
              applied where it's more obvious.
            </p>
            <div className="about-links reveal reveal-delay-4">
              <a
                href="https://www.linkedin.com/in/m-karthikeyan-r10/"
                target="_blank"
                rel="noopener noreferrer"
                className="about-link"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/>
                  <circle cx="4" cy="4" r="2"/>
                </svg>
                LinkedIn
              </a>
              <a
                href="https://github.com/Karthikeyanmurugavel"
                target="_blank"
                rel="noopener noreferrer"
                className="about-link"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
                </svg>
                GitHub
              </a>
              <a
                href="https://unstop.com/u/karthm2497"
                target="_blank"
                rel="noopener noreferrer"
                className="about-link"
              >
                🏆 Unstop Profile
              </a>
            </div>
          </div>

          <div className="about-sidebar">
            <div className="achievements-card reveal reveal-delay-2">
              <h3>🏅 Achievements</h3>
              {ACHIEVEMENTS.map((a) => (
                <div className="achievement-item" key={a.title}>
                  <div className="achievement-icon">{a.icon}</div>
                  <div className="achievement-text">
                    <strong>{a.title}</strong>
                    {a.desc}
                  </div>
                </div>
              ))}
            </div>
            <div className="about-quote reveal reveal-delay-3">
              "A model that can't be measured isn't finished. I'd rather report a number
              that's honest than a claim that sounds good."
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
