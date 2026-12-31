# Pet Lookups

I gave all three of my pets their own Petpages and then clicked **My Lookup**. Ohhhh, so I’m doing SIX of these!!

| [Pipsquitch](pipsquitch/preview.png) | [Zorbitelle](zorbitelle/preview.png) | [Gigglehuff](gigglehuff/preview.png) |
| :---: | :---: | :---: |
| [![Pipsquitch’s Player 1 lookup](pipsquitch/preview.png)](pipsquitch/preview.png) | [![Zorbitelle’s travel pass](zorbitelle/preview.png)](zorbitelle/preview.png) | [![Gigglehuff’s card table](gigglehuff/preview.png)](gigglehuff/preview.png) |
| [Lookup code](pipsquitch/petlookup.html) | [Lookup code](zorbitelle/petlookup.html) | [Lookup code](gigglehuff/petlookup.html) |
| [Without images](pipsquitch/no-images.html) | [Without images](zorbitelle/no-images.html) | [Without images](gigglehuff/no-images.html) |

[Pet Pages](../petpages/) · [Back to the Lab](../README.md)

## Where this one goes

I use **Pet Description** for the page with the pet’s portrait, owner and stats. I select the pet first, save a copy of the existing description and paste the matching lookup code. On GitHub, **Copy raw file** gets the whole snippet. If I’m editing the arcade, the field guide or game night, I want [Edit Neopet Homepage](../petpages/) instead.

I left the numbers blank in my previews. Neopets supplies the stats and current portrait. If I change Zorbitelle’s outfit, the picture in her Neopet box can change while she’s still wearing her gold cloak across the top.

## What goes where

I kept the Opal wallpaper from my user lookup. Each pet gets three more pictures. The filenames make a lot more sense once you know where I put them.

| File | Where I used it |
| --- | --- |
| `Pass.png` | The 760 × 184 banner above the pet’s name. I left 198 pixels at the top of `td.content` for it. |
| `Trim.png` | The little decorations on either side of the headings. I centered the strip so the title still has room in a narrower box. |
| `Petpage.png` | The **My PetPage** button beside the description. That’s the one that takes you to the pet’s homepage. |

I carried Pipsquitch’s arcade into the headings with little pixel invaders. Gigglehuff got the card suits. I’m still trying to figure out who let him deal.

The two names under the description take you to the other pets’ **lookups**. If I’m comparing Battledome stats, I’d like to get there without a detour through Food Club.

Pipsquitch’s Petpage saved just fine. His lookup gave me the big red **Oops!** over `border-radius` and `max-width`. I squared off the boxes on all three lookups and gave the description 53% of the available width. If there’s no room beside it for the **My PetPage** button, the button drops underneath.

## Trying it on

I download the repository with **Code → Download ZIP**, unzip it and open [pets.html](../pets.html). I pick a pet, select **Pet Lookup**, then use **Edit the description**. I can turn off the images if I just want the colors, borders and links. **Save .txt** keeps my changes when I close the file.

My preview uses local copies of the pictures. I check the live portrait, owner, stats, Petpet, trophies, navigation and Report link on Neopets before I’m happy with the fit.
