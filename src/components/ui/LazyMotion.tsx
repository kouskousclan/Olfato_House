/**
 * Lazy-loaded Motion Components
 * Reduces initial bundle size by ~50KB
 */

'use client'

import dynamic from 'next/dynamic'
import { HTMLMotionProps } from 'framer-motion'
import { ComponentType } from 'react'

// Lazy load motion components
export const MotionDiv = dynamic<HTMLMotionProps<'div'>>(
    () => import('framer-motion').then((mod) => mod.motion.div),
    { ssr: false }
) as ComponentType<HTMLMotionProps<'div'>>

export const MotionButton = dynamic<HTMLMotionProps<'button'>>(
    () => import('framer-motion').then((mod) => mod.motion.button),
    { ssr: false }
) as ComponentType<HTMLMotionProps<'button'>>

export const MotionSpan = dynamic<HTMLMotionProps<'span'>>(
    () => import('framer-motion').then((mod) => mod.motion.span),
    { ssr: false }
) as ComponentType<HTMLMotionProps<'span'>>
