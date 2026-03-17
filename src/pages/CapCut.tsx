import React from 'react';
import { motion } from 'framer-motion';
import { Video, Scissors, Music, Wand, Smartphone, CheckCircle2, PlayCircle } from 'lucide-react';
import { toast } from 'sonner';

export function CapCut() {
  return (
    <div className="pb-20">
      {/* Hero Section */}
      <div className="bg-emerald-950 text-white py-20 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <h1 className="text-4xl md:text-6xl font-bold mb-6">Master CapCut</h1>
              <p className="text-xl text-emerald-100 mb-8 max-w-xl">
                The leading mobile and desktop video editor. Create stunning TikToks, Reels, and YouTube videos with AI-powered tools and amazing effects.
              </p>
              <div className="flex flex-wrap gap-4">
                <button 
                  onClick={() => toast.info("App Store link opened!")}
                  className="bg-white text-emerald-950 px-6 py-3 rounded-lg font-bold hover:bg-emerald-50 transition-colors flex items-center gap-2"
                >
                  <Smartphone size={18} /> Get Mobile App
                </button>
                <button 
                  onClick={() => toast.info("Desktop download started!")}
                  className="bg-emerald-700 text-white px-6 py-3 rounded-lg font-bold hover:bg-emerald-600 transition-colors"
                >
                  Download for PC
                </button>
              </div>
            </motion.div>
          </div>
          <div className="flex-1 w-full">
            <img 
              src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/70e4c3a1-1d06-4a41-aca9-60bae6cdf896/capcut-hero-d5b715fd-1773776094897.webp" 
              alt="CapCut Interface"
              className="rounded-xl shadow-2xl border border-emerald-900"
            />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-20">
        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-12">
            <section>
              <h2 className="text-3xl font-bold mb-6 flex items-center gap-3 text-neutral-900">
                <PlayCircle className="text-emerald-600" /> Rapid Editing Guide
              </h2>
              <div className="space-y-6">
                <div className="aspect-video w-full bg-neutral-200 rounded-2xl overflow-hidden shadow-inner relative">
                  <iframe 
                    className="w-full h-full"
                    src="https://www.youtube.com/embed/2_X6Yp03l0I" 
                    title="CapCut Tutorial"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowFullScreen
                  ></iframe>
                </div>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="p-6 bg-emerald-50 rounded-2xl border border-emerald-100">
                    <h4 className="font-bold text-emerald-900 mb-2 flex items-center gap-2">
                      <Scissors size={18} /> Basic Edits
                    </h4>
                    <p className="text-sm text-emerald-800">Learn to split clips, adjust speed, and use the magnetic timeline effectively.</p>
                  </div>
                  <div className="p-6 bg-emerald-50 rounded-2xl border border-emerald-100">
                    <h4 className="font-bold text-emerald-900 mb-2 flex items-center gap-2">
                      <Wand size={18} /> AI Features
                    </h4>
                    <p className="text-sm text-emerald-800">Use auto-captioning, background removal, and smart tracking for pro results.</p>
                  </div>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-3xl font-bold mb-6 text-neutral-900">Why Use CapCut?</h2>
              <div className="prose prose-emerald max-w-none text-neutral-600">
                <p className="text-lg leading-relaxed mb-6">
                  CapCut has revolutionized video editing by making high-end features accessible to everyone. Whether you're a content creator or just want to edit family videos, its intuitive design is unmatched.
                </p>
                <div className="grid gap-4">
                  {[
                    { title: 'Rich Library', text: 'Thousands of trending music tracks, sound effects, and stickers.' },
                    { title: 'Templates', text: 'Pre-made transitions and effects that save hours of work.' },
                    { title: 'Multi-device', text: 'Sync your projects between your phone, tablet, and PC.' }
                  ].map((feature, i) => (
                    <div key={i} className="flex gap-4 p-4 rounded-xl border border-neutral-100 bg-white">
                      <div className="mt-1">
                        <CheckCircle2 className="text-emerald-500" />
                      </div>
                      <div>
                        <h5 className="font-bold text-neutral-900">{feature.title}</h5>
                        <p className="text-sm">{feature.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>

          <div className="space-y-8">
            <div className="p-8 bg-neutral-900 rounded-3xl text-white">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-emerald-500 rounded-lg">
                  <Music size={24} />
                </div>
                <h3 className="text-xl font-bold">Trending Skills</h3>
              </div>
              <div className="space-y-4">
                <div className="group cursor-pointer">
                  <div className="flex justify-between text-sm mb-1">
                    <span>Keyframe Animation</span>
                    <span className="text-emerald-400">Advanced</span>
                  </div>
                  <div className="h-1.5 w-full bg-neutral-800 rounded-full overflow-hidden">
                    <div className="h-full w-[85%] bg-emerald-500"></div>
                  </div>
                </div>
                <div className="group cursor-pointer">
                  <div className="flex justify-between text-sm mb-1">
                    <span>Color Grading</span>
                    <span className="text-emerald-400">Intermediate</span>
                  </div>
                  <div className="h-1.5 w-full bg-neutral-800 rounded-full overflow-hidden">
                    <div className="h-full w-[60%] bg-emerald-500"></div>
                  </div>
                </div>
                <div className="group cursor-pointer">
                  <div className="flex justify-between text-sm mb-1">
                    <span>Audio Mixing</span>
                    <span className="text-emerald-400">Beginner</span>
                  </div>
                  <div className="h-1.5 w-full bg-neutral-800 rounded-full overflow-hidden">
                    <div className="h-full w-[40%] bg-emerald-500"></div>
                  </div>
                </div>
              </div>
              <button className="w-full mt-8 py-4 bg-emerald-500 rounded-xl font-bold hover:bg-emerald-400 transition-all">
                Unlock Pro Tutorials
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}