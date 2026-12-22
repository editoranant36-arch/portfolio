import { useState } from 'react';
import { Activity, FolderGit2, Lock, Map, ScanSearch, Usb } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { SectionHeaderReveal, TiltCard } from './MotionPrimitives';

const PROJECT_ICONS = {
  Usb,
  ScanSearch,
  Activity,
  Lock,
  Map,
};

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', ...new Set(PROJECTS.map((project) => project.category))];
  const visibleProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionHeaderReveal>
          <span className="section-eyebrow">
            <FolderGit2 size={14} />
            Academic &amp; Technical Projects
          </span>
          <h2 className="section-title gradient-text">Hands-On Security &amp; Network Projects</h2>
          <p className="section-subtitle">
            Practical projects built during my academic and cybersecurity coursework to explore device security, port visibility, network monitoring, and VPN connectivity.
          </p>
        </SectionHeaderReveal>

        <div className="filter-tabs" role="tablist" aria-label="Filter projects by category">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={selectedCategory === category}
              className={`filter-tab ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {visibleProjects.map((project, index) => {
            const Icon = PROJECT_ICONS[project.icon] || Lock;
            return (
              <TiltCard key={project.id} className="project-card" delay={index * 0.06}>
                <div>
                  <div className="project-top">
                    <div className="skill-icon-box">
                      <Icon size={20} />
                    </div>
                    <span className="project-category">{project.category}</span>
                  </div>
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-desc">{project.description}</p>
                </div>

                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="project-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </TiltCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
