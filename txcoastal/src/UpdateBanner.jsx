import React from "react";
import { useRegisterSW } from "virtual:pwa-register/react";

// Shows "Update available — tap to reload" when a new build has been deployed.
// Also checks for a new build every 30 min and whenever the app comes back
// to the foreground (home-screen apps on iPhone stay open for days).
export default function UpdateBanner() {
  const {
    needRefresh: [needRefresh],
    updateServiceWorker,
  } = useRegisterSW({
    onRegisteredSW(_url, reg) {
      if (!reg) return;
      const check = () => reg.update().catch(() => {});
      setInterval(check, 30 * 60 * 1000);
      document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "visible") check();
      });
    },
  });

  if (!needRefresh) return null;

  return (
    <button
      onClick={() => updateServiceWorker(true)}
      style={{
        position: "fixed",
        left: "50%",
        bottom: "calc(16px + env(safe-area-inset-bottom))",
        transform: "translateX(-50%)",
        zIndex: 9999,
        background: "#f5c542",
        color: "#0a1628",
        border: "none",
        borderRadius: 24,
        padding: "12px 20px",
        fontSize: 15,
        fontWeight: 700,
        boxShadow: "0 4px 16px rgba(0,0,0,.4)",
        cursor: "pointer",
      }}
    >
      Update available — tap to reload
    </button>
  );
}
