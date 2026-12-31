# Pet Pages

I’d like to know how many arcade tokens Pipsquitch has stashed in his fur. Gigglehuff can hear him coming down the hall and somehow I’m still the one paying for the games.

| [Pipsquitch](pipsquitch/preview.png) | [Zorbitelle](zorbitelle/preview.png) | [Gigglehuff](gigglehuff/preview.png) |
| :---: | :---: | :---: |
| [![Pipsquitch’s arcade](pipsquitch/preview.png)](pipsquitch/preview.png) | [![Zorbitelle’s field guide](zorbitelle/preview.png)](zorbitelle/preview.png) | [![Gigglehuff’s game night](gigglehuff/preview.png)](gigglehuff/preview.png) |
| [Petpage code](pipsquitch/petpage.html) | [Open the editor](zorbitelle/copy.html) | [Open the editor](gigglehuff/copy.html) |
| [Arcade frame](pipsquitch/art/Pipsquitch-Open.png) | [Field guide frame](zorbitelle/art/Zorbitelle-Open.png) | [Game night frame](gigglehuff/art/Gigglehuff-Open.png) |

[Pet Lookups](../petlookups/) · [Back to the Lab](../README.md)

To use the editor, I unzip the repository and open **pets.html**. The preview uses the pictures in the folder. Under **Image addresses** I paste the direct Imgur links for the 960 px frame. I can copy the code once all the pictures have addresses.

## Where I put the code

I open **Edit Neopet Homepage** and click **Edit** under the pet I want. I keep a copy of the old page before I replace anything. For the code above, I open the file on GitHub, choose **Copy raw file**, paste the whole thing into the homepage editor and check **Preview Changes**.

The pink **My Lookup** button takes me to that pet’s picture and stats. The orange **Padahpin** button takes me to my own lookup. The two in the middle take me straight to the other Petpages. I put [N.O.P.E.](../shops/) and [M.I.N.E.](../gallery/) on the end.

## Pipsquitch • Player 1

I wanted to click on Pipsquitch flying through the air after that Doughnutfruit and go straight to Hasee Bounce. I also really didn’t want to upload twelve separate pictures for one Petpage.

I used one 960 × 1,335 PNG for his arcade. Each cabinet gets its own link in `#pqgames`. The caption is the text of the link and the 233 pixels of padding above it cover the picture. Click the screen, the joystick, the **PLAY** button or the caption and you get the same game.

| Cabinet | Game guide | Game ID |
| --- | --- | --- |
| Pink | [Meerca Chase II](https://www.jellyneo.net/?go=meerca_chase_2) | 500 |
| Turquoise | [Turmac Roll, HTML5](https://www.jellyneo.net/?go=turmac_roll) | 1392 |
| Yellow | [Hasee Bounce, HTML5](https://www.jellyneo.net/?go=hasee_bounce) | 1393 |

I linked the guides here so I can find the game IDs again. The cabinets on his Petpage go to Neopets. The chat with Jeeves is part of the picture. I don’t think he’s getting that skateboard back.

## Zorbitelle • Interplanetary Explorer

I asked Zorbitelle to put together a field guide to Neopia for visitors from Nythara. I’m going to have to be a little more specific next time. I asked for a recommendation from Grundos Cafe and she came home with a passenger.

Her three field notes take you to the **Rainbow Pool**, **Kreludor** and **Grundos Cafe**. I gave her travel log a little more room than Pipsquitch’s intro. Her whole page is 960 × 1,321 pixels, so I measured the postcards against her frame before I moved the links.

## Gigglehuff • This Is Fine

Go count the aces in Gigglehuff’s hand. I’ll wait.

I put **Food Club**, **Cheat!** and the **Stock Market** under his daily rounds. His pictures line up with Zorbitelle’s, so I could keep the same measurements for both sets of links. The 201 pixels above each caption are clickable, right down to the little arrow on the label.

## How I check the fit

From the main repository I choose **Code → Download ZIP**, unzip it and open [pets.html](../pets.html) in a browser. I pick a name, choose **Petpage** and open **Edit the intro and captions**. I use **Fit** for the whole page and **100%** to check the buttons. Clicking a picture in the preview shows me the address without opening Neopets.

I caught a problem with Pipsquitch’s buttons on my phone. Neopets had replaced the size and line height in my `font` rule with `-blocked-`. I split the font family, size, weight and line height into separate declarations on all three pages. If you’re moving the lettering, look for `#pqnav a`. The 10 pixels above the text, 20 pixels of line height and 6 pixels below it add up to the 36 pixels I drew for each button.

I keep the two intro paragraphs in `#pqabout` and the three captions in `#pqgames`. The signatures and conversations are in the PNGs. **Copy Petpage code** gives me just the HTML and CSS. If I’ve been editing, I use **Save .txt** before closing the preview.
