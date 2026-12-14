export interface SiteMeta {
  name: string;
  summary: string;
  /** Default <title>; pages override it with their own <Helmet>. Keep index.html in step. */
  title: string;
  /** Default meta description; keep index.html in step. */
  description: string;
}

export const siteMeta: SiteMeta = {
  name: 'Mentrelis',
  summary: 'Mentrelis provides enterprise AI agents, intelligent document processing, and workflow automation to help organizations operate faster and smarter.',
  title: 'Mentrelis — Enterprise AI Agents & Automation',
  description: 'Mentrelis deploys AI agents, intelligent document processing, and workflow automation for enterprise teams. Transform operations with precision AI.',
};
