import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

export function useTasks(workerId) {
  const [tasks, setTasks]     = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState(null)

  useEffect(() => {
    if (!workerId) return
    fetchTasks()
  }, [workerId])

  async function fetchTasks() {
    setLoading(true)
    const { data, error } = await supabase
      .from('tasks')
      .select('*, verifications(*)')
      .eq('worker_id', workerId)
      .order('created_at', { ascending: false })
    if (error) setError(error.message)
    else setTasks(data ?? [])
    setLoading(false)
  }

  async function logTask(payload) {
    const { data, error } = await supabase
      .from('tasks')
      .insert({ ...payload, worker_id: workerId, status: 'pending' })
      .select()
      .single()
    if (error) throw error
    setTasks(prev => [data, ...prev])
    return data
  }

  return { tasks, loading, error, logTask, refetch: fetchTasks }
}
