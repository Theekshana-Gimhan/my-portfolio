/**
 * Project data model and list
 * ---------------------------
 * How to add a project:
 * - Copy screenshots into `src/assets/` (for example `pro5/pro5s1.PNG`).
 * - Run `npm run optimize:images` to generate responsive variants and the manifest.
 * - Reference the original filenames in `image` and `gallery`.
 * - Projects without public screenshots (private client systems) leave `image`
 *   empty and set `placeholderNote`, which is shown in place of the screenshot.
 */

export type Project = {
  id: number;
  title: string;
  description: string;
  fullDescription: string;
  techStack: string[];
  features: string[];
  image?: string; // local asset filename (e.g. 'pro1/pro1s1.PNG') or URL
  gallery?: string[];
  placeholderNote?: string; // shown when there is no image
  liveUrl?: string;
  githubUrl?: string;
  tags?: string[];
};

export const projects: Project[] = [
  {
    id: 1,
    title: 'HR Information System',
    description:
      'Multi-tenant HR information system for Sri Lankan businesses: employees, leave, attendance and payroll with statutory calculations.',
    fullDescription:
      'A multi-tenant HRIS built at MADLABS, not yet publicly named. Every company\'s data is isolated, and every query is scoped to the signed-in user\'s company. It covers the employee lifecycle from records to payslips, with payroll that calculates statutory deductions and take-home pay, and money handled with exact decimal arithmetic rather than floating point. Screenshots are not shown because it is a private company product.',
    techStack: ['TypeScript', 'Node.js', 'React', 'Prisma', 'PostgreSQL'],
    features: [
      'Company-scoped multi-tenancy',
      'Employee directory and records',
      'Leave requests and approvals',
      'Attendance tracking',
      'Payroll with statutory deductions and payslips',
      'Document management',
      'Role-based access control'
    ],
    placeholderNote: 'Private company product',
    tags: ['HR', 'SaaS', 'Multi-tenant', 'Payroll']
  },
  {
    id: 2,
    title: 'KPI Management Platform',
    description:
      'Multi-tenant performance-management system, live in production, with tenant isolation enforced in the database.',
    fullDescription:
      'A KPI management platform built at MADLABS and running in production for a client. Organisations define KPIs, track progress and review performance. Tenant isolation is enforced by PostgreSQL row-level security, so one tenant can never read another\'s data even if application code has a bug. Screenshots are not shown because it is a private client system.',
    techStack: ['C#', '.NET', 'PostgreSQL', 'Row-level security', 'Google Cloud'],
    features: [
      'KPI definition and tracking',
      'Performance dashboards and reviews',
      'Tenant isolation with PostgreSQL row-level security',
      'Automated CI/CD deployments to Google Cloud',
      'Live in production'
    ],
    placeholderNote: 'Private client system',
    tags: ['KPI', 'SaaS', 'Multi-tenant', '.NET']
  },
  {
    id: 3,
    title: 'AI Persona Simulator',
    description:
      'Voice-based training simulator: practise calls with Gemini-generated personas and get scored feedback against your own criteria.',
    fullDescription:
      'A training environment for people whose job is talking to customers or students. You describe a scenario and difficulty, Gemini generates a realistic persona, and you hold a spoken mock call with it. A coach suggests what to say next, and when the call ends you get an overall score and per-criterion feedback.',
    techStack: [
      'React',
      'TypeScript',
      'Vite',
      'Google Gemini',
      'Web Speech API',
      'Google Cloud TTS',
      'Docker',
      'Google Cloud Run'
    ],
    features: [
      'Configurable scenario, roles, difficulty and persona directives',
      'Gemini-generated personas with structured JSON output',
      'Spoken conversation with speech recognition and synthesis',
      'Live coaching tips during the call',
      'Scored report with per-criterion feedback',
      'Downloadable reports and follow-up calls'
    ],
    image: 'pro1/pro1s1.PNG',
    gallery: ['pro1/pro1s2.PNG', 'pro1/pro1s3.PNG', 'pro1/pro1s4.PNG'],
    githubUrl: 'https://github.com/Theekshana-Gimhan/ai-persona-simulator',
    tags: ['AI', 'Gemini', 'Voice', 'Training']
  },
  {
    id: 4,
    title: 'FinTrack AI',
    description:
      'AI-assisted personal finance tracker with budgets, spending reports and a Gemini-powered financial assistant.',
    fullDescription:
      'FinTrack AI tracks income and expenses, sets budgets and reports on spending trends. A Gemini-powered assistant answers questions about your finances, such as where most of your money went this month, and suggests budgets. A product finder scans an item to look for the best price.',
    techStack: ['React', 'TypeScript', 'Vite', 'Google Gemini'],
    features: [
      'Income and expense tracking',
      'Budgets',
      'Spending reports and trends',
      'AI financial assistant',
      'AI product finder',
      'Multiple currencies'
    ],
    image: 'pro3/pro3s1.PNG',
    gallery: ['pro3/pro3s2.PNG', 'pro3/pro3s3.PNG', 'pro3/pro3s4.PNG'],
    tags: ['AI', 'Gemini', 'Finance']
  },
  {
    id: 5,
    title: 'Cloud Campus',
    description:
      'Team capstone: a scalable, cloud-native e-learning platform on AWS with serverless microservices and least-privilege IAM.',
    fullDescription:
      'A university Cloud Computing capstone built as a team. The platform runs the open-source Chamilo learning-management system on EC2, extended with two serverless microservices we wrote ourselves, inside a custom VPC with a managed database, object storage, monitoring and least-privilege IAM.',
    techStack: ['AWS', 'EC2', 'Lambda', 'API Gateway', 'RDS', 'S3', 'Python'],
    features: [
      'Custom VPC network design',
      'Chamilo LMS on EC2',
      'Two custom serverless microservices on Lambda and API Gateway',
      'RDS database and S3 object storage',
      'CloudWatch monitoring',
      'Least-privilege IAM'
    ],
    placeholderNote: 'Architecture and code on GitHub',
    githubUrl: 'https://github.com/Theekshana-Gimhan/cloud-campus',
    tags: ['AWS', 'Serverless', 'Cloud', 'University']
  }
];

export default projects;
