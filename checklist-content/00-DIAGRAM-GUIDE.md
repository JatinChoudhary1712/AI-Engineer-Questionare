# Guide for Sonnet: turn checklist content into panel answers with diagrams

You are given content files in this folder (`02-llms.md` and so on). The answers are final. Your job is to draw one diagram per topic and put the answer and diagram into the site.

## 1. What you may and may not change

- Copy Definition, Analogy, How it works, Example, Common mistake and One-liner **word for word**. Do not shorten, translate or "improve" them.
- Do not add facts or numbers. Every label in a diagram must come from the topic's diagram brief or its text.
- If something looks wrong, leave it out of the site and report it. Do not silently fix it.
- If a topic already has a code block in `checklist-answers.js`, keep that code block and place it after Example.

## 2. Where it goes

- File: `checklist-answers.js`, object `window.RECALL_CHECKLIST_ANSWERS`.
- Key: `<section id>::<topic name>`. The section id is at the top of each content file. The topic name is the `##` heading, character for character as in `checklist-data.js`.
- Replace the old value for that key. Leave every other key unchanged.
- After editing, increase the number in `checklist-answers.js?v=` in `index.html`.

## 3. Order inside the panel

1. Definition
2. Analogy
3. **Diagram** (replaces the old `cl-flow` list)
4. How it works (numbered list)
5. Example
6. Code block, only if one already exists
7. Common mistake
8. One-liner, using the existing `cl-oneliner` class

Use the bold labels exactly as written. Turn `backticks` into `<code>`. Escape `<`, `>` and `&` in text.

## 4. Choose the diagram from its type

Each brief names one type. Use that layout and do not turn everything into a vertical list of boxes.

| Type | Use it for | Layout |
|---|---|---|
| Flow | Steps in order | Boxes left to right, maximum 4; otherwise top to bottom |
| Loop | Steps that repeat | Flow plus one return arrow, labelled with why it repeats |
| Compare | Two or three options | Equal columns, matching rows lined up across columns |
| Stack | Layers, or parts of one whole | One column of touching bars, heights roughly to scale |
| Bars | Numbers | Horizontal bars from a shared left edge, value written at the end |
| Branch | A decision | One question at the top, labelled arrows to each outcome |
| Map | Links between items | Items in a row or grid, lines between them, thicker means stronger |

## 5. Visual style: simple, sleek, minimal

- Inline SVG, `viewBox` 520 wide, height to fit. Full width, maximum 520px, centred.
- Use the site's theme variables so light, dark and eye themes all work: card background, border, foreground and muted foreground. Check their names in `recall-app.css` first. Do not hard-code white or black.
- Boxes: 1px border, 8px corner radius, no shadow, no gradient, no icons, no emoji.
- Text: Inter. Titles 12–13px at weight 600. Notes 11–12px in the muted colour. Nothing smaller than 11px.
- Arrows: 1px muted line with a small open head. Arrows never cross text or another box.
- **One highlight only.** The brief names it. Fill that element with the foreground colour and use the background colour for its text. Everything else stays plain.
- Status colours (green, amber, red) only as a small dot, and only when the brief says so.
- At most 7 boxes and about 6 words per label. Leave at least 16px between elements and 12px inside boxes.
- Put the brief's caption under the diagram as normal muted text, not inside the SVG.
- Add `role="img"` and an `aria-label` that says what the diagram shows in one sentence.
- On screens narrower than 480px, let the diagram scroll sideways inside its own frame instead of shrinking the text.

## 6. Does the diagram teach anything?

Before keeping a diagram, cover the text and look only at the picture. A beginner should be able to answer the brief's **Shows** line. If they cannot, redraw it. Boxes that only repeat the heading are a failure.

## 7. Check before you finish

- Open every topic you changed in a real browser. Take a screenshot of each diagram and look at it.
- Look for cut-off text, overlapping labels, arrows that miss their box, and bars whose length does not match their number.
- Check light, dark and eye themes, plus a 375px-wide screen.
- Confirm every checklist key still has an answer and there are no page errors.
- Report what you checked and what you did not.

## 8. Limits

- Work on one content file at a time.
- Do not install packages without asking.
- Do not commit or push unless asked. Never add Claude as co-author or any AI attribution.
