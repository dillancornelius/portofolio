"use client";

import Link from "next/link";
import { motion, MotionConfig, type Variants } from "motion/react";
import Container from "@/components/ui/Container";
import { site } from "@/data/site";

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  return (
    <section className="flex min-h-[85svh] items-center">
      <Container>
        <MotionConfig reducedMotion="user">
          <motion.div
            initial="hidden"
            animate="show"
            variants={{ show: { transition: { staggerChildren: 0.12 } } }}
          >
            <motion.p variants={item} className="mb-6 text-muted">
              {site.name}
            </motion.p>
            <motion.h1
              variants={item}
              className="max-w-3xl text-4xl font-semibold leading-[1.1] tracking-tight sm:text-6xl"
            >
              {site.headline}
            </motion.h1>
            <motion.p variants={item} className="mt-6 max-w-xl text-lg text-muted">
              {site.subline}
            </motion.p>
            <motion.div variants={item} className="mt-10 flex items-center gap-6">
              <Link
                href="#work"
                className="rounded-full bg-fg px-6 py-3 text-sm font-medium text-bg transition-colors hover:bg-accent"
              >
                View projects
              </Link>
              <Link href="#contact" className="text-sm text-muted transition-colors hover:text-fg">
                Get in touch
              </Link>
            </motion.div>
          </motion.div>
        </MotionConfig>
      </Container>
    </section>
  );
}
