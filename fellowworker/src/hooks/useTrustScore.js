import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

export function useTrustScore(workerId) {
  const [score, setScore]     = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!workerId) return
    supabase
      .from('trust_scores')
      .select('*')
      .eq('worker_id', workerId)
      .single()
      .then(({ data }) => {
        setScore(data)
        setLoading(false)
      })
  }, [workerId])

  return { score, loading }
}
