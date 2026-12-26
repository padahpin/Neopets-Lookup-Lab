# Make your first Neopets user lookup

Send visitors a postcard from your favorite corner of Neopia. Start with Kreludor, change the greeting and colors, then give the **My Pets** heading a matching look. You can do this with a browser and a plain-text editor. You don't need a GitHub account or any artwork.

![A lavender card with a purple header that reads Greetings from Kreludor! Below it are Nova’s bio and an Explore Neopia link.](postcard.png)

*This is the starter in a browser. Your Neopets theme can change the fonts and spacing.*

## 1. Keep a way back

Sign in to Neopets and find **Edit Profile** under **My Account**. Look for the **About Me** box. Copy everything in it to a plain-text note called **Original lookup**. If the box is empty, make a note of that instead. Keep this backup separate from your draft.

## 2. Get the postcard

Open [`starter.html`](../starter.html) on GitHub. Use **Copy raw file**, or choose **Raw** and copy all the text from `<style>` through `</div>`. On a phone, press and hold the raw text, then choose **Select All** and **Copy**.

Paste it into a new plain-text note called **My lookup**. Make your edits here first. Keep the straight quotes around things like `"moonpost"`.

- **HTML** is the content. The `<div>` holds the whole card, `<strong>` marks its title, and each `<p>` is a paragraph.
- **CSS** controls the appearance. The rules between `<style>` and `</style>` tell the browser how to draw the card. The selector `#moonpost` matches `id="moonpost"` in the HTML. That keeps the card's colors and spacing local to the card.

## 3. Write your greeting

At the bottom of the draft, find the line that starts with `<strong>` and the paragraph below it. Replace those two lines with your own greeting and bio. Here's a beach-themed example.

```html
<strong>Greetings from Mystery Island!</strong>
<p>I'm Sunny. I'm collecting every coconut I can find!</p>
```

Keep the tags around your words. The slash in `</p>` tells the browser where the paragraph ends. Use a nickname and details you're comfortable sharing with everyone.

## 4. Pick a palette

A color code such as `#513387` represents one color. In the style block, change all three occurrences of the purple code together so the title bar, border, and link match.

| Part of the card | Kreludor | Mystery Island |
| --- | --- | --- |
| Title bar, border, link | `#513387` | `#145850` |
| Stripe under the title | `#ffaecf` | `#ffbd57` |
| Card background | `#f6f2ff` | `#fff7df` |

Leave the white title text and dark body text in place for contrast. Keep the semicolon at the end of each CSS setting.

## 5. Choose where the link goes

The last paragraph contains a link. The text between `<a>` and `</a>` is what visitors see. The `href` tells the browser where to go.

You can keep **Explore Neopia**. If you have a gallery, you can replace the last paragraph with this one instead. Change `YOUR_USERNAME` to your Neopets username.

```html
<p><a href="/gallery/?gu=YOUR_USERNAME">Visit my gallery</a></p>
```

Here's how the card looks with all three changes.

![The Mystery Island postcard with a deep green title bar, mango stripe, Sunny’s greeting and a Visit my gallery link.](island.png)

On a computer, you can save your draft as `my-lookup.html` and open it in a browser to check the card. Links starting with `/` need the Neopets website to work. Test them on your lookup.

## 6. Put it on Neopets

1. Return to **Edit Profile** and replace the contents of **About Me** with your whole draft, including the style block. Leave the other profile fields alone.
2. Check that the draft has your own text and no `YOUR_USERNAME` placeholder. Use the profile editor's save button. Saving updates your public profile.
3. Open your user lookup. Read the card, follow the link, and check that your pets, account details, collections, and trophies still appear as usual. Try a phone-sized window too.
4. Once everything works, save a separate copy of this version. You now have a working starting point for experiments.

## 7. Match the pet panel (optional)

Neopets adds the pet panel to the page for you. The panel's ID is `userneopets`. Add these lines just **above** `</style>` in the working draft, then repeat step 6.

```css
#userneopets .contentModuleHeader,
#userneopets .contentModuleHeaderAlt {
  background-color: #145850;
  color: #ffffff;
}
```

The comma lets the same rule cover two heading styles. Each line starts with `#userneopets` so other panels keep their colors. Use `#513387` for Kreludor. If your theme uses different headings, you can skip this step.

## If something goes wrong

| What you see | What to try |
| --- | --- |
| Neopets rejects an edit | Read the filter message. Remove the last addition and try the plain starter. Follow the site's current rules. |
| The card has no colors | Check that both style tags are present and that `#moonpost` still matches `id="moonpost"`. |
| The gallery link goes to the wrong place | Check the username after `?gu=` and test from your Neopets profile. |
| You want the old page back | Restore **Original lookup** to **About Me**, or clear the box if it started empty. Save and reopen your lookup. |

## From postcard to illustrated profile

[Padahpin's layout guide](layout.jpg) shows what changes when you design around a full illustration. The four dashed panels are live Neopets sections. The background is a fixed frame with space reserved for each one.

For your first illustrated design, sketch those four spaces on paper. Give the pet row room to scroll and keep the bio readable as it grows. Use artwork you own or have permission to use. [Padahpin's original code](../userlookup.html) is a reference for positioning the panels. It includes personal links and hides parts of the default page, so keep your own working draft as the starting point.

[Back to the project](../README.md)
