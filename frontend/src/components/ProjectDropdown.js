import React, { useState } from 'react';
import { ChevronRight, ChevronDown, Folder, FolderOpen, Plus } from 'lucide-react';

const ProjectDropdown = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [expandedProjects, setExpandedProjects] = useState({});

  const projects = [
    {
      id: 'projects',
      name: 'Projects',
      phases: []
    },
    {
      id: 'customer-support',
      name: 'Customer Support Automation',
      phases: []
    },
    {
      id: 'ecommerce',
      name: 'E-Commerce Analytics Platform',
      phases: [
        'Requirement Gathering',
        'UI/UX',
        'API Integration',
        'Development',
        'Test',
        'Deploy'
      ]
    },
    {
      id: 'predictive',
      name: 'Predictive Maintenance System',
      phases: []
    },
    {
      id: 'smart-doc',
      name: 'Smart Document Processing',
      phases: []
    }
  ];

  const toggleProject = (projectId) => {
    setExpandedProjects(prev => ({
      ...prev,
      [projectId]: !prev[projectId]
    }));
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        data-testid="projects-dropdown-button"
        className="flex items-center gap-2 bg-black text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-gray-800 transition-colors"
      >
        <Plus size={16} />
        Projects
        <ChevronDown size={16} className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 mt-2 w-80 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-50">
          {/* Create New Project */}
          <button
            data-testid="create-new-project-dropdown"
            className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
          >
            <Plus size={16} />
            <span>Create New Project</span>
          </button>

          <div className="border-t border-gray-100 my-2"></div>

          {/* Projects List */}
          <div className="max-h-96 overflow-y-auto">
            {projects.map((project) => (
              <div key={project.id}>
                <button
                  onClick={() => project.phases.length > 0 && toggleProject(project.id)}
                  data-testid={`project-item-${project.id}`}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  {project.phases.length > 0 ? (
                    expandedProjects[project.id] ? (
                      <ChevronDown size={16} className="text-gray-400" />
                    ) : (
                      <ChevronRight size={16} className="text-gray-400" />
                    )
                  ) : (
                    <div className="w-4"></div>
                  )}
                  {expandedProjects[project.id] ? (
                    <FolderOpen size={16} className="text-gray-400" />
                  ) : (
                    <Folder size={16} className="text-gray-400" />
                  )}
                  <span className="flex-1 text-left">{project.name}</span>
                </button>

                {/* Project Phases */}
                {expandedProjects[project.id] && project.phases.length > 0 && (
                  <div className="bg-gray-50 border-l-2 border-blue-400 ml-4">
                    {project.phases.map((phase, index) => (
                      <button
                        key={index}
                        data-testid={`phase-${phase.toLowerCase().replace(/\s+/g, '-')}`}
                        className="w-full flex items-center gap-3 px-8 py-2 text-sm text-gray-600 hover:bg-gray-100 transition-colors"
                      >
                        {phase === 'Requirement Gathering' ? (
                          <div className="w-3 h-3 rounded-sm bg-blue-400"></div>
                        ) : (
                          <Folder size={14} className="text-gray-400" />
                        )}
                        <span className="flex-1 text-left">{phase}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="border-t border-gray-100 mt-2 pt-2">
            <button
              data-testid="create-new-project-bottom"
              className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
            >
              <Plus size={16} />
              <span>Create New Project</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectDropdown;
