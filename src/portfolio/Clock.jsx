import { useEffect, useState } from 'react'

function timeInBahrain() {
  return new Date().toLocaleTimeString('en-US', { hour12: false, timeZone: 'Asia/Bahrain' })
}

export default function Clock() {
  const [time, setTime] = useState(timeInBahrain)
  useEffect(() => {
    const timer = setInterval(() => setTime(timeInBahrain()), 1000)
    return () => clearInterval(timer)
  }, [])
  return <time id="clock">{time}</time>
}
