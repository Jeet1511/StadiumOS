# StadiumOS

![StadiumOS landing page](./docs/portfolio-preview.webp)

StadiumOS is a matchday operations prototype. Four roles share a simulated venue and see different tools for getting people, information, and work where they need to go.

- **Spectator** follows wayfinding, accessibility, transit, and a sample ticket.
- **Security** inspects crowd density and the evacuation view.
- **Operations** reviews transit, crowd flow, and sustainability.
- **Volunteer** checks shift tasks and venue services.

The map and match clock use generated data. The project has no connection to a real venue, ticket provider, or emergency service.

## Run locally

Use Node.js 22.12+.

```sh
npm ci
npm run dev
npm test
npm run build
```

Open the URL that Vite prints and choose a role. The matchday demo needs no credentials. The optional Gemini chat is intended for local experiments. Vite embeds any `VITE_GEMINI_API_KEY` in the client bundle, so keep that setting absent in a public build.

The React and TypeScript application separates role selection, shared simulation state, and dashboard panels. The tests cover role state, simulation, input validation, and AI response handling.

