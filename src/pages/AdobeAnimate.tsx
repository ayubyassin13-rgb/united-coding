import React from 'react';
import { motion } from 'framer-motion';
import { Palette, PlayCircle, Layers, MousePointer2, Wand2, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';

export function AdobeAnimate() {
  return (
    <div className="pb-20">
      {/* Hero Section */}
      <div className="bg-rose-900 text-white py-20 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <h1 className="text-4xl md:text-6xl font-bold mb-6">Adobe Animate</h1>
              <p className="text-xl text-rose-100 mb-8 max-w-xl">
                Design interactive vector and bitmap animations for games, apps, and the web. Bring cartoons and ads to life with powerful illustration and animation tools.
              </p>
              <button 
                onClick={() => toast.success("Free trial requested!")}
                className="bg-white text-rose-900 px-6 py-3 rounded-lg font-bold hover:bg-rose-50 transition-colors"
              >
                Start Free Trial
              </button>
            </motion.div>
          </div>
          <div className="flex-1 w-full">
            <img 
              src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/70e4c3a1-1d06-4a41-aca9-60bae6cdf896/adobe-animate-hero-29df048c-1773776094435.webp" 
              alt="Adobe Animate Design"
              className="rounded-xl shadow-2xl border border-rose-800"
            />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-20">
        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-12">
            <section>
              <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
                <PlayCircle className="text-rose-600" /> Animation Basics
              </h2>
              <div className="space-y-6">
                <div className="aspect-video w-full bg-neutral-200 rounded-2xl overflow-hidden shadow-inner relative">
                  <iframe 
                    className="w-full h-full"
                    src="https://www.youtube.com/embed/S2pETo0h8lI" 
                    title="Adobe Animate Tutorial"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowFullScreen
                  ></iframe>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {[
                    { label: 'Keyframes', icon: Layers },
                    { label: 'Tweening', icon: Wand2 },
                    { label: 'Assets', icon: Palette },
                  ].map((item, i) => (
                    <div key={i} className="flex flex-col items-center p-4 bg-rose-50 rounded-xl text-rose-700">
                      <item.icon className="mb-2" size={24} />
                      <span className="font-bold text-sm">{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
                <MousePointer2 className="text-rose-600" /> Professional Workflow
              </h2>
              <div className="space-y-6 text-neutral-600">
                <p className="text-lg">
                  Adobe Animate (formerly Flash Professional) is a powerful tool for creating interactive animations. It uses a timeline-based system combined with sophisticated drawing tools.
                </p>
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-neutral-100">
                    <h3 className="font-bold text-neutral-900 mb-4 flex items-center gap-2">
                      <div className="w-2 h-2 bg-rose-500 rounded-full"></div>
                      Vector Illustration
                    </h3>
                    <p className="text-sm leading-relaxed">
                      Create vector graphics that stay sharp at any size. Use brush and pen tools that feel natural and responsive.
                    </p>
                  </div>
                  <div className="bg-white p-6 rounded-2xl shadow-sm border border-neutral-100">
                    <h3 className="font-bold text-neutral-900 mb-4 flex items-center gap-2">
                      <div className="w-2 h-2 bg-rose-500 rounded-full"></div>
                      Asset Export
                    </h3>
                    <p className="text-sm leading-relaxed">
                      Export to multiple formats including HTML5 Canvas, WebGL, Flash/Adobe AIR, and custom formats like SVG.
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </div>

          <div className="space-y-8">
            <div className="bg-white border border-neutral-200 rounded-2xl overflow-hidden">
              <div className="bg-rose-600 p-6 text-white text-center">
                <h3 className="text-xl font-bold">What's Inside?</h3>
              </div>
              <div className="p-6 space-y-4">
                {[
                  'Classic Tweens vs Motion Tweens',
                  'Using the Bone Tool for Rigging',
                  'ActionScript 3.0 & JavaScript',
                  'Character Lip-Syncing',
                  'Publishing for Mobile & Desktop'
                ].map((text, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="text-green-500 shrink-0" size={18} />
                    <span className="text-neutral-700 text-sm font-medium">{text}</span>
                  </div>
                ))}
              </div>
              <div className="p-6 pt-0">
                <button className="w-full py-3 bg-neutral-900 text-white rounded-xl font-bold hover:bg-neutral-800 transition-colors">
                  Download Course Syllabus
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}