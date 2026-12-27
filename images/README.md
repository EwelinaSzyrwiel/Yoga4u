# Photos

Drop photos in this folder using exactly these file names. Until a file exists, the site shows a soft placeholder in its place.

Tip: export as JPG, longest side about 1600–2000px, under ~400 KB each (use squoosh.app to compress).

| File | Where it appears | Shape |
|---|---|---|
| hero.jpg | Top of the home page (meditation on the bridge) | Portrait 4:5 |
| pranayama.jpg | Pranayama class card | Landscape 4:3 |
| chair-yoga.jpg | Chair Yoga class card | Landscape 4:3 |
| vinyasa.jpg | Vinyasa class card | Landscape 4:3 |
| about-me.jpg | About Ewelina | Portrait 4:5 |
| retreat-poland.jpg | Retreats: Poland tab | Landscape 5:4 |
| retreat-spain.jpg | Retreats: Spain tab | Landscape 5:4 |
| retreat-uk.jpg | Retreats: UK tab | Landscape 5:4 |
| gallery-1.jpg … gallery-5.jpg | Gallery strip | Portrait 3:4 |
| og-share.jpg | Preview image when the link is shared (WhatsApp, Facebook) | 1200×630 |

## Logo stamp

Every photo carries a small round Yoga4U phoenix stamp at the top. For a new photo, run this once on the original (it overwrites the file):

`powershell -ExecutionPolicy Bypass -File .claude/stamp-photos.ps1 images/new-photo.jpg`

The unstamped originals are in the git history, before the "Logo stamp" commit.
