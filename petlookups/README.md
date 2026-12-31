# Pet Lookups

I wanted each pet’s lookup to match their Petpage. For Pipsquitch, I put the Player 1 artwork above his name and left his portrait, owner information and stats where Neopets already had them. That way, when I change what he’s wearing, I don’t have to update the artwork too.

| [Pipsquitch](pipsquitch/preview.png) | [Zorbitelle](zorbitelle/preview.png) | [Gigglehuff](gigglehuff/preview.png) |
| :---: | :---: | :---: |
| [![Pipsquitch’s Player 1 lookup](pipsquitch/preview.png)](pipsquitch/preview.png) | [![Zorbitelle’s travel pass](zorbitelle/preview.png)](zorbitelle/preview.png) | [![Gigglehuff’s card table](gigglehuff/preview.png)](gigglehuff/preview.png) |
| [Lookup code](pipsquitch/petlookup.html) | [Lookup code](zorbitelle/petlookup.html) | [Lookup code](gigglehuff/petlookup.html) |
| [Without images](pipsquitch/no-images.html) | [Without images](zorbitelle/no-images.html) | [Without images](gigglehuff/no-images.html) |

[Pet Pages](../petpages/) · [Back to the Lab](../README.md)

## Which code goes in Pet Description?

Choose the pet you’re editing on Neopets and save a copy of their current **Pet Description**. Open **Lookup code** under the matching preview above, choose **Copy raw file** and paste it into **Pet Description**. The **Without images** version keeps the colors, borders and links and uses a text link for **My PetPage**.

I left the numbers blank in the previews because Neopets fills in your pet’s stats. You won’t need to update the code every time your pet gains a level.

## How the lookups and Petpages connect

If you click **Zorbitelle** under Pipsquitch’s description, you’ll get Zorbitelle’s lookup. Click **My PetPage** on her lookup and you’ll get her field guide. I kept the sibling links on the [Petpages](../petpages/) separate so you can also go straight from the arcade to the field guide.

## Changing the artwork

I used my Opal wallpaper on all three lookups. These are the other three files I used for Pipsquitch. Zorbitelle and Gigglehuff each have their own set in their artwork folders.

| Pipsquitch’s files | Where I used them |
| --- | --- |
| [Pipsquitch-Pass.png](pipsquitch/art/Pipsquitch-Pass.png) | The banner above his name is 760 × 184 pixels. I left 198 pixels at the top of `td.content` to allow 7 pixels above and below it. |
| [Pipsquitch-Trim.png](pipsquitch/art/Pipsquitch-Trim.png) | I centered the 840 × 32 strip behind the headings. You can see the pixel hearts on either side of **Neopet** and more of the arcade design across **Statistics** and **Description**. |
| [Pipsquitch-Petpage.png](pipsquitch/art/Pipsquitch-Petpage.png) | This is the **My PetPage** button. The picture for his [full arcade page](../petpages/pipsquitch/art/Pipsquitch-Open.png) is in the Petpages folder. |

[Zorbitelle’s artwork](zorbitelle/art/) · [Gigglehuff’s artwork](gigglehuff/art/)

## What I had to change for the lookups

Pipsquitch’s Petpage saved just fine. When I went to save his lookup, Neopets flagged `border-radius` and `max-width`. I removed both from all three lookups.

I could only see half a spade on either side of **Neopet** on Gigglehuff’s lookup. When I inspected that heading, I found two table cells with the same class. One holds the title and the other holds the **send** link.

I set the width of the title cell and let the **send** cell use the remaining space. I also had to set `width:auto` on `.contentModuleContent` because the width of the cell underneath was affecting how the browser divided up the row above it.

I kept the same picture for all three headings on each lookup. For **Neopet**, I allowed 214 pixels for Gigglehuff’s spades, 226 for Pipsquitch’s pixel hearts and 206 for Zorbitelle’s stars. That leaves room for **Send** on the right. If you’re using your own artwork, measure from just outside the first symbol on the left of your title to just past the matching one on the right.

I gave the description (`.story`) 53% of the available width and left 275 pixels for the button (`.go`). If the two won’t fit side by side, the button moves underneath the description. The sibling links (`.kin`) stay below both.

## Editing the description offline

From the top of this repository, choose **Code → Download ZIP**, unzip the folder and open [pets.html](../pets.html) in your browser. Select a pet, choose **Pet Lookup** and open **Edit the description**. Check **Use the version without images** to compare the two layouts.

Select **Copy Pet Lookup code** for Neopets. To keep your changes, use **Save .txt** before you close or refresh the preview.

The preview uses local copies of the pictures. When you check your lookup on Neopets, make sure you can still see your pet’s current portrait, owner, stats, Petpet and trophies and get to the navigation and **Report** link.
