# Shops

## N.O.P.E. · Neopian Oddities & Peculiar Exports

> Do we know what half of this stuff does?
>
> **N.O.P.E.**

I put Gidget in charge of my shop in Neopia Central. At one point I had a Candychan, 5/6 of a Lemon Swirl Usul Cake and a pair of Boots With The Fir for sale. I have a few questions about who ate the other 1/6 of that cake.

**[My Shop Description code](nope/shop.html)** · [Full-size preview](nope/preview.png) · [My artwork](nope/art/) · [Back to my lookup](../README.md)

[![Gidget sitting at the counter in my purple N.O.P.E. storefront, with the search box and three sample items inside The Goods.](nope/preview.png)](nope/preview.png)

*I used three of my items for this preview. Neopets fills in the search box, stock, prices and page links when you visit my shop.*

### Where I put the code

I keep a copy of my current description before I change anything. Open [shop.html](nope/shop.html), click **Copy raw file** and paste the whole thing into **Shop Description** under **Create/Edit Your Shop**. My CSS starts at the top. Gidget’s greeting, image and name are together on the last line.

My shop editor gives me 4,000 characters. I still had 1,655 left when it refused to save one of my layouts. Turns out I could use `position` and `margin` on my lookup all day long and my shop was having absolutely none of it.

I check **Customising your shop** in the shop editor before I borrow anything from my lookup. In that first version, I had six properties the shop guide flagged. I took out `position`, `margin`, `display`, `max-width`, `border-radius` and `gap`.

For Gidget’s speech bubble, I used `padding:66px 0 0 100px`. The first number moves the text down 66 pixels. The last one adds 100 pixels of space on the left. Since I centered the text in the space that’s left over, it moves 50 pixels to the right. That put it right in the middle of the bubble.

I left the shop management buttons out of the artwork visitors see. Neopets already gives me those when I’m working on my shop.

### I lost the N in N.O.P.E.

Of all the places for the little camera on my wallpaper to land, it picked my shop name. I gave `.bsp-header` a dark purple background, changed the title to white and used turquoise for the link back to my lookup.

I wanted **Report shop** to look like a button. Neopets already has the link and the confirmation window, so I styled `#bsp-report-btn` in pink and gave it a turquoise highlight when you hover over it or tab to it.

### That white box above the copyright line

I went looking for a problem with the bottom of my shop and ended up at the in-stream video. Of course I did. The box measured 1,080 pixels across and my entire shop is only 960!

I found both `#nl-instream-video` and `.nl-instream-video` in [SunnyNeo’s shop layouts](https://sunnyneo.com/shoplayouts.php). My [in-stream version](nope/instream.html) collapses that space, including any video in it. I kept my purple header, the Report shop button and the copyright links. I’ve checked this one in a local mockup. [shop.html](nope/shop.html) is still the copy I know saved on Neopets.

### Why Gidget had a white box around her

I had **Transparent** checked. I also had a second copy of Gidget in my HTML, and that one was using `753.gif`. The checkbox only changes the shopkeeper Neopets puts on the page. I used `t_753.gif` for the one I put behind the counter.

If you’re using your own shopkeeper, change the picture in `#keeper`, the greeting in `#talk` and the name in `#plate`. I sized Gidget to 216 × 216 pixels so her wing clears the nameplate.

### Houston, we have a breakage…

My [Opal wallpaper](../art/Padahpin-Opal.png) managed to make an appearance **inside** The Goods, right through the search box. I had six items in the shop and a 30-pixel break in both sides of the frame.

I gave the heading 65 pixels of space with `#goods`. The little `div` inside it controls how much of the artwork I can see. That’s the one I changed from 115 to 205 pixels. I checked it against the spacing in my screenshot so I could fill the break without moving the search box or my stock.

| Artwork | How I use it |
| --- | --- |
| [Top.png](nope/art/Top.png) | I use the first 440 pixels for the counter. I pick the image back up at pixel 500 for The Goods, skipping the row of empty buttons. |
| [Extend.png](nope/art/Extend.png) | This one really is only **one pixel tall**. I repeat it down the sides for every row of stock. |
| [Bottom.png](nope/art/Bottom.png) | I leave 44 pixels below the stock so the page links clear my “Thanks for visiting!” sign. |

When I want to change the colors, I use `.bsp-item` for the cards, `.bsp-item:hover` for the card under my mouse, and `.bsp-item__price` for the Neopoints. I keep those separate from my artwork so I can change the prices from purple to pink without opening an image editor.
