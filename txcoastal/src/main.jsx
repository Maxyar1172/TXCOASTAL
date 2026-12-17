import "./seed.js"; // must run before App reads localStorage
import "./offlineFetch.js"; // saves live data for offline use
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import UpdateBanner from "./UpdateBanner.jsx";
import OfflineBanner from "./OfflineBanner.jsx";
import InstallTip from "./InstallTip.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <>
    <App />
    <UpdateBanner />
    <OfflineBanner />
    <InstallTip />
  </>
);
