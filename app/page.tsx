'use client';

import { motion } from 'framer-motion';
import { CustomCursor } from '@/components/CustomCursor';
import { Navigation } from '@/components/Navigation';
import { ThemeToggle } from '@/components/ThemeToggle';
import { BentoCard } from '@/components/BentoCard';
import { Sparkles, Zap, Palette, Layout, Code, Rocket } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-white dark:bg-black">
      <CustomCursor />
      <Navigation />
      <ThemeToggle />

      {/* Hero Section - Full Screen Header */}
      <section
        id="home"
        className="min-h-screen flex items-center justify-center relative overflow-hidden"
      >
        {/* Video Background */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/[motion graphics] hi, aflow. - identity film.mp4" type="video/mp4" />
        </video>

        {/* Dark Overlay for better text readability */}
        <div className="absolute inset-0 bg-black/40 dark:bg-black/60" />

        <div className="relative z-10 max-w-7xl mx-auto px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-7xl md:text-9xl font-black mb-8 leading-none"
          >
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400">
              Design
            </span>
            <br />
            <span className="text-white italic drop-shadow-2xl">Trends</span>
            <br />
            <span className="text-white drop-shadow-2xl">2025</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-2xl md:text-3xl text-white/90 font-light max-w-3xl mx-auto mb-12 drop-shadow-lg"
          >
            A showcase of cutting-edge web design patterns and interactions
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          >
            <motion.a
              href="#trends"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-12 py-6 bg-white text-black rounded-full text-xl font-bold cursor-hover shadow-2xl backdrop-blur-sm"
            >
              Explore Trends
            </motion.a>
            <motion.a
              href="#showcase"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-12 py-6 border-4 border-white text-white rounded-full text-xl font-bold cursor-hover backdrop-blur-sm"
            >
              View Showcase
            </motion.a>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-12 left-1/2 transform -translate-x-1/2 z-10"
        >
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center pt-2">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-1.5 h-1.5 bg-white rounded-full"
            />
          </div>
        </motion.div>
      </section>

      {/* Bento Grid Section */}
      <section id="trends" className="py-32 px-8 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20 text-center"
        >
          <h2 className="text-6xl md:text-8xl font-black mb-6 text-black dark:text-white">
            Design Trends
          </h2>
          <p className="text-xl md:text-2xl text-zinc-600 dark:text-zinc-400 max-w-3xl mx-auto">
            Explore the most innovative design patterns shaping the web in 2025
          </p>
        </motion.div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-auto">
          {/* Large Card */}
          <BentoCard className="md:col-span-2 md:row-span-2 min-h-[400px]" delay={0}>
            <div className="h-full flex flex-col justify-between">
              <div>
                <Sparkles className="w-12 h-12 mb-6 text-purple-600 dark:text-purple-400" />
                <h3 className="text-4xl md:text-5xl font-bold mb-4 text-black dark:text-white">
                  Anti Design & Brutalism
                </h3>
                <p className="text-lg text-zinc-600 dark:text-zinc-400">
                  Breaking conventional rules with bold, raw aesthetics. Embrace
                  asymmetry, harsh contrasts, and unapologetic layouts.
                </p>
              </div>
              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="aspect-square bg-black dark:bg-white rounded-2xl" />
                <div className="aspect-square bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl" />
              </div>
            </div>
          </BentoCard>

          {/* Medium Card */}
          <BentoCard className="md:row-span-1 min-h-[192px]" delay={0.1}>
            <Zap className="w-10 h-10 mb-4 text-yellow-500" />
            <h3 className="text-2xl md:text-3xl font-bold mb-2 text-black dark:text-white">
              Micro Interactions
            </h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Delightful animations on every hover
            </p>
          </BentoCard>

          {/* Small Card */}
          <BentoCard className="min-h-[192px]" delay={0.2}>
            <Palette className="w-10 h-10 mb-4 text-pink-500" />
            <h3 className="text-2xl md:text-3xl font-bold mb-2 text-black dark:text-white">
              Color Trends
            </h3>
            <div className="flex gap-2 mt-4">
              <div className="w-8 h-8 bg-purple-500 rounded-lg" />
              <div className="w-8 h-8 bg-pink-500 rounded-lg" />
              <div className="w-8 h-8 bg-blue-500 rounded-lg" />
            </div>
          </BentoCard>

          {/* Wide Card */}
          <BentoCard className="md:col-span-2 min-h-[250px]" delay={0.3}>
            <Layout className="w-10 h-10 mb-4 text-blue-500" />
            <h3 className="text-3xl md:text-4xl font-bold mb-3 text-black dark:text-white">
              Bento Grid Layouts
            </h3>
            <p className="text-base text-zinc-600 dark:text-zinc-400 max-w-xl">
              Asymmetric, modular grid systems inspired by Japanese bento boxes.
              Flexible, modern, and perfect for showcasing diverse content.
            </p>
          </BentoCard>

          {/* Tall Card */}
          <BentoCard className="md:row-span-2 min-h-[400px]" delay={0.4}>
            <Code className="w-10 h-10 mb-4 text-green-500" />
            <h3 className="text-3xl md:text-4xl font-bold mb-4 text-black dark:text-white">
              3D Websites
            </h3>
            <p className="text-base text-zinc-600 dark:text-zinc-400">
              Immersive three-dimensional experiences using WebGL and modern browsers.
            </p>
            <div className="mt-8 aspect-square bg-gradient-to-br from-green-400 to-blue-500 rounded-2xl flex items-center justify-center">
              <motion.div
                animate={{ rotateY: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                className="w-24 h-24 bg-white dark:bg-black rounded-lg shadow-2xl"
              />
            </div>
          </BentoCard>

          {/* Medium Card */}
          <BentoCard className="min-h-[192px]" delay={0.5}>
            <Rocket className="w-10 h-10 mb-4 text-orange-500" />
            <h3 className="text-2xl md:text-3xl font-bold mb-2 text-black dark:text-white">
              Scrolling Design
            </h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Parallax and scroll-triggered animations
            </p>
          </BentoCard>

          {/* Wide Card */}
          <BentoCard className="md:col-span-2 min-h-[250px]" delay={0.6}>
            <h3 className="text-5xl md:text-6xl font-black mb-4 text-black dark:text-white">
              Expressive Typography
            </h3>
            <p className="text-xl text-zinc-600 dark:text-zinc-400">
              Bold, oversized fonts that make a statement. Variable fonts and creative
              text treatments are taking center stage.
            </p>
          </BentoCard>
        </div>
      </section>

      {/* Features Showcase */}
      <section id="showcase" className="py-32 px-8 bg-zinc-50 dark:bg-zinc-950">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-20 text-center"
          >
            <h2 className="text-6xl md:text-8xl font-black mb-6 text-black dark:text-white">
              Featured Trends
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'Dark Mode', icon: '🌙', color: 'from-indigo-500 to-purple-500' },
              { title: 'Custom Cursor', icon: '⚡', color: 'from-purple-500 to-pink-500' },
              { title: 'Animations', icon: '✨', color: 'from-pink-500 to-red-500' },
              { title: 'Navigation', icon: '🎯', color: 'from-orange-500 to-yellow-500' },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-white dark:bg-zinc-900 rounded-3xl p-8 cursor-hover"
              >
                <div
                  className={`text-6xl mb-4 w-20 h-20 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center`}
                >
                  {item.icon}
                </div>
                <h3 className="text-2xl font-bold text-black dark:text-white">
                  {item.title}
                </h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer with Negative Space */}
      <footer id="contact" className="py-32 px-8">
        <div className="max-w-7xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-8xl md:text-[12rem] font-black mb-12 text-black dark:text-white leading-none"
          >
            2025
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-2xl text-zinc-600 dark:text-zinc-400 mb-8"
          >
            The future of web design is here
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="text-sm text-zinc-500 dark:text-zinc-600"
          >
            Built with Next.js 16 + Tailwind CSS 4 + Framer Motion
          </motion.div>
        </div>
      </footer>
    </div>
  );
}
