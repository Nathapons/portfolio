export const ROUTES = {
  home: '/',
  projects: '/project',
  skills: '/skills',
  certificates: '/certificate',
} as const;

export const projectPath = (id: string): string => `${ROUTES.projects}/${id}`;
