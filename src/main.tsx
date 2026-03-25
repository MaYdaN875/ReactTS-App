import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { Toaster } from 'sonner'
// import { HookApp } from './HookApp.tsx'
// import { TrafficLight } from './01-useState/TrafficLight.tsx'
// import { TrafficLightWithEffect } from './02-useEffect/TrafficLightWithEffect.tsx'
// import { TasksApp } from './05-useReducer/TaskApp.tsx'
// import { ScrambleWords } from './05-useReducer/ScrambleWords.tsx'
// import { MemoHook } from './06-memos/MemoHook.tsx'
// import { InstagromApp } from './07-useOptimistic/InstagromApp.tsx'
import { ClientInformation } from './08-use-suspense/ClientInformation.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Toaster />
    {/* <HookApp /> */}
    {/* <TrafficLight /> */}
    {/* <TasksApp /> */}
    {/* <ScrambleWords /> */}
    {/* <MemoHook /> */}
    {/* <InstagromApp /> */}
    <ClientInformation />
  </StrictMode>,
)
