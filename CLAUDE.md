# Ranomafana Tourism Directory

A community tourism directory for Ranomafana, Madagascar. Static site, no build
step, no framework. Kyle runs it; he is not a coder, so explain changes in plain
language and avoid introducing tooling he would have to maintain.

## Run it

```bash
npm run dev                  # http.server on 8137 → http://localhost:8137
npm run check                # validate the data (no deps, always safe)
npm run check:write          # validate, then regenerate the JSON mirror
npm run check:gaps           # same, listing every unverified / photo-less item
npm run photos:placeholders  # regenerate placeholder cards, all 4 languages (needs Pillow)
npm run photos:find          # show free-licensed Commons photos, download none
npm run photos:fetch         # download them + write images/PHOTO-CREDITS.md
```

`.claude/launch.json` already defines the `ranomafana-web` config on port 8137.

**Run `npm run check` after every data edit.** It is the whole test suite.

## Publishing

Live at <https://kyle-project.github.io/ranomafana-tourism-website/>, from the repo
<https://github.com/Kyle-Project/ranomafana-tourism-website> (first published 11 Oct
2026). The folder is a git repository (branch `main`). Pushing `main`
to GitHub publishes the site through GitHub Pages — `.github/workflows/publish.yml`
runs `npm run check` first and publishes nothing if it fails, so the live site keeps
its last good version. Only `index.html`, `404.html`, `sitemap.xml`, `sw.js`,
`data/`, `images/`, `documents/` and `videos/` go online. The repo is
public (free GitHub Pages requires it), so notes, scripts and `photo-originals/` are
readable on GitHub even though they are not part of the website.

**Photo credits** (8 Dec 2026, Kyle: "review google for photos for hotel thermale and
the basins there and add the photos to the site"). Photos from Google Images are
someone else's and can't be used; only free-licensed ones were taken, from Wikimedia
Commons: Station Thermale's two pools (`station-thermale-basins.jpg`, 2023) and Hotel
Thermal's stone room blocks (`hotel-thermal-room-blocks.jpg`, 2024). These show the
places themselves, not stand-ins. Later the same day (Kyle: "make sure none of the
photos appear cropped. also ensure that the hotels have good quality pictures") a third,
Hotel Thermal's drive (`hotel-thermal-drive.jpg`, 2024), became its card photo, and
photos under ~600 px were taken out of hotel galleries that had better ones (Setam
Lodge's aerial, entrance path and dining hall; Forêt Australe's old room, landscaping
and reception; Hotel Thermal's exterior and landscaping; files kept, unused). The
Setam Lodge Dining Hall card is now its bar photo. **Thumbnails fill their frames**
(9 Dec 2026, Kyle: "the opening thumbnail for all items should fill the thumbnail so
fit to frame"): the 8 Dec "Whole photos" rule (`object-fit: contain` everywhere) is
gone; every card and tile photo is `object-fit: cover`, framed by `imgPosition`. The
whole photo shows once opened: a listing's large photo (`.gallery-feature`), the
slideshow (`.show-open`), the pop-up (`.lightbox-img`) and the full-screen view
(`.pv-stage`) stay `contain`. Give a new thumbnail frame `object-fit: cover`.
**Listing photos are whole and full quality** (31 Dec 2026, Kyle: "other than the
thumbnail, no photos are cut off or compressed for the listings"): the large photo in a
listing's pop-up was cropped to a wide frame until then; it now shows whole, and `offer()`
skips it so the live site loads the file from `images/`, not the 800 px copy. The park
page's photo tiles and wildlife photos open the park pop-up on the photo tapped. A gallery entry carries `credit` and `creditUrl`;
`photoCredit()` prints them under the listing's photos, in the Photo gallery caption
and in its pop-up (a licence condition). Record each in `images/PHOTO-CREDITS.md`.

**Extras added at publish time (23 Oct 2026).** After copying those files, the
workflow runs two scripts on the copy it is about to publish — never on this folder,
so Kyle never runs them and nothing here changes:
- `scripts/publish-photos.py` makes a 320 px and an 800 px copy of every JPEG/WebP
  wider than 900 px, in `images/w320/` and `images/w800/`.
- `scripts/publish-extras.mjs` writes a copy of the page for each section
  (`…/stay/index.html` and so on, with `<base href="../">`, its own title,
  description, canonical address and `window.START_PAGE`), adds schema.org
  structured data from the data file, puts `window.PHOTO_FILES` (every file in
  `images/`) and `window.SMALL_FILES` (the 800 px copies) after the
  `PUBLISH-EXTRAS` marker in the `<head>`, gives the page's own `<img>` tags a
  `srcset`, and rewrites `sitemap.xml` with every page.
Both steps are `continue-on-error`: if one fails, the plain site is published as
before. The page works without them — run locally there is no START_PAGE and no photo
lists, so every photo slot is tried and photos load full size. Never reference
`images/w320/` or `images/w800/` from the data or markup; they only exist on the
live site.
**Slow site, 7 Dec 2026** (Kyle: "images aren't showing and it is going very slow").
Every photo's `sizes` said 1200 px, so browsers always took the full-size original,
even for the gallery's 92 px thumbnails (one gallery visit: 146 photos, 45 MB). Now
lazy photos say `sizes="auto, …"` (the browser measures the space), thumbnails say
120px, and the 320 px copies exist for them (same visit: about 3 MB). Also, Chrome
loads a map or a video poster in a hidden page at once, so every visit loaded Google
Maps twice (Post office, Hospital) and four film covers: pages' maps are drawn with
`mapHTML(…, true)` and their films carry `data-poster`, both filled by `wakePage()`
when the page opens. Keep new maps and films on pages that way. To try the
extras locally: copy the five items and the two folders into `_site/` (git ignores
it), run both scripts on it, open `http://localhost:8137/_site/`, then delete it.

**Offline reading.** `sw.js` (registered at the end of the page script) keeps the
page, data, translations and the two maps for reading with no signal. It fetches the
network first, so a publish is never held back, and keeps no photos. If you change
`sw.js`, raise the number in its `CACHE` name (now `-v2`). It fetches with
`cache: 'no-cache'` (24 Oct 2026), so the browser's own short-term cache can't hand
back an old page after a change.

**A push is a publish.** Commit and push only when Kyle asks, and run `npm run check`
before you do. GitHub's servers are Linux: image names are case-sensitive there, which
they are not on Kyle's Windows machine.

## Architecture

Three files matter:

```
index.html                  the entire site — markup, CSS, JS, i18n dictionary
data/ranomafana-data.js     the database: six global arrays
images/                     flat folder, kebab-case names
```

Plus `data/ranomafana-translations.js`, the listing text in French, German and
Malagasy (see i18n below).

`index.html` loads `data/ranomafana-data.js` first, so the arrays are globals by
the time the page script runs. There is no bundler and no module system — keep it
that way unless Kyle asks otherwise.

### Design

The look comes from the **"Ranomafana Website Redesign"** canvas
(<https://claude.ai/artifact/MSaEKCrvxqyspHBypzwoc3>), applied in October 2026.
"Deep Forest": near-black greens, one gold (`--gold`) for every action, one ember
(`--ember`) for small labels. Colours are CSS
custom properties at the top of the `<style>` block — use them rather than new hex
values (every colour in the rules is a token now, shades and print colours included).

**Less AI-looking, 1 Dec 2026** (Kyle: "make it seem less ai. but keep the color
scale"). Colours unchanged. Type is now Source Serif 4 (regular 400 for big titles,
semibold 600 for the rest; no light weights) over Source Sans 3, in `index.html` and
`404.html`, replacing Fraunces over Figtree. Corners are 6px (4px on small parts);
pills and circles kept. Headings are plain and say what the section holds, with no
slogan full stops ("Where to stay", not "Sleep at the forest's edge."; Kyle's own
lines, such as "Welcome to Ranomafana!" and the hero, kept). The home layers lost
their "01 ·" numbers and timeline rail, the "In 1986…" band's figures are reading
size, the hero's "Descend" button and the side "Trip planner" tab are gone (the
hero's "Plan your visit" button now shows on every screen, and since 10 Dec 2026
opens Activities, `#do`, not Itineraries; Kyle: "have the plan your trip go directly to
activities"), and the footer line is
roman. Don't bring back light display serifs, big rounded cards, numbered section
labels or slogan headings. A one-page experiment in another style is in `redesign/`
(never published; not part of the site).
The copy pass the same day kept every fact and Kyle's own lines, and changed only what
read as stock: the Getting here route titles now say the route ("Taxi-brousse, about
2½ hours", not "The short hop"), "The sweet spots" is "The best months", the labels
"Find your way in" and "Follow your Ariary" are "Itineraries" and "Fees and spending",
and the moral that closed `ecoText2` ("Hire local and buy local…", already said in the
welcome) is gone, in all four languages. Listing descriptions were read and left as
they are: they are specific and plain. Write new copy the same way: say what is there
and what it costs, with no cute titles, payoff lines or closing morals.

**Hallmark polish, 24 Nov 2026** (Kyle: "ensure it looks designed and not
generated"). Fixed in place, layout and words kept: headings are roman throughout (an
`<em>` in a heading no longer turns italic gold; the gold key phrase stays only in the
home hero, "nowhere else."); labels, badges, table heads and footer headings are
sentence case and untracked, with no leaf stroke before them; links carry no glued
"→" (text links have a faint gold underline instead; the door cards and "Next" cards
keep their separate arrow); the hero badge uses hairlines, not dots; image grids use
`minmax(0, 1fr)`; pressed and disabled states added. Don't bring back tracked
capitals, italic gold heading words or "… →" link labels. The stamp at the top of the
`<style>` block records what was kept on purpose (section labels, the footer credit's
dots). The canvas boards hold copies of the listings
made on 5 Oct 2026; they are **not** a data source. The data file is. **One
exception: stories** — see below.

### Stories and the design canvas

Kyle wants stories added or changed in the canvas to show up on the site. There is
no automatic link (the canvas is a private claude.ai artifact, the site is static
files), so the sync is a step you run when he asks ("sync the stories from the
design"):

1. Read the canvas with the Artifact tool (`action: "read"`, the URL above): the home
   board `project/Main.dc.html`, its `<!-- STORIES -->` / "Field notes" section, and any
   board whose title mentions stories (list `project/canvas.json` first).
2. Match each story card to `blogData` by **title**. New title → new entry (kebab
   `slug`, `category`, `status: "draft"`, `sample: true`, a short sample
   `body` written only from facts already on the site, and an `img` from `images/` —
   never a canvas `/_blob/…` URL; if the card's photo isn't in `images/`, ask Kyle for
   the file). Changed category or excerpt → update the entry. Ignore the canvas's
   read times: the site works out read time from the body (there is no `readMins`
   field any more). Keep each excerpt to what its body actually says. A card whose
   title changed: confirm with Kyle which entry it replaces before renaming (the
   title is what links them). Story text written in the canvas → the entry's `body`.
3. The order of the home "Field notes" cards → `HOME_STORIES` in `index.html`. Only
   stories with `status: "published"` are listed (Stories page and home); a draft
   stays off the site but opens from its own link (`#blog/<slug>`) for a preview. With
   one published story the card is drawn wide; with none, Field notes is hidden.
   Publishing a story is Kyle's call: don't set `published` without him.
4. `npm run check:write`, then open a story on the site to confirm.

Last synced 11 Oct 2026: the canvas's three Field notes cards (Golden Bamboo Lemur,
Night Walk Etiquette, How a VOI Works) matched `blogData` and `HOME_STORIES`
exactly; the canvas holds no story text. Don't confuse this with the `/design-sync`
skill, which uploads a coded component library to a claude.ai design-system project
— it doesn't apply to this site.

### The six collections

| Global | Rendered by | Into |
|---|---|---|
| `stayData` | `renderStays()` | `#stayGrid` |
| `eatData` | `renderEat()` | `#eatGrid` |
| `doData` | `renderDo()` | `#doGrid` |
| `itineraryData` | `renderItineraries()` | `#itineraryGrid` |
| `eventData` | `renderEvents()` | `#eventList` |
| `blogData` | `renderBlog()` | `#blogGrid` |

`renderItineraries()` draws the plan picker into `#itineraryGrid` and the chosen
plan into `#itineraryDetail`. Alongside the six, `renderHome()`, `renderPark()`,
`renderWhen()` and `renderGuides()` read the same arrays. `setLanguage()` calls
`renderAll()`, which runs every one of them — that is what happens on
`DOMContentLoaded`, and again whenever the language changes.

### Pages

Twenty-six `<section id="page-x" class="page-view">` elements, one shown at a time by
`switchPage(id)`: `home`, `why`, `stay`, `eat`, `do`, `park`, `birdwatching`, `itineraries`, `getting-here`,
`when`, `know`, `events`, `blog`, `gallery`, `services`,
`development-plan`, `investors`, `contact`, `ranomafana`, `commune`, `gendarmerie`,
`hospital`, `post-office`, and four section overviews: `explore`, `plan`,
`services`, `documents`.
**Header tabs and sections** (23 Oct 2026). Kyle: "for the upper tab list About,
Hotels, Restaurants, Activities, Events calendar. The other activities and subheadings
should logically flow underneath these tabs or should be found at the bottom of the
site." The header has exactly those five tabs, as plain links (Kyle had drop-down
menus taken out the same day: "make it simple and clickable"). Each opens its page,
whose tab bar holds the pages under it:
- **About** (`#ranomafana`): About Ranomafana, Why visit, Photo gallery, Contact.
  Stories moved to Explore on 24 Oct 2026 (Kyle: "Move the stories to the explore"). There is no About overview page (Kyle, 24 Oct 2026: "start with an about
  ranomafana first and remove the overview page"): the section opens on
  `ranomafana`, which holds the "At a glance" figures and the six fact cards. Old
  `#about` links land there (`PAGE_ALIAS`, and `ALIAS` in `404.html`).
- **Hotels** (`#stay`) and **Restaurants** (`#eat`): no menu.
- **Activities** (`#do`): Things to do, National park, Birdwatching, Itineraries.
- **Birdwatching** (`#birdwatching`, added 26 Oct 2026, Kyle: "add a learn more about
  birdwatching in Ranomafana page"): the long version of the Birdwatching listing,
  built from the park and Birdwatching listings plus the six birds that make the park
  a Key Biodiversity Area (keybiodiversityareas.org, site 6600, checked 26 Oct 2026;
  their names stay in English with the scientific name, in every language). The fees
  are tokens, so January 2027's new guide fee reaches it through `specialistFee`. The
  Birdwatching pop-up ("Learn more about birdwatching") and the park's Ornithology
  card link to it; it has a Sources line (`birdSources`).
- **Guide association photo** (8 Dec 2026, Kyle: "add this photo for the guide
  association"): `images/guide-association-group.jpg`, members on the road with
  gloves and full sacks, sits under the Spotters card in the park's guide section
  (`.guide-assoc`), captioned "Ranomafana’s guide association". Its alt text doesn't
  call it a clean-up: Kyle didn't say so.
- **Hiring a guide is part of the National Park page** (Kyle, 24 Oct 2026: "should be
  integrated into the information about the national park"). It was its own page
  (`guides`); its sections (how it works, costs `#guideCosts`, specialists, outside the
  park `#guidesOutside`, its Sources line) now follow the park's main column, under
  `#park-guide`. `renderGuides()` still fills them. Links to `#guides` are kept on
  purpose: `PAGE_ALIAS` sends them to `park` and `SCROLL_TO` scrolls to `park-guide`
  (`404.html` has the same alias), so old shared links work too.
- **Events calendar** (`#events`): What's on, When to visit.
Everything else is at the foot of the site: the footer's five columns are Explore
(Hotels, Restaurants, Activities, Ranomafana National Park, Events calendar, Stories —
the same six as Explore's tab bar and overview cards; Kyle, 26 Oct 2026, asked for the
park there), Plan (the four
planning pages and Hiring a guide), About, Municipal services (commune, gendarmerie, hospital, post office) and
Documents (development-plan, investors). The phone menu
holds only Home and the five header tabs (Kyle, 26 Oct 2026: "only show main
headers") — no sub-pages; don't add them back. The phone bottom bar is Home, About,
Stay, Eat, Do, Events.

All of it comes from `SECTIONS` in the script. The three header tabs with menus, and
Plan, Municipal services and Documents, put one tab bar under the hero of every page
they hold (`buildSectionTabs()` at start-up); a section whose own page is its overview
names it in `overview` (Activities → `do`, Events → `events`). A page carries only one
bar, so Plan's bar holds Getting here and Know before you go, and its overview shows
Itineraries, When to visit and Hiring a guide (the park's guide section) as extra cards
(`more`). Explore's bar sits only on its overview and on Stories (`barOn`); its other
pages carry their header tab's bar. Overviews of cards (`renderHubs()`, photo
and text read from each page's own hero photo and intro) exist for `explore`, `plan`,
`services` and `documents`. **Never write a `plan-tabs` bar by hand**: add the
page to `SECTIONS`, and keep `NAV_GROUP` (which header tab lights up) in step.

Kyle, 23 Oct 2026, on the sections: each needs a dedicated page with a tab bar;
Municipal services must not share a place with Stories; Public documents and each
service get their own tab. **About** is about Ranomafana itself: `ranomafana` ("About
Ranomafana") opens with "At a glance" figures (Kyle, 26 Oct 2026: "put at a glance
first, then the images, then the text"), then "The village and the valley", five of Kyle's photos (26 Oct 2026: the village under a
rainbow, zebu on the main road, the RN25 welcome sign, a river over boulders, zebu on a
riverbank; and later that day the Namorona in mist, a sixth; three drone stills of
16 Nov 2026; and on 18 Nov 2026 the main street, used as received; the spice stall and
road roller sent with it were taken off on 8 Dec 2026 at Kyle's request, don't add them
back. Later on 8 Dec 2026 Kyle had the second and third tiles changed to the Station Thermale
pool and the guide association group, the river over boulders swapped for the Trail Ranomafana start line,
two of the drone stills (street by the river, RN25 above the
rapids) taken off, and a Tanala family added (`tanala-family.jpg`, Wikimedia Commons, Grnhp,
CC BY-SA 3.0; its credit prints under the tiles via `townPhotoCredit`; where it was taken isn't
known) — eleven in all, plus two of the Commune's, and on 10 Dec 2026 a Famiova weaver at her loom (`famiova-weaver-at-loom.jpg`) to fill the last row of three; its notice board photo was taken off both pages on 8 Dec 2026 at
Kyle's request, don't add it back), three across (two on phones). They are `TOWN_PHOTOS` in the script (`renderTownPhotos()`; a tap opens
them in the pop-up) and also appear in the Photo gallery under "Village & culture",
linked back to About Ranomafana. Then comes the text: "The valley of hot water" in six
cards — every fact taken from elsewhere on the site, with a Sources line. Service entries are `municipalData` rows with `section`
"commune", "gendarmerie" or "hospital". The Commune has one (18 Nov 2026, from Kyle): the
town hall, Monday–Friday 09:00–11:30 and 14:00–16:30, the mayor Jose Rabemiafara
(+261 32 91 327 11) and the deputy mayor (+261 34 90 404 60), as `contact.phones`
(each with a label, one per line); under it, "The town hall", five of Kyle's photos
(`COMMUNE_PHOTOS`; since 31 Dec 2026 the first two, the sign and the suggestion box, side by side above the card and the other three below it, as Kyle asked, and never cropped (Kyle, the same day): each tile takes its photo's own shape from `w` and `h`, `.town-photos--whole`; also in the Photo gallery under Village & culture; originals in
`photo-originals/2026-11-18 Commune/`). The Gendarmerie has only its 119 emergency number (below). Never fill the Gendarmerie or hospital with unconfirmed numbers.
**Hospital** (`#hospital`, 2 Dec 2026, Kyle: "add these photos and information about
the hospital"): Ranomafana's public health centre is a CSB II (Centre de Santé de Base
Niveau II, Ministry of Public Health, Ifanadiana district), not a hospital; the tab keeps
Kyle's word "Hospital" and the card says what it is. One `municipalData` row (section
`hospital`): hours and "free" from its door notices (patients Mon–Fri 08:00–16:00, young
people Wed 14:00–16:00, vaccinations Thu 08:00–12:00; "Maimaimpoana ny asa atao ato"),
rooms from its site plan. Its `mapPin` is Kyle's Google Maps link (2 Dec 2026); no
phone yet. Seven photos (`HEALTH_PHOTOS`,
`renderHealthPhotos()`, also in the Photo gallery under Village & culture), the main
building as the banner; originals in `photo-originals/2026-12-02 Health centre/`.
Left out on purpose: the doctor's portrait notice, the polio campaign's handwritten
numbers and the 147 poster. Questions in section 7 of `PHOTO-AND-DATA-GAPS.md`.
**Gendarmerie** (2 Dec 2026, Kyle): one `municipalData` row (section `gendarmerie`) giving
the emergency number **119** (Kyle's word), also at the end of Know before you go's Safety
text and in the page intro, in all four languages. The post's address, hours and own phone
are not known. Since 31 Dec 2026 (Kyle) the card is one line: badge, text, then "Is this an emergency?" with a gold "Call now: 119" button (`emergency: true` and `badge` on the row; `.sos-card`; the button drops below on phones). The badge is the one Kyle sent as "the Gendarmerie logo"
(`images/madagascar-64-years-badge.png`, corners made transparent): it is in fact Madagascar's
64th independence anniversary emblem (1960–2024), used at his request, and its alt text says
what it shows. Swap it if the Gendarmerie's own logo arrives.
**Post office** (`#post-office`, 30 Nov 2026, Kyle: "a new post office tab at the
bottom of the page… include western union as a way for tourists to get money. very
important! It is a critical support service"): the fourth Municipal services page, in
its tab bar, its overview and the footer's Municipal services column ("Post office &
Western Union"). Paositra Malagasy's Ranomafana Centre branch: a Western Union and Ria
agent. The page leads with "Short of cash? Western Union is here." and three steps to
collect money, then the office's card (a `municipalData` row, section `post-office`,
phone +261 34 00 994 96 from a note written for Kyle), five service cards (Western
Union, Ria, Paositra Money, Paositra Rapida, postcards) and three photos
(`POST_PHOTOS`; the Western Union one sits beside the steps, so the grid leaves it out;
all four join the Photo gallery under Village & culture). Facts come from the office's
own signs and posters (originals in `photo-originals/2026-11-30 Post office/`) and
from paositramalagasy.mg, read 30 Nov 2026: Ranomafana Centre is on its list of 70
Western Union paying offices, its usual hours (Mon–Fri 09:00–18:00, Sat 08:00–12:00;
shown as Paositra Malagasy's, not confirmed for Ranomafana), the papers asked for, Ria
in 160+ countries and Rapida's "grands axes". The site and poster disagree on how many
offices pay Ria (50+ / 150+), so no number is given. The office's card has a `mapPin`
(Kyle's Google Maps link, 30 Nov 2026): `renderServices()` draws a map and an "Open
in Google Maps" link (`openInMaps`) for any `municipalData` row with one. Two links make it easy to find: under "Cash only" in the home page's
"Before you go" strip (`bygCashLink`) and a gold-edged box in Know before you go's
Money section (`moneyKnowWu`). Its own hours, and whether it sends as well as receives,
are not known; don't add them until Kyle has them (section 7 of
`PHOTO-AND-DATA-GAPS.md`).
On 2 Dec 2026 (Kyle: "integrate information about the post office… all additional
locations should be clickable… take you to the respective websites") the page was filled
out from paositramalagasy.mg: each service card's name links to its own page there, with
three new cards (Global Transfert · PosTransfer, Takalo, EMS Mailaka), and a new section,
"Other post offices nearby" (`POST_NEARBY`, `renderPostNearby()`): Ifanadiana, Kianjavato,
Fianarantsoa RP, Mananjary and Manakara Sud, each name opening the office on Paositra
Malagasy's own uMap of its offices (573038, embedded on its `nos_agence` page; Ranomafana
itself is not on it). Phones and hours come from that map; Western Union from its list of
70 paying offices; EMS parcels from the EMS page. The 09:00–18:00 hours the page used to
call "usual" are the head office's; the page now gives the region's offices' hours from the
map (Mon–Fri 08:00–12:00, 14:00–16:30; Sat 08:00–11:30), still not confirmed for
Ranomafana. Whether Ranomafana changes money (Takalo) isn't known; the card says to ask.
**Documents** (23 Oct 2026): `development-plan`
(Ranomafana Development Plan) and `investors` (Investor information) share a tab bar (the Regional Tourism Plan page was removed 12 Nov 2026 at Kyle's request),
and a fourth footer column, "Documents", beside Explore, Plan and About (with a link to
the Commune's public documents too). Each lists the `documentData` rows whose
`section` names it; with none, the "Documents to download" heading hides and Investor
information shows only its "Email the team" box. The Tourism
Development Plan 2026–2030 (PDT, English and French, converted from Kyle's Word files
on 8 Dec 2026) is on the Ranomafana Development Plan page (`section: "development-plan"`;
Kyle, 8 Dec 2026: "change the location for the development plan to the ranomafana
development plan folder then delete the public document tab"). The **Public documents
page was removed** the same day: `#public-documents` links land on `development-plan`
(`PAGE_ALIAS`, and `ALIAS` in `404.html`), and `npm run check` accepts only
`development-plan` or `investors` as a document's `section`.
The English is a machine translation: its first page carries an onlinedoctranslator.com banner. Write nothing about
the plans' contents on the site unless Kyle asks (the documents themselves are the source);
the one exception so far is Axis 5's tree planting on Why visit (9 Dec 2026).
**`contact`** (23 Oct 2026, Kyle: "merge the team and the contact tab under contact")
was the About page (`about`). Since 2 Dec 2026 it holds **PCDT-R only** (Kyle: "focus
only on the PCDT, they are the responsible"): the title is "Contact PCDT-R", the intro
says PCDT-R is responsible for the guide and for tourism development, and the "Plan with
people who live here" box and the team section (credit line and hidden team cards) were
taken off; don't add them back. It shows **PCDT-R's office**
(1 Dec 2026, Kyle: "these are the main contacts for the website and tourism development
in Ranomafana"): its logo, a line on the platform, the president (Rabemiafara José
Manarintsoa) and two vice-presidents (Andriambinintsoa Prisca Oliva, Rakotomalala Dieu
Donal) with their phones, and pcdt.ranomafana312@gmail.com, all from the office's own
card (copy in `photo-originals/2026-12-01 PCDT-R/`; the logo, cut from it, is also
the round logo Kyle sent on 8 Dec 2026, replacing the old banner logo everywhere:
`images/logo-pcdt-r-large.webp` on About Ranomafana and Contact, and
`images/logo-pcdt-r-round.webp`, with a see-through ground, in the footer's partner tile). Names keep the card's order,
surname first. The president's name matches the mayor's (Commune page), but the card
gives a different number; both stay as their sources give them. An "Email PCDT-R"
button (`data-team-mail`) sits under the three cards. Above the cards are two of Kyle's photos (8 Dec 2026, "add this photo to PCDT"): PCDT-R's stand under the Office Régional du Tourisme Vatovavy sign, and members from behind in the platform's printed shirts (`PCDT_PHOTOS`, `renderPcdtPhotos()`, two across; also in the Photo gallery under Village & culture; originals in `photo-originals/2026-12-08 PCDT-R/`). Drawer
and footer have one "Contact" link to it; `PAGE_ALIAS` (and `ALIAS` in `404.html`)
sends old `#about` / `…/about` links there. "About page" below means this page. `gallery`
and `services` were added on 23 Oct 2026 at Kyle's request (a partner's list of five
asks: contrast, new sections, partner logos, social media, birdwatching):
- **Photo gallery** (`#gallery`, header tab "Gallery"): every real photo in the
  listing galleries, gathered by `renderGallery()` — nothing to maintain; a new
  gallery photo appears by itself. Placeholders, `PLACEHOLDER_STAY/NATURE` and empty
  pre-wired slots are left out. Filters reuse the Things-to-do layers plus "Stays &
  food". Since 24 Nov 2026 (Kyle: "one image after a time that people can click
  through or a carousel") it is a **slideshow** in `#galleryShow`: one photo large,
  moving on every 3 s (6 s until 31 Dec 2026, Kyle) (the gold timer bar's CSS animation; its end calls the next
  photo), with arrows, swipe, arrow keys, a Pause/Play button and a strip of small
  pictures. It pauses under the mouse, on keyboard focus and behind a pop-up, and
  starts paused for visitors who ask for reduced motion. A slot whose file is missing
  drops out by itself. A tap on the photo opens it in the pop-up with a link to its
  listing; arrow keys step through there too.
  Each photo has a ♥ (Kyle, 23 Oct 2026): a liked photo moves to the top (latest
  like first) and joins a "Your likes" filter. Likes are kept in the visitor's own
  browser (`localStorage`, key `ranomafana-liked-photos`), so each visitor sees only
  their own; shared like counts would need an outside service.
- **Municipal services** (`#services`, header tab "Commune"): the Commune's services
  (`municipalData`) and **public documents** (`documentData`, files in `documents/`,
  which the publish workflow now copies), plus a "Follow Ranomafana" block. Both
  lists started empty; never fill them with
  guessed offices, hours or numbers.
- **Social links** (`SOCIAL_LINKS`) and **extra partner logos** (`PARTNER_LOGOS`,
  pre-wired file names) are settings at the top of the data file; see
  `data/README.md`. Both were left empty for Kyle to supply.
- The gold "Plan your visit" / "Ask the team" header button was removed when the
  header had nine tabs; it has five now (see "Header tabs and sections"), and the
  button was not brought back. `know` ("Know before you go",
added 23 Oct 2026) is the fifth Plan tab: visas, health and safety with links to
official advice (the e-visa portal, GOV.UK, CDC, France Diplomatie, Auswärtiges
Amt), money with the exchange-rate note, a packing list, the eight-point
**Ranomafana promise** (the visitor code; guides, MNP and the Commune should check
it, especially the line on fady) and a few Malagasy words. It states no visa fees or
health rules of its own: those change, so it links out. The plan tabs on all five
Plan pages, the drawer, the footer and the home "Before you go" strip link to it. The page name lives in the address as a
hash (`index.html#park`), so links are plain `<a href="#park">`, the back button
works, and pages can be shared. `PAGES`, `NAV_GROUP` (which nav item lights up) and
`PAGE_TITLE` in the script list them. **No element may have an `id` equal to a page
name** — the browser would scroll to it.

Each listing and story pop-up has its own address too: `#stay/setam-lodge`,
`#eat/<slug>`, `#do/<slug>`, `#blog/<slug>` (`ITEM_PAGES` and `markOpenItem()` in the
script). Opening one swaps the address in place (no extra back-button step), closing
it puts the page's address back, and a link to it opens that page with the pop-up.
Each of these pop-ups has a Share button (the phone's share menu, or a copied link,
with `?lang=` for the current language). Since 1 Dec 2026 (guest UX review) each
pop-up puts Phone / WhatsApp / Email buttons under its description
(`quickContact()`, only for details the listing has), and its close button stays in
reach while it scrolls. The **slug is the link**, so don't rename
the slug of a listing that is already online.

The first language a visitor sees is, in order: `?lang=fr` (or `de`, `mg`) in the
link, their own earlier choice from the menu (saved in the browser), their browser's
language, then English. Only a menu choice is saved, and it drops any `?lang=`.

**Search and sharing.** The `<head>` carries link-preview tags (the photo is
`images/og-ranomafana.jpg`, a 1200×630 crop of the hero) and a canonical address.
Those, and `sitemap.xml`, hold the full github.io address: if the site gets its own
domain, change all of them (the publish step reads the address from the canonical
link). On a per-page copy (`…/stay/`) the page changes in place: `switchPage()`
writes the full path into the address, and in-page `#` links are caught by the
click handler, because `<base href="../">` would otherwise send them to the home
copy. `404.html` is what GitHub Pages shows for a missing
address, in the visitor's language; an address ending in a page name (`…/stay`) is
sent on to that page (`#stay`).

The National Park page and the Things to do card both read the park's `doData`
entry. Getting here, When to visit and Hiring a guide are editorial pages: their
paragraphs are plain English markup with a **Sources** line at the foot of each page.
Keep that line in step with any fact you change there.

**Getting here is three steps** (9 Dec 2026, Kyle: "make it more sequential and less
daunting… link to soatrans and cottissee but don't put it in the text"): 1 Antananarivo
to Fianarantsoa (options: national taxi-brousse from the Fisandratana station at
Amoronakona, Cotisse, Soatrans, "Private transportation" (car and driver), charter plane), 2 Fianarantsoa to
Ranomafana, 3 village to the park gate. Company names are links (cotisse-transport.com,
soatransplus.mg, dadamanga.mg, mta.mg for Madagascar Trans Air); never write a web address
into the text. Each option has a photo (`WAY_PHOTOS`, `renderWayPhotos()`): four Commons
photos with credits printed under the card (in `images/PHOTO-CREDITS.md`). Cotisse's
(`transport-cotisse.jpg`, Premium minibuses outside its Antananarivo station) is a photo
Kyle sent on 9 Dec 2026; who took it isn't recorded. Soatrans's (`transport-soatrans.jpg`, a
minibus among rice terraces) is the company's own promo photo, also from Kyle. Step 1 is
ordered regular public transport (taxi-brousse), then premium public transport: Cotisse and
Soatrans share one wide card (`.way-card-wide`, two photos side by side), at Kyle's request. The charter
plane card (`.way-card-full`) fills the rest of its row: a wide photo with the text below it
(Kyle, 31 Dec 2026). Soatrans Plus's own site and that photo give +261 32 23 909 00 and
Orange Money payment; on Kyle's word (9 Dec 2026) the card uses them, replacing his notes'
+261 32 11 905 00 and pay-in-person. The fare to Fianarantsoa is the site's "dès 55 000 Ar"
(was 45,000 Ar in Kyle's notes; changed on his word, 9 Dec 2026).

`data/ranomafana-data.json` is a **generated mirror** for CMS import. Never edit it
by hand; run `npm run check:write`.

## Adding or editing a listing

Edit the object in `data/ranomafana-data.js`. Nothing in `index.html` changes. Every
count on the site ("23 places", the filter-button numbers) comes from the arrays,
through `{stays}`-style tokens in the translations.

Field reference lives in `data/README.md`.

## Rules that matter

**Credit the guide correctly.** It was made by Peace Corps Volunteer Kyle Schmidt,
with funding from PIC3 and support from PCDT-R and the Commune of Ranomafana. That
credit appears in the footer (`footerCredit`), in all four languages (the Contact page
dropped it on 2 Dec 2026: it is PCDT-R only; Home's "Plan with people who live here" box
dropped it on 10 Dec 2026, Kyle: "integrate the planning segment with the PCDT": the box
now holds PCDT-R's logo, its description (`pcdtMission`), "Contact PCDT-R to plan your
visit" (`planCtaText`) and "Email PCDT-R" / "Contact PCDT-R"). The footer is the
main place for it, kept to one short dot-separated line (Kyle, 11 Oct 2026: "make it
succinct"); the home-page welcome does not carry it. Kyle had the first welcome
paragraphs (which opened with the credit) removed on 11 Oct, then asked on 12 Oct for
a new welcome, and that day settled on short, punchy tour-operator copy under the
heading "Welcome to Ranomafana!" (no small label above it — he had the "Why
Ranomafana?" one removed), in the order he asked for: four key phrases, one per line
(`welcomeText1`, his own wording: "Wild adventures. Immersive expeditions. Thermal
relaxation. World-renowned biodiversity."), then "UNESCO World Heritage Ranomafana is
home to…" and the key activities (`welcomeText2`), then the impact of a stay
(`welcomeText3`). He asked twice for it shorter and punchier: keep it that way, and
keep the credit out of it. On 20 Oct 2026 he asked for a photo there: under the heading
sits the yellow footbridge into the park (`ranomafana-national-park-entrance.jpg`), with
an inset of the greater bamboo lemur over its corner (`.welcome-photos`; descriptions
`altWelcomeBridge` and `altWelcomeLemur`). No text was added with them.

**Home photo columns** (8 Dec 2026, Kyle: "add some beautiful nature shots to the home page
with tags saying where they are from park, VOI, or somewhere else. only have 1 drone shot",
then "include the main attractions such as the swimming pool, park, and the other products"):
"Photos from around Ranomafana", after the From-canopy-to-hot-springs layers. 17 photos already
on the site (`HOME_SHOTS`, `renderHomeShots()`), each tagged with its place and a dot for its
kind (green park, ember VOI, white elsewhere). A tap opens the photo full screen
(`#photoView`, `openPhotoView()`; Kyle, 8 Dec 2026: "the thumbnail should fill the full screen
and show the location"), whole, with its place tag, description, arrows/swipe/arrow keys and a
"Read about it" button to the listing or page; the About tiles open the same way. Only one drone
shot (the village from the air): keep it that way. Since 31 Dec 2026 (Kyle: "make the bottom flat and that all pictures line up on a laptop") both sets are one even
grid, four across (two up to 900 px): a wide photo fills one row, a tall one (`tall: true`) two, cropped slightly to fit.
Wide photos plus twice the tall ones must come to a multiple of 4 (both sets are 20 now), or the bottom edge won't be flat; nor will it if a tall
photo comes last, so keep tall ones earlier in the list.
The same day (Kyle: "for the about page add in some of the shots for the home page and show the
main products and attractions") About Ranomafana got "What to see and do", after the village
photos and before "The valley of hot water": one tile per main attraction (16, `ABOUT_SHOTS`,
mostly the home page's photos), drawn by the same `renderShots()` and the same tags and key,
with a "Things to do" button under it. A tile with a listing (`do`) is tagged with the
listing's name, even when its kind is park (Birdwatching).

**Village and nature reserves on the home page** (31 Dec 2026, Kyle: "add information about
the VOI's and nature reserves on the home page"): a section between the From-canopy-to-hot-springs
layers and the photos, with what a VOI is (`resIntro`) and three cards (`RESERVES`,
`renderReserves()`): VOI Mitsinjo, Ambohimagneva and Domaine de Mahakajy, each opening its
listing. Name, photo, phone and fees are read from the listing; the short text, place (`res…` keys,
four languages) and size (`ha`) are not, so change those with the listing. Mitsinjo's fees aren't
known: its card says to call, and shows them by itself once the listing has `entryFees` (add
`mg: 'resMalagasy'` to its `RESERVES` row then). The arboretum is a garden, so it isn't there.

**Community reserves in the itineraries** (1 Jan 2027, Kyle: "integrate visits to the VOI's and
community reserves into the recommended itineraries and plans"): five of the six plans have one.
VOI Mitsinjo is an afternoon stop in the 2-day plan and a night-walk choice in the 1-day,
half-day and family plans (no rates known, so it shows as "price on request", outside the total);
Ambohimagneva is the third morning of the 3-day plan (Cascade–EVA circuit, in the total) and an
optional morning in the half-day plan (Picnic circuit). Birders' Two Days has none: no source says
what birds the reserves hold. A stop that names a reserve gets its own link (`RESERVE_LINKS`), and
a cost entry `guide:<slug>/<circuit>` reads that reserve's `guideFees`.

**The case for Ranomafana is the site's message.** Kyle's rationale ("Why Ranomafana —
Tourism Rationale", 15 Oct 2026) was worked into the site on 16 Oct 2026.

- **Home hero:** it opens on the name. "Ranomafana" is the headline, with "Madagascar ·
  UNESCO World Heritage" above it and "A world found nowhere else." and "…Your visit keeps
  it alive." below. Kyle, 16 Oct 2026: "it should open with clear text that says
  Ranomafana". It replaced "Go deeper into the forest." The welcome section already says
  "Welcome to Ranomafana!", so the hero doesn't repeat it.
- **Keep the home page clear** (Kyle, 16 Oct 2026). The rationale's points live on their
  own page, **Why visit** (`#why`). In order, the page has:
  - **"Where in the world":** a map of Madagascar with tappable pins and a panel beside it.
  - **"Why Madagascar":** life found nowhere else, the home of the lemurs, your visit
    goes further.
  - **"Why Ranomafana":** fourteen kinds of lemur, all in one valley, run by the people
    who live here.
  - **"The valley up close":** a map of the valley with four tappable stops.
  - **"How your visit protects the forest":** the buffer zone and the four-step circle,
    with pills to guides, stays, food and things to do. Under the circle (16 Nov 2026,
    Kyle: "integrate this into the website it is about protecting the forest… also add
    english subtitles") is a 3-minute film against forest fires from the Ministry of the
    Environment and Sustainable Development and partners (FOLUR Madagascar…), made for
    the whole country, not filmed for Ranomafana. It is `videos/protect-the-forest.mp4`
    (re-encoded to 640 px, 10 MB, `preload="none"`) with a poster in `images/`. Its
    Malagasy is spoken and on screen; `videos/*.en/fr/de.vtt` translate only the
    on-screen titles, shown at the top so they don't cover them. The dialogue is not
    subtitled: it needs a transcript from a Malagasy speaker. `setFilmSubtitles()`
    turns on the page language's track (none for Malagasy). `python -m http.server`
    can't seek in a video; GitHub Pages can.
    Between the circle and the film is **"Every hotel plants trees"** (`.replant`,
    `replantHeading`/`replantText1`/`replantText2`; Kyle, 9 Dec 2026): led by PCDT-R,
    every hotel will keep its own tree nursery, every stay, hotel and site will take
    part in conservation and reforestation, and visitors can plant a tree, part of
    Axis 5 (environmental and social sustainability) of the Tourism Development Plan
    2026–2030 (its Fiche 18, a participatory reforestation campaign). Future tense on
    purpose: it is a plan. Links go to the plan and to Contact PCDT-R; credited in
    `whySources`. PCDT-R's logo sits to its right (`.replant-row`, below the text on
    phones), linked to Contact (Kyle, 9 Dec 2026).
  - **"Why your visit matters":** "On the fence about visiting?", "Who your visit
    supports" (`who1`–`who8`) and "By the numbers" (visitors before and since the
    pandemic, and the commune's 9,705 people at the 2018 census, which replaced "20,000"
    across the site on 8 Dec 2026 at Kyle's word; source: PCDT-R's text, also beside the
    drone film on About Ranomafana, on the home page and on the Contact page). It used to sit on the About page; Kyle asked on
    20 Oct 2026 for it to be on a different page from the team. The same day he asked
    for it to keep some of the MNP story but to focus, in the end, on what ecotourism
    does for the community. So the paragraphs pair how fees fund the park with where
    visitors' money goes locally; MNP's role since 1991 is told through how it involves
    communities; and the pandemic paragraph covers both the town and MNP. The list is
    five community points (guides and their association, villagers working with MNP,
    the town's businesses, the VOI reserves, artisans), two MNP points (its rangers and
    protection work, its research partners) and the community fee. The photo beside it
    is the town flowers (Kyle asked for it back after it was briefly swapped). Keep
    that balance. At both VOI reserves, Mitsinjo and Ambohimagneva, the fees go straight
    to the village and its people (Kyle, 20 Oct 2026; also on the Ambohimagneva listing). The About page is now the team and
    the "Email the team" box only, with no Sources line of its own: those facts' sources
    joined `whySources`.
  - **"Where your money goes"** (added 23 Oct 2026, review C3): five rows — park
    entry, the community fee, the guide fee, the VOI reserves, beds/meals/crafts —
    each saying who the money reaches, from facts already on the site. The amounts
    are tokens (`{entryFee}`, `{communityFee}`, `{guideRange}`). The community fee
    row only repeats MNP's own name for it ("a communal tax"); what it pays for is
    not yet sourced.
  - **A Sources line** at the foot of the page.

  Each reason is a photo card (`WHY_CARDS` in the script). Tapping a card opens its photos
  in the pop-up with a link onward. The photos are already on the site, and their
  descriptions come from the listing galleries (so they are already translated) or from
  `PAGE_PHOTO_ALT`.
- **The maps** are static SVGs in `images/`: `map-madagascar.svg` (Natural Earth, public
  domain) and `map-ranomafana.svg` (OpenStreetMap, ODbL; the credit under it is a licence
  condition). `scripts/make-maps.py` drew them and explains how to redraw them. The pins
  and place names are HTML on top of the pictures, so they translate, at percentages set
  in `MAPS` in the script.
  - **Shared pins:** places only 250 m apart share a pin (the park gate with Centre
    ValBio, the village with the thermal pool), so pins never overlap on a phone.
  - **Short pin labels:** pins carry short labels; the panel gives the full name.
  - **Check after any change:** check pin labels for overlap at 320–375 px in all four
    languages.
  - **South-east towns** (Kyle, 26 Oct 2026): Fianarantsoa, Mananjary and Manakara have
    small pins (`small: true`) with panel text built only from Getting here's facts, and
    the dashed road has a spur down to Manakara. On phones (≤520 px) they are too close
    for labels, so small pins drop theirs and a row of place buttons (`#mapPlacesMg`)
    does the choosing.
- **Its tab:** Why visit had its own header tab until 23 Oct 2026; it now sits in the
  About tab's menu and tab bar (see "Header tabs and sections"). The welcome's link,
  the menu drawer and the footer's About column lead to it.
  - **Header fit:** the header gaps were tightened, and the German label shortened to
    "Warum hierher", so the header stays on one line at 1280 px in every language. It
    already wrapped at 992–1200 px.
  - **Malagasy Home tab:** the Malagasy bottom-bar "Fandraisana" carries a soft hyphen,
    so on small phones it breaks to two lines instead of being cut.
- **Elsewhere:** the Stay and Hiring a guide intros, and a footer line ("Discover
  Ranomafana. Protect what exists nowhere else."), carry the message too.

Where the document and the site differ, the site wins:
- MNP's 43,550 ha and 14 lemur species, not the document's 41,600 ha and 12.
- "Montane rainforest", not "primary cloud forest" (Talatakely is secondary forest).
- No comparisons with Andasibe, Isalo, Nosy Be or the Avenue of the Baobabs: MNP, a
  partner, runs Andasibe and Isalo.

**Emma Starink is thanked in the footer credit only**
("Thanks to Emma Starink") — Kyle asked for her name to stay out of the main body
text. Do not describe the guide as made with Madagascar National Parks — the first
welcome text did, and Kyle corrected it.

**Never invent contact details.** This site was rebuilt once already because an
earlier draft carried AI-generated phone numbers and emails that turned out to be
fabricated — six were confirmed wrong against FHORM and the properties' own sites.
If a number cannot be sourced, leave the field as `""`. The modal renders an empty
contact block as "no published contact details yet", which is the correct outcome.
A stay's "Send an inquiry" button appears only when the stay has its own email. Until
16 Oct 2026 it fell back to Centre ValBio's ask@valb.io, which sent guesthouse inquiries
to CVB. Never give it a fallback address.

**Never use stock photos of somewhere else.** A listing without its own photograph
gets a generated placeholder card, `images/placeholder-<slug>.jpg` — a colour panel
with the name on it, obviously a graphic. Its words are printed in the picture, so
each card also has `-fr`, `-de` and `-mg` twins (`placeholder-<slug>-fr.jpg`…), which
`localImage()` in the script swaps in for that language. Set `photoNeeded: true` and
run `npm run photos:placeholders`, which writes all four (`--lang fr,de,mg` to leave
the English ones untouched); `npm run check` warns if a twin is missing. An honest placeholder is fine; an Unsplash hotel room
standing in for a real hotel is not.

`PLACEHOLDER_STAY` and `PLACEHOLDER_NATURE` still exist at the top of the data file
and point at real Ranomafana photographs — despite its file name,
`great-ranomafana-nature-shot.jpg` (`PLACEHOLDER_NATURE`, also the National Park
page hero) is a leaf-tailed gecko on a branch, and `ranomafana-primary.jpg`
(`PLACEHOLDER_STAY`) is a waterfall pool. They are for genuinely scenic contexts, not
as a stand-in for a business. Describe them by what they show in `alt` text.

The home-page hero is `home-hero-collage.jpg` (9 Dec 2026, Kyle: "crop out the text
below and add it to the home screen instead of the river shot"): five slanted photos
(a woman, a forest stream, a bamboo lemur, the thermal pool, the village from the
air), cut from the top of a poster image Kyle sent; the original, with its French
text, is in `photo-originals/2026-12-09 Home hero collage/`. The woman's portrait is
not one of the site's own photos and its source isn't recorded: ask Kyle. It replaced
`ranomafana-national-park-namorona.jpg`, the Namorona River (12 Oct 2026), which is
still the hero of two other pages.

In a listing's pop-up gallery, placeholder cards appear only while the listing has no
real photo (Kyle, 26 Oct 2026): once one real photo is in, `galleryHTML()` leaves out
every slot still waiting for its file (and any placeholder image), and leads with the
first real photo. A pre-wired slot still lights up by itself when its file arrives.

On listing cards a photo-less listing shows a CSS placeholder (dark panel with its
name) and quietly tries its first gallery slot on top, so a newly
dropped-in photo lights up the card as well as the pop-up.

**Station Thermale and Hotel Thermal are two different places.** The public bathhouse
has no photos yet. The home page's "Hot water" section shows Station Thermale's own
pre-wired slot (`station-thermale-pool.jpg`, falling back to its placeholder). Never
put a Hotel Thermal photo there — the canvas did, and it was taken out.

**Photo slots are pre-wired.** Every photo-less listing already has a `gallery` array
naming the files it wants (`karibotel-exterior.jpg`, `karibotel-room.jpg`, …), each
with `fallback` pointing at its placeholder. Dropping a correctly named file into
`images/` lights up that slot with **no code change**. Do not rename these — the
shoot list in `PHOTO-AND-DATA-GAPS.md` is what Kyle is shooting against.

**Free-licensed photos are for public subjects only.** `scripts/fetch-photos.mjs`
pulls Wikimedia Commons photos of the park, lemurs, the river and the falls. Never
extend it to a hotel or restaurant slot: a generic rainforest shot on a hotel card
misrepresents that hotel. It writes `images/PHOTO-CREDITS.md`; **attribution is a
licence condition and those credits must appear on the site before publishing.**

**No "coming soon" or "details unconfirmed" messages** (31 Dec 2026, Kyle: "remove
coming soon and details confirmed messages across the site"). The badges, pop-up notes,
event note, "Photo coming soon" line (also printed on the placeholder cards) and the
"not confirmed yet" / "will be listed here" sentences (Gendarmerie, post office hours,
Investor information) are gone. Don't bring them back. `verified: false`
stays in the data as our own record, shown to no one:
`npm run check:gaps` lists unverified rows, and an unverified event stays off the home
page and When to visit. Still never publish a guess: leave the detail out, or word it
as advice ("call ahead"). Kept, as a fact and not a caveat: Trail Ranomafana 2027's "dates
to be confirmed". The same day Kyle confirmed that everything on the site is open and
accepting guests, so Ambohimagneva is `status: "open"` and `verified: true`, and its
"being opened" / "access is still being set up" wording is gone everywhere. Soa Guest Lodge's
"restaurant is not finished yet" went too; it says to order meals ahead, and `restaurant`
stays false until Kyle or the lodge says the restaurant itself is open. Mahakajy's
bungalows still open in April 2027.

**Name is the lookup key.** `openStayModal(name)` / `openEatModal(name)` /
`openDoModal(name)` find rows by `name`. Two rows sharing a name means the second is
unreachable — `npm run check` catches this.

**Facts need a source.** Prices, fees, ratings and opening hours change. Record where
each came from in `sourceNote` and cite the source when you update one. Park fees in
particular have flip-flopped: an earlier pass lowered entry to 45,000 Ar based on two
"2026 fee guides" that turned out to copy each other. Gate reports from 2017, 2024
and August 2025 all say 55,000 Ar plus a community fee, and that is what the site now
shows. Prefer a dated report from someone who paid at the gate over a fee-guide
website. MNP publishes no official list online.

The park's fees exist twice in its `doData` entry: the `price` sentence, and broken
out as `entryFee`, `childFee`, `malagasyFee`, `malagasyChildFee`, `communityFee`,
`guideFees` and `feesAsOf` (year-month). The Malagasy citizens' fees (2,000 / 500 Ar,
Kyle's request of 27 Oct 2026) come from MNP's own fee board, the "Fees and charges"
document linked from the official park page.

**The price switch** (Kyle, 27 Oct 2026: "make the pricing clickable. Malagasy Citizen,
International Guest"): two buttons, `priceToggle()`, on the park page's fee box and
on any activity pop-up with its own fee lists (VOI Ambohimagneva). International shows
the foreign entry fee, its child fee and the community fee; Malagasy shows
`malagasyFee` / `malagasyChildFee` and drops the community fee (MNP's page puts that
on foreign visitors). In fee lists each row's `for` (`intl`, `mg` or `all`) decides
where it shows. The choice is remembered in the visitor's browser (`localStorage`,
key `ranomafana-price-for`); everyone starts on International.
The home page, the park page and the Hiring a guide page read the broken-out fields.
**Change both together.**

## i18n

**Malagasy is off** (Kyle, 24 Nov 2026: "remove the malagasy language option"). The
menus offer English, French and German only; `OFFERED_LANGS` in the script decides
which languages a link (`?lang=mg`), a saved choice or the browser's language can
pick, so those visitors get English. The Malagasy text is still in every dictionary,
the translations file and the `-mg` placeholder cards, unused, and `npm run check`
still checks it: to bring Malagasy back, add `'mg'` to `OFFERED_LANGS`, its
`<option>` to both language menus, and its lines back in `404.html` and
`scripts/publish-extras.mjs`. Everything below about four languages describes the
text as it is kept, not what visitors can choose.

Kyle asked on 12 Oct 2026 for **everything** to be translated in every language
option, and it now is: interface, page text and listing content. Two places hold it.

**Interface and page text** — `translations` in `index.html` holds `en` / `fr` / `de`
/ `mg` dictionaries keyed by `data-i18n` attributes (`data-i18n-html` when the value
carries markup such as `<em>` or a link, `data-i18n-placeholder` for inputs,
`data-i18n-alt` for image descriptions, `data-i18n-aria-label` for screen-reader
labels). Rendered cards use `t(key)`. This includes the explanatory paragraphs and
**Sources** lines on Getting here, When to visit, Hiring a guide and About, so a fact
changed there must be changed in all four dictionaries, not just the markup (the
markup holds the English only as the no-script fallback). Values may contain tokens —
`{stays}`, `{eats}`, `{dos}`, `{itins}`, `{circuits}`, `{entryFee}`, `{childFee}`,
`{communityFee}`, `{feesAsOf}`, `{specialistFee}`, `{parkHours}` — filled from the
data by `tokenValues()`. Do not put a `data-i18n` element inside another one: the
outer one's text replaces it. Browsers have no Malagasy month names, so
`mg.monthNames` lists them. Category names (Things to do and Stories) stay English in
the data and are translated through `CATEGORY_LABEL` in the script; month notes are
the `note…` keys.

**Listing content** — `data/ranomafana-translations.js`, as
`LISTING_TRANSLATIONS[collection][slug][field] = { en, fr, de, mg }`, covering the
fields listed in `TRANSLATED_FIELDS` in `scripts/validate.mjs` (plus `name` for
descriptive Do and Eat names). `applyListingLanguage()` switches the rows in place, so
render functions read `row.desc` as before; `english(row, field)` returns the
original wherever the English must stay (Google Maps and Tripadvisor searches,
`STOP_LINKS` matching, the weekly-event test, circuit level colours). The file is
fetched only when someone picks a non-English language. Each field's `en` is the
English it was translated from: **if you change English listing text in the data file,
that field shows English in every language until you update its entry** — copy the
new English into `en` and rewrite `fr`, `de` and `mg`. `npm run check` names every
field in that state, and `npm run check:gaps` lists listing text with no translation
(a new listing starts that way and shows English until translated). Prices in
translations use the local style: `160 000 Ar` (fr, mg) and `160.000 Ar` (de), with
non-breaking spaces so they never wrap mid-number; `localNumbers()` does the same for
fees read straight from the data.

Every new interface string goes into **all four** dictionaries (`npm run check` warns
when one is missing). Photo descriptions are translated too (Kyle, 12 Oct 2026:
"translate all the text including photo descriptions"): gallery `alt` text through the
`gallery[].alt` field of the translations file, page images through `data-i18n-alt`.
A new gallery photo shows its English description until that listing's
`gallery[].alt` entry is updated. Not translated, on purpose: listing names that are
proper names, and partner organisations' names on their logos. All the Malagasy —
the October 2026 redesign and the 12 Oct 2026 translation of the page text and
listings — was written without a native speaker and should be checked by one.

## Adding a new page

1. Add a `<section id="page-x" class="page-view">` with a `page-hero` (give its
   photo `loading="lazy"` so hidden pages don't download it up front).
2. Add `'x'` to `PAGES`, and to `NAV_GROUP` / `PAGE_TITLE` if it belongs under an
   existing nav item. If it belongs to a section, add it to `SECTIONS`: it gets its
   card and its tab, and its breadcrumb should name the section.
3. Link to it with `<a href="#x">` — desktop nav (`data-nav`), the drawer, the footer,
   and the bottom nav (`data-bnav`) if it belongs there.
4. Add its keys to all four translation dictionaries.
5. If it renders data, add a `renderX()` and call it from `renderAll()`.
6. If it adds a collection, add it to `COLLECTIONS` in `scripts/validate.mjs`.

## Gotchas

- **Images must exist before you reference them.** The site is served from `file://`
  or a bare http server; a missing image is a silent broken box. `npm run check`
  catches every broken path.
- **Gallery `fallback`.** A gallery entry may carry `fallback: "images/other.jpg"`,
  used via `onerror` when the primary 404s. This is what makes pre-wired photo slots
  work, and `npm run check` treats a missing `src` with a working `fallback` as
  planned rather than broken.
- **The park's circuits live on the park listing.** `doData`'s Ranomafana National
  Park entry carries a `circuits` array rendered as a "Walking Circuits" section in
  its modal. Do not re-split them into separate Things to Do — they share one entry
  fee and one guide.
- **VOI Mitsinjo is not Association Mitsinjo.** The reserve at Ambatolahy is run by
  VOI Ambatolahy and is a genuine local listing; the well-known Mitsinjo is at
  Andasibe, 600 km away. An earlier session deleted this listing over that confusion.
  Do not repeat it. Google makes the same mistake: its pop-up map searched the name and
  pinned Andasibe, so the listing carries `mapPin` (Ambatolahy village, from
  OpenStreetMap). The reserve is around 150 hectares of forest (Kyle, 23 Oct 2026).
- **Pop-up maps search Google for the listing's name** unless it has a `mapPin`. All
  56 were checked on 23 Oct 2026: eleven landed on another business, another town or
  a scatter of pins, and are now pinned (sources in each `sourceNote`). Two rest on
  the best evidence found rather than Kyle's word: VOI Ambohimagneva (Google's own
  listing for the reserve, at the forest edge north of town; Kyle confirmed its phone
  number, now on the listing, on 23 Oct 2026) and Cascade
  Andriamamovoka (the roadside viewpoint below the park gate; Wikidata's coordinates
  for the falls are rough). The Jirama hike is pinned at its start, the public pool.
- **Duplicate keys are silent.** A repeated `gallery:` or `img:` in one object is
  legal JS and the last one quietly wins — it happened once here and hid a correct
  gallery behind a stale one. `npm run check` now fails on it.
- **Filter buttons are hardcoded in HTML** but filter on `type` values from the data.
  Add a new `type` and it will not appear until you add a button. The validator warns
  about both directions of that mismatch. Things to do filters by "layer" instead:
  `DO_GROUPS` in the script maps each `category` to forest / water / village, and the
  validator warns when a category is missing from it.
- **Events need `months`** (`[6, 7]`) to appear on the When to visit month picker.
  Weekly events don't. The next dated event is flagged "Next up" automatically.
- **What's on is in date order** (Kyle, 27 Oct 2026: "should show upcoming events
  based on the date"). `renderEvents()` sorts by `nextOccurrence()`: a weekly event
  by its next weekday (`dayBadge`), a season by its next month, or first with a
  "This month" badge while it is on; a `date` that has passed moves to the same
  month next year ("October 2027", `evMonthYear`) until the data gets
  the new date.
- **Itinerary stops are `"When — what"`.** The text before ` — ` shows as the time.
  A stop naming a listed place gets a link via `STOP_LINKS` in the script.
- **Keep images under ~500 KB.** Ranomafana connections are slow. Resize to 1600px
  and JPEG quality 80 (`main-view-cvb.jpg` needed 1440px to get under). The validator
  warns above 500 KB.
- **Nothing may sit off-screen to the side.** An element parked beyond the right edge
  (even a fixed, hidden drawer) widens the page on phones. The drawer is
  `display: none` when closed for that reason; check `scrollWidth` at 375px after
  layout changes.

## Current state

24 stays · 15 restaurants · 18 things to do · 6 itineraries · 10 events · 10 blog
seeds. **Birdwatching** (`do`, slug `birdwatching`, 23 Oct 2026) is built only from
facts on the park listing (125 species, Vohiparara, the specialist guide fee): when
the park's guide fees change in January 2027, change its `price` too. All 24 stays are verified, against published sources or on Kyle's
authority. The whole site — interface, page text and listings — is in English,
French, German and Malagasy (since 12 Oct 2026).

Kyle's own notes (`Website information.docx`, received 11 October 2026) were folded
into the whole site that day: room rates, meals and contacts for 13 hotels, the
park's fees by circuit and its 07:00–17:00 hours, the hot springs, kayaking, the
arboretum, Getting here, a welcome on the home page and "Why your visit matters" on
the About page (now on Why visit). Where his notes disagreed with an earlier source, the conflict is
recorded in that listing's `sourceNote` and in section 0 of `PHOTO-AND-DATA-GAPS.md`.
Stays and restaurants can now carry `rooms`, `ratesNote`, `meals`, `features` and
`wifiNote`; the park carries `hours`, `specialistFee`, `intro` and `wildlife`.
Field reference in `data/README.md`.

The park opens at 07:00. Do not reintroduce "be at the gate by 06:00" advice: Kyle's
notes give mid-morning as the best time for lemurs.

Kyle's WhatsApp photos of 11 October 2026 fill the park gallery and its wildlife cards,
the Jirama waterfall walk, the night walk, the kayaking river slot, four more VOI
Ambohimagneva waterfalls, the Hiring a guide and About pages, and Station Thermale.
Their untouched originals are in `photo-originals/` (not used by the site; keep
originals there, not in `images/`). The park page shows eight photos and a
"See all photos" pop-up (`openParkPhotos()`) for the rest.

Kyle's 12 photos of 13 October 2026 (used as received, no separate originals) gave the
park's Lemurs, Birds and Reptiles cards new photos, added nine to the park gallery, made a
red-eyed tree frog the night walk's card photo, put a feeding golden bamboo lemur on the
home page's Canopy layer and a village beside "Without visitors…" (now on the Why visit page). Their
descriptions name a species only where the picture makes it certain or Kyle confirmed it
(the golden bamboo lemur and the scaly ground-roller). Four Centre ValBio
photos the same day (aerial, terrace, two team photos) joined the Centre ValBio gallery;
originals in `photo-originals/2026-10-13 Centre ValBio/`. Details in section 7 of
`PHOTO-AND-DATA-GAPS.md`.

Kyle's 51 photos of 19 October 2026 (used as received; 28 on the site) added 18 to the
park gallery (four of them among the eight on the park page, and the yellow footbridge
over the Namorona fills the old `entrance` slot), filled all of Studio oloNala's slots
plus two more, gave Varibolo Resto its frontage and terrace, and added two to the
kayaking listing. They also started a new listing, **Park Entrance Craft Shop** (Market):
Kyle says it is a local shop by the park entrance, not Varibolo's. Its real name and
hours are unknown, and its description lists only what the photos show. Varibolo Resto
is **not** the Park Entrance Restaurant (Kyle, 19 Oct 2026). Kyle asked for the photos
showing people's faces (his group at the park sign, a woman at the Varibolo banner) to go
on the site. The large lemur with white ear tufts stripping bamboo is named a greater
bamboo lemur from those marks, not on Kyle's word, so it is flagged for him to check. The
Varibolo banner is the source of the second Varibolo number (034 37 737 13) and
variboloresto72@gmail.com. Details in section 7 of `PHOTO-AND-DATA-GAPS.md`.

Kyle's 14 photos of 20 October 2026 (used as received) each went to the listing he named:
VOI Mitsinjo Reserve got seven (its twin waterfall, now the card photo, the viewing
shelter, the walk in, the path being cleared), the park two sunlit cascades, VOI
Ambohimagneva two tree-frog photos and a waterfall, and the Jirama Waterfall Hike two
more of the big falls. VOI Mitsinjo's description now says how to reach the waterfall,
in Kyle's words of 20 Oct 2026: a 30-minute walk from Ambatolahy village, or a four-hour
hike through the forest.

Kyle's photo of 26 October 2026 (used as received), a golden bamboo lemur sitting in
bamboo, is the park listing's photo (`ranomafana-national-park-golden-bamboo-lemur.jpg`):
the Things to do card, the Explore overview card and the first of the park page's
photos. It is a tall photo, so the listing's `imgPosition: "center 34%"` keeps the
lemur in the wide card frames. The old card photo (a lemur on a branch) moved to the
end of the park gallery.

Kyle's other photos of 26 October 2026 (WhatsApp copies, used as received):
- **Park wildlife:** a pale frog with orange feet, a yellow-and-black weevil, two
  millipedes and a land snail joined the end of the park gallery, and the frog heads a
  fifth wildlife card, "Frogs & small creatures" (no species named: the photos don't
  make them certain).
- **Mahakajy Reserve** (Kyle, 1 Nov 2026: Mahakajy, not Mahakaty; the slug and photo
  files keep the old spelling because its link was already online) (`do`, slug `mahakaty-reserve`, category "Nature reserve", a new
  category in `DO_GROUPS` (forest) and `CATEGORY_LABEL`): a new listing at Kyle's request
  with his six photos. Its description holds only what the photos show; the hours
  (08:00–15:30, every day) come from the faded sign by the reception door. Who runs it,
  fees and contacts are unknown, so it is `verified: false` until Kyle confirms
  (section 6 of `PHOTO-AND-DATA-GAPS.md`). Its `mapPin` (27 Oct 2026) is Google Maps'
  own listing for the reserve, near Kelilalina on the RN25: the usual name search (with
  "Ranomafana Madagascar" added) found nothing and fell back on other parks.
  On 1 Nov 2026 Kyle sent three more (nine in all): the roadside sign, the paved drive
  in, and the "Entrée Parc" gateway. The sign lists a pool and snack bar, a children's
  play area and a picnic area, which the description now repeats.
  **On 21 Dec 2026 it became "Domaine de Mahakajy"** (its own name, from the sheet it sent via
  Kyle), now `verified: true`: 7 ha, 9 km east, open 07:00–17:00 every day (this replaces the
  faded sign's 08:00–15:30), +261 34 43 972 13, and its fees as `entryFees` (its "residents"
  rate shows under the Malagasy button). A gate photo with a 4x4 (`mahakaty-reserve-gate.jpg`)
  replaced the one with a dog, taken off at Kyle's request (file in `photo-originals/2026-12-08
  Removed from site/`); don't add it back. Its ecolodge bungalows open in April 2027: a one-off
  `eventData` row, `mahakajy-ecolodge-opening`. Once they open, remove that row and add a stay.
  **On 23 Dec 2026** Kyle sent 26 photos ("choose the best photos and delete photos that are
  overly similar or repetitive"): the gallery is now 15 (13 new, plus the reception and the
  4x4 at the gate). River view, trail, "Entrée Parc" gateway and roadside sign were replaced
  under the same file names; the welcome stone, the empty drive and the courtyard walk were
  deleted. Not used: children in the pool and playground (two in swimwear), guests at lunch, a
  wedding couple, a hand holding a boa, and softer or repeat nature shots. Don't add the
  children's photos.
- **Ambohimagneva Community Reserve** (renamed from "VOI Ambohimagneva Community Reserve"
  on 10 Dec 2026, Kyle; the VOI that runs it is **VOI An-tsaha Magneva Miray**, named in its
  description and the "How a VOI Works" story). Slug `voi-ambohimagneva` and the
  `voi-ambohimagneva-*` photo files keep the old name, because the link is online. Notes
  below still say "VOI Ambohimagneva" for the same place.
- **VOI Ambohimagneva** (27 Oct 2026, Kyle: "limit … to top 12 photos and remove any
  similar images"): its gallery holds 12. Left out as look-alikes: waterfall-pool,
  waterfall-1, waterfall-sunlit, river-pool-2, river, water-channel, forest-view,
  frog-species-2, tree-frogs-2, hiking-trail. The files stay in `images/` (forest-view
  and hiking-trail are also page banners and story images); don't add them back.
  On 1 Nov 2026 Kyle sent ten more ("keep the number limited, with a wide diversity"):
  the boa on the path, the moth, the red longhorn beetle, the mantis and the crab
  replaced waterfall-ambany, waterfall-swim, waterfall-split, river-pool and
  frog-species, so it is still 12. Not used: two more of the same boa (one held),
  a katydid, a striped snake and a forest stream view; his video of the boa is not
  on the site (there is no place for video).
  On 8 Dec 2026 Kyle asked for one more, a group in “Cascade Ambohimagneva”
  T-shirts at a waterfall (`voi-ambohimagneva-group-waterfall.jpg`, after guide
  Adrien), so it holds 13.
- **VOI Ambohimagneva fees** (27 Oct 2026, Kyle: "take from the ambohimagneva
  website"): no website exists that could be found, so the fees come from the reserve's
  fee sign as copied into Kyle's brochure review pack (`VOI_Ambohimagneva_Review_Pack.docx`
  in the source folder). They are `entryFees` and `guideFees` on the listing, shown as
  two lists in its pop-up (`feeTable()`), plus the `price` sentence. Kyle confirmed
  the same day that they are current. The pack's 120 ha
  and five circuits differ from the site's 75 ha: not changed, asked of Kyle.
- **Centre ValBio at night** (`cvb-buildings-night.jpg`), fourth in its stay gallery.
  The same day Kyle had the leaf-tailed gecko and the "researcher and guide" slot
  (`cvb-researcher-guide.jpg`) taken out of that gallery; don't put them back. The guide
  photo is still the image of the draft story "Hiring a Guide". On 1 Nov 2026 Kyle added
  four drawers of pinned butterflies and moths (`cvb-insect-collection.jpg`) after the
  night photo; no species are named.
- **Kayaking:** the launch slot (`namorona-kayaking-launch.jpg`) is filled, and a
  paddler waving at the launch (`namorona-kayaking-paddler.jpg`) added after it; the
  group slot is still waiting.

Kyle's photos of 1 November 2026 (used as received):
- **Park and Birdwatching:** a small olive bird with a yellow throat on its nest (no species named:
  the photo doesn't make it certain) and a leaf-tailed gecko hanging from a leaf joined the park
  gallery; the bird also joined the Birdwatching gallery and has a "Hidden nests" card on the
  Birdwatching page.
- **Namorona Farm** (`do`, slug `namorona-farm`, category "Farm visit", new in `DO_GROUPS`
  (village) and `CATEGORY_LABEL`): a farm 1 km east of the village, with Kyle's 20 photos. Every
  detail (services, who it welcomes, phones, WhatsApp, Facebook name, email) comes from its own
  flier on the noticeboard; the email was read from a photo, so confirm the dot. Google Maps has
  no listing for it, so `mapPin` is Kyle's own pin for the farm. No prices or hours yet.
- **Ranomafana Arboretum:** seven of ten photos (look-alikes left out: a second nursery shot,
  the "Palms of Madagascar" board, a lawn path) fill its three slots and add four; the card
  photo is the traveller's palms hillside (`ranomafana-arboretum-flora.jpg`). Later that day a
  woodland path photo was added, and the arboretum's flier, history sheet and price board
  (dated 11 Feb 2026; copies in `photo-originals/2026-11-01 Arboretum/`) gave its fees as
  `entryFees` with the price switch (20,000 Ar foreign, 2,000 Ar Malagasy; the old 10,000 Ar
  from Kyle's notes is gone, so the plan costs rose too), its history (planted 1994, an
  arboretum since 2005), 2 km from the centre, species counts, phones and email. The two
  painted-sign numbers not on the board were taken off.
- **Ny Tanàna Hotel:** nine of fourteen photos (left out: a second courtyard and a second
  pool shot, the bed close-up, the desk, and the chalkboard day menu, whose price changes);
  the gate with its sign is the card photo, and `view` is still waiting. Rates, phones,
  email and meal prices come from the hotel's own rate sheet and menus. The sheet writes
  the email with an underscore, so it is given on the hotel's confirmed
  nytanana-hotel-ranomafana.mg domain (Kyle confirmed it); whether breakfast is included isn't stated.
- **Centrest Hôtel** (was "Centrest Sejour Hotel"): the hotel's own description (`Centrest Hôtel Ranomafana -
  Description.docx`) and its 12 photos replaced the old five-photo gallery (the old files
  stay in `images/`, unused). New rates (204,000–274,000 Ar), meals, facilities, WhatsApp
  (a French +33 number) and contact@centrest-sejour.com; the old number and gmail address were
  kept then, and removed in December (below). Its Facebook link was a bare facebook.com, so the old page stays. "Breakfast
  included" was taken off. It lists "Mahakajy Private Park" as a facility: asked of Kyle
  whether Centrest runs the Mahakajy Reserve. On 12 Dec 2026 the hotel wrote (via Kyle): its
  name is Centrest Hôtel, not Centrest Séjour Hôtel, and contact@centrest-sejour.com is its
  only email, so centrestsejour@gmail.com is gone; don't add it back. On 16 Dec 2026 it wrote that +261 38 60 594 02 is its only reservation number and +261 34 16 524 33 no longer works: don't add that back either. Slugs and photo files
  keep `centrest-sejour`, because the links are online. It will send new photos. On 21 Dec 2026 its new presentation text (via Kyle) added 34 rooms and bungalows, 70 restaurant seats, and that Mahakajy is its own private park, 9 km east; it gave no prices.

Kyle's photos of 3 November 2026 (Kyle: "choose the best while removing duplicates or
distracting photos"): **Cristo Hotel** has ten of his 22, the sign before the yellow
main building as its card photo; they replace the four old low-resolution web photos
(files kept in `images/`, unused). The dining room is now the Bar & Restaurant's card
photo. Kyle gave its meal prices the same day (set menu 45,000 Ar; starter 15,000, main
30,000, dessert 15,000 Ar), on both listings, and an event space for 40 people (hotel).
What was left out, and why, is in section 7 of `PHOTO-AND-DATA-GAPS.md`.

Kyle's six photos of 4 November 2026 are **Lemur Coffee Hotel**'s first real ones; the
room with the mosquito net is its card photo, and `exterior` and `view` are still
waiting. The Wi-Fi sign in `lemur-coffee-hotel-restaurant.jpg` showed the hotel's
password, so that line is blurred. Check any new photo for readable passwords: the
repo and the site are public. Its rates (75,000–145,000 Ar), extras and drink prices
come from the hotel's two undated tariff sheets, sent the same day. Kyle asked the same
day for the room types and the range only: don't add room-by-room prices back. The hotel's own
park visit price (from 90,000 Ar) is on its sheet, so leave it when the park's guide
fees change in January 2027 unless the hotel changes it.

Kyle's photos of **Forêt Australe**, 4 November 2026: nine lead its gallery, ahead of the
four older web photos, and the thatched bungalows are its card photo. The two very dark
bathroom photos were brightened; the originals, the rate sheet and the reception phone
plate are in `photo-originals/2026-11-04 Foret Australe/`. The hotel's undated rate sheet
gave the bungalow rates (68,000–90,000 Ar), and the BRED sign above it contactless cards.
The sheet prints the email as `austhotel309@gmail.coms`; the site reads that as
gmail.com, in the contact note beside `austhotel@moov.mg`, until Kyle confirms it.

Kyle's four photos of the park's interpretation centre, 4 November 2026 (used as
received), follow the two older ones in the park gallery: the painted sign, the desk,
the Tanala village display and the wildlife artwork. The artwork is marked "Artwork:
Jessie Jordan ©", so its description names the artist; Kyle confirmed permission the same
day, and for the faces in the desk photo.

Kyle's ten photos of **Setam Lodge**, 4 November 2026, lead its gallery, ahead of the four
older web photos, and the bungalows on the hillside are its card photo; the bar and the
valley view are also in the Setam Lodge Dining Hall pop-up. Kyle gave its prices the same
day: single, double or twin 200,000 Ar, family for 3 225,000 Ar, for 4 250,000 Ar, and a
70,000 Ar menu (both listings and the "Eating in Ranomafana" story's price line). Breakfast
was from his notes of 11 Oct 2026 until 16 Dec 2026, when the lodge sent its changes (via
Kyle): breakfast 40,000 / 45,000 Ar, +261 34 59 310 71 for phone and WhatsApp (don't add
+261 34 07 324 33 back), and no person in the bar photo. `setam-lodge-bar-counter.jpg` is a
crop of it without her; the full photo is in `photo-originals/2026-12-16 Setam Lodge/`:
don't put it back.

Kyle's two photos of **Studio oloNala**, 4 November 2026 (used as received), end its
gallery: an artist at the worktable with a white cat, and the sketchbook close up. No name
came with them, so the descriptions say "an artist"; Kyle confirmed the same day that the
photos and the painting can be shown. The card photo is unchanged.

Kyle's two photos of **Kambana Résidence**, 4 November 2026 (used as received), are its
first real ones: the roadside sign is the card photo and fills `exterior` (a tall photo,
so `imgPosition` keeps the logo in the wide card frame), and the paved drive is added
after it (`kambana-residence-drive.jpg`). `room`, `restaurant` and `view` are still waiting.

Kyle's five photos of **Hotely Zafimahery**, 4 November 2026 (used as received), started a
new restaurant listing (`eat`, slug `hotely-zafimahery`, type `malagasy`). Its text holds
only what the photos show, so it is `verified: false` until Kyle confirms it. Its meal
prices (6,000–10,000 Ar, so the `$` tier) are from Kyle the same day; it has no rating,
hours or contacts yet. Google has no listing for it, and searching the name lands on Mirary Hotel, so its `mapPin` is Kyle's own Google
Maps pin, beside the RN25 east of the village. Its signs also say "Hotel" and show a bed, so
it may need a stay listing too.

Kyle's 17 photos of **Manja Hotel**, 4 November 2026 (asked for: "the highest quality
photos for maximum effect", no duplicates or similar images): ten are in, its first real
ones, filling all four slots and adding six. The row of bungalows is the card photo and
leads the gallery (Kyle, 16 Nov 2026; it replaced the garden and valley view).
The Wi-Fi password card on the bar counter in `manja-hotel-bar.jpg` is blurred, and no
unblurred copy is kept. **Hotel Manja Restaurant** shares three (dining room as its card
photo, frontage, bar) by pointing at the hotel's files, so the Photo gallery shows each
once; its `dish` slot is still waiting. Its rates (80,000–100,000 Ar, three kinds of room),
meal and drink prices, restaurant hours and room rules come from nine photos of the hotel's
sheets, sent the same day (copies in `photo-originals/2026-11-04 Hotel Manja/`): the rate
sheet is for 2026, the menus and notice are undated. The fuller menu is on the restaurant,
a summary on the hotel. The menu's vegetarian page includes prawns and crayfish, so the site
lists them on their own line. The menu cover adds otelmanja@gmail.com (in the contact note)
and confirms the three phones. What was left out, and the questions for Kyle, are in
section 7 of `PHOTO-AND-DATA-GAPS.md`.

Kyle's 18 photos of **Soa Guest Lodge**, 4 November 2026: 13 are in, its first real ones,
filling all four slots and adding nine. The two bungalows are the card photo. The desk
photo (`soa-lodge-reception.jpg`) is cropped to take out a leg at its edge; the rest are as
received. Left out: one gate photo showing a woman's face, the bed close-up, a blown-out
garden shot and two more of the same washroom. Asked of Kyle: "hand-painted bungalows" in
the description doesn't match the plain timber in the photos, and whether the washroom is
shared. Details in section 7 of `PHOTO-AND-DATA-GAPS.md`.
On 16 Dec 2026 the lodge sent its own corrections (via Kyle): new rates (120,000–250,000 Ar,
with a studio with kitchen and an extra bed), meal prices, and two phones (034 65 653 26,
037 41 016 24) that replaced the Tripadvisor ones. Its restaurant is "en cours", so
`restaurant` is false until it opens; meals are to order. Kyle renamed it
Soa Guest Lodge the same day (it was "Soa Lodge"); the slug and photo files keep `soa-lodge`.

Kyle's 17 photos of **Karibotel**, 4 November 2026 ("choose the best images, do not use
duplicate or similar images"): ten are in, its first real ones, filling all four slots and
adding six. The bungalows above the lawn are the card photo. The sign photo is cropped and
the dining room recompressed (originals in `photo-originals/2026-11-04 Karibotel/`); the
rest are as received. **Karibotel Restaurant** shares three (dining room as its card photo,
pool, sign), and its frontage and `dish` slots are still waiting: the one frontage photo
shows a woman's face, so it was left out. Rates (196,000–220,000 Ar, breakfast included),
half board (50,000 Ar), full board (100,000 Ar) and WhatsApp (+261 34 24 567 19) are from
Kyle the same day, on both listings, replacing the figures from his notes of 11 Oct 2026.
Whether the board prices are per person is not stated, so the site doesn't say. Details in
section 7 of `PHOTO-AND-DATA-GAPS.md`.

Kyle's **Trail Ranomafana** photos and drone footage, 16 Nov 2026 (a 20 km trail held by
PCDT-R on Sunday 30 Aug 2026; facts only from its banners):
- **About Ranomafana:** a drone still of the village is the page's banner photo
  (`ranomafana-village-aerial.jpg`); it and two more stills are in `TOWN_PHOTOS` (nine
  now; on phones a lone last tile spans the row), and a 40-second silent film,
  `videos/ranomafana-from-the-air.mp4`, follows them.
- **Events calendar:** an `eventData` row (`trail-ranomafana`, `verified: false` until
  the next date is known, so it stays off the home page and When to visit) and, under the
  calendar, a "Trail Ranomafana" section: `videos/trail-ranomafana-2026.mp4` (47 s,
  silent) and six photos in `TRAIL_PHOTOS` (`renderTrailPhotos()`), which also join the
  Photo gallery under Village & culture, linked to `#events`.
- Both films are 960 px, made by ffmpeg (installed through winget) from the drone clips,
  `preload="none"`, class `film-wide` (16:9). Drone clip 0014 is left out on purpose: its
  file name says to cut someone relieving themself out of it. Don't use it.
- Photo originals are in `photo-originals/2026-08-30 Trail Ranomafana/`; the film
  originals (about 1 GB) are not in the repo. Questions for Kyle are in section 7 of
  `PHOTO-AND-DATA-GAPS.md`.
- **Trail Ranomafana 2027** (Kyle, 16 Nov 2026: "add this under the events and things to
  do tab for the 2027 version… dates to be confirmed"): the `eventData` row is now the
  2027 edition (`date: null`, badges "2027 / TBC"; `months: [8]` only sorts it). It
  plays `videos/trail-ranomafana-tv-report.mp4`: TV Plus Mananjary's 2-minute news report on
  the 2026 trail, in Malagasy with sound, from Kyle's WhatsApp video of 9 Sep 2026
  (re-encoded to 640 px, 8 MB). It is credited on the page; the station's permission
  was not recorded. When the date is set, put it in the event's `date` and badges, in
  all four languages. A Things to do listing for it (`trail-ranomafana-2027`) was
  removed on 1 Dec 2026 at Kyle's request ("remove from the things to do tab"); it
  stays on the Events calendar only. Don't add it back.

Kyle's **Sahamalaotra circuit** photos, 16 Nov 2026 ("integrate these photos and
information into the birdwatching circuit"): the Birdwatching page has a new section,
"The Sahamalaotra circuit", between "Why birders come here" and "How to go birding",
with eight photos (`CIRCUIT_PHOTOS`, `renderCircuitPhotos()`; they join the Photo
gallery under Forest & wildlife, linked to `#birdwatching`) and the birds, lemurs and
plants painted on the two signs at its car park, by their scientific names as on the signs.
Step 3 is now "Walk Sahamalaotra or Vohiparara" (short and long), and the park listing's
Sahamalaotra circuit text mentions the car park, toilets, signs and stone steps. Left out:
a car-park photo and a repeat of the bird on its nest. The visitor hugging a tree was
taken off on 8 Dec 2026 at Kyle's request (file in `photo-originals/2026-12-08 Removed
from site/`); don't add it back. Questions for Kyle (where the road is, Sahamalaotra and Vohiparara) are in section 7 of
`PHOTO-AND-DATA-GAPS.md`.

Kyle's six photos of **Famiova: Traditional Weavers**, 18 Nov 2026 (`do`, slug
`famiova-weavers`, "Art & culture"), started a new listing: a women's weaving
cooperative in the old museum in the village. Facts come only from Centre ValBio's
visiting page, a Facebook post on the cooperative, a Google Maps review, and Google
Maps' own pin (`mapPin`); the sources are in its `sourceNote`. The 50,000 Ar scarf
price (from an Instagram reel in Kyle's notes) is a tip, not the price line. The two
photos showing the weaver's face are in, as Kyle sent them to be used; whether she
agreed, and hours and contacts, are asked in section 7 of `PHOTO-AND-DATA-GAPS.md`.
The honey and soap in the shop are other producers' (their labels), so the
description says the shop sells them, not that the cooperative makes them.

Kyle's 20 photos of **Ihary Hotel**, 18 Nov 2026: 12 are in, its first real ones,
filling all four slots and adding eight, plus a river view he sent later that day; the lane between the brick bungalows is the
card photo. The bungalows and dining room were recompressed (originals in
`photo-originals/2026-11-18 Ihary Hotel/`). **Ihary Hotel Restaurant** shares the dining
room (its card photo), bar and sign; its frontage and `dish` slots are still waiting.
Kyle confirmed the same day that it has no swimming pool (earlier sources said it
did), so the description no longer mentions one; don't add it back. Its rates (75,000–180,000
Ar, bungalows and rooms), breakfast and 60,000 Ar set menu are from the hotel's 2026 rate
sheet, and the à la carte prices (starter 20,000, main 30,000, dessert 15,000 Ar; the menu
changes daily) from Kyle, all 18 Nov 2026, on both the hotel and the restaurant. What was left out
is in section 7 of `PHOTO-AND-DATA-GAPS.md`.

Kyle's 16 photos of **Akamasoa Guest House**, 18 Nov 2026 (11 used, as received;
originals in `photo-originals/2026-11-18 Akamasoa/`), are its first real ones; the
garden below the hills is the card photo. His prices the same day are its `rooms`:
dormitory beds at student rates (4,000 / 5,000 / 6,000 Ar for middle-school, lycée
and university students) and two rooms with a kitchen (no gas) for 30,000 Ar, plus
the reservations number. Kyle confirmed the same day that the prices are per person
per night (dormitory) and per night (rooms), and that the dormitory's bathrooms are
shared while the rooms have their own (`features`). What non-students pay is asked in
section 7 of `PHOTO-AND-DATA-GAPS.md`.

**Tianala** (`stay`, slug `tianala`, 18 Nov 2026): a new guest-house listing ("Chambres
d'hôtes" on its sign) at Kyle's request, with his prices (twin or double 30,000 Ar,
bungalow 45,000 Ar, family room 60,000 Ar), phone (038 74 035 39) and ten of his 12
photos (resized to 1600 px; originals in `photo-originals/2026-11-18 Tianala/`). Its
`mapPin` is Kyle's own Google Maps pin, in the village centre (`toGate: 6`, 5.9 km by
OpenStreetMap routing). Wi-Fi, hot water, meals and parking are off until Kyle says; questions in section 7 of `PHOTO-AND-DATA-GAPS.md`.

Kyle's photos of **Chez Jose**, 18 Nov 2026: eight of nine are in, its sign before the
yellow-and-red building as the card photo (`imgPosition` keeps the sign in the wide
frame); they replace the four old `.avif` web photos, which show the building before its
repaint (files kept, unused). The walkway photo is cropped to take out a woman's face.
Rates, room counts, meeting-hall prices and reception hours come from its rate sheet
(from 1 Jan 2024) and leaflet (copies in `photo-originals/2026-11-18 Chez Jose/`). Its snack
menus (pizza, sandwiches, ice cream, juice, to order on +261 34 55 359 54) are in `meals`:
Kyle confirmed the same day they are Chez Jose's own. No set meals, so `restaurant` stays false.

Kyle's 20 photos of **Chez Gaspard**, 18 Nov 2026: 11 are in (used as received), ranked
most attractive first, the garden with its pond and bungalows as the card photo; they
replace the four old web photos (files kept, unused). **Chez Gaspard Restaurant** now has
a gallery of three shared with the hotel (the dining room and bar as its card photo).
Left out: the dark, blurred shower, bed and bead-curtain photos, a second staircase view,
a second pond-gazebo photo, a second double room, a branded barrel, a wall close-up and
the bungalow plan sign (18 bungalows; not added to the text). Later that day he sent a
flags photo (added after the gateway; a repeat of the gateway was skipped), the hotel's
2026 rate sheet and its menus (copies in `photo-originals/2026-11-18 Chez Gaspard/`):
rooms now 75,000–150,000 Ar plus two guide's rooms, a meeting room, a free drivers'
dormitory; breakfast 15,000–25,000 Ar, mains 35,000 Ar, set menu 65,000 Ar (was 45,000,
so the "Eating in Ranomafana" story now says 65,000–70,000 Ar) and park picnics. The
restaurant's "Vegetarian on request" became "Vegetarian dishes on the menu".

Kyle's 19 photos of **Coin d’or** and **La Palmeraie**, 3 Dec 2026, came as one batch
and were split by what they show (used as received; La Palmeraie's reception photo resized):
Coin d’or has six, its pink three-storey building on the main street as the card photo, and
its restaurant listing shares the dining room (card) and frontage, `dish` still waiting; La
Palmeraie has eight, its reception and hills as the card photo. The Coin d’or balcony sign
added two phones (033 37 469 40, 034 73 858 38) to both its listings; La Palmeraie's MVola
stickers gave it an "MVola accepted" feature. Left out: look-alikes and a courtyard photo
with a woman and two children. Kyle confirmed the same day that all eight La Palmeraie
photos are La Palmeraie, and gave its details: 35,000–85,000 Ar a night, Malagasy dishes on
request from 7,000 Ar, laundry (ask the price), Wi-Fi, hot water, two rooms with their own
shower and toilet (the rest use the outdoor block), and two phones (+261 34 45 940 88,
+261 35 26 693 45), listed before Petit Futé's older number. Later that day Kyle gave Coin d’or's details (both
listings): 30,000 Ar single or twin rooms, each with its own shower and toilet; no hot water
on tap, but heated on request (so `hotWater: false`); dishes to order 3,000–12,000 Ar; a bar
and small grocery open at all hours; and +261 34 73 858 38 (now first) and
rakotomalalajosue@gmail.com (replacing satsecretaire1@gmail.com); the old +261 34 31 318 09 was
removed at Kyle's request. Open questions (La Palmeraie's old number) are in section 7 of
`PHOTO-AND-DATA-GAPS.md`.

Kyle's **Mirary Hotel** banner, two photos and menu, 10 Dec 2026: rooms start at 50,000 Ar a night (his word; price line "From 50,000 Ar / night"). The two pink bungalows are the card photo; `mirary-hotel-exterior.jpg` is cut from the left of the banner, without its text; a veranda photo is added. The banner and menu gave miraryhotel@gmail.com and three phones, listed ahead of the number from his notes. The menu (not on the site; copies in `photo-originals/2026-12-10 Mirary Hotel/`) is summarised as ranges in `meals`. Questions in section 7 of `PHOTO-AND-DATA-GAPS.md`.

Kyle's four photos of **Hotel Thermal's thermal basins**, 9 Dec 2026 (his own; resized from WebP): all four lead the Hot-Spring Pools listing (`hotel-thermal-pools`), the sunny garden basin as its card photo, and two (garden, "Bassin Letchi") follow the stone room blocks in the hotel's gallery. Kyle the same day: 20,000 Ar per person, booked at the hotel's reception at least 24 hours ahead, open to people not staying at the hotel when a pool is free. Not to be confused with the public Station Thermale.

Kyle's photos of **Elie Snack**, 8 Dec 2026: its two-page menu settled the name (the
listing was "Ellie’s Snack"; the slug `ellies-snack` and slot files keep that spelling,
because the link was online) and gave its dishes, prices and phone (+261 34 68 511 66).
The old samosas/coconut cake/juice text was not on the menu and is gone. The menu pages
are in, and on 10 Dec 2026 his frontage and coffee-and-tart photos filled
`ellies-snack-exterior.jpg` and `ellies-snack-dish.jpg` (574 px, as received); the frontage
is the card photo (Kyle: "put the external photo as the hero for the thumbnail"). On
16 Dec 2026 Kyle sent its new menu: both menu photos and all prices were replaced (old pages
in `photo-originals/2026-12-08 Elie Snack/`), and "Pizza to take away" went, as the new menu
has no take-away box. Hours and location unknown.

The park office notice board (photo, 19 Oct 2026; copy in `photo-originals/2026-10-19
Park office/`) confirms the entry and guide fees the site shows. It also posts new guide
fees from **January 2027** (120,000 / 150,000 / 180,000 Ar, specialists 250,000 Ar),
shown for now as a park tip. In January 2027 move them into `guideFees` and
`specialistFee` (and the `price` sentence) in all four languages, and drop the tip.
Notices on the same board about new entry fees for "Parc Phare" parks could not be read;
nothing was taken from them.

Station Thermale prices and hours come from the board at its ticket booth (photo,
October 2026): 10,000 Ar / residents 2,000 Ar, pool closed Tuesdays. It has **no contact
details of its own** — never fill them with Hotel Thermal's, which is what the site
did until 11 October 2026.

Open editorial work is tracked in `PHOTO-AND-DATA-GAPS.md`: 6 unconfirmed listings,
16 entries awaiting a real photograph (66 individual photo slots, all pre-wired),
and the conflicts listed in its section 0. The placeholder team profiles were removed
from the Contact page on 2 Dec 2026 (it is PCDT-R only now). Kyle's notes had headings for a donation link and a town map with no
content yet; nothing was added for them.

**Review of 22 October 2026.** A tourism review and benchmark, the claude.ai
artifact <https://claude.ai/artifact/Wm3UVW8U6hhzFoMpiJL2Ep>, lists bugs F1–F10,
recommendations A1–E2 in a four-phase roadmap, and seven questions for Kyle; he may
cite them by code. Phase 1 (F1–F4, F9, F10, A1, A2, A7, B3) was done on 22–23 Oct
2026:
- varibolo.com and karibotel.com no longer exist, so their links are gone, and
  Varibolo's email is now the banner's variboloresto72@gmail.com (info@varibolo.com
  could not receive mail);
- drafts are hidden and read times worked out from the text, with four excerpts
  rewritten to match their stories;
- the team cards are hidden;
- "best-rated" and "most-reviewed" were removed from Soa Guest Lodge, Grenat and Hotel
  Manja (the site's own ratings contradicted them) — don't add rankings back;
- "Centre ValBio" is spelled that way everywhere, and the footer copyright uses the
  guide's name;
- ratings show their scale ("★ 4.4/5", "★ 9.0/10");
- plus the sharing tags, sitemap, 404 page, language detection and item links
  described under Pages.

**The rest of the review, 23 Oct 2026** (Kyle: "fix all bugs and check all
recommendations"):
- **Settings at the top of the data file:** `TEAM_EMAIL` (every "Ask/Email the
  team" link, through `data-team-mail` in the markup; since 1 Dec 2026 PCDT-R's
  pcdt.ranomafana312@gmail.com, on Kyle's word that PCDT-R is the main contact for
  the website — review F5, settled; it was Centre ValBio's ask@valb.io) and `EXCHANGE` (one
  dated XE mid-market rate, for the "≈ €11 · $12" guide beside fees and the
  exchange-rate note; `npm run check` warns when it is six months old).
- **Peace Corps:** the logo is a local copy (`images/peace-corps-logo-white.svg`)
  and the footer carries a disclaimer (`footerDisclaimer`). Whether Peace Corps
  Madagascar approves the logo, and wants other wording, is still Kyle's to ask (F6).
- **Events:** the home page and When to visit show only firm dates and confirmed
  weekly events; the two unconfirmed weekly ones stay on What's on, with their note.
  The World Lemur Festival's `date` is 2026-10-30: after the festival, set next
  year's date (the last Friday of October) or it drops off the home page.
- **WhatsApp:** `contact.whatsapp` on Setam Lodge and Kambana, from their own notes.
  Add others only on the business's word. (Au Domnatur, hotel and restaurant, was
  removed from the site at Kyle's request, 16 Nov 2026; don't add it back.)
- **Park-gate distances:** `toGate` on 22 stays (not Soa Guest Lodge, which is not on
  OpenStreetMap), measured by OpenStreetMap routing to the park reception
  (-21.25625, 47.42129). By road the village centre is about 5.8 km from the gate;
  the site's "6.5 km" and "about 7 km" (MNP and Kyle's notes) were left as they are.
  Shown on stay cards and pop-ups, and as the "Nearest the park" sort. "The closest
  place to stay" (Setam: Centre ValBio is closer), Manja's "4 km from the park" and
  Kambana's "8 km from the park" were taken out as wrong.
- **Prices:** Kambana now reads Ariary first, converted at the XE rate of 23 Oct
  2026; its `sourceNote` says so. (Minerva Apart was removed from the site at Kyle's
  request, 16 Nov 2026; don't add it back.)
- **Plan costs:** each itinerary's `costs` list adds up per adult (alone, 2 or 4
  sharing a guide) from the fees in the data. "Contact for rates" items show as
  "price on request". There are six plans (Kyle, 10 Dec 2026: "have it only 6 options"): the seventh,
  When It Rains (`rainy-day`), and When to visit's wet-month link to it were removed.
  Don't add a seventh back.
- **"Details as of October 2026"** (`asOf`) on the 22 listings whose details come
  from Kyle's notes of 11 Oct 2026 or the Station Thermale price board.
- **Home:** the "Before you go" strip now sits right under the welcome (C6).
- **Printing:** a print style prints just the page (or open pop-up) dark on white;
  plans have a "Print this plan" link.
- **Search, speed, offline:** see Publishing.

**Colours, 23 Oct 2026.** The ground was lifted from near-black to deep forest green,
secondary text and borders lightened (every text colour passes WCAG AA on `--under`),
and a forest accent added: `--leaf` / `--leaf-deep` for card tops and hovers, tick icons and the footer edge. It never marks an
action — gold still does that.

Still waiting on Kyle for the 23 Oct additions: the official Facebook, Instagram and
LinkedIn addresses; logo files for the Vatovavy Region (the Commune's crest arrived 8 Dec 2026: `images/logo-commune-ranomafana.png`, 160 px; original in `photo-originals/2026-12-08 Commune logo/`), Ministry of Tourism,
Regional Tourism Office and each PCDT-R member (and their exact names); the
Commune's services and any public documents to post.

Still waiting on Kyle (the review's questions and partner work): Peace Corps logo approval (F6), Search Console sign-in and sitemap
submission, a domain (A5), local facts for Know before you go (nearest cash machine,
phone signal, clinic, emergency numbers, tipping), what the community fee pays for
(C3), confirming the two weekly events (F8), coordinates or access notes for the rest
(B5, C8), the business survey for badges (C7), and everything in the review's group
D that needs partners (festival programme, village experiences, guide profiles, trek
prices, volunteer day, trade kit, visitor counter).

Source material — one folder per property, with the original descriptions and
photos — lives outside this repo at `C:\Desktop\Ranomafana Website`.
