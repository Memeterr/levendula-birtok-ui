## Stack
- Next.js / React hosted on Render (SSL provided)
- Domain on Dotroll
- Headless CMS: hygraph (1 million request/month), FrontAid is used for backup
- AWS dynamoDB
- Backend hosted on Oracle in a VM.Standard.E2.1.Micro instance (free tier)
- ssh -i id_rsa opc@132.145.225.91

## TODO important:
- add cookie site into footer, also make them links
- fix products filtering

- add separate shipping/billing name (needs to be added on the FE side as well) -> not possible with current design..
- when pagination is changed, snap back to the top of the products ??

- use js-cookie to store cookies instead of manually managing them in local storage (check which one is better)
  - https://www.npmjs.com/package/js-cookie

- add sidebar next to products where users could select between categories? (like at Telekom for example)
  - better control the width of the upper paper element (not with margins, the same as the below grid)
  - product card elevation on hover
- [when in production] create new render app for testing (levendula-ui-lab), no need for a domain
- ? cut some of the top part of from the header (so that it won't take up that much space)
- create spinner for map (not sure if it's possible for iframe)
- adjust navbar text on the right to be a little bigger on more towards the center
- figure out how to set the divider thickness
- try to do the navbar hide on scroll function with pure js/css 

## TODO not important
- recreate the about us section with this method: https://stackoverflow.com/questions/34713763/force-an-image-to-fit-and-keep-aspect-ratio ,
https://stackoverflow.com/questions/73062131/how-to-maintain-image-aspect-ratio-and-make-sure-it-fits-inside-the-container
- navbar size and text should be properly adjusted for mobile
- remove trademarks from pictures
- properly display fonts
- letter spacing disappeared from the header text..
- ? the initialWidth on the header not working in browser (when resizing from small to wide)
