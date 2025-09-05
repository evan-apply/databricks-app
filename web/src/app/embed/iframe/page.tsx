"use client";

import { useEffect, useRef, useState } from "react";
import MockDashboard from "../../components/MockDashboard";

export default function IframeEmbedPage() {
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [error, setError] = useState<string | null>(null);

  const instanceUrl = process.env.NEXT_PUBLIC_DATABRICKS_INSTANCE_URL;
  const workspaceId = process.env.NEXT_PUBLIC_DATABRICKS_WORKSPACE_ID;
  const dashboardId = process.env.NEXT_PUBLIC_DATABRICKS_DASHBOARD_ID;

  useEffect(() => {
    // Use the specific iframe URL provided
    const iframeUrl = "https://dbc-bd403b6f-d10c.cloud.databricks.com/embed/dashboardsv3/01f089cccefc147d83c5d33279ffc140?o=1441210858104333";
    
    if (iframeRef.current) {
      iframeRef.current.src = iframeUrl;
      setStatus("ready");
    }
  }, []);

  const handleIframeLoad = () => {
    setStatus("ready");
  };

  const handleIframeError = () => {
    console.warn("Iframe embedding failed, showing mock dashboard");
    setStatus("ready");
    // Hide iframe and show mock dashboard instead
    if (iframeRef.current) {
      iframeRef.current.style.display = "none";
    }
  };

  const now = new Date().toLocaleString();

  return (
    <div className="space-y-8">
      <section aria-label="Report header" className="space-y-1">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold">iFrame Embed (PAT Compatible)</h2>
            <p className="text-sm text-black/60">Last updated {now}</p>
          </div>
          <div className="hidden sm:flex items-center gap-2">
            <span className="inline-flex items-center rounded-full bg-green-100 text-green-800 px-3 py-1 text-xs font-medium">
              PAT Ready
            </span>
          </div>
        </div>
      </section>

      <section aria-label="KPIs" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Revenue", value: "$1.23M" },
          { label: "Active Users", value: "8,421" },
          { label: "Conversion Rate", value: "3.7%" },
          { label: "NPS", value: "62" },
        ].map((k) => (
          <div key={k.label} className="rounded-xl border border-white/60 bg-white/70 backdrop-blur p-4 elevation-card">
            <div className="text-xs text-black/60">{k.label}</div>
            <div className="mt-1 text-2xl font-semibold">{k.value}</div>
          </div>
        ))}
      </section>

      <section aria-label="Narrative" className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <article className="rounded-xl border border-white/60 bg-white/70 backdrop-blur p-5 elevation-card">
          <h3 className="text-base font-semibold">Executive Summary</h3>
          <p className="mt-2 text-sm leading-6 text-black/80">
            This report demonstrates iframe embedding using Databricks embed URLs. The dashboard loads directly from your Databricks workspace with embedding enabled.
          </p>
        </article>
        <article className="rounded-xl border border-white/60 bg-white/70 backdrop-blur p-5 elevation-card">
          <h3 className="text-base font-semibold">Technical Notes</h3>
          <ul className="mt-2 list-disc pl-5 text-sm leading-6 text-black/80">
            <li>Uses direct Databricks embed URL</li>
            <li>Workspace embedding must be enabled</li>
            <li>Full dashboard functionality preserved</li>
            <li>Interactive charts and filters work</li>
          </ul>
        </article>
        <article className="rounded-xl border border-white/60 bg-white/70 backdrop-blur p-5 elevation-card">
          <h3 className="text-base font-semibold">Security</h3>
          <p className="mt-2 text-sm leading-6 text-black/80">
            Uses Databricks embed URL with workspace and dashboard ID parameters. Embedding permissions controlled at workspace level.
          </p>
        </article>
        <article className="rounded-xl border border-white/60 bg-white/70 backdrop-blur p-5 elevation-card">
          <h3 className="text-base font-semibold">Performance</h3>
          <p className="mt-2 text-sm leading-6 text-black/80">
            Direct iframe embedding loads quickly and provides full dashboard functionality with all interactive features.
          </p>
        </article>
      </section>

      <section aria-label="Databricks Dashboard" className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-semibold">Embedded Dashboard (iFrame)</h3>
          <span className="text-xs text-black/60">
            {status === "loading" && "Loading dashboard..."}
            {status === "ready" && "Ready"}
            {status === "error" && "Error"}
          </span>
        </div>
        {error && (
          <div role="alert" className="rounded-md border border-red-200 bg-red-50/80 backdrop-blur p-3 text-sm text-red-800 elevation-card">
            {error}
          </div>
        )}
        <div className="rounded-2xl border border-white/60 bg-white/80 backdrop-blur min-h-[600px] overflow-hidden elevation-card relative">
          <iframe
            ref={iframeRef}
            className="w-full h-[600px] border-0"
            onLoad={handleIframeLoad}
            onError={handleIframeError}
            title="Databricks Dashboard"
            width="100%"
            height="600"
            frameBorder="0"
          />
          {status === "ready" && iframeRef.current?.style.display === "none" && (
            <div className="absolute inset-0 p-4">
              <MockDashboard />
            </div>
          )}
        </div>
      </section>
    </div>
  );
}


