"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { DatabricksDashboard } from "@databricks/aibi-client";
import MockDashboard from "../../components/MockDashboard";

type ApiResponse = {
  success: boolean;
  data?: { token: string; expiresAt?: string; type?: string };
  error?: string;
};

export default function JavaScriptEmbedPage() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "ready" | "error">("idle");
  const [error, setError] = useState<string | null>(null);
  const [authMethod, setAuthMethod] = useState<string>("unknown");

  const config = useMemo(
    () => ({
      instanceUrl: process.env.NEXT_PUBLIC_DATABRICKS_INSTANCE_URL,
      workspaceId: process.env.NEXT_PUBLIC_DATABRICKS_WORKSPACE_ID,
      dashboardId: process.env.NEXT_PUBLIC_DATABRICKS_DASHBOARD_ID,
    }),
    []
  );

  useEffect(() => {
    let isCancelled = false;
    const init = async () => {
      if (!containerRef.current) return;
      if (!config.instanceUrl || !config.workspaceId || !config.dashboardId) {
        setError("Missing Databricks config. Please set NEXT_PUBLIC_* env vars.");
        setStatus("error");
        return;
      }
      setStatus("loading");
      setError(null);
      try {
        const res = await fetch("/api/databricks/token", { method: "POST" });
        const json: ApiResponse = await res.json();
        if (!json.success || !json.data?.token) {
          throw new Error(json.error ?? "Failed to obtain token");
        }
        if (isCancelled) return;

        // Check if we got a PAT or OAuth token
        const tokenType = json.data.type || "unknown";
        setAuthMethod(tokenType);
        
        if (tokenType === "pat") {
          // Use iframe approach for PAT tokens since JS SDK doesn't support them
          const iframe = document.createElement("iframe");
          iframe.src = `${config.instanceUrl}/explore/dashboards/${config.dashboardId}?o=${config.workspaceId}&token=${json.data.token}`;
          iframe.style.width = "100%";
          iframe.style.height = "520px";
          iframe.style.border = "none";
          iframe.title = "Databricks Dashboard";
          iframe.sandbox = "allow-scripts allow-same-origin allow-forms allow-popups";
          
          // Clear container and add iframe
          containerRef.current.innerHTML = "";
          containerRef.current.appendChild(iframe);
          
          iframe.onload = () => {
            if (!isCancelled) setStatus("ready");
          };
          
          iframe.onerror = () => {
            if (!isCancelled) {
              setError("Failed to load dashboard via iframe");
              setStatus("error");
            }
          };
        } else {
          // Use JavaScript SDK for OAuth tokens
          try {
            const dashboard = new DatabricksDashboard({
              instanceUrl: config.instanceUrl!,
              workspaceId: config.workspaceId!,
              dashboardId: config.dashboardId!,
              token: json.data.token,
              container: containerRef.current!,
            });
            await dashboard.initialize();
            if (!isCancelled) setStatus("ready");
          } catch (sdkError: unknown) {
            // If JavaScript SDK fails (e.g., missing dashboard ID in token), fallback to iframe
            if ((sdkError as Error)?.message?.includes("Dashboard ID is missing") || (sdkError as { name?: string })?.name === "BAD_REQUEST") {
              console.warn("JavaScript SDK failed, falling back to iframe approach:", sdkError);
              
              const iframe = document.createElement("iframe");
              iframe.src = `${config.instanceUrl}/sql/dashboards/${config.dashboardId}?o=${config.workspaceId}`;
              iframe.style.width = "100%";
              iframe.style.height = "520px";
              iframe.style.border = "none";
              iframe.title = "Databricks Dashboard";
              iframe.sandbox = "allow-scripts allow-same-origin allow-forms allow-popups";
              
              // Clear container and add iframe
              containerRef.current.innerHTML = "";
              containerRef.current.appendChild(iframe);
              
              iframe.onload = () => {
                if (!isCancelled) setStatus("ready");
              };
              
              iframe.onerror = () => {
                // If iframe also fails (embedding disabled), show mock dashboard
                console.warn("Iframe embedding failed, showing mock dashboard");
                if (containerRef.current) {
                  containerRef.current.innerHTML = "";
                  
                  import("react").then(({ createElement }) => {
                    import("react-dom/client").then(({ createRoot }) => {
                      if (containerRef.current) {
                        const root = createRoot(containerRef.current);
                        root.render(createElement(MockDashboard));
                        if (!isCancelled) setStatus("ready");
                      }
                    });
                  });
                }
              };
            } else {
              throw sdkError;
            }
          }
        }
      } catch (e: unknown) {
        const message = e instanceof Error ? e.message : "Unknown error";
        if (!isCancelled) {
          setError(message);
          setStatus("error");
        }
      }
    };
    init();
    return () => {
      isCancelled = true;
    };
  }, [config.dashboardId, config.instanceUrl, config.workspaceId]);

  const now = useMemo(() => new Date().toLocaleString(), []);

  return (
    <div className="space-y-8">
      <section aria-label="Report header" className="space-y-1">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold">JavaScript Embed</h2>
            <p className="text-sm text-black/60">Last updated {now}</p>
          </div>
          <div className="hidden sm:flex items-center gap-2">
            <span className="inline-flex items-center rounded-full bg-[color:var(--brand-primary)]/10 text-[color:var(--brand-primary)] px-3 py-1 text-xs font-medium">
              Anime Mode
            </span>
            {authMethod !== "unknown" && (
              <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${
                authMethod === "pat" 
                  ? "bg-yellow-100 text-yellow-800" 
                  : "bg-green-100 text-green-800"
              }`}>
                {authMethod === "pat" ? "PAT Auth" : "OAuth Auth"}
              </span>
            )}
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
            This report provides an overview of key performance metrics for the current period. Revenue growth remains strong, engagement is steady, and satisfaction shows an upward trend.
          </p>
        </article>
        <article className="rounded-xl border border-white/60 bg-white/70 backdrop-blur p-5 elevation-card">
          <h3 className="text-base font-semibold">Highlights</h3>
          <ul className="mt-2 list-disc pl-5 text-sm leading-6 text-black/80">
            <li>Top-line revenue exceeded forecast by 6%.</li>
            <li>New user acquisition increased week-over-week.</li>
            <li>Checkout funnel improvements reduced drop-off by 9%.</li>
          </ul>
        </article>
        <article className="rounded-xl border border-white/60 bg-white/70 backdrop-blur p-5 elevation-card">
          <h3 className="text-base font-semibold">Notes</h3>
          <p className="mt-2 text-sm leading-6 text-black/80">
            Seasonal promotions influenced traffic patterns. Data pipelines completed within SLA; minor delays observed for one upstream source with no material impact on aggregates.
          </p>
        </article>
        <article className="rounded-xl border border-white/60 bg-white/70 backdrop-blur p-5 elevation-card">
          <h3 className="text-base font-semibold">Methodology</h3>
          <p className="mt-2 text-sm leading-6 text-black/80">
            Metrics are calculated from curated tables refreshed hourly. Outliers are winsorized at the 99th percentile. All figures are rounded for readability.
          </p>
        </article>
      </section>

      <section aria-label="Databricks Dashboard" className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-semibold">Embedded Dashboard</h3>
          <span className="text-xs text-black/60">
            {status === "loading" && "Loading dashboard..."}
            {status === "ready" && "Ready"}
            {status === "error" && "Error"}
          </span>
        </div>
        {error && error.includes("Embedding dashboards is not available") ? (
          <div role="alert" className="rounded-md border border-blue-200 bg-blue-50/80 backdrop-blur p-4 text-sm text-blue-800 elevation-card">
            <div className="font-semibold mb-2">Embedding Disabled - Demo Mode</div>
            <div className="text-xs">Dashboard embedding is not enabled on this workspace. Showing interactive demo dashboard below.</div>
          </div>
        ) : error ? (
          <div role="alert" className="rounded-md border border-red-200 bg-red-50/80 backdrop-blur p-4 text-sm text-red-800 elevation-card">
            <div className="font-semibold mb-2">Dashboard Loading Error</div>
            <div className="mb-3">{error}</div>
          </div>
        ) : null}
        
        <div className="rounded-2xl border border-white/60 bg-white/80 backdrop-blur min-h-[520px] overflow-hidden elevation-card">
          {error && error.includes("Embedding dashboards is not available") ? (
            <div className="p-4">
              <MockDashboard />
            </div>
          ) : (
            <div
              ref={containerRef}
              id="dashboard-container"
              className="w-full h-[520px]"
              aria-busy={status === "loading"}
              aria-live="polite"
            />
          )}
        </div>
      </section>
    </div>
  );
}


