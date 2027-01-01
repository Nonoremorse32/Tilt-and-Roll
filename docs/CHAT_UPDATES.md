# Chat update toolkit

Designed for the GitHub connector and short Chat sessions. No paid third-party service or API key is required by this toolkit. GitHub Actions usage and account limits still apply.

## One-request workflow

1. Read the current commit of **main** (40-character SHA) and the source ranges relevant to the user's update. Check AGENTS.md for the file map. Never use an old checkout as authority.
2. Fetch `chat-update/request.json` on **chat-inbox**, including its current blob SHA. Replace it with a JSON request as below using the GitHub connector's update-file operation. One request can change up to 60 source locations in multiple files; no local shell or full-repository download is necessary.
3. Look up the Actions run for the inbox commit (push event). The **Chat update inbox** workflow applies all changes on an isolated checkout of main, checks the patch tool, runs the existing gameplay tests and builds both games. No main commit or live deployment occurs at this step. A playable artifact is saved for seven days.
4. For an ordinary user-authorized update intended for the live game, include `"publish": true` in the request. After validation, GitHub creates the candidate, confirms the declared base still matches main, fast-forwards main to that candidate and dispatches the normal Pages workflow for precisely that commit. With `publish: false` or omitted, the request only prepares a candidate and downloadable preview.
5. Check the inbox run for validate, ready and (for a release) promote success. Obtain the candidate SHA from the named ready branch and check the separate **Build, test and publish Tilt and Roll** workflow for that SHA and event `workflow_dispatch`. A successful promote job is not yet a successful Pages publication. If main advanced, stop and submit against the new base; never force it.
6. Only when the separate release workflow's **publish** job succeeds, call the update live and give the player the usual URL with a unique revision query: https://nonoremorse32.github.io/Tilt-and-Roll/?v=COMMIT-SHA. The deployed commit is also visible at https://nonoremorse32.github.io/Tilt-and-Roll/release.json . The game is playable on iPhone through the same usual link.

If time expires at any stage, GitHub continues already-submitted authorized work independently. The inbox commit, run log, artifact and candidate branch persist in GitHub. Next Chat session can check them and continue without repeating work. Chat-ready branches do not publish by themselves. Only the explicitly authorized promote job can advance main; it never executes the changed source with write credentials. Never promote a failed candidate.

## Example request

Replace the example SHA and strings with values obtained from the actual repository. The example is illustrative; do not send it unchanged.

```json
{
  "schema": 1,
  "base": "0123456789012345678901234567890123456789",
  "title": "Tune daycare jump recharge and add a note",
  "publish": true,
  "changes": [
    {
      "op": "replace",
      "path": "src/daycare.js",
      "find": "jumpReady[j]=clock+7.5",
      "replace": "jumpReady[j]=clock+7.0"
    },
    {
      "op": "create",
      "path": "docs/daycare-tuning.txt",
      "content": "Jump recharge is seven seconds.\n"
    }
  ]
}
```

- Each replace requires one exact match by default. Optional integer `count` (1–20) deliberately changes that number of matches. Use enough surrounding context to be unambiguous. Changes are sequential; later changes to the same file see prior edits. All anchors are checked before anything is written.
- Create supports a new text file. Existing files cannot be overwritten with create. Empty/no-op, stale commit, missing/duplicate anchors, invalid UTF-8, symlink paths, overlarge requests and protected paths fail clearly.
- Allowed files are top-level JavaScript/JSON modules in src, top-level HTML/CSS/JS/JSON in dist (not generated bundles), and text/Markdown/JSON notes in docs.
- Do not edit build, dependency, workflow, test or publishing code through this channel. Such changes need a separate reviewed development branch. Binary artwork, music and large restructuring also require the regular workflow. This deliberately avoids corrupting assets or silently weakening tests.
- Don't embed real secrets in any request. This is a public repository.

When changing the inbox workflow itself, update its copy on the chat-inbox branch as well as main; the push-triggered workflow is read from that branch. Leave the request untouched while installing workflow changes.

## Recovery

Find the exact commit at https://github.com/Nonoremorse32/Tilt-and-Roll/actions . Open the matching run, then the failed step, and use its concrete message. A stale base means somebody has changed main; refresh source first. An ambiguous anchor means widen the exact snippet. A runtime failure means correct the implementation, not the test. A candidate branch is immutable in normal operation; submit a replacement instead of editing it manually. To roll back a bad release, create a revert commit from current main and publish normally; do not rewrite history.

## Why this saves time

GitHub does the installation, full checkout, tests, builds, branch preparation and deployment. Chat only needs to inspect relevant source, provide exact edits and check the resulting deployment. The toolkit is intentionally not an autonomous game-design agent: it does not invent features, create art, or bypass ChatGPT limits. Full development is still best for substantial new systems; use this compact path for high-quality focused changes and checkpoint larger work.

The game has a separate existing daycare preview. A Chat update preview artifact is a downloadable build, not a private hosted URL. No player saves are read by this workflow.
