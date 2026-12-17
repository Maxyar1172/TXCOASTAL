import React, { useEffect, useState } from "react";

// Small strip at the top when there's no connection, so "—" values and saved
// data make sense. Shows when the browser reports offline, or when a request
// had to be answered from saved data.
export default function OfflineBanner() {
  const [offline, setOffline] = useState(typeof navigator !== "undefined" && navigator.onLine === false);
  const [usedSaved, setUsedSaved] = useState(false);
  useEffect(() => {
    const on = () => { setOffline(false); setUsedSaved(false); };
    const off = () => setOffline(true);
    const saved = () => setUsedSaved(true);
    window.addEventListener("online", on);
    window.addEventListener("offline", off);
    window.addEventListener("txfish-offline-data", saved);
    return () => {
      window.removeEventListener("online", on);
      window.removeEventListener("offline", off);
      window.removeEventListener("txfish-offline-data", saved);
    };
  }, []);
  if (!offline && !usedSaved) return null;
  return (
    <div style={{
      position: "fixed", top: "env(safe-area-inset-top)", left: "50%", transform: "translateX(-50%)", zIndex: 9998,
      background: "#1e3a5f", color: "#f0f9ff", border: "1px solid #f59e0b88", borderRadius: 20,
      padding: "6px 14px", fontSize: 12, fontWeight: 600, marginTop: 8, boxShadow: "0 4px 12px rgba(0,0,0,.35)",
    }}>
      📴 Offline · showing last saved data
    </div>
  );
}
