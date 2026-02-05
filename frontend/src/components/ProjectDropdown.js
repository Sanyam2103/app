import React, { useState } from 'react';
import { ChevronRight, ChevronDown, Folder, FolderOpen, Plus } from 'lucide-react';

const ProjectDropdown = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      id: 'projects',
      name: 'Projects',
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
      id: 'customer-support',
      name: 'Customer Support Automation',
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
      id: 'smart-doc',
      name: 'Smart Document Processing',
      phases: [
        'Requirement Gathering',
        'UI/UX',
        'API Integration',
        'Development',
        'Test',
        'Deploy'
      ]
    }
  ];

  const handleProjectClick = (projectId) => {
    if (selectedProject === projectId) {
      setSelectedProject(null);
    } else {
      setSelectedProject(projectId);
    }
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
        <div className="absolute top-full left-0 mt-2 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-50 flex">
          {/* Left Column - Projects List */}
          <div className="w-80 border-r border-gray-200">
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
                <button
                  key={project.id}
                  onClick={() => handleProjectClick(project.id)}
                  data-testid={`project-item-${project.id}`}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${
                    selectedProject === project.id
                      ? 'bg-gray-100 text-gray-900'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {selectedProject === project.id ? (
                    <ChevronRight size={16} className="text-gray-400" />
                  ) : (
                    <div className="w-4"></div>
                  )}
                  {selectedProject === project.id ? (
                    <FolderOpen size={16} className="text-gray-400" />
                  ) : (
                    <Folder size={16} className="text-gray-400" />
                  )}
                  <span className="flex-1 text-left">{project.name}</span>
                </button>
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

          {/* Right Column - Project Phases */}
          {selectedProject && (
            <div className="w-80 bg-gray-50">
              <div className="px-4 py-3 border-b border-gray-200">
                <h3 className="text-sm font-semibold text-gray-900">
                  {projects.find(p => p.id === selectedProject)?.name}
                </h3>
              </div>
              <div className="py-2">
                {projects.find(p => p.id === selectedProject)?.phases.map((phase, index) => (
                  <button
                    key={index}
                    data-testid={`phase-${phase.toLowerCase().replace(/\s+/g, '-')}`}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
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
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ProjectDropdown;
