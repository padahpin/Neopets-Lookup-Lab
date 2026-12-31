# Neopets-Lookup-Lab

Check this out!! The design that I chose for my [Neopets](https://www.neopets.com/userlookup.phtml?user=padahpin) profile utilizes separate windows for my pets, account information, collections and trophies. I used CSS to lock each section into place so I can add a pet or earn a trophy without having to edit the artwork.

**[View my lookup code](userlookup.html)** · [Full-size layout](art/Padahpin-Opal-Preview.png) · [Editing notes](#editing-the-lookup) · [Shops](shops/) · [Gallery](gallery/) · [Pet Pages](petpages/) · [Make your own lookup](docs/tutorial.md) · [Next steps](docs/windows.md)

[![My Opal layout with the Alien File on the left, four Cosmic Coordinates links and windows for my pets, user info, collections and trophies.](art/Padahpin-Opal-Preview.png)](art/Padahpin-Opal-Preview.png)

*The white areas in this preview show where Neopets fills in the information from your profile.*

## How the pet row works

I wanted my pets front and center in **My Neopets**. The carousel makes extra copies of each pet so it can loop, which is great until you have a whole row of Gigglehuffs. I hid the copies and centered the original entries, with a 140-pixel-wide portrait and four lines underneath for the name, gender and species, age, and level.

## What I put in User Info

My [Cosmic Mischief Faerie](art/Faerie.png) portrait takes up the left side of the window, leaving room for my account details, shield and bio on the right. I gave my bio its own space below the links for Trades, Auctions, Neomail and Neofriend so the **Bio:** label stays visible when you scroll through the account details above it.

My Gallery, Shop, Neohome and Wishlist each have a spot in **Cosmic Coordinates**. I hid the extra Wishlist link in User Info and the separate Shop and Neohome previews. I also made room for my NC albums along the right side of **Collections**.

## Games & Trophies

I didn’t beat Punchbag Bob just to have his trophy disappear behind the “Thanks for visiting!” sign. I put **Games Played** at the top of the window and gave each category its own heading. As I earn more trophies, they wrap onto new rows with their names underneath. Scroll inside the white window to see the rest.

## Editing the lookup

I used my [repeating sticker design](art/Padahpin-Opal.png) for the wallpaper and centered the [960 × 1440 frame](art/Padahpin-Lookup-06.png) inside `#content`. I figured the giant **PADAHPIN** across my banner was probably enough, so I hid the extra heading and the little question mark above it.

There are two places in my CSS where you’ll see 40 pixels. I use `padding-top` on `#main` to move the whole lookup up or down. The other 40 pixels set the artwork’s starting point inside `#content`. That’s the only one I add to my measurements. My pet window starts 341 pixels down and 48 pixels from the left, which puts `#userneopets` at `top:381px` and `left:48px`.

| What I want to change | Where I look in [my code](userlookup.html) |
| --- | --- |
| Wallpaper and illustrated frame | `body` and `#content` |
| Eight navigation buttons | `#n` |
| Pet portraits, names and stats | `#userneopets` and `#bxlist` |
| Faerie portrait, account details and bio | `#f`, `#userinfo` and `#b` |
| Cosmic Coordinates | `#c` for all four links and `#c img` for the icons |
| Collections and NC albums | `#usercollections` and `#ncmall` |
| Games & Trophies | `#usertrophies` for the scrollable window and `.trophy_cell` for each award |
| Hidden Shop and Neohome previews | `#usershop` and `#userneohome` |

I keep the CSS at the top of [userlookup.html](userlookup.html) and my bio on the very last line. If all I want to change is what comes after **Bio:**, I can scroll straight to the bottom.

Opening the file on its own gives you a partial preview because Neopets supplies the account information. Before replacing anything in [Profile Settings](https://www.neopets.com/settings/profile/), save a copy of your current description.

I thought I had 61 characters to spare. Neopets counted 4,939 when I pasted my code and 5,505 after formatting it for the database. I shortened the CSS so I could keep my entire bio. Leave yourself some room under the 5,000-character limit, especially if you’re adding links or pictures.

---

## Shops

I used the same wallpaper for my shop and my user lookup. The frame around **The Goods** is in three pieces so I can restock my shop without having to resize the artwork. The middle piece is only one pixel tall and repeats down both sides for as many rows as I need.

[N.O.P.E. · Neopian Oddities & Peculiar Exports](shops/) · [Shop code](shops/nope/shop.html) · [Preview](shops/nope/preview.png)

---

## Gallery

Neopets provides both keeper images. In my gallery, I could use CSS to line up Fidget’s picture between the exhibits. In my shop, I wanted Gidget behind the counter, so I hid the standard shopkeeper section and put a direct link to her Neopets image in my Shop Description. That’s why only the shop code has a keeper image link.

[M.I.N.E. · Museum of Intergalactic & Neopian Eccentricities](gallery/) · [Gallery code](gallery/mine/gallery.html) · [Preview](gallery/mine/preview.png)

---

## Pet Pages

I wanted each of my Neopets to have a webpage that fit their personality. Pipsquitch has his arcade, Zorbitelle is working on a field guide to Neopia for Nytharan travelers and Gigglehuff has his own set of house rules for game night.

You can go from one Petpage to the next by clicking on either of the other pets’ names at the top of the page.

[Petpage code and editing instructions](petpages/) · [Pipsquitch](petpages/pipsquitch/preview.png) · [Zorbitelle](petpages/zorbitelle/preview.png) · [Gigglehuff](petpages/gigglehuff/preview.png)

## Pet Lookups

When you click on one of my Neopets from my user lookup, you’ll see their **Pet Lookup**. I made a matching lookup for each Petpage, so there are two sets of code for each pet. The lookup goes in **Pet Description** and the Petpage goes in **Edit Neopet Homepage**.

[Pet Lookup code and editing instructions](petlookups/) · [Pipsquitch](petlookups/pipsquitch/preview.png) · [Zorbitelle](petlookups/zorbitelle/preview.png) · [Gigglehuff](petlookups/gigglehuff/preview.png)

I included all six layouts in [pets.html](pets.html) so you can edit the wording and check the links before copying the code. From the top of this repository, select **Code → Download ZIP**, unzip the folder and open **pets.html** in your browser.

---

## Community Layouts

### [Starstray · Represent The Nest](community/starstray/)

I made a matching User Lookup, Pet Lookup, Petpage, Shop and Gallery for my fellow Starstrays. If you’d rather keep your own lookup, you can still represent The Nest with [the Starstray badge](https://github.com/padahpin/Neopets-Lookup-Lab/tree/main/community/starstray#just-the-badge).

<a href="https://github.com/padahpin/Neopets-Lookup-Lab/tree/main/community/starstray#layout-previews"><img src="community/starstray/previews/Starstray.jpg" width="660" alt="Starstray User Lookup and Petpage frames beside the Pet Lookup, Shop and Gallery banners"></a>

[Download the Starstray kit](https://github.com/padahpin/Neopets-Lookup-Lab/releases/download/starstray-v1.0.0/Starstray-Represent-The-Nest-v1.0.0.zip) · [See what goes where](https://github.com/padahpin/Neopets-Lookup-Lab/tree/main/community/starstray#where-the-code-goes)

---

## Who Let Me Teach HTML? - A Neopets User Lookup Guide.
### Make your own lookup

I kept the practice files separate from my personal lookup so you can work on your own design without having to remove my artwork, username and links first.

- **[Start with the basics](docs/tutorial.md)** — Use the [starter code](starter.html) or the [postcard workshop](postcard.html) to edit the heading and message on a postcard from Kreludor, change the fonts and colors, and position the stamp.
- **[Next steps](docs/windows.md)** — Use the [window mapper](measure.html) to measure the openings on the [practice sheet](docs/practice.png), then adapt the [practice code](practice.html) to fit your pets, account details, collections and trophies into your own background.

*Personal fan project. Neopets and its site artwork belong to their respective owners.*
