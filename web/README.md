## Databricks Embedded Reporting Demo

This app demonstrates embedding Databricks dashboards in three ways: JavaScript SDK, iFrame, and Databricks App Embed. The default route redirects to JavaScript SDK embed at `/embed/js`.

### Setup

1) Copy environment example and edit values:

```bash
cp .env.example .env.local
```

Set these values:

- `NEXT_PUBLIC_DATABRICKS_INSTANCE_URL`
- `NEXT_PUBLIC_DATABRICKS_WORKSPACE_ID`
- `NEXT_PUBLIC_DATABRICKS_DASHBOARD_ID`
- `DATABRICKS_CLIENT_ID` (service principal client ID)
- `DATABRICKS_CLIENT_SECRET` (service principal secret)

2) Install dependencies (already installed if scaffolded):

```bash
npm install
```

3) Run the dev server:

```bash
npm run dev
```

Open `http://localhost:3000`.

### Structure

- `src/app/layout.tsx`: Global layout and navigation.
- `src/app/embed/js/page.tsx`: JavaScript SDK embed with dummy report content.
- `src/app/embed/iframe/page.tsx`: iFrame placeholder page.
- `src/app/embed/app/page.tsx`: Databricks App embed placeholder page.
- `src/app/api/databricks/token/route.ts`: OAuth client credentials flow for service principal authentication.

### OAuth Setup

1. Create a service principal in Databricks Admin Console:
   - Go to Identity and Access > Service Principals
   - Click "Add Service Principal"
   - Note the Client ID and generate a Client Secret

2. Grant the service principal access to your workspace:
   - Add to workspace with appropriate permissions
   - Ensure it can access the dashboard you want to embed

3. Set the OAuth credentials in `.env.local`:
   ```
   DATABRICKS_CLIENT_ID=your-client-id
   DATABRICKS_CLIENT_SECRET=your-client-secret
   ```

### Security Note

Service principal credentials are server-side only and never exposed to the client. The API mints short-lived OAuth access tokens for dashboard embedding.
