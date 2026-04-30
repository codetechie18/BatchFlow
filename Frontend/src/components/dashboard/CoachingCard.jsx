import { useNavigate } from "react-router-dom";
import { GraduationCap, Users, Layers, ChevronRight, Building2 } from "lucide-react";
import { useCoaching } from "@/context/CoachingContext";
import { useBatches } from "@/features/batches/BatchContext";

export function CoachingCard() {
  const { profile } = useCoaching();
  const { batches, allStudents } = useBatches();
  const navigate = useNavigate();

  const initials = profile.name
    ? profile.name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase()
    : null;

  const isEmpty = !profile.name;

  return (
    <div className="rounded-2xl border border-border bg-card shadow-sm overflow-hidden card-hover">
      {/* Gradient banner */}
      <div
        className="h-2 w-full"
        style={{ background: "linear-gradient(90deg,hsla(218, 5%, 54%, 0.56),hsla(262, 9%, 82%, 1.00))" }}
      />

      <div className="p-5">
        {/* Header row */}
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Coaching Institute
            </h3>
            {!isEmpty && (
              <p className="mt-0.5 text-xs text-muted-foreground">
                {profile.courses.join(" • ")}
              </p>
            )}
          </div>
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
            <Building2 className="h-4 w-4 text-primary" />
          </div>
        </div>

        {isEmpty ? (
          /* Empty state */
          <div className="flex flex-col items-center py-6 text-center gap-3">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-muted">
              <GraduationCap className="h-7 w-7 text-muted-foreground" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">Profile not set up</p>
              <p className="text-xs text-muted-foreground mt-0.5">
                Add coaching details to display here
              </p>
            </div>
            <button
              id="setup-coaching-btn"
              onClick={() => navigate("/coaching-profile")}
              className="mt-1 inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              Set Up Profile <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        ) : (
          /* Filled state */
          <>
            {/* Institute identity */}
            <div className="flex items-center gap-3 mb-5">
              {profile.logo ? (
                <img
                  src={profile.logo}
                  alt="logo"
                  className="h-12 w-12 rounded-xl object-cover ring-2 ring-primary/20 shrink-0"
                />
              ) : (
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary text-lg font-bold text-primary-foreground ring-2 ring-primary/20">
                  {initials}
                </div>
              )}
              <div className="min-w-0">
                <p className="truncate text-base font-bold text-foreground">{profile.name}</p>
                <p className="truncate text-sm text-muted-foreground">{profile.owner}</p>
              </div>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="flex items-center gap-2.5 rounded-xl bg-blue-50 px-3 py-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100">
                  <Users className="h-4 w-4 text-blue-600" />
                </div>
                <div>
                  <p className="text-lg font-bold leading-none text-blue-700">
                    {allStudents.length}
                  </p>
                  <p className="text-xs text-blue-500 mt-0.5">Students</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5 rounded-xl bg-emerald-50 px-3 py-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-100">
                  <Layers className="h-4 w-4 text-emerald-600" />
                </div>
                <div>
                  <p className="text-lg font-bold leading-none text-emerald-700">
                    {batches.length}
                  </p>
                  <p className="text-xs text-emerald-500 mt-0.5">Batches</p>
                </div>
              </div>
            </div>

            {/* View Profile CTA */}
            <button
              id="view-coaching-profile-btn"
              onClick={() => navigate("/coaching-profile")}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-primary/30 bg-primary/5 px-4 py-2.5 text-sm font-semibold text-primary transition-all hover:bg-primary hover:text-primary-foreground group"
            >
              View Full Profile
              <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>
          </>
        )}
      </div>
    </div>
  );
}
