"use client";

import { useEffect } from "react";

export default function BootstrapLoader() {
  useEffect(() => {
     // @ts-expect-error: Dynamic import for Bootstrap JS required for client-side only usage
    import("bootstrap/dist/js/bootstrap.bundle.min.js");
  }, []);

  return null;
}
