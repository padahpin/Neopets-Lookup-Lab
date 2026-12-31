# Who Let Me Teach HTML?

[Back to my lookup](../README.md) · [Part 1 — the postcard](tutorial.md) · **Part 2 of 2**

## Next steps — Fit your Neopets information into your own artwork

If you open [my lookup code](../userlookup.html) and search for Gigglehuff, you won’t find the name anywhere in the file. Neopets already supplies the list of pets on my account, so all I needed to do was tell the browser where that list belongs on my background and how much room I’d left for it.

In the first lesson, you positioned the note on the postcard using `left`, `top`, `width` and `height`. We’ll use those same four measurements to fit the sections Neopets provides into the windows on a practice background, then go through what you’ll need to change for your own artwork.

## 1. Measure the windows on Kreludor

![A finished Kreludor lookup with a Purple Grundo overlooking the windows for pets, account details, collections and trophies.](kreludor-example.png)

I put together two views of the same layout so you can see what belongs in the artwork and what Neopets fills in for you. The names and stats in the **Finished example** are fictional. If you compare it with the [empty background](practice.png), you’ll see that the Purple Grundo and the gold frames stay in place while the pets and account information disappear.

Open [the window mapper](../measure.html) on GitHub, select **Download raw file** and open the saved file in your browser. Everything you need for this exercise is in that file, so you can work offline without signing in to Neopets.

1. In **Finished example**, select any of the four windows to see the CSS I used to position it on the artwork. Compare the height of **My Neopets** with **Trophies** and notice how much room the pet names and stats need below the portraits.
2. Switch to **Empty windows** and choose **My Neopets**. Drag from the top-left corner of the ivory area to the bottom-right corner, leaving the gold frame outside your selection.
3. Compare your outline with the edges of the window. The mapper shows how far off your measurements are, so you can adjust **Left**, **Top**, **Width** and **Height** individually. With the picture selected, the arrow keys move the box one pixel at a time, or ten if you hold Shift.
4. Switch back to **Finished example** to compare the two views. The mapper keeps your measurements as you switch, so you can return to **Empty windows** and measure User Info, Collections and Trophies the same way.

Here are the measurements I used for the **920 × 1040** background.

| Artwork | Neopets ID | Left | Top | Width | Height |
| --- | --- | ---: | ---: | ---: | ---: |
| My Neopets | `#userneopets` | 48 | 352 | 824 | 176 |
| User Info | `#userinfo` | 48 | 600 | 392 | 180 |
| Collections | `#usercollections` | 480 | 600 | 392 | 180 |
| Trophies | `#usertrophies` | 48 | 852 | 824 | 132 |

To check the width of the pet window, add its left margin of 48 pixels to its width of 824 pixels. The right edge should land at 872, leaving the same 48 pixels on either side. You can check the bottom edge the same way by adding the height to the top position (352 + 176 = 528).

Select **Copy CSS** and save the results in a plain-text file before you load a different image or close the tab. You’ll need those numbers for the next step.

## 2. Position the background

On the postcard, the browser measured the stamp’s position from the corner of `#postcard`. For the practice lookup, I used `#content`, the part of the Neopets page that holds the profile, as the starting point for both the background and the sections that sit over it.

Open [practice.html](../practice.html) alongside your measurements and take a look at the first rule.

```css
#content {
  position: relative;
  width: 920px;
  min-height: 1320px;
  padding: 0;
  margin: auto;
  background: url(https://raw.githubusercontent.com/padahpin/Neopets-Lookup-Lab/main/docs/practice.png) no-repeat left 40px;
}
```

- `position: relative` makes `#content` the reference point for the sections positioned inside it, just as `#scene` was for the Grundo.
- `width` matches the original width of the artwork, and `margin: auto` centers the layout. That way the distance between a window and the edge of the artwork stays the same as the browser gets wider.
- `min-height` reserves space for the artwork and the sections below it because absolutely positioned sections don’t push the footer down on their own.
- `no-repeat` keeps the background from repeating, and `left 40px` lines it up with the left edge of `#content` while leaving 40 pixels at the top for the page title and links.

**Where the extra 40 pixels come in**

The mapper measures from the top of the image, but the browser measures from the top of `#content`. Since I left a 40-pixel space above the image, I need to add 40 to each `top` value from the mapper. Otherwise, every section will sit 40 pixels above its window.

## 3. Fit Collections into its window

The Collections window starts 480 pixels from the left and 600 pixels from the top of the artwork. Adding the 40-pixel gap brings `top` to `640px`, while the left position, width and height stay the same.

```css
#usercollections {
  position: absolute;
  left: 480px;
  top: 640px;
  width: 392px !important;
  height: 180px !important;
  overflow: auto;
}
```

In `practice.html`, I grouped `position` and `overflow` together near the top because they’re the same for all four windows. I used `!important` on the width and height to override the dimensions Neopets supplies and `overflow: auto` so visitors can scroll through the rest of a collection if it doesn’t fit.

Try calculating the remaining `top` values before checking them against the practice file. In the order shown in the table, you should have **392, 640, 640 and 892**. User Info and Collections share the same `top` value because they sit side by side. The practice file already includes the 40-pixel gap.

Neopets creates the HTML for Collections, so you only need to use `#usercollections` in your CSS. Adding a second `<div id="usercollections">` would give two sections the same ID and could leave you with an empty box where you expected to see your collection.

## 4. Use your own background

1. Draw your frame at the size you want it to appear on your lookup. Leave enough space for a long pet name, your shield and a scrollbar. If you include the headings in the artwork, measure the space below the lettering.
2. In the mapper, select **Choose my image** and open your PNG, JPEG, GIF or WebP. The image stays on your device. Use **Actual size** to see individual pixels and **Scroll mode** to move around a larger image without drawing a new selection.
3. Measure all four windows and save the CSS before opening a copy of [the practice snippet](../practice.html) in your text editor.
4. Upload your background to an image host and replace the address inside `url(...)` with a direct HTTPS link. Open the link in a separate tab to make sure it displays the image by itself. A file path on your computer won’t work for anyone else.
5. Set the width of `#content` to match your image and replace the four measurements for each section with your own. Add the gap above your background to each `top` value. If you left a gap on the left as well, add that distance to each `left` value.
6. Allow room below the artwork for Shop, Neohome and NC Mall. The Kreludor background ends 1,080 pixels down from the top of `#content` (40 + 1,040), and I left 20 pixels before starting that row at 1,100. With 200 pixels for the row and another 20 underneath, the minimum height for `#content` comes to 1,320 pixels.
7. I hid the four standard headings in the practice CSS because I’d already included them in the artwork. If you prefer to edit the headings in CSS, remove the `display: none` rule for those headers and follow [the header exercise](tutorial.md#6-try-it-on-a-real-neopets-header). Keep the information under each heading visible.

To use a font or color you liked on the postcard, copy the relevant settings into the rule for the section you want to change. For example, you can use the `font-family` and `color` from `#note h3` on a Neopets header. Copying only the settings you need leaves more of the 5,000 characters available for the rest of your lookup.

## 5. See where I used it on my lookup

I used the [960 × 1440 frame](../art/Padahpin-Lookup-06.png) for these measurements because the wider [Opal preview](../art/Padahpin-Opal-Preview.png) includes wallpaper on both sides. Measuring from the edge of that preview would put every section too far to the right.

The practice file uses `left` and `top`, while my personal lookup uses CSS Grid. I left the same 40 pixels above the artwork in the first row of the grid. Since the second row starts where the frame begins, I can use the image measurements directly as margins. For **My Neopets**, `margin:341px 0 0 48px` puts the window 341 pixels below the top of the frame, or 381 pixels below the top of `#content`.

| What I measured on the frame | Image position | Position within `#content` | Usable size |
| --- | --- | --- | --- |
| My Neopets | 48, 341 | 48, 381 | 864 × 154 |
| Collections | 310, 1060 | 310, 1100 | 604 × 130 |
| Games & Trophies | 48, 1289 | 48, 1329 | 864 × 103 |

For **User Info**, I placed my portrait on the left and used `#userinfo` for the account details and shield on the right. My bio sits below them in a separate `#b` block so I can edit the text after **Bio:** without changing the position of my shield.

In **My Neopets**, I kept the carousel and used `object-fit: cover` on `#bxlist img` to fit Gigglehuff above the name and stats. If you’d like to see the whole square portrait, try `object-fit: contain` and compare how much space you have on either side of your pet.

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

[Back to the postcard](tutorial.md) · [Open my code](../userlookup.html) · [Back to my lookup](../README.md)
