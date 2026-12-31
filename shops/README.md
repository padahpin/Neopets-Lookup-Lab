# Shops

## N.O.P.E. · Neopian Oddities & Peculiar Exports

If you open the original artwork, you’ll see a row of buttons under Gidget’s name that I left out of the finished layout. When I’m in my shop, I have links to my stock, till and sales history. You wouldn’t see those same links if you came to buy something, so I let Neopets handle that menu.

[Shop Description code](nope/shop.html) · [Full-size preview](nope/preview.png) · [Shop artwork](nope/art/) · [Back to my user lookup](../README.md)

[![Gidget at the counter with the search bar and stock under The Goods.](nope/preview.png)](nope/preview.png)

## Setting up my shop

Save a copy of your current shop description first. Open [shop.html](nope/shop.html), select **Copy raw file** and paste the code into **Shop Description** under **Create/Edit Your Shop**.

I put Gidget’s greeting, picture and name on the very last line so I can change any of the three without searching through the CSS.

| If you’re changing… | What I used for Gidget |
| --- | --- |
| The greeting | `#talk` contains the text. I used `<br>` to put **N.O.P.E.** on its own line and `#talk b` to change the size and color. |
| The shopkeeper | In `#keeper`, I linked directly to Gidget’s picture on Neopets and set it to display at 216 × 216 pixels. If you change shopkeepers, update the image address and the name in `alt` too. |
| The name on the counter | `#plate` contains the name you see under her picture. |

I hid the standard shopkeeper section (`.bsp-hero`) so I could put Gidget behind the counter without having her show up twice. The **Transparent** setting applies to the picture in that hidden section. That’s why I still had a white box around Gidget until I changed the link in my Shop Description from `753.gif` to `t_753.gif`, the transparent version on `images.neopets.com`.

The preview above uses an enlarged screenshot of Gidget. The shop code loads her GIF directly from Neopets.

For the speech bubble I used `padding:66px 0 0 100px` on `#talk div`. The 66 pixels move the wording down. The text is centered, so adding 100 pixels of padding on the left shifts the center 50 pixels to the right.

## Fixing the gap behind the search bar

When I had six items in my shop, I could see a strip of [my wallpaper](../art/Padahpin-Opal.png) about 30 pixels high running right through the search bar.

There are two heights in the CSS for **The Goods**. Increasing the height of `#goods` pushes the stock down. I needed the search bar and the items to stay where they were, so I left `#goods` at 65 pixels and changed the height of `#goods div` from 115 to 205 pixels. That extended the background behind the search bar and closed the gap.

| File | How I lined it up |
| --- | --- |
| [Top.png](nope/art/Top.png) | I used the first 440 pixels for the counter. The background for **The Goods** starts at pixel 500, which skips the row of buttons in the artwork. |
| [Extend.png](nope/art/Extend.png) | This strip is 960 pixels wide and one pixel high. It repeats down the sides of the search area, featured items and stock. |
| [Bottom.png](nope/art/Bottom.png) | I left 44 pixels below the stock for the bottom of the frame so the page links clear the sign. |

## What I changed in the shop CSS

I could save “Under Construction” in my shop description, but when I pasted the code in, Neopets wouldn’t save it. I still had 1,655 characters left and the error didn’t say which part it rejected. If you’re adapting a layout from your user lookup, check **Customising your shop** in the shop editor first. It lists restrictions on `position`, `margin`, `display`, `max-width`, `border-radius` and `gap`.

One of the cameras on my wallpaper was directly behind my shop name and made it hard to read. I gave `.bsp-header` a dark purple background with white lettering and styled the existing **Report shop** link as a pink button using `#bsp-report-btn`.

The white box that showed up above the footer was 1,080 pixels wide and my shop was only 960. It turned out to be the in-stream video area. I closed up that space with `#nl-instream-video` and `.nl-instream-video`. The copyright and footer links are still in place.

Under **The Goods**, I used `.bsp-item` for the item cards, `.bsp-item:hover` for the turquoise highlight and `.bsp-item__price` for the NP amount.

[SunnyNeo’s shop layouts](https://sunnyneo.com/shoplayouts.php) · [My gallery layout](../gallery/)
