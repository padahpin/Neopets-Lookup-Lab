# M.I.N.E. • Museum of Intergalactic & Neopian Eccentricities

I put Gidget in charge of selling my stuff and Fidget in charge of making sure she doesn’t sell **this** stuff.

If you came here from my [user lookup](../README.md), you’ve already seen exhibit 001. I took the alien Mona Lisa from the Gallery button in Cosmic Coordinates and gave her a whole wing of the museum. The hourglass across from her came from my sticker pack. It already had wings.

**[Copy my Gallery Description](mine/gallery.html)** · [Full-size preview](mine/preview.png) · [Gallery artwork](mine/art/) · [Back to Gidget’s shop](../shops/)

[![Fidget and his little robot between my alien Mona Lisa and the winged hourglass. The empty Collection window is underneath them.](mine/preview.png)](mine/preview.png)

*I started with an empty gallery. To see what happens when I get carried away, try **5 rows** in [the offline preview](mine/copy.html).*

## Putting Fidget in his place

I wanted all 150 pixels of that Grundo. If you look down by his feet, you’ll see the tools and the little robot he’s working on. I measured 325 pixels from the left and 181 from the top of the museum so the whole picture sits over the shadow on the workbench.

I gave Fidget 108 pixels for his name. Neopets gave me “Fidget says…” and his entire speech across the front of my museum. When I cleared the keeper message, I got his name back where I wanted it and the speech bubble went blank. Of course it did.

I kept the Grundo Neopets supplies and hid the combined line under his picture. On the last line of [my description](mine/gallery.html), I gave his name its own label, `#badge`, and his greeting its own space, `#mine`. The `<br>` puts the punchline on the second line and `#mine b` makes it purple.

I use **Fidget** for the keeper’s name, check **Transparent** and put this in his message field.

> Please don't feed the exhibits.  
> Even if they ask.

## Getting the code

Save a copy of your current description first. With the keeper message above in place, open [gallery.html](mine/gallery.html), click **Copy raw file** and paste the whole thing into **Gallery Description**. Save both fields together. I’ve included the three pieces of the museum and the same [Opal wallpaper](../art/Padahpin-Opal.png) I use on my lookup and shop.

If you’d like to see what else Fidget has to say, download the repository from **Code → Download ZIP**, unzip it and open [gallery/mine/copy.html](mine/copy.html) in your browser. Keep the folders together so the preview can find the artwork.

I gave Fidget five greetings. Pick one, then try **Empty**, **1 row** or **5 rows** to see how much room the collection takes up. The pink button copies his message as plain text. Paste that into the keeper message field before you use the turquoise button to copy the code for **Gallery Description**.

## Where did I get 28 closing brackets?

I counted seven opening brackets and somehow ended up with 28 closing ones. How much HTML did I think Fidget needed to say two lines?! Neopets highlighted all 21 of the extra `>` symbols in my CSS. I’d used them to select things like the table directly inside `#content`.

I changed that selector to `#content table`, which also picks up the little tables inside the big one. I used `#content table table` to give those their own spacing and let them size themselves. Can you imagine scrolling through 940 pixels of sidebar just to get past my active pet?

## Why I have a picture that’s one pixel tall

The first 656 pixels of my museum include the sign, Fidget and the start of **The Collection**. The bottom 243 include my “Thanks for visiting!” sign. That adds up to 899 pixels. My original drawing is 900.

That last pixel is [Extend.png](mine/art/Extend.png). I repeat it down the middle of the page as the collection grows. That way I can add another row without stretching the Mona Lisa or moving Fidget off his bench.

When I tried to save the gallery, Neopets flagged `background-clip` and `form`. I used margins to leave 696 pixels above that little strip for the controls and the top of the museum, then 243 below it for the bottom. I used `#content .tablestyle table` to reach the category and item tables. I checked my empty gallery and a preview with 20 items side by side with the originals. Even the tools at Fidget’s feet stayed put.

| What I’m changing | Where I put it |
| --- | --- |
| The purple strip above the museum | `.content div.tablestyle` keeps the owner, report link and gallery controls together. |
| The nameplate | `#badge` centers Fidget’s name in the 108-pixel space underneath him. |
| The speech bubble | `#mine` gives me 218 pixels across and two lines of text. |
| Category names | `.content td.tablestyle` holds the category links. I let long names wrap inside their column. |
| Item borders | `.itemimg` has a lavender border that turns turquoise when I hover over it. |
| Space below the last row | I left 59 pixels at the bottom of `td.content` so the last quantity clears the sign. |

I checked the placement against my gallery screenshot and used [SunnyNeo’s sample gallery](https://www.sunnyneo.com/galleryexamples.php?id=21) to work out where the categories and items go. I tested the layout offline with up to 63 sample items. I’ve checked the separate nameplate and greeting in the preview. I still need to confirm how they look on Neopets.

If one category looks different, I’d check its theme first. [Jellyneo’s gallery guide](https://www.jellyneo.net/?go=galleries) covers the main theme, category settings and how to rank your items.
