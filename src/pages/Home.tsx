import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, Laptop, Sparkles, Video, ChevronRight } from 'lucide-react';

interface HomeProps {
  onNavigate: (page: any) => void;
}

export function Home({ onNavigate }: HomeProps) {
  return (
    <div className="relative overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 sm:pt-32 sm:pb-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="flex-1 text-center lg:text-left"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-sm font-semibold mb-6">
                <Sparkles size={16} />
                <span>Master your digital future</span>
              </div>
              <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight text-neutral-900 mb-6 leading-[1.1]">
                Master Coding & <span className="text-indigo-600">Digital Creative</span> Skills
              </h1>
              <p className="text-xl text-neutral-600 mb-10 max-w-2xl mx-auto lg:mx-0">
                Unlock the potential of modern technologies. From Python backend logic to Adobe animation and CapCut video production.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <button 
                  onClick={() => onNavigate('python')}
                  className="px-8 py-4 bg-indigo-600 text-white rounded-xl font-bold text-lg hover:bg-indigo-700 transition-all flex items-center justify-center gap-2 shadow-xl shadow-indigo-200"
                >
                  Start with Python <ArrowRight size={20} />
                </button>
                <button 
                  onClick={() => onNavigate('adobe')}
                  className="px-8 py-4 bg-white border-2 border-neutral-200 text-neutral-900 rounded-xl font-bold text-lg hover:border-indigo-600 hover:text-indigo-600 transition-all"
                >
                  View Animation
                </button>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="flex-1 w-full max-w-lg lg:max-w-none"
            >
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-tr from-indigo-500 to-violet-500 rounded-3xl opacity-20 blur-2xl"></div>
                <img 
                  src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/70e4c3a1-1d06-4a41-aca9-60bae6cdf896/landing-hero-0054f00c-1773776094510.webp" 
                  alt="Learning Platform" 
                  className="relative rounded-3xl shadow-2xl border border-white/50"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="py-24 bg-neutral-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-neutral-900 mb-4">What You'll Learn</h2>
            <p className="text-neutral-600 max-w-2xl mx-auto">Our structured curriculum is designed to take you from beginner to professional across multiple disciplines.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Python Mastery',
                desc: 'Learn the most versatile programming language for web, data science, and AI.',
                icon: Laptop,
                color: 'bg-blue-500',
                id: 'python'
              },
              {
                title: 'Adobe Animate',
                desc: 'Create vector graphics and design interactive animations for TV, games, and the web.',
                icon: BookOpen,
                color: 'bg-red-500',
                id: 'adobe'
              },
              {
                title: 'Video Creation',
                desc: 'Master CapCut to produce professional quality videos for social media and beyond.',
                icon: Video,
                color: 'bg-green-500',
                id: 'capcut'
              }
            ].map((feature, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                className="bg-white p-8 rounded-2xl shadow-sm border border-neutral-200 cursor-pointer"
                onClick={() => onNavigate(feature.id)}
              >
                <div className={`${feature.color} w-12 h-12 rounded-xl flex items-center justify-center text-white mb-6 shadow-lg`}>
                  <feature.icon size={24} />
                </div>
                <h3 className="text-xl font-bold text-neutral-900 mb-3">{feature.title}</h3>
                <p className="text-neutral-600 mb-6 leading-relaxed">
                  {feature.desc}
                </p>
                <div className="flex items-center text-indigo-600 font-semibold text-sm">
                  Explore Module <ChevronRight size={16} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}