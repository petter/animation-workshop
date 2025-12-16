"use client";

import type { ReactNode } from "react";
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
  return (
    <div className="min-h-screen w-full bg-gray-950 p-8">
      <div className="max-w-4xl mx-auto flex flex-col gap-8">
        <div>
          <h1 className="text-4xl font-bold mb-4 text-white">{title}</h1>
          <p className="text-lg text-gray-400">{description}</p>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-2xl">
          <Tabs defaultValue="task" className="w-full">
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
            <TabsContent value="task" className="mt-6 min-h-[400px]">
              {taskComponent}
            </TabsContent>
            <TabsContent value="solution" className="mt-6 min-h-[400px]">
              {solutionComponent}
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}

