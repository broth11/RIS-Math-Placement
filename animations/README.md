# Skill animations

The parts of each animation are stored apart, so that one can change without the others. This folder is outside `docs/`, so nothing here is on the live site yet.

| Folder | What it holds |
|---|---|
| `plan.json` | Every planned animation, by family, with its key understanding, common mistake and pages. `ready` lists the families whose scripts can be written. |
| `drafts/<skill>.json` | Scripts written before their picture exists. Read them in [drafts/README.md](drafts/README.md). |
| `scripts/<skill>.json` | The spoken words, line by line. `from` and `to` are the seconds of the animation that play while a line is spoken. |
| `pictures/<skill>/script.js` | The animation itself: equations, graphs, captions, takeaways and their times. `pictures/engine/` draws all of them. |
| `voices/<voice tool>/<voice>/<skill>.mp3` | An approved recording of the script. Drafts are kept outside this repository, because Git keeps every version of a file for good. The `.json` beside it gives the second at which each line starts. |

**To record with a new voice tool,** add a folder beside `voices/kokoro/`. It needs only the files in `scripts/`. Save one mp3 and one timing file for each voice and skill. The scripts and pictures stay as they are, because a picture waits until its line has been spoken.

- **Timing file:** `length` is the length of the recording in seconds, `starts` has one number for each line of the script, in order, and `script` is a fingerprint of the words that were recorded. If the fingerprint differs from the others for the same skill, that recording is out of date.
- **Kokoro voices:** Michael and Heart, both American. Michael is recorded first. Heart is recorded once Michael is approved. `tools/narrate.py` holds their settings and records them. Run `python animations/tools/narrate.py animations/scripts/<skill>.json <output folder> [voices]`. The top of the file lists the packages and model files it needs.
- **From the animation editor,** the Send button starts Claude Code with one request. What each request does is in `.claude/skills/animation-editor/SKILL.md`.
- **To write the next scripts,** open this repository in Claude Code and ask for `/animation-scripts Solving equations 5`. The rules are in `.claude/skills/animation-scripts/SKILL.md`.
- **In a script,** math is written in words, and `*word*` is spoken with stress.
- **To make the silent page for the site,** run `node animations/tools/build.js <skill>`. It writes `docs/animations/<skill>.html`.

| Skill | Script and voices | Status |
|---|---|---|
| `variables-both-sides` | Script | Draft, in review |
| `one-and-two-step-equations` | Script | Silent draft, in review |
| `equations-with-fractions` | Script | Silent draft, in review |
| `proportions` | Script | Silent draft, in review |
| `root-equations` | Script | Draft, in review |
| `rational-equations` | Not yet | Silent, no takeaways yet |
| `pentagon-area` | Not yet | Silent, no takeaways yet |
| `polar-rose` | Not yet | Silent, no takeaways yet |
