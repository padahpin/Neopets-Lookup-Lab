# Who Let Me Teach HTML?

[Back to my lookup](../README.md) · **Part 1 of 2** · [Next steps — fit the windows](windows.md)

I’ll show you how I got my pets, bio and trophies to stay where I drew the windows. We’re starting with a stamp.

## I brought you a postcard. You’re going to move the stamp.

I could give you my entire lookup and tell you to change a few numbers. That sounds great until you try to move a stamp and somehow move your whole page three inches to the left.

On this postcard from Kreludor, you’ll change the message, fonts and colors, move the Grundo and give the note a window of its own. In the second lesson, we’ll use the same trick to put your pets inside your artwork.

![A postcard with a Purple Grundo on Kreludor, a 25 NP stamp, a circular Kreludor postmark and a note about buying too many Booktastic Books.](postcard.png)

## Open the postcard

**Want to play with it first?** Open [the postcard editor](../postcard.html), click **Download raw file** and open the downloaded HTML in a browser. Try a few changes and watch the code update. The pictures load from Neopets, so stay online. The editor runs on your computer. Only the short piece of code it gives you belongs in your profile.

**Want to type it yourself?** Download [starter.html](../starter.html) the same way. Open it in a browser and a plain-text editor at the same time. I save in the editor and refresh in the browser after each change. If you’re on Windows, check that the filename ends in `.html`. I have yet to convince a browser that `.html.txt` is close enough.

## 1. Change what the card says

Scroll to the bottom of the starter. These are the actual words on my card.

```html
<h3>I blame the Grundo.</h3>
<p>I came up here for one book. ONE. Apparently I collect Booktastic Books now.</p>
```

In HTML, the opening tag tells the browser what a piece of content is. The closing tag has a slash. The words between them are yours to change. Try this.

```html
<h3>My gallery is full.</h3>
<p>Obviously, I need a bigger gallery.</p>
```

The **heading** is the `h3`. Each `p` starts a **paragraph**. Put `<strong>one more plushie</strong>` inside a paragraph to emphasize those words. Use `<br>` for a line break inside the same thought. On the picture side, `h2` is my greeting and `strong` is the big KRELUDOR lettering.

Save and refresh. The words changed. The Grundo stayed put. Good.

## 2. Change how the words look

The CSS lives between `<style>` and `</style>`. Find this rule in the starter.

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

I read that first line as “find my note, then find the heading inside it.” In the HTML, the note starts with `<div id="note">`. The `#` in the CSS points to that ID. The space between `#note` and `h3` means “inside.” Each setting goes between the braces and ends with a semicolon.

Try one edit at a time. If you like one, keep it.

| I want to change… | What I’d edit | What to watch |
| --- | --- | --- |
| The heading font | In `#note h3`, use `font-family: Verdana, Arial, sans-serif;` | The browser tries each font in order. Put quotes around names like `"Trebuchet MS"`. |
| The size and weight | Set `font-size: 21px;` and try `font-weight: normal;` | A wider font can take up more room at a smaller size. |
| The heading color | Set `color: #145850;` | The heading turns teal. The paragraphs keep their own color. |
| The body text | In `#postcard`, try `font-family: Georgia, serif;`, `font-size: 16px;` and `line-height: 23px;` | The paragraphs inherit those settings. The heading has its own rule. |
| The paper | In `#postcard`, change `background: #fff9e9;` to `background: #e7f9f6;` | Check the address, message, postmark and link against the new paper. |
| The gap between paragraphs | In `#note p`, change `margin: 8px 0;` to `margin: 4px 0;` | The first number controls top and bottom. The second controls left and right. |
| The edge of the card | Try `border: 6px double #145850;` | Width, line style and color go in that order. |

A color like `#145850` uses three pairs of digits for red, green and blue. The same value works for letters, backgrounds and borders. I keep the letters dark on light paper, especially at small sizes.

**Margin or padding?** Margin leaves space outside the box. Padding adds room inside it. Try `padding: 6px;` in `#note`. With this starter’s sizing, the note just got 12 pixels wider and taller. Change its width from 335 to 323 and its height from 185 to 173 to keep the same outside edges. Undo those three edits before the measuring exercise.

## 3. Give the link and picture a job

```html
<a href="https://www.neopets.com/moon/">Meet me on Kreludor</a>
```

The words between the tags are clickable. The address in `href` is where you land. To send someone to your gallery, use `/gallery/?gu=YOUR_USERNAME` and replace `YOUR_USERNAME` with your Neopets username. A link beginning with `/` expects you to be on Neopets. Test that one there.

In the CSS, `#note a` styles the link. I underline mine so you can spot it without guessing which color means clickable. `:hover` changes it under a pointer and `:focus` changes it when you tab to it.

Find `<img id="stamp"` in the HTML. The `src` is a direct image address. The `alt` describes the picture if it doesn’t load. Use an image you’re allowed to use and update both when you swap it. The moon is a CSS background on `#scene`. The Grundo and the stamp are separate images. That’s why I can move one without dragging the moon along with it.

## 4. Lock the stamp to the corner

Find `position: relative;` in `#postcard`. That makes the card the reference point. My `#stamp` is **inside** the card, and the shared rule near the top gives it `position: absolute;`. This is what I mean by locking something in place.

```css
#stamp {
  left: 580px;
  top: 18px;
  width: 80px;
  height: 80px;
}
```

Start at the inside of the card’s upper-left border. Go 580 pixels right, then 18 down. That’s the stamp’s top-left corner. The card is 680 pixels wide. Subtract 580 and another 80 for the stamp itself and I have 20 pixels of paper left on the right.

**Your turn.** Change `left` to 540 and `top` to 34. The stamp moves 40 pixels left and 16 down. The postmark stays where it was. Put the stamp back at 580 and 18 when you’re done.

**Now move the Grundo.** Change `#grundo` from `left: 47px;` to `left: 67px;`. It moves 20 pixels right. Its nearest positioned parent is `#scene`, which starts 12 pixels inside the card. The Grundo’s new left edge is 79 pixels from the card’s origin. If your measurements are off by exactly one border or inset, check which box you’re measuring from.

## 5. Find the edge of a window

Add these lines inside the existing `#note` rule for a quick local test.

```css
outline: 2px dashed #a61558;
background: #fae7ee;
```

![The note has a dashed pink outline. The heading is teal, the stamp sits farther left and the postmark stayed put.](positions.png)

My message starts at 321 across and 129 down. It gets 335 × 185 pixels. Duplicate a paragraph a few times. The message scrolls inside the outline because it has `overflow: auto;`. The address and stamp stay put. Delete the extra paragraphs and the two test styles afterward.

## 6. Try it on a real Neopets header

The card heading is mine. Neopets supplies the heading over your pets. To style that one, add this right **above** `</style>` in the starter.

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

The dot selects a class. The comma lets me style either header class Neopets uses. I repeat `#userneopets` on both lines so the other headers keep their colors. Try the same rule with `#usercollections` on both lines. You’ll see the change on a standard lookup that displays those headings. My personal frame has the headings drawn into the image, so changing the font there won’t change the lettering in the PNG.

## Before you save anything

1. Go to [Profile Settings](https://www.neopets.com/settings/profile/). Under **Customise Your Profile**, copy your entire current description into a separate plain-text file. Keep it.
2. Paste the edited starter, including the style block and the card. The description has a **5,000-character limit**. Check the counter after pasting. Keep your personal details private.
3. Use **Preview Lookup**. Check the address, link, stamp, heading and last line of the note. Make sure your real data, navigation and Report link are still available. If Preview returns an error, keep your backup and check the card locally. A local test can’t check the site’s filters.
4. **Save Changes** publishes your profile. When you’re ready, save and reopen the lookup. To go back, paste your backup into the same box and save again.

**[Next steps — use your own artwork and put Neopets in the windows →](windows.md)**

I used Neopets’ [Kreludor landscape](https://portal.neopets.com/images/lands/kreludor.png), [Purple Grundo artwork](https://images.neopets.com/themes/018_prpl_f65b1/rotations/1.png) and [Purple Grundo Stamp](https://images.neopets.com/items/stamp_space_grundo.gif). I made the Kreludor postmark with CSS.
