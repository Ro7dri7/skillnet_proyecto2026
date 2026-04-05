"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Lexend } from "next/font/google";
import StudentView from "./components/StudentView";
import CreatorView from "./components/CreatorView";

const lexend = Lexend({ subsets: ["latin"] });

function DashboardController() {
  const searchParams = useSearchParams();
  const router = useRouter();
  
  const initialView = searchParams.get("view") === "creator" ? "creator" : "student";
  const [mode, setMode] = useState<"student" | "creator">(initialView);

  const user = {
      name: "Rodrigo Cenas Pérez",
      email: "rodrigocenasperez@gmail.com",
      initials: "RC",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070&auto=format&fit=crop"
  };

  useEffect(() => {
     if(searchParams.get("view") === "creator") setMode("creator");
  }, [searchParams]);

  const handleLogout = () => {
     localStorage.removeItem("skillnet_user");
     router.push("/");
  };

  return (
    mode === "student" ? (
      <StudentView 
        user={user} 
        setMode={setMode} 
        handleLogout={handleLogout} 
        lexendClassName={lexend.className}
      />
    ) : (
      <CreatorView 
        user={user} 
        setMode={setMode} 
        handleLogout={handleLogout}
        lexendClassName={lexend.className}
      />
    )
  );
}

export default function DashboardPage() {
    return (
        <Suspense fallback={<div className="h-screen w-full flex items-center justify-center bg-white text-[#155dff] font-bold">Cargando SkillNet...</div>}>
            <DashboardController />
        </Suspense>
    );
}