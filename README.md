# MCP Host UI

A standalone front-end host UI for an existing MCP app server.

## Features

- Connect to the MCP app server using a base URL.
- Choose a tool/action from buttons or a dropdown.
- Load the selected tool into an iframe.
- Display active session/tool labels and status updates.
- Read `VITE_GEMINI_API_KEY` at build time from Vercel environment variables.

## Local development

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the dev server:
   ```bash
   npm run dev
   ```
3. Open the local URL shown by Vite.

## Vercel deployment

1. In Vercel, create a new project from this folder.
2. Set the environment variable:
   - `VITE_GEMINI_API_KEY`
3. Deploy the project.

## Notes

- The app expects the MCP app server URL to be entered before selecting a tool.
- The frontend uses `import.meta.env.VITE_GEMINI_API_KEY`, so Vercel must provide that variable during build.
- The tool paths are currently configured in `src/main.js`.
