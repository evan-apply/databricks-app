import { NextResponse } from "next/server";

// Token endpoint with OAuth fallback to PAT
export async function POST() {
  try {
    const clientId = process.env.DATABRICKS_CLIENT_ID;
    const clientSecret = process.env.DATABRICKS_CLIENT_SECRET;
    const patToken = process.env.DEMO_DATABRICKS_TOKEN;
    const instanceUrl = process.env.NEXT_PUBLIC_DATABRICKS_INSTANCE_URL;
    const dashboardId = process.env.NEXT_PUBLIC_DATABRICKS_DASHBOARD_ID;
    
    // Try OAuth first if credentials are available
    if (clientId && clientSecret && instanceUrl) {
      try {
        const domain = instanceUrl.replace(/^https?:\/\//, '');
        const credentials = Buffer.from(`${clientId}:${clientSecret}`).toString('base64');
        
        const tokenResponse = await fetch(`https://${domain}/oidc/v1/token`, {
          method: "POST",
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
            "Authorization": `Basic ${credentials}`,
          },
          body: new URLSearchParams({
            grant_type: "client_credentials",
            scope: "sql",
          }),
        });
        
        if (tokenResponse.ok) {
          const tokenData = await tokenResponse.json();
          
          // Try to get a dashboard-specific token using the OAuth token
          if (dashboardId) {
            try {
              const dashboardTokenResponse = await fetch(`https://${domain}/api/2.0/preview/sql/dashboards/${dashboardId}/embed`, {
                method: "POST",
                headers: {
                  "Authorization": `Bearer ${tokenData.access_token}`,
                  "Content-Type": "application/json",
                },
                body: JSON.stringify({
                  lifetime_seconds: 3600, // 1 hour
                }),
              });
              
              if (dashboardTokenResponse.ok) {
                const dashboardTokenData = await dashboardTokenResponse.json();
                return NextResponse.json({ 
                  success: true, 
                  data: { 
                    token: dashboardTokenData.embed_token,
                    expiresAt: new Date(Date.now() + 3600 * 1000).toISOString(),
                    type: "oauth"
                  } 
                });
              }
            } catch (embedError) {
              console.warn("Dashboard embed token failed, using OAuth token:", embedError);
            }
          }
          
          // Fallback to the OAuth token
          return NextResponse.json({ 
            success: true, 
            data: { 
              token: tokenData.access_token,
              expiresAt: new Date(Date.now() + (tokenData.expires_in * 1000)).toISOString(),
              type: "oauth"
            } 
          });
        } else {
          const errorText = await tokenResponse.text();
          console.warn("OAuth failed with status:", tokenResponse.status, "body:", errorText);
        }
      } catch (oauthError) {
        console.warn("OAuth failed, falling back to PAT:", oauthError);
      }
    }

    // Fallback to PAT if OAuth fails or isn't configured
    if (patToken) {
      return NextResponse.json({ 
        success: true, 
        data: { 
          token: patToken,
          type: "pat"
        } 
      });
    }

    return NextResponse.json(
      { 
        success: false, 
        error: "No authentication method available. Set either OAuth credentials or DEMO_DATABRICKS_TOKEN" 
      },
      { status: 500 }
    );

  } catch (error) {
    console.error("Token generation error:", error);
    return NextResponse.json(
      { 
        success: false, 
        error: error instanceof Error ? error.message : "Unknown error" 
      },
      { status: 500 }
    );
  }
}


