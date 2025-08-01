import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import { logEvent } from "../utils/helpers";

const RedirectHandler = () => {
  const { code } = useParams();

  useEffect(() => {
    const data = localStorage.getItem(code);
    if (!data) {
      logEvent("error", "page", "Short URL not found or expired");
      return alert("URL not found or expired");
    }

    const parsed = JSON.parse(data);
    const now = new Date();
    const expiry = new Date(parsed.expiresAt);

    if (now > expiry) {
      logEvent("error", "page", "Short URL expired");
      return alert("URL has expired");
    }

    // Add click info
    parsed.clicks.push({
      timestamp: new Date().toISOString(),
      source: "browser",
      location: "unknown"
    });

    localStorage.setItem(code, JSON.stringify(parsed));
    window.location.href = parsed.longUrl;
  }, [code]);

  return <div>Redirecting...</div>;
};

export default RedirectHandler;
