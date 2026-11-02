# Mandatory Frontend Quality Rules

Whenever working on frontend code, React components,
CSS, HTML, Vite, layouts, responsive design or UI/UX:

## 1. Skills

Before making UI changes:

- Invoke frontend-design for new or substantial UI work.
- Invoke impeccable for design workflows and refinement.
- Invoke hallmark for anti-AI-pattern reviews.
- Invoke web-design-guidelines for UI quality audits.
- Invoke react-best-practices when modifying React code.

Read and follow the relevant SKILL.md instructions.
Do not claim a skill was used unless it was actually loaded.

If a skill is unavailable, report it instead of pretending
it was invoked.

## 2. Design process

Before implementation:

- Understand the product, audience and business.
- Identify a distinctive visual direction.
- Define typography, colour, spacing and layout tokens.
- Plan the page hierarchy and major components.
- Avoid generic AI-generated website templates.

## 3. Implementation

- Follow the approved design direction.
- Use reusable components appropriately.
- Use real, relevant content and assets.
- Preserve existing functionality and API contracts.
- Maintain accessibility and responsive behaviour.

## 4. Visual quality control

After implementation:

- Run the application.
- Inspect it in the browser.
- Capture desktop, tablet and mobile screenshots.
- Compare against the approved design.
- Check spacing, typography, alignment and overflow.
- Run design and accessibility audits.
- Fix identified issues and inspect again.

## 5. Performance

- Avoid unnecessary dependencies.
- Optimize images and fonts.
- Prevent unnecessary React re-renders.
- Check bundle size and network requests.
- Measure Core Web Vitals where possible.

## 6. Completion

Do not declare the task complete because the code compiles.

Verify functionality, responsiveness, visual consistency,
accessibility and build success before completion.
Report any outstanding defects.

## Mandatory File Editing Workflow

For all project implementation tasks, prefer direct workspace file editing.

### Preferred approach

- Read and understand the relevant source files first.
- Modify the actual project files directly using the IDE's native file-editing capabilities.
- Use individual file edits or focused patch operations.
- Keep changes visible, reviewable, and easy to understand.
- Show the diff for modified files.

### Avoid script-based file modifications

- Do not create temporary JavaScript, Python, PowerShell, or shell scripts merely to modify project source files.
- Do not create helper scripts in the Gemini or Antigravity application-data directory to edit project files.
- Do not use Node.js, Python, or PowerShell one-liners to rewrite project files.
- Do not use generated scripts for bulk search-and-replace operations when direct file edits are appropriate.

### Terminal usage

Use the terminal for:

- Running the development server.
- Installing dependencies.
- Running tests.
- Running lint and build commands.
- Inspecting Git status and diffs.

### Safety

- Work directly inside the currently opened project workspace.
- Never modify Gemini or Antigravity application data as a substitute for editing project files.
- Do not create unnecessary temporary files.
- If a script is genuinely necessary for a complex migration or repetitive transformation, explain why and ask for approval first.
- Preserve existing project architecture and unrelated changes.
