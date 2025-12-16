"use client";

import { useState, useRef, type ReactNode } from "react";
import { motion, AnimatePresence } from "motion/react";
import Link from "next/link";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

interface AnimationTaskLayoutProps {
  title: string;
  description: string;
  taskComponent: ReactNode;
  solutionComponent: ReactNode;
}

export function AnimationTaskLayout({
  title,
  description,
  taskComponent,
  solutionComponent,
}: AnimationTaskLayoutProps) {
  const [activeTab, setActiveTab] = useState("task");
  const directionRef = useRef<number>(0); // 1 = forward, -1 = backward, 0 = initial

  const handleTabChange = (newTab: string) => {
    // Determine direction before updating state
    if (activeTab === "task" && newTab === "solution") {
      directionRef.current = 1; // Forward
    } else if (activeTab === "solution" && newTab === "task") {
      directionRef.current = -1; // Backward
    }
    setActiveTab(newTab);
  };

  const direction = directionRef.current;

  // Variant functions that use the custom prop
  const taskVariants = {
    enter: (dir: number) => ({
      opacity: 0,
      x: dir === -1 ? "-100%" : "0%",
    }),
    center: {
      opacity: 1,
      x: 0,
    },
    exit: (dir: number) => ({
      opacity: 0,
      x: dir === 1 ? "-100%" : "100%",
    }),
  };

  const solutionVariants = {
    enter: (dir: number) => ({
      opacity: 0,
      x: dir === 1 ? "100%" : "0%",
    }),
    center: {
      opacity: 1,
      x: 0,
    },
    exit: (dir: number) => ({
      opacity: 0,
      x: dir === -1 ? "100%" : "-100%",
    }),
  };

  return (
    <div className="min-h-screen w-full bg-gray-950 p-8">
      <div className="max-w-4xl mx-auto flex flex-col gap-8">
        <div>
          <Link
            href="/"
            className="inline-block text-gray-400 hover:text-white mb-4 transition-colors text-sm"
          >
            ← Tilbake til oversikt
          </Link>
          <h1 className="text-4xl font-bold mb-4 text-white">{title}</h1>
          <p className="text-lg text-gray-400">{description}</p>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-2xl">
          <Tabs
            value={activeTab}
            onValueChange={handleTabChange}
            className="w-full"
          >
            <TabsList className="bg-gray-100 p-1 h-12 mb-6">
              <TabsTrigger
                value="task"
                className="text-base px-6 data-[state=active]:bg-white data-[state=active]:shadow-md"
              >
                Oppgave
              </TabsTrigger>
              <TabsTrigger
                value="solution"
                className="text-base px-6 data-[state=active]:bg-white data-[state=active]:shadow-md"
              >
                Løsning
              </TabsTrigger>
            </TabsList>
            <div className="mt-6 min-h-[400px] relative overflow-hidden">
              <AnimatePresence custom={direction}>
                {activeTab === "task" && (
                  <motion.div
                    key="task"
                    custom={direction}
                    variants={taskVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="w-full absolute inset-0"
                  >
                    <div className="mt-0">{taskComponent}</div>
                  </motion.div>
                )}
                {activeTab === "solution" && (
                  <motion.div
                    key="solution"
                    custom={direction}
                    variants={solutionVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="w-full absolute inset-0"
                  >
                    <div className="mt-0">{solutionComponent}</div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
