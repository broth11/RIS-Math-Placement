---
name: animation-editor
description: Carry out a request sent from the animation editor's "Send" button (save a script, write scripts, build an animation, work in edits, record voices). Use only when a run was started by that button.
---

# Requests from the animation editor

The editor is an artifact, slug `417e7b30-87f6-48ba-aca5-6b5b89554ef1`. Use the claude-artifacts tools on it. Its database holds:

| Document | What it is |
|---|---|
| `runs/<id>` | The request: `action`, `draft`, `rev`, `status`, `message` |
| `scripts/<id>` | A script with no animation yet: the same fields as `animations/drafts/<id>.json`, plus `rev` |
| `edits/<id>-r<rev>` | What the teacher changed in that revision: `lines` {id: {text, say, again, gap, wait, note, cut}}, `added` [{id, after, text}], `caps` {key: text}, `scenes` {n: note} |
| `style/ben` | The teacher's style notes. They win over the ones in the `animation-scripts` skill. Read them, never write them |

Line ids are `s<scene>l<line>`, counted from 1. Keys of `caps`: `c<n>` caption, `w<n>-<m>` working line m (`$...$` around LaTeX), `t<n>` takeaway, all counted from 0. `n` in `scenes` counts from 0 too. `say: "question"` or `"statement"` is how the line should sound: change the end mark, then the wording if needed. `note` and `scenes` are changes that the teacher asks for: act on them.

## Always
- Set the request to `working` when you start and to `done` or `failed` at the end, with a `message` of one plain sentence under 150 characters. The teacher reads it in the editor. A failure says what to do next.
- Writes to an existing document need its version: read it just before.
- Commit only files under `animations/`, straight to `main`, and never touch `docs/`. Pull before you push.
- Fix obvious typing slips in the teacher's words, and write math as words for the voice. Keep the wording otherwise. List what you corrected in your reply.
- Reply in the thread in a few lines: what was done, and what the edits show about the teacher's style that the notes do not say yet.

## Actions
**save**: a script. Apply the edits to `animations/drafts/<draft>.json`, run `node animations/tools/drafts.js check`, fix errors, commit and push. Then set `scripts/<draft>` to the new file with `rev` raised by 1, so that the editor opens a clean copy. Leave the old `edits` document.

**write**: new scripts. Follow the `animation-scripts` skill with the `family` and `count` of the request, but push to `main`, because the button is the go-ahead. Then set `scripts/<id>` for each new draft: the file's content plus `"rev": 1`.

**animate**: build the silent animation of a script. Do `save` first if there are edits. Then follow `/mnt/project-files/animations/skill-kit/README.md` and `/mnt/project-files/animations/editor/README.md`: write `script.js`, `meta.json` and the narration file from the draft, build, look at frames of every scene in both themes, run `prep.py` without a sound folder, and update the editor artifact in patch mode. Add the skill to `SKILLS` in `/mnt/project-files/animations/store.py`, run it and push. Only solving equations, 2D area and polar graphs have an approved picture style: for anything else, stop and say so.

**edit**: work in the edits of a draft that has an animation, as "Working his edits in" of the editor's README says. If the draft has a voice, record the changed lines too, with Michael only. An older Heart recording is dropped until Michael is approved again.

**record**: record Michael, and only Michael, for a draft whose animation the teacher has edited. Work in open edits first. Follow `/mnt/project-files/animations/narration/README.md`, compare the sound with the script, run `/mnt/project-files/animations/kit/narrated/check_sound.py` on the draft (no line may be listed as "stray", which is heard as a glitch when the scene changes), then update the editor. Recordings stay out of this repository until the teacher approves them.

**heart**: record Heart for a draft whose Michael recording is approved. First check that `edits/<draft>-r<rev>` has the status `ok`. If not, set `failed` and say that Michael needs approval first. Record the same script with Heart, run `prep.py` with `VOICES=michael,heart` and the same `REV`, so that the approval stays, and update the editor. Then add Michael to that skill in `APPROVED` in `store.py`, run it with the sound folder and push. Heart goes into the repository only when the teacher says that Heart is approved.

If `/mnt/project-files/animations` is missing, `animate`, `edit`, `record` and `heart` cannot run: set `failed` and say so.
