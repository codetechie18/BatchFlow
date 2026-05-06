import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";
import API from "../components/api/axios";

// Schema ke hisaab se default structure
const defaultProfile = {
  name: "",
  owner: "",
  contact: {
    email: "",
    phone: "",
    address: "",
  },
  courses: [],
  branding: {
    logoUrl: "",
    primaryColor: "#007bff",
    secondaryColor: "#6c757d",
  },
  otherCourse: "",
};

const CoachingContext = createContext(null);

export function CoachingProvider({ children }) {
  const [profile, setProfile] = useState(defaultProfile);
  const [loading, setLoading] = useState(true);

  // 1. Database se Profile Fetch karne ka function
  const fetchProfile = useCallback(async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      let userRole = null;
      try {
        const userStr = localStorage.getItem("user");
        if (userStr) userRole = JSON.parse(userStr).role?.toLowerCase();
      } catch (e) {}

      if (!token || userRole === "student") {
        setLoading(false);
        return;
      }
      const response = await API.get("/coaching/my-coaching");

      if (response.data.status === "success" && response.data.data) {
        // Backend se nested data mil raha hai, usey poora set karein
        setProfile(response.data.data);
      } else {
        setProfile(defaultProfile);
      }
    } catch (err) {
      console.log("DB mein koi profile nahi mili, setting defaults.");
      setProfile(defaultProfile);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  // 2. Profile update karne ka function
  const updateProfile = async (formData) => {
    try {
      // Frontend flat data bhejta hai, usey nested schema ke hisaab se map karein
      const nestedData = {
        name: formData.name,
        owner: formData.owner,
        contact: {
          email: formData.email,
          phone: formData.phone,
          address: formData.address,
        },
        courses: formData.courses,
        otherCourse: formData.otherCourse,
        branding: {
          logoUrl: formData.logo, // logo preview context se aa raha hai
        },
      };

      const url = !profile?._id ? "/coaching/setup" : "/coaching/setup"; 
      // Note: Hum hamesha /setup hit kar rahe hain kyunki aapka controller setup/update dono handle kar raha hai
      
      const response = await API.post(url, nestedData);

      if (response.data.status === "success") {
        setProfile(response.data.data);
        return { success: true };
      }
      return {
        success: false,
        message: "Server ne success response nahi diya.",
      };
    } catch (err) {
      console.error("Update failed:", err);
      return {
        success: false,
        message: err.response?.data?.message || "Profile update karne mein error aaya.",
      };
    }
  };

  const resetProfile = useCallback(() => {
    setProfile(defaultProfile);
  }, []);

  return (
    <CoachingContext.Provider
      value={{
        profile,
        setProfile,
        updateProfile,
        resetProfile,
        loading,
        fetchProfile,
      }}
    >
      {children}
    </CoachingContext.Provider>
  );
}

export function useCoaching() {
  const ctx = useContext(CoachingContext);
  if (!ctx) throw new Error("useCoaching must be used within CoachingProvider");
  return ctx;
}