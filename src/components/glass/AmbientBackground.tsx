
import { motion, useReducedMotion } from 'framer-motion'

export default function AmbientBackground() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <div
      className="ambient-background"
      aria-hidden="true"
    >
      <div className="ambient-base" />

      <motion.div
        className="ambient-orb ambient-orb-one"
        animate={
          shouldReduceMotion
            ? undefined
            : {
                x: [0, 65, -35, 0],
                y: [0, -45, 35, 0],
                scale: [1, 1.12, 0.92, 1],
              }
        }
        transition={{
          duration: 24,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <motion.div
        className="ambient-orb ambient-orb-two"
        animate={
          shouldReduceMotion
            ? undefined
            : {
                x: [0, -55, 45, 0],
                y: [0, 40, -30, 0],
                scale: [1, 0.9, 1.15, 1],
              }
        }
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <motion.div
        className="ambient-orb ambient-orb-three"
        animate={
          shouldReduceMotion
            ? undefined
            : {
                x: [0, 35, -45, 0],
                y: [0, 55, -25, 0],
              }
        }
        transition={{
          duration: 27,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <div className="ambient-overlay" />
    </div>
  )
}
