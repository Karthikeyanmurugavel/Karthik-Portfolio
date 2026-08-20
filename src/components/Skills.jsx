import { useEffect, useRef } from 'react';

const SKILLS = [
  {
    icon: '📊',
    title: 'Machine Learning',
    items: [
      'Supervised — Logistic Regression, Random Forest',
      'SVM · Gradient Boosting',
      'Unsupervised — K-Means, DBSCAN',
      'Feature Engineering',
      'Class Imbalance Handling',
      'Hyperparameter Tuning',
      'Model Evaluation',
    ],
    bars: [
      { name: 'Supervised Learning', pct: 82 },
      { name: 'Feature Engineering', pct: 78 },
      { name: 'Model Evaluation', pct: 80 },
    ],
    note: 'Benchmarked 7 classifiers on the ILPD dataset before committing to a deep learning pipeline.',
  },
  {
    icon: '🧠',
    title: 'Deep Learning',
    items: [
      'Neural Networks · Backpropagation',
      'BatchNormalization · Dropout',
      'EarlyStopping · Activation Functions',
      'Adam / SGD Optimization',
      'Decision-Threshold Optimization',
      'Reinforcement Learning — Q-Learning, Policy Optimization',
    ],
    bars: [
      { name: 'Neural Networks', pct: 78 },
      { name: 'Regularization & Tuning', pct: 75 },
      { name: 'Reinforcement Learning', pct: 55 },
    ],
  },
  {
    icon: '💬',
    title: 'NLP',
    items: [
      'Transformers',
      'BERT',
      'Text Classification',
      'Sentiment Analysis',
      'RAG — Retrieval-Augmented Generation',
      'Speech-to-Text',
    ],
    bars: [
      { name: 'Transformers / BERT', pct: 75 },
      { name: 'Text Classification', pct: 78 },
      { name: 'Speech-to-Text', pct: 72 },
    ],
  },
  {
    icon: '🤖',
    title: 'LLMs & GenAI',
    items: [
      'LLaMA 3 · Ollama',
      'RAG Pipelines',
      'ChromaDB (vector store)',
      'Prompt Engineering',
      'Evaluation Harnesses',
      'LangChain',
    ],
    bars: [
      { name: 'RAG Pipelines', pct: 85 },
      { name: 'Local LLM Deployment', pct: 82 },
      { name: 'Evaluation & Grounding', pct: 76 },
    ],
    note: 'Measured, not assumed: 100% retrieval hit@4 and 100% correct refusals on a ground-truth eval set.',
  },
  {
    icon: '🧰',
    title: 'Frameworks & Libraries',
    items: [
      'TensorFlow / Keras',
      'PyTorch',
      'scikit-learn',
      'NumPy · Pandas',
      'Matplotlib',
      'LangChain · Ollama',
      'Streamlit',
    ],
    bars: [
      { name: 'TensorFlow / Keras', pct: 80 },
      { name: 'scikit-learn', pct: 82 },
      { name: 'PyTorch', pct: 68 },
    ],
  },
  {
    icon: '⌨️',
    title: 'Programming & Statistics',
    items: [
      'Python · Java · JavaScript',
      'Dart · SQL',
      'Hypothesis Testing',
      'IQR / Z-score Outlier Detection',
      'Bessel-Corrected Variance',
    ],
    bars: [
      { name: 'Python', pct: 85 },
      { name: 'Java', pct: 80 },
      { name: 'SQL', pct: 76 },
    ],
  },
  {
    icon: '⚙️',
    title: 'Full-Stack (Delivery Foundation)',
    items: [
      'Spring Boot · Spring MVC · Hibernate',
      'REST APIs · JWT Auth',
      'Node.js',
      'MySQL · PostgreSQL',
      'React.js · Angular',
      'Flutter · Firebase',
      'HTML / CSS',
    ],
    bars: [
      { name: 'Spring Boot / REST', pct: 80 },
      { name: 'React.js', pct: 78 },
      { name: 'Flutter', pct: 72 },
    ],
    note: 'The reason models reach users: I can serve, secure and ship what I train.',
  },
  {
    icon: '🛠️',
    title: 'Tools & DevOps',
    items: [
      'Git / GitHub · Docker',
      'Postman · n8n · Vercel',
      'pytest',
      'VS Code · Android Studio',
      'Edge-TTS',
      'Maven · Agile / Scrum',
    ],
    bars: [
      { name: 'Git / GitHub', pct: 85 },
      { name: 'pytest', pct: 74 },
      { name: 'Docker', pct: 62 },
    ],
  },
];

export default function Skills() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const revealEls = sectionRef.current?.querySelectorAll('.reveal');
    const barFills = sectionRef.current?.querySelectorAll('.skill-bar-fill');

    const revealObs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1 }
    );
    revealEls?.forEach((el) => revealObs.observe(el));

    const barObs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('animated')),
      { threshold: 0.5 }
    );
    barFills?.forEach((el) => barObs.observe(el));

    return () => { revealObs.disconnect(); barObs.disconnect(); };
  }, []);

  return (
    <section className="section skills" id="skills" ref={sectionRef}>
      <div className="container">
        <div className="skills-header reveal">
          <div className="section-label">Technical Expertise</div>
          <h2 className="skills-title">Skills &amp; Technologies</h2>
        </div>

        <div className="skills-grid">
          {SKILLS.map((cat, ci) => (
            <div className={`skill-card reveal reveal-delay-${Math.min(ci + 1, 5)}`} key={cat.title}>
              <div className="skill-card-icon">{cat.icon}</div>
              <div className="skill-card-title">{cat.title}</div>
              <div className="skill-list">
                {cat.items.map((s) => (
                  <div className="skill-item" key={s}>{s}</div>
                ))}
              </div>
              <div className="skill-bar-row" style={{ marginTop: '20px' }}>
                {cat.bars.map((b) => (
                  <div className="skill-bar-item" key={b.name}>
                    <div className="skill-bar-label">
                      <span>{b.name}</span>
                      <span>{b.pct}%</span>
                    </div>
                    <div className="skill-bar-bg">
                      <div
                        className="skill-bar-fill"
                        style={{ width: `${b.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              {cat.note && (
                <div className="skill-card-note">
                  <span className="skill-note-marker">⚡</span>
                  {cat.note}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
