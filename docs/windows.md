# Who Let Me Teach HTML?

[Back to my lookup](../README.md) · [Part 1 — the postcard](tutorial.md) · **Part 2 of 2**

## Next steps — I drew a window. Now what?

The first time you open [my lookup code](../userlookup.html) by itself, you’re going to wonder where my Neopets went. That’s fair. I didn’t put them in the file.

Neopets creates the pet list, account details, collections and trophies when it builds a user lookup. My CSS tells the browser where to put each one. The exact same four measurements that kept a note on the postcard can put your pets inside a window you drew yourself.

## 1. Try my practice background

Download [the window mapper](../measure.html) with **Download raw file** and open it in your browser. I put this practice sheet inside it so you can start without drawing anything.

![Kreludor practice sheet with a wide pink pet window, aqua User Info window, yellow Collections window and lavender trophy window.](practice.png)

Choose **My Neopets**. Drag from the top-left corner of the white space to the bottom-right corner. Stay inside the pink edge. If you miss by a pixel, adjust **Left**, **Top**, **Width** or **Height**. On a keyboard, focus the picture and nudge the box with the arrow keys. Shift moves it ten pixels.

Here’s my answer key. These are measurements on the **840 × 600 image**.

| Artwork | Neopets ID | Left | Top | Width | Height |
| --- | --- | ---: | ---: | ---: | ---: |
| My Neopets | `#userneopets` | 40 | 104 | 760 | 130 |
| User Info | `#userinfo` | 40 | 282 | 366 | 128 |
| Collections | `#usercollections` | 434 | 282 | 366 | 128 |
| Trophies | `#usertrophies` | 40 | 458 | 760 | 104 |

I check by adding. My first box starts at 40 and runs for 760 pixels. That puts the right edge at 800, leaving 40 pixels on the other side. The bottom edge is 104 + 130 = 234. If you counted the pink border, your numbers will be a little bigger.

Select each remaining window, measure it and use **Copy CSS**. The mapper remembers all four while the page is open. Copy the results to a plain-text file before switching pictures or closing the tab.

## 2. Give the artwork a home

On the postcard, I made `#postcard` the starting point. For the lookup I use `#content`, the part of the page below the site header. Neopets already made that for us.

Open [practice.html](../practice.html) beside your measurements. It’s my complete practice snippet for this background. I’ve kept the CSS spaced out so you can see how the parts fit together. Here’s the first rule.

```css
#content {
  position: relative;
  width: 840px;
  min-height: 880px;
  padding: 0;
  margin: auto;
  background: url(https://raw.githubusercontent.com/padahpin/Neopets-Userlookup/main/docs/practice.png) no-repeat left 40px;
}
```

- `position: relative` gives the live windows a common origin. The browser uses the nearest positioned ancestor, just like it did for the Grundo.
- `width` matches the picture at its original size. `margin: auto` centers that box. I’m measuring inside the picture, so the width of my monitor doesn’t enter the math.
- `min-height` holds space for the design and the extra modules underneath. An absolutely positioned panel won’t push the footer down on its own.
- `no-repeat` gives me one copy. `left 40px` starts it flush left and 40 pixels down, leaving space for the lookup title and site links above it.

**Watch that 40.** If you paste the mapper’s measurements directly into this layout, every panel lands 40 pixels too high. The mapper starts at the image’s corner. My CSS starts at the page container’s corner.

## 3. Put real data in the white space

I’m using Collections because the numbers make it easy to spot a mistake. The white box starts at **434 across, 282 down**. Add 40 to 282. Leave the width and height alone.

```css
#usercollections {
  position: absolute;
  left: 434px;
  top: 322px;
  width: 366px !important;
  height: 128px !important;
  overflow: auto;
}
```

Find the matching rule in `practice.html`. I grouped `position` and `overflow` at the top because all my windows use them. The site supplies some sizes directly on the elements. I use `!important` on the dimensions so those sizes don’t stretch a window over the next one. `overflow: auto` lets a longer list scroll.

Do the same math for the rest. The four final `top` values in order are **144, 322, 322 and 498**. Don’t add the 40 a second time if you started from my completed practice file.

I never add a second `<div id="usercollections">`. Two elements with the same ID can leave you styling an empty box while the site’s actual collection sits somewhere else. The ID belongs in the CSS. Neopets supplies the HTML.

## 4. Use your own background

1. Draw the frame at the exact pixel size you want it displayed. Leave solid, readable spaces for the text. If you draw the titles, measure below them. Leave room for a long pet name, the real shield and the scrollbar.
2. Open the mapper, click **Choose my image** and pick your PNG, JPEG, GIF or WebP. It stays on your device. **Actual size** shows individual pixels. **Scroll mode** lets you pan instead of drawing.
3. Measure all four windows. Save your CSS. Open [the practice snippet](../practice.html) in a text editor and work on a copy.
4. Host your artwork somewhere that gives you a direct HTTPS image address. Open that address in a fresh tab. You should see just the image. Replace the address inside `url(...)`. A local file path only works on your own computer.
5. Set the `#content` width to your picture’s real width. Replace each panel’s four measurements with your own. Add your top gap to each `top`. If you leave a horizontal gap too, add it to each `left`.
6. Check the extra row. My practice art ends at 40 + 600 = 640. I leave 18 pixels, so Shop, Neohome and NC Mall start at 658. They’re 200 pixels tall. Another 22 pixels gives me a total of 880. Adjust those positions and widths for your own canvas.
7. If the title is already painted on your frame, you can suppress the matching duplicate header in the practice CSS. If you want editable headings, remove that group of `display: none` rules and use [the header exercise](tutorial.md#6-try-it-on-a-real-neopets-header). Leave the actual data visible.

**Please don’t paste the entire postcard underneath the practice file.** I’d take the color, font or message I liked, bring over just that rule or little bit of HTML and measure a place for it. Both files have their own style blocks and the description has one shared character limit.

## 5. See where I used it on my lookup

My [Opal preview](../art/Padahpin-Opal-Preview.png) is a reference. The [actual frame](../art/Padahpin-Lookup-06.png) measures **960 × 1440**. If I measured the wide preview, I’d be counting a whole lot of wallpaper.

| What I measured on the frame | Image position | CSS position after my 40 px gap | Usable size |
| --- | --- | --- | --- |
| My Neopets | 48, 341 | 48, 381 | 864 × 154 |
| Collections | 310, 1060 | 310, 1100 | 604 × 130 |
| Games & Trophies | 48, 1289 | 48, 1329 | 864 × 103 |

I divided User Info into smaller pieces. My portrait is its own image, my account details and shield come from `#userinfo`, and my bio is a separate `#b` block with a literal **Bio:** label. I can edit a sentence without moving my shield or having to redraw the frame.

For my pet row I kept the original pet links and removed the carousel’s duplicate slides. The real entries sit in a single horizontally scrolling row, each with a centered portrait and details underneath. I adjusted the margins for Gigglehuff. If a different pet’s hat goes missing, start by removing the negative margins on `#bxlist img` and give that portrait more headroom.

## 6. Things I check before I hit Save

| What happened | Where I look first |
| --- | --- |
| Everything moved by exactly the same amount | Check the background’s top gap, padding and the nearest positioned parent. |
| The left window fits but the right one drifts | Check the picture’s original pixel width. Scaling a background on its own leaves the CSS coordinates behind. |
| I drew a gorgeous empty rectangle | Open a lookup on Neopets. A blank browser file can’t supply your account modules. Check the spelling of the ID. |
| A window eats the one below it | Check the height override, padding and `overflow: auto`. Scroll to the very last entry. |
| Something changed after saving | Compare the saved description with your backup. Test the last rule you added on its own and check the filter message. |
| The last few lines vanished | Check the 5,000-character counter. Whitespace, links and image addresses count too. Trim repeated CSS before cutting anything visitors need. |

I check the [current Neopets lookup rules](https://classic.support.neopets.com/hc/en-us/articles/51202419339149-What-rules-should-I-be-aware-of-when-coding-my-Userlookup-Petlookup-and-other-editable-pages) before publishing. Keep your real stats, shield, pet links, collections, trophies, Shop, Gallery, site navigation and Report link available. Keep invitations to other platforms off your own artwork. A picture can carry an invitation even when it isn’t clickable.

Back up the description in [Profile Settings](https://www.neopets.com/settings/profile/), use **Preview Lookup**, and check the smallest screen you use. Fixed artwork can require horizontal scrolling on a phone. I check the first and last pet, click through to my gallery, then make sure I can still reach the last trophy and the footer.

[Back to the postcard](tutorial.md) · [Open my code](../userlookup.html) · [Back to the project](../README.md)
