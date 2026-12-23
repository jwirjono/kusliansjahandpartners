'use client';

import { createContext, useContext, useRef, ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { PROJECTS, Project } from '@/data/projects';

interface ProjectContextType {
  selectedProject: Project | null;
  setSelectedProject: (project: Project | null) => void;
}

const ProjectContext = createContext<ProjectContextType | undefined>(undefined);

export function ProjectProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const openedHere = useRef(false);

  // The URL holds the open project, so the address bar is always a link to it.
  const selectedProject = PROJECTS.find(({ id }) => pathname === `/projects/${id}`) ?? null;

  const setSelectedProject = (project: Project | null) => {
    if (project) {
      openedHere.current = true;
      window.history.pushState(null, '', `/projects/${project.id}`);
    } else if (openedHere.current) {
      window.history.back();
    } else {
      // Arrived through a shared link: going back would leave the site.
      window.history.replaceState(null, '', '/projects');
    }
  };

  return (
    <ProjectContext.Provider value={{ selectedProject, setSelectedProject }}>
      {children}
    </ProjectContext.Provider>
  );
}

export function useProjectModal() {
  const context = useContext(ProjectContext);
  if (context === undefined) {
    throw new Error('useProjectModal must be used within a ProjectProvider');
  }
  return context;
}
