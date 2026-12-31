"use client";

import { useEffect } from "react";

const WIDGET_ID = process.env.NEXT_PUBLIC_SPARROWDESK_WIDGET_ID;

export default function ChatWidget() {
  useEffect(() => {
    if (!WIDGET_ID) return;
    if (document.getElementById("sparrowdesk-widget")) return;
    const s = document.createElement("script");
    s.id = "sparrowdesk-widget";
    s.src = "https://cdn.sparrowdesk.com/widget.js";
    s.async = true;
    s.setAttribute("data-widget-id", WIDGET_ID);
    document.body.appendChild(s);
  }, []);

  return null;
}
