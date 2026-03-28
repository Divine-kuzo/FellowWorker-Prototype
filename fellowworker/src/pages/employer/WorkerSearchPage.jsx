import { useState, useEffect } from "react";
import { useWorkers } from "../../hooks/useWorkers";
import TrustScoreBadge from "../../components/ui/TrustScoreBadge";
import EmptyState from "../../components/ui/EmptyState";
import Spinner from "../../components/ui/Spinner";

export default function WorkerSearchPage() {
  const { workers, loading, searchWorkers, fetchAll } = useWorkers();
  const [form, setForm] = useState({ skill: "", region: "", minScore: "" });

  useEffect(() => {
    fetchAll();
  }, []);

  function set(field) {
    return (e) => setForm((f) => ({ ...f, [field]: e.target.value }));
  }

  function handleSearch(e) {
    e.preventDefault();
    searchWorkers({
      skill: form.skill || undefined,
      region: form.region || undefined,
      minScore: form.minScore ? Number(form.minScore) : undefined,
    });
  }

  function handleReset() {
    setForm({ skill: "", region: "", minScore: "" });
    fetchAll();
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="page-title">Find workers</h1>
        <p className="page-subtitle">
          Search verified workers by skill, region, or trust score
        </p>
      </div>

      <div className="card p-5 mb-6">
        <form
          onSubmit={handleSearch}
          className="flex flex-col sm:flex-row gap-3"
        >
          <input
            className="input flex-1"
            placeholder="Skill (e.g. Carpentry)"
            value={form.skill}
            onChange={set("skill")}
          />
          <input
            className="input flex-1"
            placeholder="Region (e.g. Kigali)"
            value={form.region}
            onChange={set("region")}
          />
          <input
            className="input w-36"
            type="number"
            placeholder="Min score"
            min={0}
            max={100}
            value={form.minScore}
            onChange={set("minScore")}
          />
          <button type="submit" className="btn-primary whitespace-nowrap">
            Search
          </button>
          <button type="button" className="btn-secondary" onClick={handleReset}>
            Reset
          </button>
        </form>
      </div>

      {loading ? (
        <div className="flex justify-center py-16">
          <Spinner className="w-8 h-8" />
        </div>
      ) : workers.length === 0 ? (
        <div className="card">
          <EmptyState
            title="No workers found"
            description="Try adjusting your search filters."
          />
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {workers.map((w) => {
            const score = w.trust_scores?.[0]?.score;
            return (
              <div key={w.id} className="card p-5 flex gap-4 items-start">
                <TrustScoreBadge score={score} size="sm" />
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-surface-900">
                    {w.profiles?.full_name ?? "Unknown"}
                  </p>
                  <p className="text-xs text-surface-400">
                    {w.region || "No region"}
                  </p>
                  {w.skills && (
                    <div className="flex flex-wrap gap-1 mt-2">
                      {w.skills.split(",").map((s) => (
                        <span key={s} className="badge-gray">
                          {s.trim()}
                        </span>
                      ))}
                    </div>
                  )}
                  {w.bio && (
                    <p className="text-xs text-surface-500 mt-2 line-clamp-2">
                      {w.bio}
                    </p>
                  )}
                  <div className="mt-3 flex gap-2">
                    <span className="text-xs text-surface-400 capitalize">
                      {w.availability || "Availability not set"}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
