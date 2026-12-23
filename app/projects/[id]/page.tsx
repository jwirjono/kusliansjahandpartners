import { PROJECTS } from '@/data/projects';
import ProjectsPage from '../page';

export function generateStaticParams() {
  const ids = PROJECTS.map(({ id }) => id);
  // Fail the build rather than publish a project whose link is broken or opens another project.
  const bad = ids.find((id, i) => !/^[a-z0-9-]+$/.test(id) || ids.indexOf(id) !== i);
  if (bad !== undefined) {
    throw new Error(`data/projects.ts: id "${bad}" must be unique and use only lowercase letters, numbers and dashes`);
  }
  return ids.map((id) => ({ id }));
}

// ProjectProvider opens the project named in the URL on top of this page.
export default function ProjectPage() {
  return <ProjectsPage />;
}
