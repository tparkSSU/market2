import { Suspense } from 'react';
import MarketAnalysis from '@/components/MarketAnalysis';
import ResearchAssistant from '@/components/ResearchAssistant';
import Portfolio from '@/components/Portfolio';

export default function Home() {
  return (
    <main className="min-h-screen p-4 md:p-8 flex flex-col items-center">
      {/* Header */}
      <header className="w-full max-w-7xl mb-12 flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight">
            Financial <span className="text-gradient">Analyst</span>
          </h1>
          <p className="text-sm text-surface-400 mt-1 dark:text-surface-300">
            Powered by Ollama & Twelve Data
          </p>
        </div>
        <div className="flex gap-4">
           {/* Add a generic settings button or theme toggle if desired */}
           <div className="h-10 w-10 rounded-full glass flex items-center justify-center">
               <span className="text-xl">🤖</span>
           </div>
        </div>
      </header>

      {/* Main Grid */}
      <div className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Analysis & Portfolio */}
        <div className="lg:col-span-2 flex flex-col gap-8">
          <section className="glass-card p-6 min-h-[400px]">
            <h2 className="text-2xl font-bold mb-4">Market Analysis</h2>
            <Suspense fallback={<div className="animate-pulse h-64 bg-surface-200 dark:bg-surface-800 rounded-lg"></div>}>
              <MarketAnalysis />
            </Suspense>
          </section>

          <section className="glass-card p-6">
            <h2 className="text-2xl font-bold mb-4">Portfolio Rebalancing</h2>
            <Portfolio />
          </section>
        </div>

        {/* Right Column: Research Assistant */}
        <div className="lg:col-span-1">
          <section className="glass-card p-6 h-[800px] flex flex-col">
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <span className="text-gradient">AI Research Assistant</span>
            </h2>
            <div className="flex-1 overflow-hidden">
               <ResearchAssistant />
            </div>
          </section>
        </div>

      </div>
    </main>
  );
}
