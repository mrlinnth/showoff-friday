# Showoff Friday

Showoff Friday is a small, login-only website for a team of 10 to 20 people. Each Friday, members show off their hobby projects. Others can react and vote without anyone seeing who chose what. The site also has awards, streaks, and badges. One install serves one team.

## Requirements

- Node.js 26

## Dev setup

```sh
npm install
cp .env.example .env
npm run dev
```

The dev server runs at http://localhost:4321.

## Scripts

| Script                 | What it does                                   |
| ---------------------- | ---------------------------------------------- |
| `npm run dev`          | Start the dev server                           |
| `npm run build`        | Build the site for production                  |
| `npm run preview`      | Preview the production build                   |
| `npm start`            | Run the built server (`dist/server/entry.mjs`) |
| `npm run check`        | Type check with `astro check`                  |
| `npm run lint`         | Run ESLint and `prettier --check`              |
| `npm run format`       | Format all files with Prettier                 |
| `npm run db:generate`  | Generate migration SQL from the schema         |
| `npm run db:migrate`   | Run the migrations                             |
| `npm run create-admin` | Create the first admin (see "First admin")     |

## Environment variables

| Variable        | Default  | What it does                                                          |
| --------------- | -------- | --------------------------------------------------------------------- |
| `DATA_DIR`      | `./data` | Folder for the SQLite database (`app.db`), sessions, and uploads      |
| `TEAM_TIMEZONE` | `UTC`    | Team time zone (IANA name). Used to find Friday and the end of Sunday |

The Docker image also sets `HOST=0.0.0.0`, `PORT=4321`, and `DATA_DIR=/data`.

## Deploy on Dokploy

1. Create an application from the Git repository. Use the `Dockerfile` build type.
2. Add a volume mounted at `/data`. It keeps the database, sessions, and uploads.
3. Set the `TEAM_TIMEZONE` environment variable to your team time zone, for example `Europe/Berlin`.
4. Deploy. The app listens on port 4321.

## First admin

There is no sign-up. Create the first admin from the command line. It asks for a password twice (at least 10 characters, hidden) and runs the migrations first. If the email already exists, it stops and changes nothing.

On the host:

```sh
npm run create-admin -- --email you@example.com --name "Your Name"
```

In the container:

```sh
docker exec -it <container> npm run create-admin -- --email you@example.com --name "Your Name"
```

## Components

See [docs/components.md](docs/components.md).
