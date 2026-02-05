import React from 'react';
import { Search, Globe, Bell, User } from 'lucide-react';
import ProjectDropdown from './ProjectDropdown';

const ProjectsPage = () => {
  // Demo projects data with rich information
  const projects = [
    {
      id: 1,
      name: 'E-Commerce Analytics Platform',
      description: 'Real-time analytics dashboard for tracking sales, customer behavior, and inventory management across multiple channels.',
      status: 'Active',
      lastUpdated: '2 hours ago',
      techStack: ['React', 'FastAPI', 'MongoDB', 'Redis'],
      teamMembers: ['UA', 'JS', 'MK'],
      metrics: {
        deployments: 24,
        apiCalls: '1.2M',
        successRate: '99.8%'
      }
    },
    {
      id: 2,
      name: 'Smart Document Processing',
      description: 'AI-powered document extraction and classification system with OCR capabilities and automated workflow integration.',
      status: 'Active',
      lastUpdated: '5 hours ago',
      techStack: ['Python', 'TensorFlow', 'FastAPI', 'PostgreSQL'],
      teamMembers: ['UA', 'RK', 'PD', 'SG'],
      metrics: {
        deployments: 18,
        apiCalls: '850K',
        successRate: '98.5%'
      }
    },
    {
      id: 3,
      name: 'Customer Support Automation',
      description: 'Intelligent chatbot system with natural language understanding, sentiment analysis, and automated ticket routing.',
      status: 'Development',
      lastUpdated: '1 day ago',
      techStack: ['Node.js', 'GPT-4', 'MongoDB', 'RabbitMQ'],
      teamMembers: ['UA', 'AM'],
      metrics: {
        deployments: 12,
        apiCalls: '456K',
        successRate: '97.2%'
      }
    },
    {
      id: 4,
      name: 'Predictive Maintenance System',
      description: 'IoT-based predictive maintenance platform using machine learning to forecast equipment failures and optimize maintenance schedules.',
      status: 'Active',
      lastUpdated: '3 days ago',
      techStack: ['Python', 'TensorFlow', 'InfluxDB', 'Grafana'],
      teamMembers: ['UA', 'VK', 'NP'],
      metrics: {
        deployments: 31,
        apiCalls: '2.1M',
        successRate: '99.1%'
      }
    }
  ];

  return (
    <div className="flex-1 bg-white overflow-auto">
      {/* Header */}
      <header className="h-[72px] border-b border-gray-200 px-8 flex items-center justify-between bg-white sticky top-0 z-10">
        <div className="flex items-center flex-1 max-w-xl">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search projects, models, or documentation..."
              data-testid="global-search-input"
              className="w-full pl-10 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
            />
          </div>
        </div>
        
        <div className="flex items-center gap-4 ml-6">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-50 rounded-md">
            <Globe size={14} className="text-gray-600" />
            <span className="text-xs font-medium text-gray-700">ON-PREMISE MODE V2.1</span>
          </div>
          <button data-testid="notifications-button" className="p-2 hover:bg-gray-50 rounded-lg transition-colors">
            <Bell size={18} className="text-gray-600" />
          </button>
          <button data-testid="user-menu-button" className="p-2 hover:bg-gray-50 rounded-lg transition-colors">
            <User size={18} className="text-gray-600" />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-8">
        {/* Page Title */}
        <div className="mb-8 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <ProjectDropdown />
          </div>
        </div>

        {/* Search Projects */}
        <div className="mb-8 flex gap-6">
          {/* Left Sidebar - Project List */}
          <div className="w-80 bg-white border border-gray-200 rounded-lg p-4">
            <div className="space-y-2">
              {/* All Projects List */}
              <div className="space-y-1">
                {projects.map((project) => (
                  <div
                    key={project.id}
                    className="flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-md transition-colors cursor-pointer"
                  >
                    <div className="w-4 h-4 border-2 border-gray-300 rounded"></div>
                    <span>{project.name}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-gray-200">
                <button
                  data-testid="sidebar-create-new-project"
                  className="flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-md transition-colors w-full"
                >
                  <span className="text-lg">+</span>
                  <span>Create New Project</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Side - Search */}
          <div className="flex-1">
            <div className="relative max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
              <input
                type="text"
                placeholder="Search projects..."
                data-testid="projects-search-input"
                className="w-full pl-10 pr-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent bg-white"
              />
            </div>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.id}
              data-testid={`project-card-${project.id}`}
              className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow"
            >
              {/* Project Header */}
              <div className="mb-4">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-lg font-semibold text-gray-900">{project.name}</h3>
                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                      project.status === 'Active'
                        ? 'bg-green-50 text-green-700'
                        : 'bg-blue-50 text-blue-700'
                    }`}
                  >
                    {project.status}
                  </span>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">{project.description}</p>
              </div>

              {/* Tech Stack */}
              <div className="mb-4">
                <div className="text-xs text-gray-500 mb-2 font-medium">Tech Stack</div>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech, index) => (
                    <span
                      key={index}
                      className="px-2.5 py-1 bg-gray-100 text-gray-700 text-xs rounded-md font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Metrics */}
              <div className="mb-4 grid grid-cols-3 gap-4">
                <div>
                  <div className="text-xs text-gray-500 mb-1">Deployments</div>
                  <div className="text-lg font-semibold text-gray-900">{project.metrics.deployments}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500 mb-1">API Calls</div>
                  <div className="text-lg font-semibold text-gray-900">{project.metrics.apiCalls}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500 mb-1">Success Rate</div>
                  <div className="text-lg font-semibold text-gray-900">{project.metrics.successRate}</div>
                </div>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <div className="flex items-center gap-2">
                  <div className="text-xs text-gray-500">Team:</div>
                  <div className="flex -space-x-2">
                    {project.teamMembers.map((member, index) => (
                      <div
                        key={index}
                        className="w-6 h-6 rounded-full bg-gray-700 text-white flex items-center justify-center text-[10px] font-medium border-2 border-white"
                        title={member}
                      >
                        {member}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="text-xs text-gray-500">Updated {project.lastUpdated}</div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Footer Badge */}
      <div className="fixed bottom-6 right-6">
        <div className="bg-gray-900 text-white px-4 py-2 rounded-full text-xs font-medium shadow-lg">
          Made with Blink
        </div>
      </div>
    </div>
  );
};

export default ProjectsPage;
