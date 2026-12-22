# Shellback Studio cleanup and design-baseline plan

## Problem

Shellback Studio is currently a preliminary concept packaged as an untouched
open-wc counter sample. The visual and written artifacts describe a promising
3 x 2 projectional editor, but they contain duplicate files, inconsistent
terminology, missing references, and unverified architectural claims. The local
`shellback-studio` directory is an independent Git repository, while the host
currently stages its scaffold as ordinary files instead of a submodule gitlink.

The next milestone is therefore a reviewed design baseline and clean repository
boundary—not application implementation.

## Approved direction

- Ship a standalone Shellback Studio application plus an embeddable web
  component.
- Use one normalized SnapScript `ProjectDoc` AST as the canonical editable state.
- Project that AST through three languages—SnapScript, Logo, and
  S-expressions—and two render modes—Ledger and Blocks.
- Keep Logo, S-expression, persistence, tutor, and runtime behavior behind
  explicit adapters so they cannot redefine the canonical model.
- Use the Shellback sidebar for tutoring, navigation, project I/O, diagnostics,
  and independently selectable snippet/proposal projections. It is not a
  second full-program editor.
- Use a public `n1ywb-1/shellback-studio` GitHub repository as a submodule of
  `ucblogo-copilot`.
- License Shellback-owned code and documentation as AGPL-3.0-only, replacing the
  scaffold's MIT metadata and license.
- Add `https://github.com/RaspberryPiFoundation/blockly.git` as a top-level
  reference-only submodule of `ucblogo-copilot`. It is not a package dependency,
  runtime dependency, or design authority.
- Use the existing Snap! submodule as another reference surface for UX,
  semantics, XML examples, and accessibility comparison. Snap! is not a runtime
  dependency, and copied code would require its own license/provenance review.
- Depend on UCBLogo Web Edition as the actual execution kernel. The existing
  `wasm` integration branch is frozen; preserve it and make all future UCBLogo
  changes from a new Shellback Studio branch in `ucblogo-code`.
- If Blockly-derived code is later incorporated, keep that Apache-2.0 code
  physically and textually distinct from Shellback-owned AGPL-3.0-only code,
  retain upstream copyright/license notices, and record exact source provenance.
- Preserve the current shell UI as light-DOM semantic HTML/SVG rather than a
  Canvas or React implementation.
- Treat all existing “approved,” performance, runtime, and accessibility claims
  as hypotheses until supported by source evidence or an explicit decision.

## Scope

### In scope

- Inventory and consolidate the preliminary documents, images, SVG mockups,
  prototype HTML, PDFs, and generated JSON.
- Define the product, architecture, canonical AST, projection/codecs, mutation
  protocol, runtime bridge, accessibility behavior, tutor contract, design
  tokens, and serialization/security boundaries.
- Separate the standalone app shell from the reusable `<shellback-studio>`
  component contract.
- Verify which UCBLogo Web Edition, SnapScript, and Shellback Agent capabilities
  can actually be reused from the existing submodules.
- Compare proposed behavior against the local Snap! submodule without importing
  Snap! as a dependency or silently copying its code.
- Establish the public submodule repository and replace the host's ordinary
  file entries with a clean gitlink after the design baseline is committed.
- Verify that the user-removed `shellback-studio2` directory is gone and confirm
  it was not the source of any unretained artifact.
- Add Blockly as a pinned top-level reference submodule without adding it to any
  build or package dependency.
- Record the exact frozen `wasm` base revision and the new Shellback Studio
  UCBLogo branch that will own later runtime work.
- Replace Shellback Studio's scaffold MIT license and metadata with
  AGPL-3.0-only and define a durable third-party provenance policy for
  Apache-2.0 code.
- Protect unrelated host work, especially the current invoice edit and commit.

### Out of scope

- Implementing the six editor views, runtime bridge, agent, persistence, or
  sharing in this milestone.
- Editing UCBLogo interpreter code, Snap! code, `snap-agent`, or generated Web
  Edition artifacts.
- Adding production hosting, cloud services, payment, accounts, or social
  infrastructure.
- Depending on Blockly or compiling any Blockly runtime into Shellback Studio.
- Depending on the Snap! application or treating its UI/runtime code as
  interchangeable with Shellback-owned code.
- Editing the frozen `wasm` branch.
- Publishing or claiming a performance number before browser evidence exists.
- Building a second editor model or duplicating the program in sidebar state.

## Todos

1. **Auditing and classifying the preliminary evidence**
   - Compare all duplicate and near-duplicate files by content.
   - Identify the canonical document, prototype, and image for each concept.
   - Verify the user removed `shellback-studio2` and ensure no unique evidence
     was lost.
   - Record provenance and retention/deletion rationale for every design
     artifact.
   - Preserve unrelated staged and unstaged host work.

2. **Defining the product and architecture contract**
   - Write the product brief and V1 boundaries for the app and component.
   - Normalize terminology: SnapScript, Logo, S-expressions, Ledger, Blocks,
     projection, render mode, sidebar snippet, AST, and runtime.
   - Define the layered architecture:
     `UI -> projection/codecs -> mutation store -> runtime adapter -> UCBLogo`.
   - Convert unverified claims such as “60fps,” “TCO,” and “existing SnapScript
     PEG integration” into acceptance questions with named evidence checks.
   - Specify the non-goals, browser baseline, offline expectations, packaging,
     and extension points.

3. **Specifying `ProjectDoc` and the codec contract**
   - Define `ProjectDoc`, node kinds, identifiers, child/argument references,
     source metadata, schema version, project metadata, and invalid-tree rules.
   - Keep selection, focus, drag state, and sidebar state in separate UI state.
   - Define all mutations as validated, atomic patch operations with transaction,
     undo, redo, selection, cycle-prevention, type-compatibility, and rejection
     semantics.
   - Decide exactly what must round-trip losslessly between SnapScript, Logo, and
     S-expressions, including precedence, arity, lists/sentences, comments,
     lambdas, Unicode, source ranges, and unsupported constructs.
   - Make `speakable` a deterministic derivation or a validated cache with an
     explicit invalidation rule; do not allow stale copy to become state.
   - Add small canonical fixtures that become conformance examples for every
     projection and mutation.

4. **Specifying interaction, accessibility, and visual behavior**
   - Turn the attached 3 x 2 matrix into a reviewed design surface rather than a
     static illustration.
   - Define the Ledger and Blocks visual grammar, semantic nesting, tokens,
     nesting rails, C-mouths, hats, pills, palette behavior, focus/hover/error/
     dragging states, responsive behavior, and exact archival color tokens.
   - Define pointer, touch, keyboard, screen-reader, voice, and inline-editing
     behavior as equivalent paths to the same mutations.
   - Specify keyboard tree navigation, roving tabindex, landmarks, live-region
     verbosity, patch preview/apply/reject/undo, reduced motion, high contrast,
     minimum contrast, zoom, and focus preservation during mode changes.
   - Define the sidebar’s independent snippet language/render controls and its
     synchronization with the active AST node.
   - Resolve the prototype's `contenteditable` versus input focus risk before
     production UI work.

5. **Specifying runtime, tutor, persistence, and security boundaries**
   - Define a narrow UCBLogo bridge: initialize, load project, run, pause, stop,
     report output/state/errors, cancel, serialize, and dispose.
   - Specify how stage state, SVG state, project AST, runtime state, and
     selection state are related and snapshot.
   - Verify existing UCBLogo Web Edition and snap-agent assets before relying on
     SnapScript PEG, SVG rendering, tail calls, yielding, or persistence.
   - Check relevant Snap! behavior, examples, and XML structures as reference
     evidence while keeping Snap! outside the runtime dependency graph.
   - Verify the frozen `ucblogo-code` `wasm` branch's exact base revision and keep
     it read-only.
   - Name the new UCBLogo integration branch for later Shellback Studio runtime
     work; provisionally use `shellback-studio-wasm` and verify that it does not
     conflict with an existing branch.
   - Define Shellback proposal format as reviewed AST patch operations with
     human approval, explanation, diff, scope, validation, and rollback.
   - Version `.sbx` serialization and URL sharing, define quotas, unknown-field
     policy, validation, corruption recovery, and handling of untrusted input.
   - Keep remote/model configuration and privacy behavior explicit rather than
     embedding provider-specific assumptions into the editor model.

6. **Writing the test and approval strategy before code**
   - Add requirement-to-test traceability for the model, codecs, six views,
     interactions, accessibility, runtime, tutor proposals, serialization, and
     responsive layout.
   - Define canonical AST fixtures, invalid patch cases, projection round trips,
     self/cycle drops, focus retention, screen-reader labels, mode switching,
     and cancellation/error recovery.
   - Replace placeholder “works” criteria with observable pass/fail conditions.
   - Define which checks are local unit tests, DOM/component tests, browser tests,
     visual review, and manual assistive-technology validation.
   - Require a human design review before implementation begins.

7. **Cleaning the repository and establishing the public submodule**
   - Rename the retained design files into a clear `docs/design/` and
     `docs/decisions/` structure with stable links.
   - Keep one canonical specification, one implementation/test plan, one
     interactive prototype, one authoritative 3 x 2 visual mockup, and only
     source artifacts with documented provenance.
   - Replace scaffold-only README, demo, Storybook, and tests with a truthful
     product-boundary description and a draft-safe status.
   - Verify all Git links, paths, licenses, and public-repository content.
   - Commit and push the clean baseline in `n1ywb-1/shellback-studio`.
   - Convert the host's staged regular files into one `shellback-studio`
     submodule gitlink and add the public URL to `.gitmodules`.
   - Verify the user-removed `shellback-studio2` directory is absent before
     the final host cleanup; do not recreate it.
   - Recheck both worktrees and the host submodule status.

8. **Adding the Blockly reference and the Shellback license boundary**
   - Add `blockly` as a top-level submodule under `ucblogo-copilot` using the
     provided upstream URL and pin the reviewed revision.
   - Document that Blockly is reference-only and excluded from Shellback's
     package, build, runtime, and dependency graph.
   - Replace `shellback-studio/LICENSE` with the full AGPL-3.0 license and update
     package/repository metadata to `AGPL-3.0-only`.
   - Add third-party notices and contribution rules requiring any future
     Blockly-derived Apache-2.0 code to retain the upstream commit, original
     file path, copyright statement, Apache-2.0 license, and a clear modification
     marker.
   - Keep copied third-party code in a clearly separated directory from
     Shellback-owned code; never remove its notices or label it as authored by
     the Shellback project.
   - Verify that no package manifest, import, build file, or test makes Blockly a
     dependency during the design-cleanup milestone.

9. **Preparing the UCBLogo Shellback integration branch**
   - After the design baseline is approved, verify
     `~/ucblogo-copilot/ucblogo-code` resolves to the intended host submodule.
   - Verify the `wasm` branch is clean and matches the recorded frozen revision.
   - Create `shellback-studio-wasm` from that exact revision without rebasing,
     rewriting, or modifying `wasm`.
   - Record the base revision and branch in the implementation handoff.
   - Do not change UCBLogo source on the branch during this design-cleanup stage;
     this step only establishes the correct ownership boundary for later work.

10. **Reviewing and approving the design baseline**
    - Run Markdown/link/whitespace checks and a focused repository diff review.
    - Review the cleaned 3 x 2 mockup, component/app contract, model/codecs,
      interaction/accessibility contract, runtime adapter, and tutor boundary.
    - Verify every material claim is either source-backed, test-backed, explicitly
      deferred, or marked as an open decision.
    - Present a concise design baseline and unresolved risks for user approval.
    - Only after approval should product implementation begin in a later plan.

## Expected deliverables

- A clean public Shellback Studio repository with a truthful draft README and
  reviewed design documentation.
- A canonical, versioned SnapScript `ProjectDoc` and patch protocol.
- A normalized six-view language/render matrix.
- A focused accessibility and interaction contract.
- Verified UCBLogo and snap-agent reuse boundaries.
- A public GitHub submodule correctly linked from `ucblogo-copilot`.
- A pinned, reference-only Blockly submodule with no runtime or package
  dependency.
- Shellback-owned content licensed AGPL-3.0-only, with a clear Apache-2.0
  provenance rule for any future Blockly-derived material.
- A verified UCBLogo Web Edition branch plan rooted at the frozen `wasm` revision,
  with later runtime work isolated on `shellback-studio-wasm`.
- No product implementation beyond the minimum evidence needed to validate the
  specification.

## Risks and open review points

- The current `ProjectDoc` referenced by the plans does not yet exist as a
  specification file.
- Canonical SnapScript AST ownership can conflict with arbitrary Logo
  round-tripping; unsupported constructs and source-preservation rules must be
  explicit.
- “Blocks are the text” may be ideal for visual and DOM accessibility, but
  `contenteditable`, dragging, and screen-reader keyboard interception require a
  focused prototype before being locked as an interaction.
- The attached visual materials are not equivalent: duplicate JPEGs exist, but
  the SVG mockups differ and require review before deletion.
- The current UCBLogo runtime, SVG stage, PEG-generated SnapScript interpreter,
  and bridge ABI must be checked against actual source rather than inferred
  from the design artifacts.
- Public-repository curation requires a scrub of paths, identifiers, generated
  metadata, and any confidential or environment-specific content.
- The host is currently dirty and already contains staged nested-repository
  files; conversion to a gitlink must be surgical and must not absorb unrelated
  work.
- Apache-2.0 and AGPL-3.0 obligations differ. The repository can preserve
  Apache-2.0 notices for copied Blockly code, but it must not silently
  relicense, strip attribution from, or obscure the provenance of that code.
- Depending on UCBLogo increases distribution and source-availability
  obligations. The implementation gate must include runtime version pinning,
  license notices, source correspondence, and a documented build path.
- Snap! reference research is not permission to copy code. Any later incorporation
  requires a separate provenance and license review.

<!-- Co-authored by GitHub Copilot. Scope: Shellback Studio cleanup and design-baseline plan. Model and reasoning-effort setting unavailable. Elapsed wall-clock time: 9m 38s (partial measured planning interval). Energy (kWh) and CO2: unavailable; no measured data or defensible estimation inputs available. -->
