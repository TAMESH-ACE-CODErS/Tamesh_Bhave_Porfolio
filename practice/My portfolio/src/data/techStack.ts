export interface TechItem {
  id: string;
  label: string;
  href: string;
  color: string;
  blurb: string;
  builtWith: string;
}

export const TECH_STACK: TechItem[] = [
  { id: 'python', label: 'Python', href: 'https://www.python.org/', color: '#3776ab', blurb: 'General-purpose language powering CV pipelines, AI agents and backend services.', builtWith: 'OpenCV vision systems, FastAPI AI services, ML training' },
  { id: 'opencv', label: 'OpenCV', href: 'https://opencv.org/', color: '#ee3124', blurb: 'Computer vision library for image processing and feature detection.', builtWith: 'Real-time vision pipelines and pose capture' },
  { id: 'numpy', label: 'NumPy', href: 'https://numpy.org/', color: '#013258', blurb: 'Numerical array computing for fast linear algebra.', builtWith: 'ML data preparation and matrix math' },
  { id: 'pandas', label: 'Pandas', href: 'https://pandas.pydata.org/', color: '#377c8e', blurb: 'DataFrames for tabular analysis and cleaning.', builtWith: 'Dataset exploration and feature pipelines' },
  { id: 'sklearn', label: 'Scikit-Learn', href: 'https://scikit-learn.org/', color: '#f89939', blurb: 'Classical machine learning toolkit.', builtWith: 'Baseline classifiers and regression' },
  { id: 'fastapi', label: 'FastAPI', href: 'https://fastapi.tiangolo.com/', color: '#009688', blurb: 'Async high-performance Python API framework.', builtWith: 'AI inference and model-serving APIs' },
  { id: 'django', label: 'Django', href: 'https://www.djangoproject.com/', color: '#44b78b', blurb: 'Batteries-included full-stack Python framework.', builtWith: 'Admin panels and content-driven sites' },
  { id: 'flask', label: 'Flask', href: 'https://flask.palletsprojects.com/', color: '#00b14f', blurb: 'Lightweight WSGI micro-framework for rapid prototypes.', builtWith: 'MVPs and internal tools' },
  { id: 'react', label: 'React', href: 'https://react.dev/', color: '#61dafb', blurb: 'Component-driven UI engine for rich interfaces.', builtWith: 'Dashboards, 3D product UIs, design systems' },
  { id: 'html5', label: 'HTML5', href: 'https://developer.mozilla.org/en-US/docs/Web/HTML', color: '#e34f26', blurb: 'Semantic document structure.', builtWith: 'Every shipped web product' },
  { id: 'css3', label: 'CSS3', href: 'https://developer.mozilla.org/en-US/docs/Web/CSS', color: '#1572b6', blurb: 'Layout, typography and visual systems.', builtWith: 'Design systems and immersive themes' },
  { id: 'javascript', label: 'JavaScript', href: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript', color: '#f7df1e', blurb: 'Dynamic scripting powering client and server.', builtWith: 'Full-stack JavaScript apps and MERN' },
  { id: 'typescript', label: 'TypeScript', href: 'https://www.typescriptlang.org/', color: '#3178c6', blurb: 'Static typing for scalable JS codebases.', builtWith: 'Production-grade React/Node services' },
  { id: 'mongodb', label: 'MongoDB', href: 'https://www.mongodb.com/', color: '#47a248', blurb: 'Document-oriented NoSQL database.', builtWith: 'Rapid iteration and flexible schemas' },
  { id: 'postgresql', label: 'PostgreSQL', href: 'https://www.postgresql.org/', color: '#336791', blurb: 'Advanced open-source relational database.', builtWith: 'Transactional backends and ledgers' },
  { id: 'tailwind', label: 'Tailwind CSS', href: 'https://tailwindcss.com/', color: '#06b6d4', blurb: 'Utility-first responsive styling.', builtWith: 'Design systems and marketing surfaces' },
  { id: 'git', label: 'Git / GitHub', href: 'https://github.com/', color: '#181717', blurb: 'Version control and collaborative workflow.', builtWith: 'Daily commits, branching, PR reviews' },
  { id: 'vscode', label: 'VS Code', href: 'https://code.visualstudio.com/', color: '#007acc', blurb: 'Primary IDE for engineering.', builtWith: 'Daily driver for all builds' },
  { id: 'vercel', label: 'Vercel', href: 'https://vercel.com/', color: '#111111', blurb: 'Edge deployment platform for frontend.', builtWith: 'Shipping the live Vercel demos' },
  { id: 'claude', label: 'Claude CLI', href: 'https://claude.ai/', color: '#d97757', blurb: 'Anthropic agentic coding assistant.', builtWith: 'Agentic coding workflows and scaffolding' },
  { id: 'opencode', label: 'OpenCode CLI', href: 'https://opencode.ai/', color: '#10a8a8', blurb: 'Open-source AI coding agent.', builtWith: 'Autonomous task execution and pairing' },
  { id: 'mcp', label: 'MCP', href: 'https://modelcontextprotocol.io/', color: '#8b5cf6', blurb: 'Model Context Protocol for tool integration.', builtWith: 'Agent toolchains and context servers' },
];
