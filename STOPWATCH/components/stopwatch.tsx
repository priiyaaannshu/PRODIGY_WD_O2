"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Play, Pause, Square, Clock } from "lucide-react"

interface LapTime {
  id: number
  time: number
  lapTime: number
}

export function Stopwatch() {
  const [time, setTime] = useState(0)
  const [isRunning, setIsRunning] = useState(false)
  const [laps, setLaps] = useState<LapTime[]>([])
  const intervalRef = useRef<NodeJS.Timeout | null>(null)
  const lastLapTimeRef = useRef(0)

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTime((prevTime) => prevTime + 10)
      }, 10)
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [isRunning])

  const formatTime = (milliseconds: number): string => {
    const totalSeconds = Math.floor(milliseconds / 1000)
    const minutes = Math.floor(totalSeconds / 60)
    const seconds = totalSeconds % 60
    const ms = Math.floor((milliseconds % 1000) / 10)

    return `${minutes.toString().padStart(2, "0")}:${seconds
      .toString()
      .padStart(2, "0")}.${ms.toString().padStart(2, "0")}`
  }

  const handleStart = () => {
    setIsRunning(true)
  }

  const handlePause = () => {
    setIsRunning(false)
  }

  const handleReset = () => {
    setIsRunning(false)
    setTime(0)
    setLaps([])
    lastLapTimeRef.current = 0
  }

  const handleLap = () => {
    if (isRunning) {
      const lapTime = time - lastLapTimeRef.current
      const newLap: LapTime = {
        id: laps.length + 1,
        time: time,
        lapTime: lapTime,
      }
      setLaps((prevLaps) => [newLap, ...prevLaps])
      lastLapTimeRef.current = time
    }
  }

  const getFastestLap = () => {
    if (laps.length === 0) return null
    return Math.min(...laps.map((lap) => lap.lapTime))
  }

  const getSlowestLap = () => {
    if (laps.length === 0) return null
    return Math.max(...laps.map((lap) => lap.lapTime))
  }

  const fastestLap = getFastestLap()
  const slowestLap = getSlowestLap()

  return (
    <Card className="w-full shadow-xl border-0 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm">
      <CardHeader className="text-center pb-4">
        <CardTitle className="flex items-center justify-center gap-2 text-2xl">
          <Clock className="h-6 w-6" />
          Timer
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Main Timer Display */}
        <div className="text-center">
          <div className="text-6xl font-mono font-bold text-slate-900 dark:text-slate-100 mb-4 tracking-wider">
            {formatTime(time)}
          </div>

          {/* Control Buttons */}
          <div className="flex justify-center gap-3">
            {!isRunning ? (
              <Button onClick={handleStart} size="lg" className="bg-green-600 hover:bg-green-700 text-white px-8">
                <Play className="h-5 w-5 mr-2" />
                Start
              </Button>
            ) : (
              <Button onClick={handlePause} size="lg" variant="secondary" className="px-8">
                <Pause className="h-5 w-5 mr-2" />
                Pause
              </Button>
            )}

            <Button onClick={handleReset} size="lg" variant="outline" className="px-8 bg-transparent">
              <Square className="h-5 w-5 mr-2" />
              Reset
            </Button>

            <Button
              onClick={handleLap}
              size="lg"
              disabled={!isRunning}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8"
            >
              <Clock className="h-5 w-5 mr-2" />
              Lap
            </Button>
          </div>
        </div>

        {/* Lap Times */}
        {laps.length > 0 && (
          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Lap Times ({laps.length})</h3>
            <ScrollArea className="h-48 w-full rounded-md border bg-slate-50 dark:bg-slate-900/50 p-3">
              <div className="space-y-2">
                {laps.map((lap) => {
                  const isFastest = fastestLap && lap.lapTime === fastestLap && laps.length > 1
                  const isSlowest = slowestLap && lap.lapTime === slowestLap && laps.length > 1

                  return (
                    <div
                      key={lap.id}
                      className={`flex justify-between items-center p-2 rounded-md text-sm ${
                        isFastest
                          ? "bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300"
                          : isSlowest
                            ? "bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300"
                            : "bg-white dark:bg-slate-800"
                      }`}
                    >
                      <span className="font-medium">Lap {lap.id}</span>
                      <div className="text-right">
                        <div className="font-mono font-semibold">{formatTime(lap.lapTime)}</div>
                        <div className="text-xs text-slate-500 dark:text-slate-400">Total: {formatTime(lap.time)}</div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </ScrollArea>

            {/* Lap Statistics */}
            {laps.length > 1 && (
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="bg-green-50 dark:bg-green-900/20 p-3 rounded-md text-center">
                  <div className="text-green-700 dark:text-green-300 font-medium">Fastest Lap</div>
                  <div className="font-mono font-bold text-green-800 dark:text-green-200">
                    {formatTime(fastestLap!)}
                  </div>
                </div>
                <div className="bg-red-50 dark:bg-red-900/20 p-3 rounded-md text-center">
                  <div className="text-red-700 dark:text-red-300 font-medium">Slowest Lap</div>
                  <div className="font-mono font-bold text-red-800 dark:text-red-200">{formatTime(slowestLap!)}</div>
                </div>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
