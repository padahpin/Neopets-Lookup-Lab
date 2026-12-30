# Who Let Me Teach HTML?

[Back to my lookup](../README.md) · [Part 1 — the postcard](tutorial.md) · **Part 2 of 2**

## Next steps — Fit your Neopets information into your own artwork

If you open [my lookup code](../userlookup.html) and search for Gigglehuff, you won’t find the name anywhere in the file. Neopets already supplies the list of pets on my account, so all I needed to do was tell the browser where that list belongs on my background and how much room I’d left for it.

In the first lesson, you positioned the note on the postcard using `left`, `top`, `width` and `height`. We’ll use those same four measurements to fit the sections Neopets provides into the windows on a practice background, then go through what you’ll need to change for your own artwork.

## 1. Try my practice background

Open [the window mapper](../measure.html) on GitHub, select **Download raw file** and open the saved file in your browser. I included the practice background below so you can check your measurements against mine before switching to your own image.

![Kreludor practice sheet with a wide pink pet window, aqua User Info window, yellow Collections window and lavender trophy window.](practice.png)

Choose **My Neopets** and drag from the top-left corner of the white area to the bottom-right corner, keeping the pink border outside your selection. You can adjust **Left**, **Top**, **Width** and **Height** individually or use the arrow keys while the picture has focus. Hold Shift as you press an arrow key to move the selection ten pixels at a time.

Here are the measurements I used for the **840 × 600** practice background.

| Artwork | Neopets ID | Left | Top | Width | Height |
| --- | --- | ---: | ---: | ---: | ---: |
| My Neopets | `#userneopets` | 40 | 104 | 760 | 130 |
| User Info | `#userinfo` | 40 | 282 | 366 | 128 |
| Collections | `#usercollections` | 434 | 282 | 366 | 128 |
| Trophies | `#usertrophies` | 40 | 458 | 760 | 104 |

To check the width of the first window, add its left margin of 40 pixels to its width of 760 pixels. The right edge should land at 800, leaving the same 40 pixels on either side. You can check the bottom edge the same way by adding the height to the top position (104 + 130 = 234). If your window is a little larger, check whether you included the pink border.

Once you’ve measured the remaining windows, select **Copy CSS** and save the results in a plain-text file. The mapper keeps all four measurements until you switch pictures or close the tab.

## 2. Position the background

On the postcard, the browser measured the stamp’s position from the corner of `#postcard`. For my lookup, I used `#content`, the part of the Neopets page that holds the profile, as the starting point for both the background and the sections that sit over it.

Open [practice.html](../practice.html) alongside your measurements and take a look at the first rule.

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

- `position: relative` makes `#content` the reference point for the sections positioned inside it, just as `#scene` was for the Grundo.
- `width` matches the original width of the artwork, and `margin: auto` centers the layout. That way the distance between a window and the edge of the artwork stays the same as the browser gets wider.
- `min-height` reserves space for the artwork and the sections below it because absolutely positioned sections don’t push the footer down on their own.
- `no-repeat` keeps the background from repeating, and `left 40px` lines it up with the left edge of `#content` while leaving 40 pixels at the top for the page title and links.

**Where the extra 40 pixels come in**

The mapper measures from the top of the image, but the browser measures from the top of `#content`. Since I left a 40-pixel space above the image, I need to add 40 to each `top` value from the mapper. Otherwise, every section will sit 40 pixels above its window.

## 3. Fit Collections into its window

The Collections window starts 434 pixels from the left and 282 pixels from the top of the artwork. Adding the 40-pixel gap brings `top` to `322px`, while the left position, width and height stay the same.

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

In `practice.html`, I grouped `position` and `overflow` together near the top because they’re the same for all four windows. I used `!important` on the width and height to override the dimensions Neopets supplies and `overflow: auto` so visitors can scroll through the rest of a collection if it doesn’t fit.

Try calculating the remaining `top` values before checking them against the practice file. In the order shown in the table, you should have **144, 322, 322 and 498**. The practice file already includes the 40-pixel gap.

Neopets creates the HTML for Collections, so you only need to use `#usercollections` in your CSS. Adding a second `<div id="usercollections">` would give two sections the same ID and could leave you with an empty box where you expected to see your collection.

## 4. Use your own background

1. Draw your frame at the size you want it to appear on your lookup. Leave enough space for a long pet name, your shield and a scrollbar. If you include the headings in the artwork, measure the space below the lettering.
2. In the mapper, select **Choose my image** and open your PNG, JPEG, GIF or WebP. The image stays on your device. Use **Actual size** to see individual pixels and **Scroll mode** to move around a larger image without drawing a new selection.
3. Measure all four windows and save the CSS before opening a copy of [the practice snippet](../practice.html) in your text editor.
4. Upload your background to an image host and replace the address inside `url(...)` with a direct HTTPS link. Open the link in a separate tab to make sure it displays the image by itself. A file path on your computer won’t work for anyone else.
5. Set the width of `#content` to match your image and replace the four measurements for each section with your own. Add the gap above your background to each `top` value. If you left a gap on the left as well, add that distance to each `left` value.
6. Allow room below the artwork for Shop, Neohome and NC Mall. My practice background ends 640 pixels down the page (40 + 600), and I left another 18 pixels before starting that row at 658. With 200 pixels for the row and 22 pixels underneath it, the minimum height for `#content` comes to 880 pixels.
7. I hid the four standard headings in the practice CSS because I’d already included them in the artwork. If you prefer to edit the headings in CSS, remove the `display: none` rule for those headers and follow [the header exercise](tutorial.md#6-try-it-on-a-real-neopets-header). Keep the information under each heading visible.

To use a font or color you liked on the postcard, copy the relevant settings into the rule for the section you want to change. For example, you can use the `font-family` and `color` from `#note h3` on a Neopets header. Copying only the settings you need leaves more of the 5,000 characters available for the rest of your lookup.

## 5. See where I used it on my lookup

I used the [960 × 1440 frame](../art/Padahpin-Lookup-06.png) for these measurements because the wider [Opal preview](../art/Padahpin-Opal-Preview.png) includes wallpaper on both sides. Measuring from the edge of that preview would put every section too far to the right.

| What I measured on the frame | Image position | CSS position after my 40 px gap | Usable size |
| --- | --- | --- | --- |
| My Neopets | 48, 341 | 48, 381 | 864 × 154 |
| Collections | 310, 1060 | 310, 1100 | 604 × 130 |
| Games & Trophies | 48, 1289 | 48, 1329 | 864 × 103 |

For **User Info**, I placed my portrait on the left and used `#userinfo` for the account details and shield on the right. My bio sits below them in a separate `#b` block so I can edit the text after **Bio:** without changing the position of my shield.

In **My Neopets**, I hid the duplicate slides from the carousel and kept each pet’s original link, with the name and stats below the portrait. I adjusted the margins on `#bxlist img` to fit Gigglehuff. If the top of your pet’s customization gets cut off, try removing the negative margins and allowing more height for the row.

## 6. Check your lookup before saving

| What happened | Where I look first |
| --- | --- |
| Everything moved by exactly the same amount | Check the background’s top gap, padding and the nearest positioned parent. |
| The left window fits but the right one drifts | Check the picture’s original pixel width. Scaling a background on its own leaves the CSS coordinates behind. |
| The artwork shows up but a window is empty | A local file can’t display your account information. If the window is empty in Preview Lookup, check the spelling of the section ID. |
| One section overlaps the next | Check the height override, padding and `overflow: auto`. Scroll to the very last entry. |
| Something changed after saving | Compare the saved description with your backup. Test the last rule you added on its own and check the filter message. |
| The last few lines vanished | Check the 5,000-character counter. Whitespace, links and image addresses count too. Trim repeated CSS before cutting anything visitors need. |

Review the [Neopets lookup rules](https://classic.support.neopets.com/hc/en-us/articles/51202419339149-What-rules-should-I-be-aware-of-when-coding-my-Userlookup-Petlookup-and-other-editable-pages) before publishing. Keep your real stats, shield, pet links, collections, trophies, Shop, Gallery, site navigation and Report link available. Check the artwork for invitations to other platforms as well, since those can appear in an image even without a link.

Before you replace your description in [Profile Settings](https://www.neopets.com/settings/profile/), save a copy and use **Preview Lookup** to check the new layout. Try it on the smallest screen you use, since a fixed background can require sideways scrolling on a phone. Make sure you can reach the first and last pet, open your gallery and scroll all the way to the last trophy and the footer.

[Back to the postcard](tutorial.md) · [Open my code](../userlookup.html) · [Back to the project](../README.md)
