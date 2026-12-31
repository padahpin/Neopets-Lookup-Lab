# M.I.N.E. · Museum of Intergalactic & Neopian Eccentricities

I had Fidget’s greeting in the speech bubble and a second copy of it going right across his nameplate. When I got his name where I wanted it, his greeting disappeared from the bubble. If you’re using my gallery layout, you’ll need the message in two places even though you only see it once.

**[Gallery Description code](mine/gallery.html)** · [Full-size preview](mine/preview.png) · [Gallery artwork](mine/art/) · [Back to my lookup](../README.md)

[![Fidget between exhibits 001 and 002, with the collection window below the workbench.](mine/preview.png)](mine/preview.png)

## Where I put Fidget’s name and greeting

I selected the **Starry Grundo** as my gallery keeper on Neopets, named him **Fidget** and checked **Transparent**. Neopets adds his picture to the gallery automatically, so all I needed to do was center it between the exhibits with CSS. If you choose a different gallery keeper, Neopets updates the picture for you.

In [my shop](../shops/), I hid the standard shopkeeper section to put Gidget behind the counter. I linked to her picture on Neopets in my Shop Description, so changing shopkeepers means updating that link too.

1. Save a copy of your current gallery description and keeper message.
2. In the **keeper message** field, enter `Please don't feed the exhibits. Even if they ask.`
3. Open [gallery.html](mine/gallery.html), select **Copy raw file** and paste the entire thing into **Gallery Description**. Save both fields together.

Neopets adds “Fidget says” and his message underneath his picture. I hid that line so I could put his name on the counter and his greeting above him. Both are on the last line of the description.

```html
<div id="badge">Fidget</div><div id="mine">Please don't feed the exhibits.<br><b>Even if they ask.</b></div>
```

I have 108 pixels for his name in `#badge` and 218 for his greeting in `#mine`. The `<br>` moves “Even if they ask.” to the second line and `#mine b` makes it purple. If you change what he says, update the plain text in the keeper message field too.

## Trying a different greeting

I included five greetings in [the gallery preview](mine/copy.html). From the top of this repository, select **Code → Download ZIP**, unzip the folder and open **gallery/mine/copy.html** in your browser.

Choose a greeting and use the pink **Copy keeper message** button first. Once you’ve pasted that into its field, use the turquoise **Copy Gallery Description** button for the matching code. You can also switch between **Empty**, **1 row** and **5 rows** to see how the frame fits around the items.

## Fitting the artwork around my collection

Exhibits 001 and 002 are part of the artwork. I used the same alien Mona Lisa for 001 and for the [Gallery button on my lookup](../art/Cosmic-Coordinates/Cosmic-Gallery.png). Anything I add to my gallery on Neopets shows up below **The Collection**.

My shop and gallery both have a file named `Extend.png`. The one I use here is **800 pixels wide**. The one in the shop folder is 960.

| File | Measurements I used |
| --- | --- |
| [Top.png](mine/art/Top.png) | Fidget’s 150 × 150 picture starts 325 pixels from the left and 181 pixels down from the top. I added 40 pixels for the strip above the artwork and the space underneath it. That’s how I got 696 pixels for the top margin on `#content` even though the image is only 656 pixels tall. |
| [Extend.png](mine/art/Extend.png) | This strip is one pixel tall. It repeats down the sides as I add more rows to my collection. |
| [Bottom.png](mine/art/Bottom.png) | The bottom of the frame is 243 pixels tall. I left 59 pixels below the last row so the quantities stay above the sign. |

## Changing the colors and spacing

| What you want to change | Where to find it in [my CSS](mine/gallery.html) |
| --- | --- |
| The strip with my gallery name, owner and report links | `.content div.tablestyle` and `.content .nav_link` |
| Category boxes and longer category names | `.content td.tablestyle` for the boxes and `.content td.tablestyle span` for wrapping the names |
| The lavender border around each item | `.itemimg` |
| The turquoise border when you move your mouse over an item | `.itemimg:hover` |

## Why Neopets wouldn’t save my gallery

The first error said I had an unequal number of `<` and `>` characters. The extra `>` characters were in my CSS. I changed selectors like `#content>table` to `#content table`. That also affected the tables inside it, so I used `#content table table` to reset their height and spacing.

The next error specifically listed `background-clip` and `form`. I used margins to line up the three pieces of artwork and `#content .tablestyle table` to size the tables for the categories and items.

[SunnyNeo’s sample gallery](https://www.sunnyneo.com/galleryexamples.php?id=21) shows how the tables are arranged. If the layout changes when you switch to a particular category, check the theme for that category in [Jellyneo’s gallery guide](https://www.jellyneo.net/?go=galleries).
