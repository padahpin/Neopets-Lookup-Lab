# Neopets-Lookup-Lab

I’m [Padahpin](https://www.neopets.com/userlookup.phtml?user=padahpin), and this is my personal Neopets user lookup. I wanted Gigglehuff front and center, my Cosmic Mischief Faerie in User Info, and enough room to read my entire bio. Apparently, that last one was a big ask.

**[View my code](userlookup.html)** · [Full-size layout](art/Padahpin-Opal-Preview.png) · [Editing notes](#editing-the-lookup) · [Make your own lookup](docs/tutorial.md) · [Next steps](docs/windows.md)

[![My Opal lookup artwork with the Alien File on the left, four Cosmic Coordinates links and windows for my pets, user info, collections and trophies.](art/Padahpin-Opal-Preview.png)](art/Padahpin-Opal-Preview.png)

*This is my artwork preview. I left the white spaces open for the information Neopets adds to the page.*

## How the pet row works

I have one Gigglehuff. The Neopets carousel would like to suggest otherwise.

The carousel makes extra copies of each pet’s slide. I hide those copies, keep the original pet links and center each 140 px portrait above the name and stats. If I add enough pets to fill the window, the row scrolls sideways without moving the rest of my layout.

## What I put in User Info

My [Cosmic Mischief Faerie portrait](art/Faerie.png) sits on the left. My account details and shield sit to the right, with Trades, Auctions, Neomail and Neofriend underneath. I gave **Bio:** its own space below those four links so I can change what I write without moving everything else.

I put Gallery, Shop, Neohome and Wishlist in **Cosmic Coordinates**. One Wishlist is plenty. I’m already well aware of how many things I want.

## Editing the lookup

I use [Opal](art/Padahpin-Opal.png) as the wallpaper behind my [960 × 1440 frame](art/Padahpin-Lookup-06.png). I centered the frame inside `#content` and left 40 pixels above it for the page title and links. When I measure a window on the artwork, I add those 40 pixels to its `top` value.

| What I want to change | Where I look in [my code](userlookup.html) |
| --- | --- |
| Wallpaper and illustrated frame | `body` and `#content` |
| Eight navigation buttons | `#n` |
| Pet portraits, names and stats | `#userneopets` and `#bxlist` |
| Faerie portrait, account details and bio | `#f`, `#userinfo` and `#b` |
| Cosmic Coordinates | `#c` |
| Collections and Games & Trophies | `#usercollections` and `#usertrophies` |
| Shop, Neohome and NC Mall below the frame | `#usershop`, `#userneohome` and `#ncmall` |

I keep the complete snippet in [userlookup.html](userlookup.html). Neopets supplies the live account information, so opening that file on its own only shows part of the design. I back up my current description before replacing it and check the 5,000-character limit in [Profile Settings](https://www.neopets.com/settings/profile/).

---

## Make your own lookup

- **[Start with the basics](docs/tutorial.md)** · Change the text, fonts and colors on a Kreludor postcard, then move the stamp. [Starter code](starter.html) · [Postcard workshop](postcard.html)
- **[Next steps](docs/windows.md)** · Measure the windows in your own artwork and put your live Neopets sections inside them. [Window mapper](measure.html) · [Practice sheet](docs/practice.png) · [Practice code](practice.html)

My personal code includes my username, links and artwork. I keep the practice files separate so you don’t accidentally send everyone to my shop.

*Personal fan project. Neopets and its site artwork belong to their respective owners.*
