import React, { useState } from 'react';
import { Plus, Folder, Calendar, MoreVertical, ExternalLink } from 'lucide-react';
import { Project } from '../types';

export const ProjectManager: React.FC = () => {
  const [projects] = useState<Project[]>([
    {
      id: 'p1',
      userId: 'u1',
      name: 'Power Conversion Unit - Rev 2.0',
      description: 'DC/DC Converter for defense tactical vehicles.',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: 'p2',
      userId: 'u1',
      name: 'Battery Pack Management (BMS)',
      description: 'Safety critical firmware and hardware development.',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
  ]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest">Active Projects</h3>
          <p className="text-sm text-slate-400">Manage your BOM revisions by project</p>
        </div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-blue-700 transition-all shadow-md shadow-blue-100">
          <Plus className="w-4 h-4" />
          New Project
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((p) => (
          <div key={p.id} className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md hover:border-blue-200 transition-all group cursor-pointer">
            <div className="flex items-start justify-between mb-4">
              <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <Folder className="w-5 h-5" />
              </div>
              <button className="text-slate-400 hover:text-slate-600">
                <MoreVertical className="w-5 h-5" />
              </button>
            </div>
            <h4 className="font-bold text-slate-900 mb-2">{p.name}</h4>
            <p className="text-sm text-slate-500 line-clamp-2 mb-6 leading-relaxed">{p.description}</p>
            
            <div className="flex items-center justify-between pt-4 border-t border-slate-50">
              <div className="flex items-center gap-1.5 text-slate-400">
                <Calendar className="w-3.5 h-3.5" />
                <span className="text-[10px] font-bold uppercase tracking-wider">Created 2d ago</span>
              </div>
              <div className="flex items-center gap-1 text-blue-600 font-bold text-xs uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity">
                Open
                <ExternalLink className="w-3 h-3" />
              </div>
            </div>
          </div>
        ))}

        <div className="border-2 border-dashed border-slate-200 rounded-2xl p-6 flex flex-col items-center justify-center text-slate-400 hover:border-blue-300 hover:text-blue-500 transition-all cursor-pointer group">
           <Plus className="w-8 h-8 mb-2 group-hover:scale-110 transition-transform" />
           <span className="text-sm font-bold uppercase tracking-wider">Add Project</span>
        </div>
      </div>
    </div>
  );
};
