## Stack
- Next.js / React hosted on Render (SSL provided)
- Domain on Dotroll
- Headless CMS: hygraph (1 million request/month), FrontAid is used for backup
- AWS dynamoDB
- Backend hosted on Oracle in a VM.Standard.E2.1.Micro instance (free tier)
- ssh -i id_rsa opc@132.145.225.91

## Admin login

All pages under `/18dab3c6-4e40-11ee-be56-0242ac120002` show an admin login
screen before rendering their contents or fetching admin data. Use the backend's
`ADMIN_USERNAME` and `ADMIN_PASSWORD`; never put these credentials in frontend
environment variables.

The browser stores only an eight-hour bearer token in `sessionStorage` (per tab),
not the password. Logout revokes it on the backend, and a `401` returns the admin
to the login screen. Restarting the backend also requires logging in again.
Public pages, checkout and contact do not require login.

Optionally set `NEXT_PUBLIC_API_BASE_URL` at build time to change the backend URL.
It defaults to `https://api.szarvasilevendulabirtok.hu:18080`. Always use HTTPS;
for local development, use a backend with a trusted development certificate.
This login flow supports the existing static Next.js export.

## TODO important:
- váratlan hiba történt text after order is vertical...
- if on page load the user has more items in cart than it has from the BE, then cap out at max, don't let items overflow

- finish admin page
  - final look: each current table should have its own page, for example admin/carrier
    - also there could be a home page -> layout should be as the opex home page (mosaic for each page with some description)
  - not mobile friendly (just fix the margins)
  - order table
  - on product table 
    - decrease hygraph image resolution (only in admin page)
    - add the api call for the disable button
- the pagination should show only 3 available pages at a time

- react-medium-image-zoom seems it can have a button as well to control the zoom (use it on the products page)

- the product display pagination change probably re-renders the products
  - it shouldn't be happening when going to next page
  - try to avoid re-render
- use react context api, if the parent has a prop and it send it really down the a child (a->b->c->d) -> and only d uses that prop
- too much prop could be an object (the order form)

- on the main page there could be a "what others say about us" section and show some google/facebook reviews (first ask the reviewers consent)

- after ordering, if an unexpected error happened, do not show that maybe the user messed up something
  - show generic error message instead

- optimize shipping logo sizes, since those are pretty small, no need to be large, it loads up slowly
  - also double check product picture sizes and levendula logo

- too much loading time when sending an order?
  - try to optimize it

- fix issues shown in dev console (10 issues in home page)
- add separate shipping/billing name (needs to be added on the FE side as well) -> not possible with current design..
- when pagination is changed, snap back to the top of the products ??

- use js-cookie to store cookies instead of manually managing them in local storage (check which one is better)
  - https://www.npmjs.com/package/js-cookie

- [when in production] create new render app for testing (levendula-ui-lab), no need for a domain
- ? cut some of the top part of from the header (so that it won't take up that much space)
- create spinner for map (not sure if it's possible for iframe)

## TODO not important
- recreate the about us section with this method: https://stackoverflow.com/questions/34713763/force-an-image-to-fit-and-keep-aspect-ratio ,
https://stackoverflow.com/questions/73062131/how-to-maintain-image-aspect-ratio-and-make-sure-it-fits-inside-the-container
- navbar size and text should be properly adjusted for mobile
- remove trademarks from pictures
- properly display fonts
- letter spacing disappeared from the header text..
- ? the initialWidth on the header not working in browser (when resizing from small to wide)

## NOTE
- the carousel to work it needs at least twice as much products as it could show at once, otherwise it can't infinite scroll
- the query limit of hygraph is 100 (for examply you can only get 100 products with one request)
