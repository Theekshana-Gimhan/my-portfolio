/**
 * Profile data shared by the header, contact section and footer, so links
 * and navigation are defined once.
 */

export type SocialLink = {
  name: string;
  icon: string; // Phosphor icon class
  url: string;
};

export const socialLinks: SocialLink[] = [
  {
    name: 'LinkedIn',
    icon: 'ph ph-linkedin-logo',
    url: 'https://www.linkedin.com/in/theekshana-gimhan-a74aa62b8/'
  },
  {
    name: 'GitHub',
    icon: 'ph ph-github-logo',
    url: 'https://github.com/Theekshana-Gimhan'
  }
];

export type NavItem = {
  label: string;
  id: string; // id of the section to scroll to
};

export const navItems: NavItem[] = [
  { label: 'Home', id: 'hero' },
  { label: 'About', id: 'about' },
  { label: 'Projects', id: 'projects' },
  { label: 'Contact', id: 'contact' }
];

export const focusAreas: string[] = [
  'Cloud & Terraform (GCP, AWS, Cloudflare)',
  'CI/CD and release engineering',
  'Multi-tenant SaaS architecture',
  'Full-stack delivery (TypeScript, .NET)',
  'AI product features with Gemini'
];
