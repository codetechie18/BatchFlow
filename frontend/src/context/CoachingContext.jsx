import { createContext, useContext, useState, useEffect, useCallback } from "react";

const COACHING_STORAGE_KEY = "classmate_coaching_profile_v1";

const defaultProfile = {
  name: "",
  owner: "",
  email: "",
  phone: "",
  address: "",
  courses: [],
  logo: "",
};

const CoachingContext = createContext(null);

export function CoachingProvider({ children }) {
  const [profile, setProfile] = useState(() => {
    if (typeof window === "undefined") return defaultProfile;
    try {
      const saved = localStorage.getItem(COACHING_STORAGE_KEY);
      return saved ? { ...defaultProfile, ...JSON.parse(saved) } : defaultProfile;
    } catch {
      return defaultProfile;
    }
  });

  // Persist on every change
  useEffect(() => {
    localStorage.setItem(COACHING_STORAGE_KEY, JSON.stringify(profile));
  }, [profile]);

  const updateProfile = useCallback((updates) => {
    setProfile((prev) => ({ ...prev, ...updates }));
  }, []);

  const resetProfile = useCallback(() => {
    setProfile(defaultProfile);
    localStorage.removeItem(COACHING_STORAGE_KEY);
  }, []);

  return (
    <CoachingContext.Provider value={{ profile, updateProfile, resetProfile }}>
      {children}
    </CoachingContext.Provider>
  );
}

export function useCoaching() {
  const ctx = useContext(CoachingContext);
  if (!ctx) throw new Error("useCoaching must be used within CoachingProvider");
  return ctx;
}
