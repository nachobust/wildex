# Wild stamp album

A simple wildlife collecting album. Each animal is an empty slot in the album. When you spot one, add your photo and it becomes a perforated stamp with a dated postmark. Think of it as a bird-watching life list or a scratch-off travel map, but for animals.

**Try it:** <https://nachobust.github.io/wild-west-album/>

The first album covers the **western United States** (WA, OR, CA, NV, ID, MT, WY, UT, CO, AZ, NM), with 59 starter species: mammals, birds, reptiles and amphibians, fish, and insects and other invertebrates.

## Features

- Album grid grouped by animal type, with progress per group
- Add a photo (click or drag and drop), the date you saw it and where
- No photo? Stick a plain stamp for the sighting and add the photo later
- Filter by group, by state, or by collected and missing; search by common or scientific name
- Remove a stamp, with undo
- Stamp value shows rarity: 10¢ common, 25¢ uncommon, $1 rare

## Run it locally

It's plain HTML and JavaScript with no build step. Serve the folder with any static server, for example:

```sh
python -m http.server 8765
```

Then open <http://localhost:8765>. (Opening `index.html` straight from disk may block `animals.js` in some browsers.)

## Where stamps are saved

- **As a Claude artifact:** stamps and photos are saved to each viewer's own Claude account (private per person).
- **Anywhere else** (local server, GitHub Pages, etc.): stamps are saved in the browser's IndexedDB, so they stay on that device and browser only.

Photos are resized to at most 1200 px and saved as JPEG.

## Changing the species list

All species live in [`animals.js`](animals.js). Each entry looks like this:

```js
{id:"bison", name:"American bison", sci:"Bison bison", group:"mammal",
 rarity:"uncommon", states:["WY","MT","UT"], fact:"..."}
```

- `group` is one of `mammal`, `bird`, `herp`, `fish`, `invert`
- `rarity` is one of `common`, `uncommon`, `rare`
- **Don't change an `id`** once people have saved stamps, because saved stamps are keyed by it

To make a new region, copy the file, change `title`, `states` and `animals`, and point the `<script src>` in `index.html` at it.

The included list is a starter sample, not a complete checklist.

## License

[MIT](LICENSE)
