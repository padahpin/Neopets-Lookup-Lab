# Neopets-Lookup-Lab

Check this out!! The design that I chose for my [Neopets](https://www.neopets.com/userlookup.phtml?user=padahpin) profile utilizes separate windows for my pets, account information, collections and trophies. I used CSS to lock each section into place so I can add a pet or earn a trophy without having to edit the artwork.

**[View my lookup code](userlookup.html)** · [Full-size layout](art/Padahpin-Opal-Preview.png) · [Editing notes](#editing-the-lookup) · [Shops](shops/) · [Gallery](gallery/) · [Pet Pages](petpages/) · [Make your own lookup](docs/tutorial.md) · [Next steps](docs/windows.md)

[![My Opal layout with the Alien File on the left, four Cosmic Coordinates links and windows for my pets, user info, collections and trophies.](art/Padahpin-Opal-Preview.png)](art/Padahpin-Opal-Preview.png)

*The white areas in this preview show where Neopets fills in the information from your profile.*

## How the pet row works

I wanted Gigglehuff front and center in **My Neopets**. The carousel makes extra copies of each pet so it can loop, which is great until you have a whole row of Gigglehuffs. I hid the copies and centered the original entries, with a 140-pixel-wide portrait and four lines underneath for the name, gender and species, age, and level.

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

I had to Padahfy my little corner of Neopia Central too!! If you look on the bottom shelf to the left of Gidget, you’ll see three little versions of me, including my Neopets faerie.

[N.O.P.E. · Neopian Oddities & Peculiar Exports](shops/) · [Grab my shop code](shops/nope/shop.html)

---

## Gallery

If you’ve clicked on the Gallery button in **Cosmic Coordinates**, you’ve already seen exhibit 001. I gave that little alien Mona Lisa a much bigger frame in **M.I.N.E.**, my Museum of Intergalactic & Neopian Eccentricities.

[Come see my gallery](gallery/) · [Preview the layout](gallery/mine/preview.png)

---

## Pet Pages

I FINALLY get to do **PET PAGES!!!** Pipsquitch called dibs on Player 1, so I gave him his very own arcade. If you’re wondering how a JubJub works a joystick and pushes the buttons at the same time, I’ll let him explain that one.

Zorbitelle packed a paint brush for her trip to the Rainbow Pool. Gigglehuff’s kitchen is on fire and he’s more concerned with whether or not Pipsquitch is cheating.

[See all three Petpages and their code](petpages/) · [Pipsquitch](petpages/pipsquitch/preview.png) · [Zorbitelle](petpages/zorbitelle/preview.png) · [Gigglehuff](petpages/gigglehuff/preview.png)

## Pet Lookups

Of course I had to Padahfy the page you land on when you click **My Lookup** too!! I gave Pipsquitch a Player 1 pass, Zorbitelle a ticket with a ringed planet on the stub and Gigglehuff a handful of cards. I left the stats up to Neopets.

[See the three Pet Lookups and their code](petlookups/) · [Pipsquitch](petlookups/pipsquitch/preview.png) · [Zorbitelle](petlookups/zorbitelle/preview.png) · [Gigglehuff](petlookups/gigglehuff/preview.png)

To switch between all six, I use **Code → Download ZIP**, unzip the folder and open [pets.html](pets.html) in my browser. I can change the wording, check the links and copy just the code for the pet I’m working on.

---

## Who Let Me Teach HTML? - A Neopets User Lookup Guide.
### Make your own lookup

I kept the practice files separate from my personal lookup so you can work on your own design without having to remove my artwork, username and links first.

- **[Start with the basics](docs/tutorial.md)** — Use the [starter code](starter.html) or the [postcard workshop](postcard.html) to edit the heading and message on a postcard from Kreludor, change the fonts and colors, and position the stamp.
- **[Next steps](docs/windows.md)** — Use the [window mapper](measure.html) to measure the openings on the [practice sheet](docs/practice.png), then adapt the [practice code](practice.html) to fit your pets, account details, collections and trophies into your own background.

*Personal fan project. Neopets and its site artwork belong to their respective owners.*
