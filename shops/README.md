# Shops

## N.O.P.E. · Neopian Oddities & Peculiar Exports

> Do we know what half of this stuff does?  
> **N.O.P.E.**

I wanted the shelves behind Gidget to stay full even if I sold the very last thing in my shop, so I stocked them with some of my own artwork. Everything you can actually buy is under **The Goods**. That’s where Neopets puts my stock, prices and the search bar.

**[My Shop Description code](nope/shop.html)** · [Full-size preview](nope/preview.png) · [My artwork](nope/art/) · [Back to my lookup](../README.md)

[![Gidget behind the counter at N.O.P.E. with the search box, a Candychan, 5/6 Lemon Swirl Usul Cake and Boots With The Fir under The Goods.](nope/preview.png)](nope/preview.png)

### Using my shop layout

Make a copy of your current description first. Open [shop.html](nope/shop.html), click **Copy raw file** and paste it into **Shop Description** under **Create/Edit Your Shop**.

I like having my bio right at the bottom of my userlookup code where I can find it, so I did the same thing with Gidget’s information. Her greeting, picture and name are all on the **very last line**.

| What to find | What to change |
| --- | --- |
| `#talk` | Type your greeting here. I used `<br>` where I wanted each line to end and `<b>` around N.O.P.E. to make it bigger and purple. |
| `#keeper` | Change the image address and the name in `alt`. I sized Gidget to 216 × 216 pixels so her wing clears the nameplate. |
| `#plate` | Replace Gidget with the name you want on the counter. |

**I had Transparent checked and still had a white box around Gidget.** That setting only changes the picture Neopets puts on the page. Since I added her to the artwork using `#keeper`, I had to change `753.gif` to `t_753.gif` in my code too.

### Houston, we have a breakage.....

I had six items in my shop and a 30-pixel strip of [my wallpaper](../art/Padahpin-Opal.png) running right through the search bar. If you’re trying to line up your own artwork, this is the bit that made the difference for me.

`#goods` leaves 65 pixels for the heading. **`#goods div`** controls how much of the picture shows behind the search area. I changed that one from 115 to 205 pixels and the frame joined back up without moving the search bar or my stock.

| My artwork | How I used it |
| --- | --- |
| [Top.png](nope/art/Top.png) | I used the first 440 pixels for Gidget’s counter and picked it back up at pixel 500 for **The Goods**. I skipped the row of buttons since Neopets already gives me a menu for my stock, till and sales history. |
| [Extend.png](nope/art/Extend.png) | I repeat this one-pixel strip behind the search box, featured items and stock. |
| [Bottom.png](nope/art/Bottom.png) | I left 44 pixels under the stock so the page links clear my “Thanks for visiting!” sign. |

<details>
<summary><strong>My shop wouldn’t save and I still had 1,655 characters left.</strong></summary>

My editor allows 4,000 characters, so I was well under the limit. If you’re borrowing CSS from your userlookup like I did, check **Customising your shop** in the shop editor. I had to take out `position`, `margin`, `display`, `max-width`, `border-radius` and `gap`.

To line up the speech bubble, I used `padding:66px 0 0 100px` on `#talk div`. That moves the greeting down 66 pixels. Since I centered the text, adding 100 pixels of space on the left moves it 50 pixels to the right.

</details>

<details>
<summary><strong>Changing the colors and getting rid of the white box above the footer</strong></summary>

The little camera on my wallpaper landed right under the N in N.O.P.E. I could barely read my own shop name, so I gave `.bsp-header` a dark purple background and changed the lettering to white. I used `#bsp-report-btn` to turn the existing **Report shop** link into a pink button.

Under **The Goods**, I used `.bsp-item` for the item cards, `.bsp-item:hover` for the turquoise highlight and `.bsp-item__price` for the NP amount.

That white box above the copyright was 1,080 pixels wide. My entire shop is only 960, so I was looking in the wrong place. It was the in-stream video area. I found `#nl-instream-video` and `.nl-instream-video` in [SunnyNeo’s shop layouts](https://sunnyneo.com/shoplayouts.php) and used those two selectors to close up the space without touching the footer links.

</details>
