import { Stopwatch } from "@/components/stopwatch"

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-slate-900 dark:text-slate-100 mb-2">Stopwatch</h1>
          <p className="text-slate-600 dark:text-slate-400">Precise time measurement with lap tracking</p>
        </div>
        <Stopwatch />
      </div>
    </main>
  )
}
