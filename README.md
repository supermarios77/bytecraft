# bytecraft.cc

`npm run dev` · `npm run lint` · `npm test` · `npm run build`

- Projects: `content/projects/`, one Markdown file each. Text below the frontmatter is the story at `/lab/<file name>`.
- Notes: `content/notes/`, one Markdown file each.
- Side quests: `content/side-quests/`, one Markdown file each (`name`, `summary`, `kind: experiment | hackathon`, `status: growing | submitted | binned`, optional `event` and `repo`).
- Home stage: a project that is not archived appears there. `model:` picks its 3D object (`lens`, `beads`, `pocket`; omit for none), `line:` overrides the summary.
- Images go in `public/`.
- `draft: true` keeps a file out of production; `draftStory: true` keeps only the story out.

## Newsletter and Hire us form (Resend)

Signup opens only when both are set, in `.env.local` here and in the host's settings (redeploy afterwards):

- `RESEND_API_KEY`: needs full access, to send and to add contacts.
- `NEWSLETTER_FROM`: e.g. `bytecraft <newsletter@bytecraft.cc>`, on a domain verified in Resend.

`SITE_URL=http://localhost:3000` makes confirmation links point at your own machine. Send issues from Resend Broadcasts and include its unsubscribe link.
