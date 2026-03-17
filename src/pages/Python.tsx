import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, BookOpen, PlayCircle, Star, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';

export function Python() {
  return (
    <div className="pb-20">
      {/* Hero Section */}
      <div className="bg-neutral-900 text-white py-20 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h1 className="text-4xl md:text-6xl font-bold mb-6">Python Programming</h1>
              <p className="text-xl text-neutral-400 mb-8 max-w-xl">
                The world's most popular language for data science, web development, and automation. Simple enough for beginners, powerful enough for experts.
              </p>
              <div className="flex gap-4">
                <button 
                  onClick={() => toast.success("Course enrollment started!")}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg font-bold transition-colors flex items-center gap-2"
                >
                  Join 15k+ Students <Star size={18} fill="currentColor" />
                </button>
              </div>
            </motion.div>
          </div>
          <div className="flex-1 w-full">
            <img 
              src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/70e4c3a1-1d06-4a41-aca9-60bae6cdf896/python-hero-0bec7584-1773776094313.webp" 
              alt="Python Coding"
              className="rounded-xl shadow-2xl border border-neutral-800"
            />
          </div>
        </div>
      </div>

      {/* Course Content */}
      <div className="max-w-7xl mx-auto px-4 mt-20">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            <section>
              <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
                <PlayCircle className="text-indigo-600" /> Video Tutorials
              </h2>
              <div className="space-y-6">
                <div className="aspect-video w-full bg-neutral-200 rounded-2xl overflow-hidden shadow-inner relative group cursor-pointer">
                  <iframe 
                    className="w-full h-full"
                    src="https://www.youtube.com/embed/kqtD5dpn9C8" 
                    title="Python for Beginners"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowFullScreen
                  ></iframe>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="p-4 bg-white border rounded-xl hover:border-indigo-600 transition-colors cursor-pointer group">
                    <p className="text-xs font-semibold text-indigo-600 uppercase mb-1">Module 1</p>
                    <h4 className="font-bold mb-2 group-hover:text-indigo-600">Installation & Setup</h4>
                    <p className="text-sm text-neutral-600">Get Python 3 running on Windows, Mac, or Linux.</p>
                  </div>
                  <div className="p-4 bg-white border rounded-xl hover:border-indigo-600 transition-colors cursor-pointer group">
                    <p className="text-xs font-semibold text-indigo-600 uppercase mb-1">Module 2</p>
                    <h4 className="font-bold mb-2 group-hover:text-indigo-600">Variables & Types</h4>
                    <p className="text-sm text-neutral-600">Understanding strings, integers, and floats.</p>
                  </div>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
                <Terminal className="text-indigo-600" /> Explanation
              </h2>
              <div className="prose prose-neutral max-w-none">
                <p className="text-lg text-neutral-600 mb-4">
                  Python is an interpreted, high-level, general-purpose programming language. Its design philosophy emphasizes code readability with its notable use of significant whitespace.
                </p>
                <div className="bg-neutral-50 p-6 rounded-xl border border-neutral-200 mb-6">
                  <h3 className="font-bold text-neutral-900 mb-3">Key Syntax Example:</h3>
                  <pre className="bg-neutral-900 text-green-400 p-4 rounded-lg overflow-x-auto">
                    {`# Simple Hello World and Function
def greet(name):
    return f"Hello, {name}!"

print(greet("Future Coder"))`}
                  </pre>
                </div>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="text-green-500 mt-1 shrink-0" size={18} />
                      <p><span className="font-bold">Indentation:</span> Python uses whitespace to define blocks of code.</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="text-green-500 mt-1 shrink-0" size={18} />
                      <p><span className="font-bold">Standard Library:</span> "Batteries included" approach with vast modules.</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="text-green-500 mt-1 shrink-0" size={18} />
                      <p><span className="font-bold">Dynamic Typing:</span> No need to declare variable types explicitly.</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="text-green-500 mt-1 shrink-0" size={18} />
                      <p><span className="font-bold">Community:</span> One of the largest developer ecosystems in the world.</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            <div className="bg-indigo-600 p-8 rounded-2xl text-white">
              <h3 className="text-xl font-bold mb-4">Why Python?</h3>
              <ul className="space-y-4">
                <li className="flex gap-3 text-indigo-100">
                  <span className="bg-indigo-500 p-1 rounded">01</span>
                  <span>Great for AI and Data Science</span>
                </li>
                <li className="flex gap-3 text-indigo-100">
                  <span className="bg-indigo-500 p-1 rounded">02</span>
                  <span>Huge demand in job market</span>
                </li>
                <li className="flex gap-3 text-indigo-100">
                  <span className="bg-indigo-500 p-1 rounded">03</span>
                  <span>Clean and readable syntax</span>
                </li>
              </ul>
            </div>
            
            <div className="p-8 border border-neutral-200 rounded-2xl bg-white">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <BookOpen size={20} /> Recommended Books
              </h3>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-16 bg-neutral-200 rounded shrink-0"></div>
                  <div>
                    <p className="font-semibold text-sm">Automate the Boring Stuff</p>
                    <p className="text-xs text-neutral-500">Al Sweigart</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-16 bg-neutral-200 rounded shrink-0"></div>
                  <div>
                    <p className="font-semibold text-sm">Fluent Python</p>
                    <p className="text-xs text-neutral-500">Luciano Ramalho</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}