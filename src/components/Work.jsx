import { useEffect, useRef } from 'react';
import SectionMatrixBg from './SectionMatrixBg';

const PROJECTS = [
  {
    num: '01',
    name: 'JARVIS — Locally-Hosted AI Assistant',
    role: 'ML/AI Engineer · Solo Build',
    period: 'Dec 2025 – Present',
    tags: ['Python', 'LLaMA 3 (Ollama)', 'ChromaDB RAG', 'BERT', 'scikit-learn', 'Edge-TTS', 'MFCC + SVM'],
    desc: 'A modular, fully offline AI assistant. LLaMA 3 reasons over a ChromaDB-backed RAG index for contextual answers, code analysis and task automation — no cloud, no API keys, nothing leaving the machine.',
    built: [
      'Built a ChromaDB-backed RAG layer over LLaMA 3 (Ollama) for contextual reasoning and codebase analysis',
      'Engineered a mood-adaptive layer: MFCC voice features classified with SVM, fused with BERT text sentiment',
      'Added behavioral pattern tracking so responses adapt to how the user is actually interacting',
      'Built a multi-threaded Speech-to-Text + Edge-TTS voice interface for continuous hands-free operation',
      'Designed centralized intent routing that dispatches commands to ops modules — browser, media, email, system',
    ],
    impact: [
      'Runs entirely offline — zero cloud dependency and zero data egress by design',
      'Demonstrates a full local LLM stack: retrieval, generation, speech I/O and multimodal signal fusion',
      'Single-user by design; the architecture, not scale, is the engineering story',
    ],
    features: [
      { label: 'Local LLM',      value: 'LLaMA 3 via Ollama · fully offline' },
      { label: 'Retrieval',      value: 'ChromaDB RAG · code + document context' },
      { label: 'Mood Model',     value: 'MFCC + SVM voice · BERT text sentiment' },
      { label: 'Voice I/O',      value: 'Multi-threaded STT · Edge-TTS' },
      { label: 'Architecture',   value: 'Central intent router → ops modules' },
      { label: 'Availability',   value: 'Private repo — demo on request' },
    ],
  },
  {
    num: '02',
    name: 'Enterprise RAG Document Assistant',
    role: 'ML/AI Engineer · Open Source',
    period: '2026',
    repo: 'https://github.com/Karthikeyanmurugavel/Enterprise-RAG-Document-Assistant',
    tags: ['Python', 'PyMuPDF', 'all-MiniLM-L6-v2', 'ChromaDB', 'LLaMA 3.2 (Ollama)', 'Streamlit', 'pytest'],
    desc: 'A fully local RAG system: ask questions about your PDFs and get answers with page-level citations — and an explicit refusal when the documents genuinely do not contain the answer. Evaluated against ground truth with exact-match scoring only, no LLM-as-judge.',
    built: [
      'Built the ingestion → embedding → retrieval → generation pipeline end to end, running entirely on local hardware',
      'Grounded every answer in page-level citations, with a code-level citation validator that flags unclean attributions',
      'Implemented explicit refusal behavior so the assistant declines rather than hallucinating off-corpus answers',
      'Wrote a ground-truth evaluation harness using exact-match scoring — deliberately no LLM-as-judge',
      'Shipped a 14-test pytest suite that runs in ~20s with no LLM calls, so CI stays fast and deterministic',
      'Added 3-level per-user isolation, plus documented design decisions and honest known limitations',
    ],
    impact: [
      '100% retrieval hit@4 and MRR of 0.750 on the evaluation set',
      '100% correct refusals — never invents an answer the documents do not support',
      '83% clean citations, with the citation validator catching the remainder rather than hiding them',
    ],
    features: [
      { label: 'Hit@4',        value: '100% retrieval · MRR 0.750' },
      { label: 'Refusals',     value: '100% correct · no hallucinated answers' },
      { label: 'Citations',    value: '83% clean · validator catches the rest' },
      { label: 'Test Suite',   value: '14 pytest tests · ~20s · no LLM calls' },
      { label: 'Privacy',      value: 'Fully local · 3-level per-user isolation' },
      { label: 'Evaluation',   value: 'Ground truth · exact-match only' },
    ],
  },
  {
    num: '03',
    name: 'Indian Liver Patient Diagnosis — ML & DL Pipeline',
    role: 'ML Engineer · Research Build',
    period: '2026',
    tags: ['TensorFlow / Keras', 'scikit-learn', 'Pandas', 'Feature Engineering', 'Class Imbalance'],
    desc: 'A diagnostic classification pipeline on the ILPD dataset: seven supervised classifiers benchmarked first, then a deep neural network built to beat them — with the evaluation done on the metric that actually matters for imbalanced medical data.',
    built: [
      'Benchmarked 7 supervised classifiers as a baseline before reaching for deep learning',
      'Built a DNN pipeline with feature engineering, RobustScaler and class-weight balancing',
      'Applied BatchNormalization and EarlyStopping to control overfitting on a small, imbalanced dataset',
      'Optimized the decision threshold rather than defaulting to 0.5 — the difference between a usable and useless classifier here',
      'Ran Z-score and IQR outlier detection with Bessel-corrected variance during data preparation',
    ],
    impact: [
      '~81.5% ROC-AUC on a stratified test split — reported on ROC-AUC, not accuracy, because the classes are imbalanced',
      'Established that the deep model earned its complexity against seven simpler baselines',
      'Demonstrates correct evaluation discipline on imbalanced medical data',
    ],
  },
  {
    num: '04',
    name: 'Job Application Automation Pipeline',
    role: 'ML/AI Engineer · Open Source',
    period: '2026',
    repo: 'https://github.com/Karthikeyanmurugavel/job-automation',
    tags: ['Python', 'Gemini API', 'Gmail API', 'Web Scraping', 'LLM Scoring'],
    desc: 'An open-source pipeline that removes the manual grind from job hunting: it scrapes live openings from 140+ companies across four ATS platforms, scores role fit with Gemini against a candidate profile, then drafts and tracks email applications.',
    built: [
      'Built scrapers for four ATS platforms, covering 140+ verified-live company job boards',
      'Used the Gemini API to score each opening against a structured candidate profile',
      'Automated application drafting and sending through the Gmail API, with approval before anything goes out',
      'Added application tracking so every sent application has a recorded status and follow-up window',
      'Cached search results and handled rate limits so repeat runs stay fast and within free-tier quotas',
    ],
    impact: [
      'Cut manual job-search effort by roughly 70%',
      'Turns an unstructured daily search into a ranked, tracked, auditable pipeline',
      'Open source — the full pipeline is public and readable',
    ],
  },
  {
    num: '05',
    name: 'Oren — Cross-Platform E-Commerce App',
    role: 'Mobile Developer · Live Client Product',
    period: 'Oct 2025',
    tags: ['Flutter', 'Dart', 'Firebase', 'Android Studio'],
    desc: 'A production e-commerce app built for a live menswear retail client — real inventory, real customers, real orders. Firebase handles authentication and real-time order sync, with the UI tuned to hold 60fps on mid-range Android hardware.',
    built: [
      'Built the full cross-platform app in Flutter, shipped to a real retail client',
      'Implemented Firebase authentication and real-time order synchronisation',
      'Modelled live inventory so stock state stays correct across concurrent customer sessions',
      'Profiled and tuned the UI to a steady 60fps on mid-range Android devices',
    ],
    impact: [
      'Serving real customers placing real orders — the production-users project in this lineup',
      'Proved end-to-end delivery: client requirements → shipped app on real hardware',
      'Grounds the ML work in the discipline of software people actually depend on',
    ],
  },
  {
    num: '06',
    name: 'AI Workflow Automation — LinkedIn Job Discovery',
    role: 'Automation Developer',
    period: 'May 2025',
    tags: ['n8n', 'Node.js', 'Gemini API', 'Apify', 'Google Sheets'],
    desc: 'A 10+ node n8n pipeline chaining Apify scrapers into Gemini-powered job-fit scoring, with results logged to Google Sheets and resumes tailored by AI per opening. The predecessor that proved the idea later rebuilt in Python as the Job Application Automation Pipeline.',
    built: [
      'Designed a 10+ node n8n workflow orchestrating scraping, scoring and logging end to end',
      'Wired Apify scrapers into the pipeline for live LinkedIn job discovery',
      'Scored job fit with the Gemini API and logged ranked results to Google Sheets',
      'Added AI resume tailoring per opening so applications matched the posting',
    ],
    impact: [
      'Validated the scrape → score → apply loop that became project 04',
      'Showed LLM orchestration on a no-code platform before rebuilding it in Python',
    ],
  },
];

// Earlier full-stack work — kept because it's real and it's the foundation the
// ML/AI work is served on. Listed compactly so the lineup above stays the headline.
const EARLIER = [
  {
    name: 'Zidio Task Management Application',
    role: 'Full Stack Developer · Internship, Zidio Software Development (3 months)',
    tags: ['Java', 'Spring Boot', 'ReactJS', 'Angular', 'MySQL'],
    desc: 'Collaborative task management system built in an Agile team: Spring Boot REST APIs, React frontend, MySQL persistence, integrated end to end.',
  },
  {
    name: 'Full Stack CRUD Web Application',
    role: 'Sole Developer',
    tags: ['Spring Boot', 'ReactJS', 'MySQL', 'JWT', 'REST APIs'],
    desc: 'Production-shaped architecture exercise: authentication, authorization, role-based access control and a full REST layer over MySQL.',
  },
  {
    name: 'WhatsApp Automation System',
    role: 'Automation Developer · Client Project',
    tags: ['n8n', 'WhatsApp Business API', 'Webhooks'],
    desc: 'Trigger-based messaging automation for a clothing retail client — webhook workflows with conditional personalisation for targeted promotions.',
  },
];

export default function Work() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const items = sectionRef.current?.querySelectorAll('.reveal');
    const obs = new IntersectionObserver(
      (e) => e.forEach((en) => en.isIntersecting && en.target.classList.add('visible')),
      { threshold: 0.08 }
    );
    items?.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section className="section work" id="work" ref={sectionRef}>
      <SectionMatrixBg blurPx={4} opacity={0.22} />
      <div className="container">
        <div className="work-header reveal">
          <div>
            <div className="section-label">Selected Work</div>
            <h2 className="work-title">Projects that define me</h2>
          </div>
          <span className="work-count">{PROJECTS.length} projects</span>
        </div>

        <div className="project-list">
          {PROJECTS.map((p, i) => (
            <div className={`project-item reveal reveal-delay-${Math.min(i + 1, 5)}`} key={p.num}>
              <div className="project-num">{p.num}</div>
              <div className="project-content">
                <div className="project-top">
                  <div>
                    <h3 className="project-name">{p.name}</h3>
                    <div className="project-role">
                      {p.role}
                      {p.period && <span className="project-period"> · {p.period}</span>}
                    </div>
                  </div>
                  <div className="project-tags">
                    {p.tags.map((t) => <span className="tag" key={t}>{t}</span>)}
                  </div>
                </div>
                <p className="project-desc">{p.desc}</p>
                {p.repo && (
                  <a
                    className="project-repo"
                    href={p.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
                    </svg>
                    View source on GitHub
                    <span className="project-repo-arrow" aria-hidden="true">↗</span>
                  </a>
                )}
                {p.features && (
                  <div className="project-features">
                    {p.features.map((f) => (
                      <div className="project-feature-pill" key={f.label}>
                        <span className="pf-label">{f.label}</span>
                        <span className="pf-value">{f.value}</span>
                      </div>
                    ))}
                  </div>
                )}
                <div className="project-details">
                  <div className="project-detail-block">
                    <h4>What I Built</h4>
                    <ul>{p.built.map((b) => <li key={b}>{b}</li>)}</ul>
                  </div>
                  <div className="project-detail-block">
                    <h4>Impact</h4>
                    <ul>{p.impact.map((im) => <li key={im}>{im}</li>)}</ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ── Earlier full-stack work ── */}
        <div className="earlier-block reveal">
          <div className="earlier-header">
            <div className="section-label">Before ML/AI</div>
            <h3 className="earlier-title">Full-stack foundation</h3>
            <p className="earlier-intro">
              The production experience the ML work is built on — REST APIs, auth, real teams, real clients.
            </p>
          </div>
          <div className="earlier-grid">
            {EARLIER.map((e) => (
              <div className="earlier-card" key={e.name}>
                <h4 className="earlier-name">{e.name}</h4>
                <div className="earlier-role">{e.role}</div>
                <p className="earlier-desc">{e.desc}</p>
                <div className="project-tags">
                  {e.tags.map((t) => <span className="tag" key={t}>{t}</span>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
