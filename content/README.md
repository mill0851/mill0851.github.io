# Website content

Everything the website says lives in this folder. To update the site, edit the text here.
The design lives elsewhere, so changing words won't break the layout.

## Folders

| Folder | Controls |
|---|---|
| `site/` | Your name, email and social links, shown on every page |
| `home/` | Home page |
| `research/` | Research page |
| `projects/` | One folder per project: its tile and its own page |
| `about/` | About page |
| `resume/` | Résumé page and the PDF download |
| `social/` | Social page, and posts once you start writing them |

## How each file works

Most files have two parts:

1. **Facts**, at the top between the two `---` lines. Type inside the quotes: `role: "Lead designer"`
2. **Writing**, below the second `---`. Type normally under each `##` heading.

## Rules

- **Blank means hidden.** Leave anything empty and it won't appear on the site.
- **Don't rename** the labels before the colons, or the `##` headings. The site looks for them by name.
- **Keep the quotes** around text in the top part. To use a quote mark inside, write `\"`.
- **Keep the indentation** in lists. To add an item, copy a whole existing block and change it.
- Notes after `#` in the top part, and inside `<!-- -->` below, are for you. They won't show on the site.

## Images

- Put images in the `images` folder beside the file, then type the file name, such as `file: "setup.jpg"`.
- Use JPG for photos and PNG for plots and renders. About 2000 pixels wide is plenty.
- Use lowercase names with dashes: `motor-bracket.png`, not `IMG 4432.PNG`.
- `alt` is a short description for people using screen readers: "Gold cryostat on an optical table".

## Adding a project

1. Copy `projects/_template` and rename the copy, such as `fiber-coupler`. That name becomes the web address.
2. Fill in its `project.md`, and set `show_tile: true`.
3. Change `publish: false` to `publish: true` when its page is ready.

Folders starting with `_` are ignored by the site.
