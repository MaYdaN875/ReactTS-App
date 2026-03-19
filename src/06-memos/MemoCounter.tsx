import { useCounter } from "@/hooks/useCounter"

export const MemoCounter = () => {

const {counter, increment, decrement} = useCounter(40_000)
  return (
    <div className="bg-gradient flex flex-col gap-4">
    <h1>Memo - useMemo</h1>
    <h4>
        counter: {counter}
    </h4>
    </div>
  )
}
