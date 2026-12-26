# Padahpin’s Neopets User Lookup

A custom HTML and CSS profile for [padahpin on Neopets](https://www.neopets.com/userlookup.phtml?user=padahpin). The design turns a user lookup into a pastel alien case file, complete with a pocket companion named Jeeves and a two-panel comic.

**[Make your own lookup](docs/tutorial.md)** · [View Padahpin’s code](userlookup.html) · [Full-size layout](docs/layout.jpg) · [Editing notes](#editing-the-lookup)

New to HTML? Follow the tutorial to make a postcard from Kreludor, choose your own colors, and style your pet panel. The [starter file](starter.html) keeps the standard Neopets sections visible.

![Padahpin’s illustrated profile with Jeeves on the left and four labeled Neopets panels for pets, account details, collections, and trophies on the right.](docs/layout.jpg)

*The dashed boxes mark content Neopets supplies. This layout guide uses a shortened bio.*

## How the pet row works

The illustrated frame measures 720 × 1080 pixels. Each panel has a fixed position inside `#main`. The **My Pets** panel has just 478 × 145 pixels for the entire roster.

The CSS hides duplicate slides from the Neopets carousel and arranges the pets in a single row. The row scrolls horizontally inside `#userneopets`, so the portrait and bio stay in place as the roster grows.

## Editing the lookup

[`userlookup.html`](userlookup.html) contains the original profile snippet, including its `<style>` block. Neopets provides the surrounding page and account data, so opening the file by itself shows only part of the design.

| To change | Look for |
| --- | --- |
| Star field and illustrated frame | The background URLs in `body` and `#main` |
| Eight navigation buttons | `#n` |
| Portrait and bio | `#p` and `#b` |
| Trades, Auctions, NeoFriend, and Neomail | `#a` |
| Gallery, Shop, Neohome, and Wishlist | `#c` |

To restore Padahpin’s lookup, back up the current profile text, then copy all of `userlookup.html` into the **About Me** field in the Neopets profile editor. Six links contain the username `padahpin`.

The artwork loads from Imgur and the four account icons load from Neopets.

---

*Personal fan project. Neopets and its assets belong to their respective owners.*
