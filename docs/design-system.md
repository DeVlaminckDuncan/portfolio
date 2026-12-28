# Design system

The site uses large, wide headings and flat blocks of colour: orange, black, white
and light grey. The tokens and shared classes live in `src/styles/global.css`.

## Colour

| Token | Value | Use |
| :--- | :--- | :--- |
| `--color-orange` | `#ff6a3c` | Main colour of the site |
| `--color-black` | `#0d0d0d` | Text, buttons and dark blocks |
| `--color-white` | `#ffffff` | Default background |
| `--color-grey` | `#f1f1f1` | Light blocks |
| `--color-muted` | `#4d4d4d` | Small supporting text on white |
| `--color-focus` | `#007bff` | Keyboard focus, black on orange and white on dark blocks |

Company colours belong only in the timeline, on the Work page and in that company's
own section or page.

| Company | Tokens |
| :--- | :--- |
| Team Solutions, Optimus | `--color-optimus` |
| M&V Events | `--color-mv-yellow`, `--color-mv-charcoal` |
| Codifly | `--color-codifly`, and `--color-codifly-dark` behind white text |
| That's Why | `--color-thats-why` |

Set `data-tone` on a block to give it a background with matching text and focus
colours. `BaseLayout` takes the same `tone` for the header, so it joins the first
block of the page. The site has one theme and no dark mode switch.

## Typography

The font is Archivo, with a system font in the demos so they look like software.
Headings use `.h1`, `.h2` or `.h3`, which set the wide, heavy style. The class sets the
look and the element sets the level, so an `h2` can use `.h3`.

`.lead` is for the opening paragraph and `.text` limits the line length of body copy.

## Layout

`.wrap` sets the page width and side padding. `.section` sets the vertical space.
`.split` puts a heading beside its text and stacks them on a phone. From 60rem, `.split`
and `DetailList` use the same two equal columns, so the text starts at one line down the page.

## Components

| Component | Use |
| :--- | :--- |
| `Button` | `dark`, `light`, and `mv-events` for the yellow M&V Events buttons |
| `Timeline` | Career timeline. It adds a new year by itself when the site is rebuilt |
| `OptimusHome` | Optimus screenshot with the theme switch and larger view |
| `OptimusGo` | The three phone apps, beside their text on a phone |
| `Phone` | Screenshot in a phone frame. Set `--phone-frame` and `--phone-radius` for a small one |
| `DetailList`, `ProjectFacts`, `NextProject` | Repeating parts of the project pages |
| `EmailToErp` | The order confirmation example |
| `LinkRows` | Large links under each other, on the Contact and 404 pages |

## Logos

Use the Optimus ring where space is tight, such as the timeline, and the full
"Optimus business automation software" logo where it is readable. The full logo has
no drop shadow, so it works on black and on white without a box behind it.

## Planning demos

The demos are in `src/demos/planning/`. `model.ts` has the data and rules,
`render.ts` the HTML, `board.ts` dragging, tapping and keys, and `client.ts` connects
them. The words come from `planning` in `src/i18n/`. All projects, people and hours are
made up. Keep it that way.

Yellow is an open job, green is done and dark green is cancelled, as in Optimus. The
dark green is `#008000`, slightly darker than in Optimus, so white text is readable.
Done and cancelled jobs can't be moved.

A fade on the right shows that a table continues, and a shadow beside the names shows that
something is hidden behind them. Both are CSS scroll timelines. Browsers without them show
neither.

## Sharing image

The images in `public/og/` are 1200 by 630 pixels, with the home page heading and portrait.
There is one for each language. Replace them when the heading changes.
