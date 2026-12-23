'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { cn } from '@/lib/utils'

interface ImageRevealProps {
  src: string
  alt: string
  width: number
  height: number
  className?: string
  objectPosition?: string
  fit?: 'cover' | 'contain'
  priority?: boolean
}

export function ImageReveal({
  src,
  alt,
  width,
  height,
  className,
  objectPosition = 'center',
  fit = 'cover',
  priority = false,
}: ImageRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className={cn('relative overflow-hidden', className)}
    >
      <div className="relative w-full h-full group">
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          className={cn(
            fit === 'contain' ? 'object-contain' : 'object-cover',
            'w-full h-full transition-transform duration-700 group-hover:scale-105'
          )}
          style={{ objectPosition }}
          priority={priority}
        />
      </div>
    </motion.div>
  )
}
