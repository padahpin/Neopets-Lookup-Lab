# Who Let Me Teach HTML?

[Back to my lookup](../README.md) · **Part 1 of 2** · [Next steps — fit the windows](windows.md)

Take a look at the stamp in the upper right corner of my postcard from Kreludor. I used CSS to line up the postmark with the edge of the stamp the same way I lined up my pets, bio and trophies with the windows on my lookup.

We’ll start by editing the heading and message, changing the fonts and colors, and adding a link to your gallery. Once you’re happy with the wording, I’ll show you how to move the stamp and the Purple Grundo independently and keep a longer message from running off the bottom of the card.

![A postcard with a Purple Grundo on Kreludor, a 25 NP stamp, a circular Kreludor postmark and a note about buying too many Booktastic Books.](postcard.png)

## Open the postcard

If you’d like to see the changes as you make them, open [the postcard editor](../postcard.html) on GitHub, select **Download raw file** and open the saved file in your browser. The editor runs on your computer and needs an internet connection to load the Neopets artwork. When you’re ready to use the card, copy just the code the editor generates.

To follow along in the code, download [starter.html](../starter.html) the same way and open it in both a plain-text editor and your browser. Save your edits in the text file, then refresh the browser to see how they look. If you’re using Windows, check that the file name ends in `.html` instead of `.html.txt`.

## 1. Change what the card says

Near the bottom of the starter file, look for the heading and the first paragraph of the message.

```html
<h3>I blame the Grundo.</h3>
<p>I came up here for one book. ONE. Apparently I collect Booktastic Books now.</p>
```

The `<h3>` and `</h3>` tags mark the beginning and end of the heading, and the `<p>` and `</p>` tags do the same for a paragraph. Try replacing just the words between each pair of tags with a message of your own, or use this example.

```html
<h3>My gallery is full.</h3>
<p>Obviously, I need a bigger gallery.</p>
```

If you want to emphasize part of a sentence, try adding `<strong>one more plushie</strong>` to your message. You can also use `<br>` to start a new line within the same paragraph. On the picture side of the card, I used `<h2>` for the greeting and styled `<strong>` separately for the KRELUDOR lettering.

When you save and refresh, the new message should appear in the same space as the original. If a longer heading wraps onto a second line, try adjusting the font size in the next step.

## 2. Change how the words look

To change the heading above the message, find this rule between the `<style>` and `</style>` tags near the top of the file.

```css
#note h3 {
  margin: 0;
  color: #692175;
  font-family: Georgia, serif;
  font-size: 24px;
  font-weight: bold;
  line-height: 30px;
}
```

I gave the message its own ID in the HTML with `<div id="note">`. In the CSS, `#note` refers to that ID and the space before `h3` tells the browser to look for a heading inside it. That’s how I can change the heading above the message without changing the greeting over the Grundo. Each setting inside the braces ends with a semicolon.

Try changing one setting at a time so you can see how much room the text takes up on the card.

| I want to change… | What I’d edit | What to watch |
| --- | --- | --- |
| The heading font | In `#note h3`, use `font-family: Verdana, Arial, sans-serif;` | The browser tries each font in order. Put quotes around names like `"Trebuchet MS"`. |
| The size and weight | Set `font-size: 21px;` and try `font-weight: normal;` | A wider font can take up more room at a smaller size. |
| The heading color | Set `color: #145850;` | The heading turns teal. The paragraphs keep their own color. |
| The body text | In `#postcard`, try `font-family: Georgia, serif;`, `font-size: 16px;` and `line-height: 23px;` | The paragraphs inherit those settings. The heading has its own rule. |
| The paper | In `#postcard`, change `background: #fff9e9;` to `background: #e7f9f6;` | Check the address, message, postmark and link against the new paper. |
| The gap between paragraphs | In `#note p`, change `margin: 8px 0;` to `margin: 4px 0;` | The first number controls top and bottom. The second controls left and right. |
| The edge of the card | Try `border: 6px double #145850;` | Width, line style and color go in that order. |

The three pairs of digits in a color code like `#145850` set the amounts of red, green and blue. You can use the same code for text, borders and backgrounds. If you change the paper color, check that you can still read the smallest print on the postmark.

**Spacing inside and outside the note**

I used `margin` to leave space between paragraphs. To leave a little room between the writing and the edge of the note, try adding `padding: 6px;` to `#note`. With the sizing in this file, the extra six pixels on each side make the note 12 pixels wider and taller. To keep the outside edges where they were, reduce the width from 335 to 323 pixels and the height from 185 to 173 pixels. Undo those three changes before measuring the card.

## 3. Change the link and the pictures

```html
<a href="https://www.neopets.com/moon/">Meet me on Kreludor</a>
```

To link to your gallery, replace the address in `href` with `/gallery/?gu=YOUR_USERNAME`, substituting your Neopets username for `YOUR_USERNAME`. Change “Meet me on Kreludor” to the words you want visitors to click. The new address starts with `/`, so it needs to be opened from a page on Neopets to lead to your gallery.

I underlined the link in `#note a` and gave it a second color in `#note a:hover` and `#note a:focus` so you can see which link you’ve selected with your mouse or keyboard.

The landscape is the background of `#scene`, while the Grundo and the stamp each have their own `<img>` tag. That lets me move either picture independently. If you’d like to use a different stamp, find `<img id="stamp"` and replace `src` with the direct address of an image you have permission to use. Update `alt` with a short description of the new picture.

## 4. Lock the stamp to the corner

When I say I’ve locked the stamp to the postcard, I mean that the stamp keeps the same distance from the edges of the card even as the card moves across the screen. I set `position: relative;` on `#postcard` and included `#stamp` in the shared `position: absolute;` rule near the top of the file. Since the stamp is inside the postcard, the browser measures its position from the inside edge of the card’s border.

```css
#stamp {
  left: 580px;
  top: 18px;
  width: 80px;
  height: 80px;
}
```

The top-left corner of the stamp sits 580 pixels from the left edge of the card and 18 pixels from the top. The card is 680 pixels wide, so once you allow for the 80-pixel stamp, you have 20 pixels of paper left on the right.

**Move the stamp.** Change `left` to `540px` and `top` to `34px` to move the stamp 40 pixels to the left and 16 pixels down. Notice how much of the stamp the postmark now covers, then put the stamp back at `580px` and `18px`.

**Move the Grundo.** In `#grundo`, change `left: 47px;` to `left: 67px;`. The Grundo moves 20 pixels to the right, but if you measure from the edge of the card, you’ll get 79 pixels. That’s because the nearest positioned container is `#scene`, which already sits 12 pixels inside the postcard.

## 5. Find the edge of a window

To see how much space I allowed for the message, temporarily add these two lines inside the existing `#note` rule.

```css
outline: 2px dashed #a61558;
background: #fae7ee;
```

![The note has a dashed pink outline. The heading is teal, the stamp sits farther left and the postmark stayed put.](positions.png)

The outline marks a window 335 pixels wide and 185 pixels tall, beginning 321 pixels from the left edge of the card and 129 pixels from the top. Copy one of the paragraphs a few times until the message no longer fits. With `overflow: auto;` in place, you can scroll through the rest of the message without moving the stamp or address. Remove the extra paragraphs and both test styles when you’re finished.

## 6. Try it on a real Neopets header

You can use the same font and color settings on the headings Neopets adds to your lookup. To try them on **My Neopets**, add this rule just above `</style>` in the starter file.

```css
#userneopets .contentModuleHeader,
#userneopets .contentModuleHeaderAlt {
  background: #38225d;
  color: #fff9e9;
  font-family: Verdana, Arial, sans-serif;
  font-size: 16px;
  font-weight: bold;
  text-align: center;
  padding: 5px;
}
```

The dot before each header name selects a class, and the comma lets both classes share the same settings. I included `#userneopets` on both lines to limit the change to the pet section. To style **Collections** instead, replace `#userneopets` with `#usercollections` on both lines.

You’ll see the change when you preview a lookup that displays the standard Neopets headings. On my layout, the lettering is part of the artwork, so I’d have to edit the image itself to change those headings.

## Before you save anything

1. In [Profile Settings](https://www.neopets.com/settings/profile/), find **Customise Your Profile** and save a copy of your entire current description in a separate plain-text file.
2. Paste the edited postcard code, including the style block. Leave room under the **5,000-character limit** because Neopets can add characters when it formats your code. Keep personal details out of the message and address.
3. Select **Preview Lookup** to check the address, link, stamp, heading and last line of the note. Make sure visitors can still see your account information and reach the site navigation and Report link. If Neopets returns an error, keep your backup while you review the message. A local preview can show you the layout but can’t test the site’s filters.
4. Select **Save Changes** when you’re ready to publish. If you need to restore the previous version, paste your backup into the same box and save it again.

**[Next steps — use your own artwork and put Neopets in the windows →](windows.md)**

I used Neopets’ [Kreludor landscape](https://portal.neopets.com/images/lands/kreludor.png), [Purple Grundo artwork](https://images.neopets.com/themes/018_prpl_f65b1/rotations/1.png) and [Purple Grundo Stamp](https://images.neopets.com/items/stamp_space_grundo.gif). I made the Kreludor postmark with CSS.
