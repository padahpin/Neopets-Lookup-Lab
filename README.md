# Neopets-Lookup-Lab

Check this out!! The design that I chose for my [Neopets](https://www.neopets.com/userlookup.phtml?user=padahpin) profile utilizes separate windows for my pets, account information, collections and trophies. I used CSS to lock each section into place so I can add a pet or earn a trophy without having to edit the artwork.

**[View my code](userlookup.html)** · [Full-size layout](art/Padahpin-Opal-Preview.png) · [Editing notes](#editing-the-lookup) · [Make your own lookup](docs/tutorial.md) · [Next steps](docs/windows.md)

[![My Opal layout with the Alien File on the left, four Cosmic Coordinates links and windows for my pets, user info, collections and trophies.](art/Padahpin-Opal-Preview.png)](art/Padahpin-Opal-Preview.png)

*The white areas in this preview show where Neopets fills in the information from your profile.*

## How the pet row works

I wanted Gigglehuff centered in the **My Neopets** window with enough room for the name and stats directly underneath. I kept the Neopets carousel and set the portrait to 140 pixels wide by 90 pixels tall. The picture fills that space without stretching, so a little of the background gets cropped off the top and bottom.

## What I put in User Info

My [Cosmic Mischief Faerie](art/Faerie.png) portrait takes up the left side of the window, leaving room for my account details, shield and bio on the right. I gave my bio its own space below the links for Trades, Auctions, Neomail and Neofriend so the **Bio:** label stays visible when you scroll through the account details above it.

I gave my Gallery, Shop, Neohome and Wishlist their own links in **Cosmic Coordinates** so all four icons line up with the boxes I drew. If Neopets also includes Wishlist in User Info, you can still scroll to it below the other four actions.

## Editing the lookup

I used my [repeating sticker design](art/Padahpin-Opal.png) for the wallpaper and centered the [960 × 1440 frame](art/Padahpin-Lookup-06.png) inside `#content`. I left 40 pixels above the frame for the page title and links. I use `#content` as the starting point for all of my measurements, so I add those 40 pixels to the distance from the top of the artwork. My pet window starts 341 pixels down and 48 pixels from the left, which puts `#userneopets` at `top:381px` and `left:48px`.

| What I want to change | Where I look in [my code](userlookup.html) |
| --- | --- |
| Wallpaper and illustrated frame | `body` and `#content` |
| Eight navigation buttons | `#n` |
| Pet portraits, names and stats | `#userneopets` and `#bxlist` |
| Faerie portrait, account details and bio | `#f`, `#userinfo` and `#b` |
| Cosmic Coordinates | `#c` for all four links and `#c img` for the icons |
| Collections and Games & Trophies | `#usercollections` and `#usertrophies` |
| Shop, Neohome and NC Mall below the frame | `#usershop`, `#userneohome` and `#ncmall` |

The full HTML and CSS are in [userlookup.html](userlookup.html). Opening the file on its own gives you a partial preview because Neopets supplies the account information. Before replacing anything in [Profile Settings](https://www.neopets.com/settings/profile/), save a copy of your current description and check that your changes fit within the 5,000-character limit.

---

## Who Let Me Teach HTML? - A Neopets User Lookup Guide.
### Make your own lookup

I kept the practice files separate from my personal lookup so you can work on your own design without having to remove my artwork, username and links first.

- **[Start with the basics](docs/tutorial.md)** — Use the [starter code](starter.html) or the [postcard workshop](postcard.html) to edit the heading and message on a postcard from Kreludor, change the fonts and colors, and position the stamp.
- **[Next steps](docs/windows.md)** — Use the [window mapper](measure.html) to measure the openings on the [practice sheet](docs/practice.png), then adapt the [practice code](practice.html) to fit your pets, account details, collections and trophies into your own background.

*Personal fan project. Neopets and its site artwork belong to their respective owners.*
