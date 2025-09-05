"use client";

import { useEffect, useRef, useState } from "react";

export default function DatabricksAppEmbedPage() {
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    // Use the specific Databricks app URL with embed parameter
    const appUrl = "https://data-app-1441210858104333.aws.databricksapps.com/?embed=true";
    
    if (iframeRef.current) {
      iframeRef.current.src = appUrl;
      setStatus("ready");
    }
  }, []);

  const handleIframeLoad = () => {
    setStatus("ready");
  };

  const handleIframeError = () => {
    setStatus("error");
  };

  const now = new Date().toLocaleString();

  return (
    <div className="space-y-8">
      <section aria-label="Report header" className="space-y-1">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold">Databricks App Embed</h2>
            <p className="text-sm text-black/60">Last updated {now}</p>
          </div>
          <div className="hidden sm:flex items-center gap-2">
            <span className="inline-flex items-center rounded-full bg-[color:var(--brand-primary)]/10 text-[color:var(--brand-primary)] px-3 py-1 text-xs font-medium">
              App Mode
            </span>
            <span className="inline-flex items-center rounded-full bg-blue-100 text-blue-800 px-3 py-1 text-xs font-medium">
              Full App Embed
            </span>
          </div>
        </div>
      </section>

      <section aria-label="KPIs" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "App Performance", value: "98.7%", change: "+2.3%", positive: true },
          { label: "Active Sessions", value: "1,247", change: "+15.8%", positive: true },
          { label: "Response Time", value: "1.2s", change: "-0.3s", positive: true },
          { label: "Error Rate", value: "0.03%", change: "-0.02%", positive: true },
        ].map((k) => (
          <div key={k.label} className="rounded-xl border border-white/60 bg-white/70 backdrop-blur p-4 elevation-card">
            <div className="text-xs text-black/60">{k.label}</div>
            <div className="mt-1 text-2xl font-semibold">{k.value}</div>
            <div className={`text-xs font-medium mt-1 ${k.positive ? "text-green-600" : "text-red-600"}`}>
              {k.change}
            </div>
          </div>
        ))}
      </section>

      <section aria-label="Narrative" className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <article className="rounded-xl border border-white/60 bg-white/70 backdrop-blur p-5 elevation-card">
          <h3 className="text-base font-semibold">Executive Summary</h3>
          <p className="mt-2 text-sm leading-6 text-black/80">
            This demonstrates full Databricks app embedding with complete interactive functionality. The embedded app maintains all features while integrated seamlessly into your platform.
          </p>
        </article>
        <article className="rounded-xl border border-white/60 bg-white/70 backdrop-blur p-5 elevation-card">
          <h3 className="text-base font-semibold">Technical Implementation</h3>
          <ul className="mt-2 list-disc pl-5 text-sm leading-6 text-black/80">
            <li>Full Databricks app with embed parameter</li>
            <li>Complete app functionality preserved</li>
            <li>Seamless user experience integration</li>
            <li>Real-time data processing capabilities</li>
          </ul>
        </article>
        <article className="rounded-xl border border-white/60 bg-white/70 backdrop-blur p-5 elevation-card">
          <h3 className="text-base font-semibold">Use Cases</h3>
          <p className="mt-2 text-sm leading-6 text-black/80">
            Perfect for embedding complete analytics applications, interactive dashboards with complex workflows, and full-featured data science applications directly into your platform.
          </p>
        </article>
        <article className="rounded-xl border border-white/60 bg-white/70 backdrop-blur p-5 elevation-card">
          <h3 className="text-base font-semibold">Benefits</h3>
          <p className="mt-2 text-sm leading-6 text-black/80">
            Provides complete application functionality while maintaining your platform's branding and user experience. Users never leave your application environment.
          </p>
        </article>
      </section>

      <section aria-label="Databricks App" className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-semibold">Embedded Databricks App</h3>
          <span className="text-xs text-black/60">
            {status === "loading" && "Loading app..."}
            {status === "ready" && "Ready"}
            {status === "error" && "Error"}
          </span>
        </div>
        
        <div className="rounded-2xl border border-white/60 bg-white/80 backdrop-blur min-h-[450px] overflow-hidden elevation-card">
          <iframe
            ref={iframeRef}
            className="w-full h-[450px] border-0"
            onLoad={handleIframeLoad}
            onError={handleIframeError}
            title="Databricks App"
            style={{
              height: "450px",
              width: "100%"
            }}
          />
        </div>
      </section>
    </div>
  );
}


