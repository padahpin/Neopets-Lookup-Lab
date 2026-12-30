# Who Let Me Teach HTML? A Neopets User Lookup Guide

**Neopets-Lookup-Lab**

I’ll show you how I got my pets, bio and trophies to stay where I drew the windows. We’re starting with a stamp.

I wanted Gigglehuff in the middle of the window that says **MY NEOPETS**. I also wanted my bio where I could actually read it. Somewhere between measuring a pink button and figuring out why I had three Gigglehuffs, I ended up writing an HTML and CSS guide.

If you’ve ever opened someone’s lookup code, changed a color, hit save and immediately regretted touching anything else, come sit by me. We’re starting with a postcard.

**[Make the postcard](docs/tutorial.md)** · **[Build your own lookup](docs/windows.md)** · [See my code](userlookup.html) · [Visit me on Neopets](https://www.neopets.com/userlookup.phtml?user=padahpin)

## First, I need you to move a stamp

[![My Kreludor postcard with a Purple Grundo, a 25 NP stamp, a postmark and a very reasonable question about shipping a bookcase.](docs/postcard.png)](docs/tutorial.md)

[Part 1](docs/tutorial.md) walks you through the HTML that holds the message and the CSS that controls headings, fonts, size, color, spacing, borders and links. Then we move the stamp, leave the postmark alone and give the message a window of its own. You’ll also style the actual Neopets pet header without changing the rest of the page.

I made two tools you can open in a browser. On GitHub, open the file, choose **Download raw file**, then open the downloaded HTML. You don’t need to install anything.

| If you want to… | Open this |
| --- | --- |
| Change the card and see the code update while you type | [Postcard workshop](postcard.html) |
| Start with the HTML and edit it yourself | [Postcard starter](starter.html) |
| Draw the windows on your own background and get the CSS | [Window mapper](measure.html) |
| Compare your measurements with mine | [Practice sheet](docs/practice.png) and [completed practice code](practice.html) |

The workshop loads its pictures from Neopets. The mapper works offline and keeps your image on your device. Only the **code the tools give you** goes into your lookup.

## Next, let’s put your pets where you drew the box

In [Part 2](docs/windows.md), I show you how to measure the inside of a frame, line up the live Neopets sections and leave room for the parts of the page you didn’t draw. We’ll use my practice background first. Then you can load your own.

Here’s the bit I wish someone had pointed out to me sooner. The stamp needs an HTML image tag because I put it on the card. **Neopets already put your pets on the page.** You just need to tell the browser where their section goes.

## How I built mine

[![My Opal design preview showing the illustrated frame, eight navigation buttons, four Cosmic Coordinates icons and empty windows for Neopets content.](art/Padahpin-Opal-Preview.png)](art/Padahpin-Opal-Preview.png)

This is my artwork preview. Those white spaces are intentional. I can earn a trophy, change my status or add a pet without opening my art file.

I use [Opal](art/Padahpin-Opal.png) behind the page and center my [960 × 1440 frame](art/Padahpin-Lookup-06.png) inside `#content`. The frame starts 40 pixels below the top of that container. I add those 40 pixels to every vertical measurement I take from the PNG. I leave the site header, navigation and footer in place.

| On my lookup | What I did |
| --- | --- |
| My Neopets | I centered Gigglehuff’s 140 px portrait and put the name and details underneath. I hide the carousel’s duplicate slides and keep the actual pet links in a row that can scroll. |
| User Info | I put [my Cosmic Mischief Faerie portrait](art/Faerie.png) on the left. The account fields, shield and four actions sit to the right. My **Bio:** has its own space underneath the actions. |
| Cosmic Coordinates | I linked Gallery, Shop, Neohome and Wishlist in that order. I kept Wishlist here and removed the duplicate action from my User Info row. |
| Collections | I kept the site’s collection images, totals and links together in the window under Cosmic Coordinates. |
| Games & Trophies | I let this window scroll so the last trophy stays reachable. I gave Shop, Neohome and NC Mall their own row below the frame. |

I keep [my personal snippet](userlookup.html) here so I have a copy of exactly what to paste. It has my username, bio and artwork in it. If you want to make your own, I’d start with the practice file. Otherwise, congratulations on your new career sending people to my shop.

## Before I save

I copy my current description into a separate text file. Then I open [Profile Settings](https://www.neopets.com/settings/profile/), find **Customise Your Profile**, paste the whole snippet and check the **5,000-character** counter. I use **Preview Lookup** before **Save Changes** and check again on the public page. Opening the snippet by itself can’t show what Neopets adds.

I check the [Neopets rules for editable pages](https://classic.support.neopets.com/hc/en-us/articles/51202419339149-What-rules-should-I-be-aware-of-when-coding-my-Userlookup-Petlookup-and-other-editable-pages), especially the real account stats, shield, navigation and Report link. My original artwork contains an unlinked Discord invitation. Neopets restricts directing players offsite, so I’ve kept that artwork out of both teaching examples.

Neopets and its site artwork belong to their respective owners. I linked the images I used for the postcard at the [end of the first lesson](docs/tutorial.md#before-you-save-anything).
