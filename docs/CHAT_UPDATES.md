# Chat update toolkit

Designed for the GitHub connector and short Chat sessions. No paid third-party service or API key is required by this toolkit. GitHub Actions usage and account limits still apply.

## One-request workflow

1. Read the current commit of **main** (40-character SHA) and the source ranges relevant to the user's update. Check AGENTS.md for the file map. Never use an old checkout as authority.
2. Fetch `chat-update/request.json` on **chat-inbox**, including its current blob SHA. Replace it with a JSON request as below using the GitHub connector's update-file operation. One request can change up to 60 source locations in multiple files; no local shell or full-repository download is necessary.
3. Look up the Actions run for the inbox commit (push event). The **Chat update inbox** workflow applies all changes on an isolated checkout of main, checks the patch tool, runs the existing gameplay tests and builds both games. No main commit or live deployment occurs at this step. A playable artifact is saved for seven days.
4. Only after both **validate** and **ready** jobs succeed, read the `chat-ready/<run_id>-<run_attempt>` branch's head commit. The run summary names the base and candidate. The head must have the exact requested base as its parent; inspect the diff against the base. A failed/checking run is not ready.
5. For an authorized release, move **main** to that exact candidate with the GitHub connector's update-ref operation, using the requested base as expected_sha and force=false. If main changed, stop; do not force, merge or overwrite it. Re-read the current source and submit a new request. GitHub's normal game workflow builds, tests and publishes Pages from main.
6. Check the workflow for the promoted commit until the **publish** job succeeds. Only then call it published. Give the player link with a revision query to avoid old cache, and mention if physical phone playtesting is still needed.

If time expires at any stage, stop safely. The inbox commit, run log, artifact and candidate branch persist in GitHub. Next Chat session can check them and continue without repeating work. Chat-ready branches do not publish by themselves. The automated candidate job cannot edit main. Do not manually promote a failed or unreviewed candidate.

## Example request

Replace the example SHA and strings with values obtained from the actual repository. The example is illustrative; do not send it unchanged.

```json
{
  "schema": 1,
  "base": "0123456789012345678901234567890123456789",
  "title": "Tune daycare jump recharge and add a note",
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

## Recovery

Find the exact commit at https://github.com/Nonoremorse32/Tilt-and-Roll/actions . Open the matching run, then the failed step, and use its concrete message. A stale base means somebody has changed main; refresh source first. An ambiguous anchor means widen the exact snippet. A runtime failure means correct the implementation, not the test. A candidate branch is immutable in normal operation; submit a replacement instead of editing it manually. To roll back a bad release, create a revert commit from current main and publish normally; do not rewrite history.

## Why this saves time

GitHub does the installation, full checkout, tests, builds, branch preparation and deployment. Chat only needs to inspect relevant source, provide exact edits, check the candidate and promote. The toolkit is intentionally not an autonomous game-design agent: it does not invent features, create art, or bypass ChatGPT limits. Full development is still best for substantial new systems; use this compact path for high-quality focused changes and checkpoint larger work.

The game has a separate existing daycare preview. A Chat update preview artifact is a downloadable build, not a private hosted URL. No player saves are read by this workflow.
