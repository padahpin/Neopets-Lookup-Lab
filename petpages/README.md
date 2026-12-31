# Pet Pages

I started with Pipsquitch’s arcade. I wanted you to be able to click on any of the three games and play it. Since all three cabinets are part of the same picture, I measured each one and put a link over it. I used the same idea for the places in Zorbitelle’s field guide and Gigglehuff’s daily rounds.

| [Pipsquitch](pipsquitch/preview.png) | [Zorbitelle](zorbitelle/preview.png) | [Gigglehuff](gigglehuff/preview.png) |
| :---: | :---: | :---: |
| [![Pipsquitch’s arcade](pipsquitch/preview.png)](pipsquitch/preview.png) | [![Zorbitelle’s field guide](zorbitelle/preview.png)](zorbitelle/preview.png) | [![Gigglehuff’s game night](gigglehuff/preview.png)](gigglehuff/preview.png) |
| [Petpage code](pipsquitch/petpage.html) | [Petpage code](zorbitelle/petpage.html) | [Petpage code](gigglehuff/petpage.html) |
| [Arcade frame](pipsquitch/art/Pipsquitch-Open.png) | [Field guide frame](zorbitelle/art/Zorbitelle-Open.png) | [Game night frame](gigglehuff/art/Gigglehuff-Open.png) |

[Pet Lookups](../petlookups/) · [Back to the Lab](../README.md)

## Editing a Petpage

On Neopets, I go to **Edit Neopet Homepage** and select **Edit** under the pet whose page I’m working on. If you’re changing the page with your pet’s portrait and stats, you’ll want the [Pet Lookup instructions](../petlookups/) instead.

Save a copy of your existing page first. To use one of the pages above as it is, open **Petpage code** under the preview, choose **Copy raw file** and paste it into the homepage editor. Use **Preview Changes** to check the fit before saving.

If you want to change the wording first, I’ve included [the editor I use for all three pages](../pets.html).

1. From the top of this repository, select **Code → Download ZIP**. Unzip the folder and open **pets.html** in your browser.
2. Choose a pet, select **Petpage** and open **Edit the intro and captions**.
3. Use **Fit** to see the whole page or **100%** to check the lettering. Clicking a picture in the preview shows you where the link goes without opening Neopets.
4. Select **Copy Petpage code** to paste it into the homepage editor. Use **Save .txt** to keep a copy of your changes before you close or refresh the preview.

## How I linked the pictures

I only needed one picture for each Petpage in addition to the Opal wallpaper I already had on my user lookup. The signatures and conversations are part of the artwork. I can change the two paragraphs in `#pqabout` and all three captions in `#pqgames` without uploading another image.

| Petpage | Left | Middle | Right |
| --- | --- | --- | --- |
| Pipsquitch | [Meerca Chase II](https://www.jellyneo.net/?go=meerca_chase_2) | [Turmac Roll](https://www.jellyneo.net/?go=turmac_roll) | [Hasee Bounce](https://www.jellyneo.net/?go=hasee_bounce) |
| Zorbitelle | Rainbow Pool | Kreludor | Grundos Cafe |
| Gigglehuff | Food Club | Cheat! | Stock Market |

The links in Pipsquitch’s row here go to the Jellyneo game guides. On his Petpage the cabinets open the games on Neopets. I used game ID `500` for Meerca Chase II and the HTML5 versions of Turmac Roll (`1392`) and Hasee Bounce (`1393`).

Pipsquitch’s artwork is 960 × 1,335 pixels and each cabinet link is 233 pixels tall. Zorbitelle’s and Gigglehuff’s pages are both 960 × 1,321. Their links are 201 pixels tall.

When I first tried to click on a game, the entire caption underneath it was underlined. I moved the closing `</a>` up so the link ends at the bottom of the picture. Each caption has its own `<span>` under the link. That’s why I can center just those three captions and leave the paragraphs above them aligned to the left.

## The buttons across the top

**My Lookup** goes to that pet’s stats and **Padahpin** goes to my user lookup. If you’re on Pipsquitch’s page and click **Zorbitelle**, you’ll go straight to her field guide. The other pets’ names work the same way. [N.O.P.E.](../shops/) opens my shop and [M.I.N.E.](../gallery/) opens my gallery.

The lettering on Pipsquitch’s buttons looked too high on my phone. When I checked what Neopets had saved, part of my `font` rule had been replaced with `-blocked-`. I set `font-family`, `font-size`, `font-weight` and `line-height` separately on all three Petpages.

Each button is 36 pixels tall. In `#pqnav a` I used 10 pixels of padding above the lettering, a 20-pixel line height and 6 pixels below it. If you need to lower the text another pixel, change the padding to 11 above and 5 below. That keeps the rest of the page in place.
