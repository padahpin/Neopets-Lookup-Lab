# M.I.N.E. • Museum of Intergalactic & Neopian Eccentricities

I had two exhibits on display, a Starry Grundo working on a little robot and this lovely message right in the middle of my gallery.

> Not finding any gallery items that are owned by padahpin.

I hadn’t actually put anything in there yet!! I used the alien Mona Lisa from my [Gallery button](../art/Cosmic-Coordinates/Cosmic-Gallery.png) for exhibit 001 and the winged hourglass from my 100-piece sticker pack for 002. Both are part of my artwork, so they’ll stay right where they are no matter how many times I rearrange **The Collection**.

**[My Gallery Description code](mine/gallery.html)** · [Full-size preview](mine/preview.png) · [My artwork](mine/art/) · [Back to my lookup](../README.md)

[![Fidget working on his robot between exhibits 001 and 002, with the empty Collection window below the workbench.](mine/preview.png)](mine/preview.png)

## Setting up the gallery

I put Gidget’s picture directly into [my shop code](../shops/). For Fidget, I used the gallery keeper settings on Neopets, so you won’t find a link to his picture in the HTML.

1. Save a copy of your current gallery description.
2. Choose the Starry Grundo, name him **Fidget** and check **Transparent**.
3. In the keeper message field, enter `Please don't feed the exhibits. Even if they ask.`
4. Open [gallery.html](mine/gallery.html), click **Copy raw file** and paste it into **Gallery Description**. Save both fields together.

**Leave the greeting in both places.** I originally had “Fidget says…” and his entire message running across that little nameplate. When I cleared the keeper message, his name was exactly where I wanted it and I’d lost the greeting in the bubble too.

What finally worked was hiding the line Neopets adds under his picture and giving his name (`#badge`) and greeting (`#mine`) their own spots on the last line of my code.

## Changing what Fidget says

I included five greetings in the [offline preview](mine/copy.html). Download the repository from **Code → Download ZIP**, unzip it and open **gallery/mine/copy.html** in your browser. Keep the folders together so the preview can find the artwork.

Pick a greeting and use the **pink button** to copy the keeper message. Paste that into its field before you use the **turquoise button** to copy the matching Gallery Description.

You can also switch between **Empty**, **1 row** and **5 rows**. I used numbered stars to see how everything would line up before I had any items in there.

## How I fit the collection into the artwork

If you’ve downloaded both layouts, double-check which **Extend.png** you’re using. My shop is 960 pixels wide and my gallery is 800. Both files are one pixel tall, and I gave them the exact same name.

| Gallery artwork | Where it goes |
| --- | --- |
| [Top.png](mine/art/Top.png) | The first 656 pixels include both exhibits, Fidget and the top of **The Collection**. |
| [Extend.png](mine/art/Extend.png) | I repeat this strip down the sides for as many rows as I need. |
| [Bottom.png](mine/art/Bottom.png) | The last 243 pixels finish off the frame. I left 59 pixels below the items so the quantities clear the sign. |

<details>
<summary><strong>Where I measured from and what to change in the CSS</strong></summary>

I wanted to keep the tools by Fidget’s feet and the little robot he’s working on. His whole 150 × 150 picture fits over the shadow on the workbench when I measure 325 pixels over and 181 pixels down from the top left corner of the artwork.

I allowed another 40 pixels for the purple strip above the museum and the gap underneath it. That’s why the top margin on `#content` is 696 pixels even though the top image is only 656.

| What I’m changing | Where I look |
| --- | --- |
| Owner and report links | `.content div.tablestyle` |
| Fidget’s name | `#badge` gives me 108 pixels across. |
| His greeting | `#mine` gives me 218 pixels. I put a `<br>` before “Even if they ask.” and made that line purple with `#mine b`. |
| Category names | `.content td.tablestyle` lets longer names wrap inside their column. |
| Item borders | `.itemimg` is lavender and `.itemimg:hover` changes it to turquoise. |

</details>

<details>
<summary><strong>What I changed when Neopets wouldn’t save my gallery</strong></summary>

I counted seven opening brackets and 28 closing brackets in the version Neopets rejected. All 21 extras were in my CSS. If you get the same error, check your selectors before you start pulling apart your HTML.

I changed `#content>table` to `#content table` and used `#content table table` to reset the height and spacing on the smaller tables inside it. The next error named `background-clip` and `form`, so I used margins to line up the artwork and `#content .tablestyle table` to style the categories and items.

I used [SunnyNeo’s sample gallery](https://www.sunnyneo.com/galleryexamples.php?id=21) to check the tables. If only one category looks different, I’d check its theme first. [Jellyneo’s gallery guide](https://www.jellyneo.net/?go=galleries) shows where to find those settings.

</details>
