'use client'

import { Suspense, lazy } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/common/Button'
import { Container } from '@/components/layout/Container'
import { Loader2 } from 'lucide-react'

// Lazy load the 3D scene for better performance
const EngineeringScene = lazy(() =>
  import('@/components/three/EngineeringScene').then((mod) => ({
    default: mod.EngineeringScene,
  }))
)

function SceneLoader() {
  return (
    <div className="w-full h-full flex items-center justify-center bg-background-primary rounded-2xl">
      <div className="text-center space-y-4">
        <Loader2 className="w-12 h-12 text-accent-primary animate-spin mx-auto" />
        <p className="text-sm text-text-secondary">Loading 3D Scene...</p>
      </div>
    </div>
  )
}

export function Hero() {
  return (
    <section className="relative bg-background-secondary overflow-hidden">
      {/* Content */}
      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center py-16 md:py-20">
          {/* Left Content */}
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h1 className="text-display-large font-display font-bold text-text-primary mb-4 leading-tight">
                FROM <span className="text-gradient">VISION</span> TO{' '}
                <span className="text-gradient">REALITY</span>
              </h1>
              <p className="text-xl md:text-2xl font-display font-medium text-accent-primary mb-6">
                Design Smarter. Build Faster. Innovate Freely.
              </p>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-body-large text-text-secondary mb-10 leading-relaxed"
            >
              From precision 3D scanning and intelligent engineering design to advanced prototyping and manufacturing, we transform ideas and physical components into engineered solutions.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Button href="/services" variant="primary" size="large" showArrow>
                Explore Our Services
              </Button>
              <Button href="/contact" variant="secondary" size="large">
                Start Your Project
              </Button>
            </motion.div>
          </div>

          {/* Right - 3D Animation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative h-[500px] lg:h-[600px]"
          >
            <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl">
              <Suspense fallback={<SceneLoader />}>
                <EngineeringScene />
              </Suspense>

              {/* Decorative gradient orbs */}
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0.5, 0.3],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="absolute -top-20 -right-20 w-64 h-64 bg-accent-primary/10 rounded-full blur-3xl pointer-events-none"
              />
              <motion.div
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [0.2, 0.4, 0.2],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: 1,
                }}
                className="absolute -bottom-20 -left-20 w-64 h-64 bg-accent-secondary/10 rounded-full blur-3xl pointer-events-none"
              />
            </div>

            {/* Caption */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="mt-6 text-center"
            >
              <div className="inline-flex items-center gap-2 text-sm text-text-secondary">
                <div className="flex gap-1">
                  <div className="w-1 h-1 bg-accent-primary rounded-full animate-pulse" />
                  <div
                    className="w-1 h-1 bg-accent-primary rounded-full animate-pulse"
                    style={{ animationDelay: '0.2s' }}
                  />
                  <div
                    className="w-1 h-1 bg-accent-primary rounded-full animate-pulse"
                    style={{ animationDelay: '0.4s' }}
                  />
                </div>
                <span>From Scan to Smile - Interactive 3D Transformation</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}
