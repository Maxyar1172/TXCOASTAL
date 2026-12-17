import React, { useEffect, useState } from "react";

// Safari (iPhone, iPad and Mac) deletes a website's saved data after 7 days
// without a visit, unless the site was added to the Home Screen / Dock. The
// journal lives in that data, so nudge Safari users to install the app.
// Also asks every browser to keep the app's storage ("persistent storage").
const DISMISS_KEY = "txfish_install_tip_dismissed";

function isStandalone() {
  return window.navigator.standalone === true ||
    (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches);
}
function isSafari() {
  const ua = navigator.userAgent || "";
  return /Safari/.test(ua) && !/Chrome|CriOS|Chromium|Edg|OPR|Brave|FxiOS|Firefox|Android/.test(ua);
}
const isIOS = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

export default function InstallTip() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    try { navigator.storage?.persist?.(); } catch (e) {}
    let dismissed = false;
    try { dismissed = !!localStorage.getItem(DISMISS_KEY); } catch (e) {}
    if (!dismissed && !isStandalone() && isSafari()) setShow(true);
  }, []);
  if (!show) return null;
  const close = () => { try { localStorage.setItem(DISMISS_KEY, "1"); } catch (e) {} setShow(false); };
  return (
    <div role="note" style={{
      position: "fixed", left: 12, right: 12, bottom: "calc(80px + env(safe-area-inset-bottom))", zIndex: 9997,
      maxWidth: 520, margin: "0 auto", background: "#0f2040", color: "#f0f9ff", border: "1px solid #f59e0b88",
      borderRadius: 12, padding: "12px 14px", fontSize: 13, lineHeight: 1.45, boxShadow: "0 6px 20px rgba(0,0,0,.45)",
      display: "flex", gap: 10, alignItems: "flex-start",
    }}>
      <div style={{ flex: 1 }}>
        <b>Keep your journal safe:</b>{" "}
        {isIOS()
          ? <>tap <b>Share</b> → <b>Add to Home Screen</b>, and open TX Coastal from there.</>
          : <>choose <b>File → Add to Dock</b>, and open TX Coastal from there.</>}{" "}
        Safari deletes data for websites you haven't opened in 7 days. Export a backup now and then too.
      </div>
      <button onClick={close} aria-label="Dismiss tip"
        style={{ background: "none", border: "1px solid #1e3a5f", color: "#94a3b8", borderRadius: 6, padding: "2px 8px", cursor: "pointer", fontSize: 13 }}>
        Got it
      </button>
    </div>
  );
}
