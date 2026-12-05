import { PROFILE, SUMMARY, EDUCATION } from '../data/profile.js';

export function getAIResponse(text) {
  const q = text.toLowerCase().trim();

  if (q.includes('dabba') || q.includes('study copilot') || q.includes('copilot')) {
    return {
      content:
        'Dabba AI (Study Copilot) is my privacy-first educational AI project with RAG over 10,000+ academic documents, local Gemma 3:1B inference, and 40% latency reduction (live at dabbabot.com).',
      target: 'projects',
    };
  }
  if (q.includes('pathshala')) {
    return {
      content:
        'PathShala AI is a Bengali-first voice AI tutor for competitive exams like JEE, NEET, WBJEE & UPSC, delivering exam-focused voice explanations in minutes.',
      target: 'startups',
    };
  }
  if (q.includes('smartsant') || (q.includes('health') && !q.includes('about'))) {
    return {
      content:
        'SmartSant-IoT is a multi-modal healthcare AI system — 93.06% UTI detection accuracy, FastAPI deployment, and SHAP/Grad-CAM explainability. See Projects for details.',
      target: 'projects',
    };
  }
  if (q.includes('flyrank')) {
    return {
      content:
        'Machine Learning Engineering Intern at FlyRank AI (Jul 2026 — Aug 2026): semantic retrieval and intent classification over 50,000+ search queries and 2 GB+ of search logs, plus embedding-based evaluation pipelines cutting review time from 4 h to 45 min. Full details in About.',
      target: 'about',
    };
  }
  if (q.includes('samsung') || (q.includes('intern') && !q.includes('internet'))) {
    return {
      content:
        'AI Intern, Samsung Innovation Campus (Sep–Nov 2025): PyTorch/TensorFlow NLP pipelines across 25,000+ records and FastAPI model APIs. Also Machine Learning Engineering Intern at FlyRank AI (Jul–Aug 2026). Full details in About.',
      target: 'about',
    };
  }
  if (q.includes('ieee') || q.includes('publication') || q.includes('paper')) {
    return {
      content:
        'IEEE 2026 co-author on IoT-enabled multimodal sanitation for urinary–GI disorder detection — 93.06% UTI detection accuracy. See About & Achievements.',
      target: 'about',
    };
  }
  if (q.includes('hire') || q.includes('why should')) {
    return {
      content: `${PROFILE.name} ships end-to-end AI: RAG at scale, FastAPI backends, IEEE 2026 research, FlyRank AI & Samsung Innovation Campus internships, SBI Youth Ideathon Top 1,000 & HP Dreams Unlocked Top 25.`,
      target: 'about',
    };
  }
  if (q.includes('achievement') || q.includes('award') || q.includes('hackathon') || q.includes('hp') || q.includes('sbi')) {
    return {
      content:
        'Top 1,000 Innovators (SBI Youth Ideathon 2025), Top 25 Finalist (HP Dreams Unlocked 2025), Brainware AI Hackathon Finalist, plus Hack4Delhi, CONVOLVE 4.0, and Code Clash.',
      target: 'fun',
    };
  }
  if (q.includes('contact') || q.includes('email') || q.includes('phone') || q.includes('reach') || q.includes('kaggle')) {
    return {
      content: `Reach me at ${PROFILE.email} · ${PROFILE.phone} · ${PROFILE.location}. LinkedIn, GitHub & Kaggle in Contact.`,
      target: 'contact',
    };
  }
  if (q.includes('skill') || q.includes('tech') || q.includes('stack')) {
    return {
      content:
        'Python, FastAPI, React, LangChain, FAISS, PyTorch, Docker — full stack AI from embeddings to deployment.',
      target: 'skills',
    };
  }
  if (q.includes('education') || q.includes('university') || q.includes('brainware')) {
    return {
      content: `${EDUCATION.degree} at ${EDUCATION.school} (${EDUCATION.period}, CGPA ${EDUCATION.cgpa}). Coursework in ${EDUCATION.coursework.join(', ')}.`,
      target: 'about',
    };
  }
  if (q.includes('about') || q.includes('who') || q.includes('bio') || q === 'me') {
    return { content: SUMMARY, target: 'about' };
  }
  if (q.includes('project') || q.includes('work') || q.includes('build')) {
    return {
      content: 'Flagship builds: Dabba AI (Study Copilot) and SmartSant-IoT.',
      target: 'projects',
    };
  }
  if (q.includes('research') || q.includes('iot')) {
    return {
      content: 'Research spans the IEEE 2026 IoT health publication and SmartSant-IoT multi-modal disease prediction (93.06% UTI detection accuracy). See Projects & About.',
      target: 'about',
    };
  }

  return {
    content:
      'I can help with PathShala AI, Dabba AI, SmartSant-IoT, FlyRank AI, Samsung Innovation Campus, IEEE publication, achievements, skills, or contact. Try "What hackathons have you done?".',
    target: 'about',
  };
}
