import React, { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getUrl, incrementClicks } from "../utils/urlservice";
import { useLogger } from "../context/LoggerContext";

export default function Redirect() {
  const { shortcode } = useParams();
  const navigate = useNavigate();
  const { logEvent } = useLogger();

  useEffect(() => {
    const mapping = getUrl(shortcode);

    if (!mapping) {
      logEvent("NOT_FOUND", { shortcode });
      alert("Shortcode not found!");
      navigate("/");
      return;
    }

    if (Date.now() > mapping.expiresAt) {
      logEvent("EXPIRED_LINK", { shortcode });
      alert("This link has expired.");
      navigate("/");
      return;
    }

    incrementClicks(shortcode);
    logEvent("REDIRECT", { shortcode, target: mapping.longUrl });
    window.location.href = mapping.longUrl;
  }, [shortcode, navigate, logEvent]);

  return <p>Redirecting...</p>;
}