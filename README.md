# GTM Coach

A Claude plugin that gives outbound advice fitted to each user's business.
It covers cold email and the technical setup of LinkedIn outreach.

Claude learns the user's offer, market, budget and setup once. After that it answers each question by first working out what the answer depends on for that user.

## What is in this repo

| Folder | What it holds |
|---|---|
| `plugin/gtm-coach/` | The plugin itself: two skills and their reference files |
| `knowledge/` | The knowledge base. This is the source of truth for the cold email and LinkedIn files |
| `work/` | Scripts. `build-plugin.js` copies the knowledge into the plugin, checks it and packs it |
| `dist/gtm-coach.plugin` | The packed plugin, ready to install |

The file that teaches Claude how to answer is
`plugin/gtm-coach/skills/gtm-advisor/references/worked-examples.md`.
It holds five questions, one of each type, with the thinking and the final answer for each.

## Install it

In Claude Code, run these two commands:

```
/plugin marketplace add riddhimaaan/gtm-coach
/plugin install gtm-coach@gtm-coach
```

Then say "set me up".

To pick up a newer version later:

```
/plugin marketplace update gtm-coach
```

To try a local copy without installing it:

```
claude --plugin-dir plugin/gtm-coach
```

## Change it

- **Knowledge:** edit the files in `knowledge/`, then run `node work/build-plugin.js`.
- **Skills and worked examples:** edit them in `plugin/gtm-coach/skills/`, then run the same command.

Do not edit `plugin/gtm-coach/skills/gtm-advisor/references/cold-email` or `linkedin` by hand. The build overwrites them.

See `plugin/gtm-coach/README.md` for what the plugin does for its users.
