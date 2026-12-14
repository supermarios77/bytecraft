# bytecraft.cc

`npm run dev` · `npm run lint` · `npm test` · `npm run build`

- Projects: `content/projects/`, one Markdown file each. Text below the frontmatter is the story at `/lab/<file name>`.
- Notes: `content/notes/`, one Markdown file each.
- Side quests: `content/side-quests/`, one Markdown file each (`name`, `summary`, `kind: experiment | hackathon`, `status: growing | submitted | binned`, optional `event` and `repo`).
- Home stage: a project that is not archived appears there. `model:` picks its 3D object (`lens`, `beads`, `pocket`; omit for none), `line:` overrides the summary.
- Images go in `public/`.
- `draft: true` keeps a file out of production; `draftStory: true` keeps only the story out.
