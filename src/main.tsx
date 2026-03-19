import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import { HookApp } from './HookApp.tsx'
// import { TrafficLight } from './01-useState/TrafficLight.tsx'
// import { TrafficLightWithEffect } from './02-useEffect/TrafficLightWithEffect.tsx'
// import { TasksApp } from './05-useReducer/TaskApp.tsx'
// import { ScrambleWords } from './05-useReducer/ScrambleWords.tsx'
import { MemoHook } from './06-memos/MemoHook.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* <HookApp /> */}
    {/* <TrafficLight /> */}
    {/* <TasksApp /> */}
    {/* <ScrambleWords /> */}
    <MemoHook />
  </StrictMode>,
)
