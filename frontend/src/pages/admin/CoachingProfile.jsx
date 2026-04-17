import { useState, useRef, useEffect } from "react";
import {
  Building2, User, Mail, Phone, MapPin, BookOpen,
  Edit2, Save, X, Upload, GraduationCap, Users, Layers,
  CheckCircle2, AlertCircle,
} from "lucide-react";
import { useCoaching } from "@/context/CoachingContext";
import { useBatches } from "@/features/batches/BatchContext";

// ─── helpers ──────────────────────────────────────────────────────────────────
const AVAILABLE_COURSES = ["JEE", "NEET", "MHT-CET", "CUET", "Foundation"];

function validate(form) {
  const errors = {};
  if (!form.name.trim()) errors.name = "Coaching name is required";
  if (!form.owner.trim()) errors.owner = "Owner name is required";
  if (!form.email.trim()) errors.email = "Email is required";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
    errors.email = "Enter a valid email";
  if (!form.phone.trim()) errors.phone = "Phone is required";
  else if (!/^\+?[\d\s\-]{8,15}$/.test(form.phone))
    errors.phone = "Enter a valid phone number";
  if (!form.address.trim()) errors.address = "Address is required";
  if (!form.courses.length) errors.courses = "Select at least one course";
  return errors;
}

// ─── sub-components ───────────────────────────────────────────────────────────
function InfoRow({ icon: Icon, label, value, accent }) {
  return (
    <div className="flex items-start gap-3 py-3 border-b border-border last:border-0">
      <div
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
        style={{ background: accent + "18" }}
      >
        <Icon className="h-4 w-4" style={{ color: accent }} />
      </div>
      <div className="min-w-0">
        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
          {label}
        </p>
        <p className="mt-0.5 text-sm font-medium text-foreground break-all">
          {value || <span className="text-muted-foreground italic">Not set</span>}
        </p>
      </div>
    </div>
  );
}

function StatBadge({ icon: Icon, label, value, color }) {
  return (
    <div
      className="flex flex-1 flex-col items-center justify-center gap-1 rounded-xl py-5 px-4 text-center"
      style={{ background: color + "12", border: `1.5px solid ${color}30` }}
    >
      <Icon className="h-6 w-6" style={{ color }} />
      <span className="text-2xl font-bold" style={{ color }}>
        {value}
      </span>
      <span className="text-xs text-muted-foreground font-medium">{label}</span>
    </div>
  );
}

function FormField({ label, error, children, required }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
        {label} {required && <span className="text-destructive">*</span>}
      </label>
      {children}
      {error && (
        <p className="flex items-center gap-1 text-xs text-destructive">
          <AlertCircle className="h-3 w-3" /> {error}
        </p>
      )}
    </div>
  );
}

// ─── main page ────────────────────────────────────────────────────────────────
export default function CoachingProfile() {
  const { profile, updateProfile } = useCoaching();
  const { batches, allStudents } = useBatches();

  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({
    name: profile.name || "",
    owner: profile.owner || "",
    email: profile.contact?.email || "",
    phone: profile.contact?.phone || "",
    address: profile.contact?.address || "",
    courses: profile.courses || [],
    otherCourse: profile.otherCourse || "",
    logo: profile.branding?.logoUrl || ""
  });
  const [errors, setErrors] = useState({});
  const [saved, setSaved] = useState(false);
  const [logoPreview, setLogoPreview] = useState(profile.branding?.logoUrl || "");

  useEffect(() => {
    if (profile) {
      setForm({
        name: profile.name || "",
        owner: profile.owner || "",
        email: profile.contact?.email || "",
        phone: profile.contact?.phone || "",
        address: profile.contact?.address || "",
        courses: profile.courses || [],
        otherCourse: profile.otherCourse || "",
        logo: profile.branding?.logoUrl || ""
      });
      setLogoPreview(profile.branding?.logoUrl || "");
    }
  }, [profile]);
  const fileRef = useRef(null);

  const totalStudents = allStudents.length;
  const totalBatches = batches.length;

  // ── open / close modal ─────────────────────────────────────────────────────
  const openModal = () => {
    setForm({
      name: profile.name || "",
      owner: profile.owner || "",
      email: profile.contact?.email || "",
      phone: profile.contact?.phone || "",
      address: profile.contact?.address || "",
      courses: profile.courses || [],
      otherCourse: profile.otherCourse || "",
      logo: profile.branding?.logoUrl || ""
    });
    setLogoPreview(profile.branding?.logoUrl || "");
    setErrors({});
    setSaved(false);
    setModalOpen(true);
  };
  const closeModal = () => setModalOpen(false);

  // ── form handlers ──────────────────────────────────────────────────────────
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    setErrors((p) => ({ ...p, [name]: undefined }));
  };

  const toggleCourse = (course) => {
    setForm((p) => {
      const has = p.courses.includes(course);
      return { ...p, courses: has ? p.courses.filter((c) => c !== course) : [...p.courses, course] };
    });
    setErrors((p) => ({ ...p, courses: undefined }));
  };

  const handleLogoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      setErrors((p) => ({ ...p, logo: "Max file size is 2 MB" }));
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => {
      setLogoPreview(ev.target.result);
      setForm((p) => ({ ...p, logo: ev.target.result }));
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length) { setErrors(errs); return; }
    updateProfile(form);
    setSaved(true);
    setTimeout(() => { setSaved(false); closeModal(); }, 900);
  };

  // ── initials fallback ──────────────────────────────────────────────────────
  const initials = profile.name
    ? profile.name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase()
    : "CP";

  const isEmpty = !profile.name;

  return (
    <div className="space-y-6">
      {/* ── Page Header ── */}
      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Coaching Profile</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage your institute's public information
          </p>
        </div>
        <button
          id="edit-profile-btn"
          onClick={openModal}
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition-all hover:opacity-90 active:scale-95"
        >
          <Edit2 className="h-4 w-4" />
          Edit Profile
        </button>
      </div>

      {/* ── Empty state nudge ── */}
      {isEmpty && (
        <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-border bg-card py-16 text-center">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
            <Building2 className="h-8 w-8 text-primary" />
          </div>
          <h2 className="text-lg font-semibold text-foreground">No profile yet</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Click <strong>Edit Profile</strong> above to set up your coaching institute details.
          </p>
        </div>
      )}

      {/* ── Profile Card ── */}
      {!isEmpty && (
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Left: Logo + name */}
          <div className="flex flex-col items-center gap-4 rounded-2xl border border-border bg-card p-8 shadow-sm">
            {profile.branding?.logoUrl ? (
              <img
                src={profile.branding.logoUrl}
                alt="Coaching Logo"
                className="h-28 w-28 rounded-2xl object-cover shadow ring-4 ring-primary/20"
              />
            ) : (
              <div className="flex h-28 w-28 items-center justify-center rounded-2xl bg-primary text-3xl font-bold text-primary-foreground shadow ring-4 ring-primary/20">
                {initials}
              </div>
            )}
            <div className="text-center">
              <h2 className="text-xl font-bold text-foreground">{profile.name}</h2>
              <p className="text-sm text-muted-foreground">{profile.owner}</p>
            </div>
            {profile.courses && profile.courses.length > 0 && (
              <div className="flex flex-wrap justify-center gap-1.5">
                {profile.courses.map((c) => (
                  <span
                    key={c}
                    className="rounded-full bg-primary/10 px-3 py-0.5 text-xs font-semibold text-primary"
                  >
                    {c}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Right: Info + Stats */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
              <h3 className="mb-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                Contact Details
              </h3>
              <InfoRow icon={Mail} label="Email" value={profile.contact?.email} accent="#3b82f6" />
              <InfoRow icon={Phone} label="Phone" value={profile.contact?.phone} accent="#10b981" />
              <InfoRow icon={MapPin} label="Address" value={profile.contact?.address} accent="#f59e0b" />
              <InfoRow
                icon={BookOpen}
                label="Courses"
                value={(profile.courses || []).join(", ")}
                accent="#8b5cf6"
              />
            </div>

            {/* Stats */}
            <div className="flex gap-4">
              <StatBadge
                icon={Users}
                label="Total Students"
                value={totalStudents}
                color="#3b82f6"
              />
              <StatBadge
                icon={Layers}
                label="Total Batches"
                value={totalBatches}
                color="#10b981"
              />
            </div>
          </div>
        </div>
      )}

      {/* ══ EDIT MODAL ══════════════════════════════════════════════════════ */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: "rgba(0,0,0,0.45)", backdropFilter: "blur(4px)" }}
          onClick={(e) => e.target === e.currentTarget && closeModal()}
        >
          <div
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-card shadow-2xl"
            style={{ animation: "modalSlideIn 0.22s ease-out" }}
          >
            {/* Modal header */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-card px-6 py-4">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                  <GraduationCap className="h-4 w-4 text-primary" />
                </div>
                <h2 className="text-lg font-semibold text-foreground">Edit Coaching Profile</h2>
              </div>
              <button
                onClick={closeModal}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal body */}
            <form onSubmit={handleSubmit} className="flex flex-col gap-5 p-6">
              {/* Logo upload */}
              <div className="flex items-center gap-5">
                <div className="relative">
                  {logoPreview ? (
                    <img
                      src={logoPreview}
                      alt="Preview"
                      className="h-20 w-20 rounded-xl object-cover ring-2 ring-primary/30"
                    />
                  ) : (
                    <div className="flex h-20 w-20 items-center justify-center rounded-xl bg-primary text-2xl font-bold text-primary-foreground ring-2 ring-primary/30">
                      {form.name ? form.name[0].toUpperCase() : "C"}
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => fileRef.current?.click()}
                    className="absolute -bottom-2 -right-2 flex h-7 w-7 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-md transition-transform hover:scale-110"
                  >
                    <Upload className="h-3.5 w-3.5" />
                  </button>
                  <input
                    ref={fileRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleLogoUpload}
                  />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">Coaching Logo</p>
                  <p className="text-xs text-muted-foreground">PNG, JPG up to 2 MB</p>
                  {errors.logo && (
                    <p className="mt-1 text-xs text-destructive">{errors.logo}</p>
                  )}
                </div>
              </div>

              {/* Two-column grid */}
              <div className="grid gap-5 sm:grid-cols-2">
                <FormField label="Coaching Name" error={errors.name} required>
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="e.g. Lakshya Academy"
                    className="input-field"
                  />
                </FormField>

                <FormField label="Owner / Director" error={errors.owner} required>
                  <input
                    name="owner"
                    value={form.owner}
                    onChange={handleChange}
                    placeholder="e.g. Dr. Ramesh Sharma"
                    className="input-field"
                  />
                </FormField>

                <FormField label="Email" error={errors.email} required>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="contact@coaching.com"
                    className="input-field"
                  />
                </FormField>

                <FormField label="Phone" error={errors.phone} required>
                  <input
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    className="input-field"
                  />
                </FormField>
              </div>

              <FormField label="Address" error={errors.address} required>
                <textarea
                  name="address"
                  value={form.address}
                  onChange={handleChange}
                  rows={2}
                  placeholder="123 Main Street, City, State – 400001"
                  className="input-field resize-none"
                />
              </FormField>

              {/* Courses multi-select */}
              <FormField label="Courses Offered" error={errors.courses} required>
                <div className="flex flex-wrap gap-2">
                  {AVAILABLE_COURSES.map((course) => {
                    const selected = form.courses.includes(course);
                    return (
                      <button
                        key={course}
                        type="button"
                        onClick={() => toggleCourse(course)}
                        className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-all border ${
                          selected
                            ? "bg-primary text-primary-foreground border-primary shadow-sm"
                            : "bg-secondary text-secondary-foreground border-border hover:border-primary/40"
                        }`}
                      >
                        {course}
                      </button>
                    );
                  })}
                </div>
              </FormField>

              {/* Submit row */}
              <div className="flex items-center justify-end gap-3 border-t border-border pt-4">
                <button
                  type="button"
                  onClick={closeModal}
                  className="rounded-lg border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  id="save-profile-btn"
                  className={`inline-flex items-center gap-2 rounded-lg px-5 py-2 text-sm font-semibold text-primary-foreground shadow-sm transition-all active:scale-95 ${
                    saved ? "bg-emerald-500" : "bg-primary hover:opacity-90"
                  }`}
                >
                  {saved ? (
                    <><CheckCircle2 className="h-4 w-4" /> Saved!</>
                  ) : (
                    <><Save className="h-4 w-4" /> Save Profile</>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal animation */}
      <style>{`
        @keyframes modalSlideIn {
          from { opacity: 0; transform: translateY(-16px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0)     scale(1);    }
        }
        .input-field {
          width: 100%;
          border-radius: 0.5rem;
          border: 1.5px solid hsl(var(--border));
          background: hsl(var(--secondary));
          padding: 0.5rem 0.75rem;
          font-size: 0.875rem;
          color: hsl(var(--foreground));
          outline: none;
          transition: border-color 0.15s;
        }
        .input-field:focus {
          border-color: hsl(var(--primary));
          background: hsl(var(--card));
          box-shadow: 0 0 0 3px hsl(var(--primary) / 0.12);
        }
        .input-field::placeholder { color: hsl(var(--muted-foreground)); }
      `}</style>
    </div>
  );
}
