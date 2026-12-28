"use client";

import { useEffect } from "react";

const GOOGLE_PLAY_URL =
  "https://play.google.com/store/apps/details?id=com.crushzo.app&hl=en_IN";
const APP_STORE_URL = "https://apps.apple.com";

export function SmartDownloadRedirect() {
  useEffect(() => {
    const ua = navigator.userAgent || "";
    if (/android/i.test(ua)) {
      window.location.replace(GOOGLE_PLAY_URL);
    } else if (/iPad|iPhone|iPod/.test(ua)) {
      window.location.replace(APP_STORE_URL);
    }
  }, []);

  return null;
}
