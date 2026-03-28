import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

export function useVerifications(verifierId) {
  const [pending, setPending]   = useState([])
  const [history, setHistory]   = useState([])
  const [loading, setLoading]   = useState(true)

  useEffect(() => {
    if (!verifierId) return
    fetchVerifications()
  }, [verifierId])

  async function fetchVerifications() {
    setLoading(true)
    const { data } = await supabase
      .from('verifications')
      .select('*, tasks(*, profiles(full_name))')
      .eq('verifier_id', verifierId)
      .order('created_at', { ascending: false })

    const all = data ?? []
    setPending(all.filter(v => v.status === 'pending'))
    setHistory(all.filter(v => v.status !== 'pending'))
    setLoading(false)
  }

  async function approveVerification(id) {
    await supabase
      .from('verifications')
      .update({ status: 'approved', responded_at: new Date().toISOString() })
      .eq('id', id)
    fetchVerifications()
  }

  async function rejectVerification(id, reason) {
    await supabase
      .from('verifications')
      .update({ status: 'rejected', rejection_reason: reason, responded_at: new Date().toISOString() })
      .eq('id', id)
    fetchVerifications()
  }

  return { pending, history, loading, approveVerification, rejectVerification, refetch: fetchVerifications }
}
