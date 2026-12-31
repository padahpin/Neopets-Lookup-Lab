# M.I.N.E. • Museum of Intergalactic & Neopian Eccentricities

I put Gidget in charge of selling my stuff and Fidget in charge of making sure she doesn’t sell **this** stuff.

If you came here from my [user lookup](../README.md), you’ve already seen exhibit 001. I took the alien Mona Lisa from the Gallery button in Cosmic Coordinates and gave her a whole wing of the museum. The hourglass across from her came from my sticker pack. It already had wings.

**[Full-size preview](mine/preview.png)** · [Gallery artwork](mine/art/) · [Description template](mine/gallery.html) · [Back to Gidget’s shop](../shops/)

[![Fidget and his little robot between my alien Mona Lisa and the winged hourglass. The empty Collection window is underneath them.](mine/preview.png)](mine/preview.png)

*I started with an empty gallery. To see what happens when I get carried away, try **5 rows** in [the offline preview](mine/copy.html).*

## Putting Fidget in his place

I wanted all 150 pixels of that Grundo. If you look down by his feet, you’ll see the tools and the little robot he’s working on. I measured 325 pixels from the left and 181 from the top of the museum so the whole picture sits over the shadow on the workbench.

For this layout, I need **Fidget** in the gallery keeper’s name field, **Transparent** checked and his message left blank. Neopets puts the name and message together, which would give me one very chatty nameplate and an empty speech bubble.

I put the greeting on the last line of [my description](mine/gallery.html). The `<br>` is where I want the second line to start. I made that line purple with `#mine b`.

> Please don't feed the exhibits.  
> Even if they ask.

## Getting the code

1. Download the repository from **Code → Download ZIP** and unzip it. Open [gallery/mine/copy.html](mine/copy.html) in your browser. I keep my artwork in the folders beside it, so leave those together.
2. Upload [Top.png](mine/art/Top.png), [Extend.png](mine/art/Extend.png) and [Bottom.png](mine/art/Bottom.png) to Imgur and paste each direct PNG link into its matching field. I used the same [Opal wallpaper](../art/Padahpin-Opal.png) as my lookup and shop, so that one’s already in there.
3. Pick a greeting and switch between **Empty**, **1 row** and **5 rows**. I used numbered stars so I could count how many items fit across the window.
4. Save a copy of your current description. Click **Copy Gallery Description** and paste what it copies into **Gallery Description**. The button leaves the preview, sample items and scripts on your computer.

I use [gallery.html](mine/gallery.html) to show where everything goes. The three `art/` paths in that file are local. The copy button puts your image links in those spots and counts the characters before Neopets formats the code.

## Why I have a picture that’s one pixel tall

The first 656 pixels of my museum include the sign, Fidget and the start of **The Collection**. The bottom 243 include my “Thanks for visiting!” sign. That adds up to 899 pixels. My original drawing is 900.

That last pixel is [Extend.png](mine/art/Extend.png). I repeat it down the middle of the page as the collection grows. That way I can add another row without stretching the Mona Lisa or moving Fidget off his bench.

| What I’m changing | Where I put it |
| --- | --- |
| The purple strip above the museum | `.content>div.tablestyle` keeps the owner, report link and gallery controls together. |
| The speech bubble | `#mine` gives me 218 pixels across and two lines of text. |
| Category names | `.content td.tablestyle` holds the category links. I let long names wrap inside their column. |
| Item borders | `.itemimg` has a lavender border that turns turquoise when I hover over it. |
| Space below the last row | I left 59 pixels at the bottom of `td.content` so the last quantity clears the sign. |

I checked the placement against my gallery screenshot and used [SunnyNeo’s sample gallery](https://www.sunnyneo.com/galleryexamples.php?id=21) to work out where the categories and items go. I tested the layout offline with up to 63 sample items. I haven’t verified a live save.

If one category looks different, I’d check its theme first. [Jellyneo’s gallery guide](https://www.jellyneo.net/?go=galleries) covers the main theme, category settings and how to rank your items.
