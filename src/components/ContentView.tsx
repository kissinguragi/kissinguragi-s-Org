import React, { useState } from 'react';
import { ContentItem } from '../types';
import { FileText, Search, Plus, Filter, PlaySquare, File, MoreVertical } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '../lib/utils';

const INITIAL_CONTENT: ContentItem[] = [
  { id: '1', title: 'Q3 Financial Report & Analysis', type: 'article', status: 'published', author: 'Olivia Martin', createdAt: new Date().toISOString(), views: 12453 },
  { id: '2', title: 'Getting Started with Nexus Platform', type: 'video', status: 'published', author: 'Jackson Lee', createdAt: new Date(Date.now() - 86400000*2).toISOString(), views: 8230 },
  { id: '3', title: 'Enterprise Security Guidelines', type: 'page', status: 'draft', author: 'William Chen', createdAt: new Date(Date.now() - 86400000*5).toISOString(), views: 0 },
  { id: '4', title: '2024 Product Roadmap Presentation', type: 'video', status: 'archived', author: 'Olivia Martin', createdAt: new Date(Date.now() - 86400000*30).toISOString(), views: 45210 },
  { id: '5', title: 'API Documentation v2.4', type: 'page', status: 'published', author: 'Jackson Lee', createdAt: new Date(Date.now() - 86400000*3).toISOString(), views: 3421 },
];

export function ContentView() {
  const [content] = useState<ContentItem[]>(INITIAL_CONTENT);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredContent = content.filter(item => 
    item.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'video': return <PlaySquare className="w-5 h-5 text-blue-500" />;
      case 'article': return <FileText className="w-5 h-5 text-emerald-500" />;
      case 'page': return <File className="w-5 h-5 text-purple-500" />;
      default: return <FileText className="w-5 h-5 text-gray-500" />;
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full min-h-[500px]">
      <div className="p-6 border-b border-gray-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-lg font-semibold text-gray-900 tracking-tight">Content Repository</h2>
          <p className="text-sm text-gray-500">Manage articles, pages, and multimedia content.</p>
        </div>
        <div className="flex gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
            <input 
              type="text" 
              placeholder="Search content..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
            />
          </div>
          <button className="flex items-center justify-center p-2 border border-gray-200 text-gray-600 rounded-lg hover:bg-gray-50 transition-colors">
            <Filter className="w-4 h-4" />
          </button>
          <button className="flex items-center justify-center px-4 py-2 bg-black text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors">
            <Plus className="w-4 h-4 mr-2" />
            Create
          </button>
        </div>
      </div>

      <div className="overflow-x-auto flex-1">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50/50">
              <th className="py-4 px-6 font-medium text-xs text-gray-500 uppercase tracking-wider">Title</th>
              <th className="py-4 px-6 font-medium text-xs text-gray-500 uppercase tracking-wider">Status</th>
              <th className="py-4 px-6 font-medium text-xs text-gray-500 uppercase tracking-wider hidden md:table-cell">Author</th>
              <th className="py-4 px-6 font-medium text-xs text-gray-500 uppercase tracking-wider hidden sm:table-cell">Date</th>
              <th className="py-4 px-6 font-medium text-xs text-gray-500 uppercase tracking-wider text-right">Views</th>
              <th className="py-4 px-6"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filteredContent.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50/50 transition-colors group">
                <td className="py-4 px-6">
                  <div className="flex items-center">
                    <div className="w-10 h-10 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center flex-shrink-0">
                      {getTypeIcon(item.type)}
                    </div>
                    <div className="ml-4">
                      <div className="font-medium text-gray-900 line-clamp-1">{item.title}</div>
                      <div className="text-xs text-gray-400 mt-0.5 capitalize">{item.type}</div>
                    </div>
                  </div>
                </td>
                <td className="py-4 px-6">
                  <span className={cn(
                    "inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border",
                    item.status === 'published' && "bg-emerald-50 text-emerald-700 border-emerald-200",
                    item.status === 'draft' && "bg-amber-50 text-amber-700 border-amber-200",
                    item.status === 'archived' && "bg-gray-50 text-gray-600 border-gray-200"
                  )}>
                    <span className={cn(
                      "w-1.5 h-1.5 rounded-full mr-1.5",
                      item.status === 'published' && "bg-emerald-500",
                      item.status === 'draft' && "bg-amber-500",
                      item.status === 'archived' && "bg-gray-400"
                    )}></span>
                    {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
                  </span>
                </td>
                <td className="py-4 px-6 hidden md:table-cell text-sm text-gray-600">
                  {item.author}
                </td>
                <td className="py-4 px-6 hidden sm:table-cell text-sm text-gray-500">
                  {format(new Date(item.createdAt), 'MMM d, yyyy')}
                </td>
                <td className="py-4 px-6 text-right text-sm text-gray-600 font-medium">
                  {item.views.toLocaleString()}
                </td>
                <td className="py-4 px-6 text-right">
                  <button className="p-2 text-gray-400 hover:text-gray-900 rounded-lg hover:bg-gray-100 opacity-0 group-hover:opacity-100 transition-all">
                    <MoreVertical className="w-5 h-5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredContent.length === 0 && (
          <div className="p-12 text-center text-gray-500">
            No content found matching your search.
          </div>
        )}
      </div>
    </div>
  );
}
