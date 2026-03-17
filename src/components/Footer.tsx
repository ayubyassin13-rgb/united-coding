import React, { useEffect, useState } from 'react';
import { Code2, Github, Twitter, Youtube, Mail, Users } from 'lucide-react';
import { getUniqueVisitorCount } from '../lib/analytics';

export function Footer() {
  const [visitorCount, setVisitorCount] = useState<number | null>(null);

  useEffect(() => {
    const fetchCount = async () => {
      // Get unique visitors count
      const count = await getUniqueVisitorCount();
      setVisitorCount(count);
    };
    fetchCount();
  }, []);

  return (
    <footer className="bg-white border-t border-neutral-200 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-indigo-600 p-2 rounded-lg text-white">
                <Code2 size={20} />
              </div>
              <span className="text-xl font-bold text-neutral-900">
                LearnCoding
              </span>
            </div>
            <p className="text-neutral-500 text-sm leading-relaxed mb-6">
              Empowering the next generation of digital creators and software engineers through high-quality, accessible education.
            </p>
            <div className="flex gap-4">
              <button className="p-2 text-neutral-400 hover:text-indigo-600 transition-colors" aria-label="Twitter"><Twitter size={20} /></button>
              <button className="p-2 text-neutral-400 hover:text-indigo-600 transition-colors" aria-label="Github"><Github size={20} /></button>
              <button className="p-2 text-neutral-400 hover:text-indigo-600 transition-colors" aria-label="Youtube"><Youtube size={20} /></button>
              <button className="p-2 text-neutral-400 hover:text-indigo-600 transition-colors" aria-label="Mail"><Mail size={20} /></button>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-neutral-900 mb-6 uppercase text-xs tracking-widest">Platform</h4>
            <ul className="space-y-4 text-sm text-neutral-500">
              <li className="hover:text-indigo-600 cursor-pointer transition-colors">Course Catalog</li>
              <li className="hover:text-indigo-600 cursor-pointer transition-colors">Learning Paths</li>
              <li className="hover:text-indigo-600 cursor-pointer transition-colors">Certifications</li>
              <li className="hover:text-indigo-600 cursor-pointer transition-colors">Enterprise</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-neutral-900 mb-6 uppercase text-xs tracking-widest">Resources</h4>
            <ul className="space-y-4 text-sm text-neutral-500">
              <li className="hover:text-indigo-600 cursor-pointer transition-colors">Documentation</li>
              <li className="hover:text-indigo-600 cursor-pointer transition-colors">Community Forum</li>
              <li className="hover:text-indigo-600 cursor-pointer transition-colors">Help Center</li>
              <li className="hover:text-indigo-600 cursor-pointer transition-colors">API Status</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-neutral-900 mb-6 uppercase text-xs tracking-widest">Newsletter</h4>
            <p className="text-sm text-neutral-500 mb-4">Get latest tutorials and tips delivered to your inbox.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email" 
                className="flex-1 px-4 py-2 bg-neutral-100 border-none rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
              />
              <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-bold hover:bg-indigo-700 transition-all">
                Join
              </button>
            </div>
          </div>
        </div>
        <div className="pt-8 border-t border-neutral-100 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex flex-col gap-1">
            <p className="text-xs text-neutral-400">© 2024 LearnCoding Inc. All rights reserved.</p>
            {visitorCount !== null && (
              <div className="flex items-center gap-1.5 text-xs text-neutral-400 mt-1">
                <Users size={12} className="text-indigo-500" />
                <span>{visitorCount.toLocaleString()} people have used the website</span>
              </div>
            )}
          </div>
          <div className="flex gap-6 text-xs text-neutral-400">
            <span className="hover:text-neutral-600 cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-neutral-600 cursor-pointer transition-colors">Terms of Service</span>
            <span className="hover:text-neutral-600 cursor-pointer transition-colors">Cookie Settings</span>
          </div>
        </div>
      </div>
    </footer>
  );
}