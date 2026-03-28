import { useState } from "react";
import { supabase } from "../lib/supabase";

export function useWorkers() {
  const [workers, setWorkers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function loadWorkers({ skill, region, minScore } = {}) {
    setLoading(true);
    setError(null);

    let query = supabase
      .from("worker_profiles")
      .select("*")
      .order("created_at", { ascending: false });

    if (skill) query = query.ilike("skills", `%${skill}%`);
    if (region) query = query.ilike("region", `%${region}%`);

    const { data: wps, error: wpErr } = await query;
    if (wpErr) {
      setError(wpErr.message);
      setLoading(false);
      return;
    }
    if (!wps || wps.length === 0) {
      setWorkers([]);
      setLoading(false);
      return;
    }

    const ids = wps.map((w) => w.id);

    const [{ data: profiles }, { data: scores }] = await Promise.all([
      supabase.from("profiles").select("id, full_name, phone").in("id", ids),
      supabase
        .from("trust_scores")
        .select("worker_id, score")
        .in("worker_id", ids),
    ]);

    const profileMap = Object.fromEntries(
      (profiles ?? []).map((p) => [p.id, p]),
    );
    const scoreMap = Object.fromEntries(
      (scores ?? []).map((s) => [s.worker_id, s]),
    );

    let merged = wps.map((w) => ({
      ...w,
      profiles: profileMap[w.id] ?? null,
      trust_scores: scoreMap[w.id] ? [scoreMap[w.id]] : [],
    }));

    if (minScore) {
      merged = merged.filter(
        (w) => (w.trust_scores[0]?.score ?? 0) >= Number(minScore),
      );
    }

    setWorkers(merged);
    setLoading(false);
  }

  return {
    workers,
    loading,
    error,
    fetchAll: () => loadWorkers(),
    searchWorkers: (filters) => loadWorkers(filters),
  };
}
