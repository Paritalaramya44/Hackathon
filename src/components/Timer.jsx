import { useState, useEffect } from 'react'

function Timer({ seconds, onTimeout }) {
  const [time, setTime] = useState(seconds)

  useEffect(() => {
    setTime(seconds)
  }, [seconds])

  useEffect(() => {
    if (time <= 0) { onTimeout(); return }
    const t = setTimeout(() => setTime(t => t - 1), 1000)
    return () => clearTimeout(t)
  }, [time])

  const pct = (time / seconds) * 100
  const color = time <= 5 ? '#ef4444' : time <= 10 ? '#f59e0b' : '#22c55e'

  return (
    <div style={{ textAlign:'center', marginBottom:'16px' }}>
      <div style={{ fontSize:'36px', fontWeight:'bold', color }}>{time}s</div>
      <div style={{ background:'#333', borderRadius:'8px', height:'8px', marginTop:'8px' }}>
        <div style={{ width:`${pct}%`, height:'100%', background:color, borderRadius:'8px', transition:'width 1s linear, background 0.5s' }} />
      </div>
    </div>
  )
}

export default Timer