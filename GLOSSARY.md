# Kinetic Atelier

The flagship architectural footwear and atelier garment showroom where visitors pan across a basalt storefront facade into a microcement gallery featuring brushed-aluminum footwear shelves and a hanging garment rail, and inspect all Season 26 **Silhouettes** and **Garments** in a weightless vertical stage.

## Language

**TopNav**:
The minimal fixed header bar shared across `/` and `/archive` presenting the geometric `KA` monogram left, centered uppercase micro-navigation (`SHOWROOM`, `ARCHIVE`, `ATELIER`, `RESERVE`), contextual `RETURN TO ENTRANCE` pill once settled inside the gallery (`progress >= 0.80`), and two-line architectural index button opening the slide-over directory drawer.
_Avoid_: Navbar, hamburger bar, header menu

**Basalt Wall Hero**:
The initial unblurred entrance view (`progress === 0`) displaying Frame `0` razor-sharp with light three-line display typography (`Form. / Craft. / Motion.`) and a circular hairline arrow CTA anchored onto the left dark basalt facade wall, plus a hairline bottom-right `SCROLL` indicator.
_Avoid_: Frost Veil, splash screen, loader, hero banner

**Wall Rack**:
The three wide horizontal brushed-aluminum floating shelves mounted against the warm microcement showroom wall (`progress >= 0.80`), displaying 12 featured **Silhouettes** (`KA-01`–`KA-12`, 4 per shelf) seated flush with outsole AO shadows and subtle metallic shelf reflections.
_Avoid_: Display grid, showcase wall, card row

**Rack Slot**:
One of the 12 physical display positions (`26.0%`, `42.0%`, `58.0%`, `74.0%` across the top aluminum planes `27.0%`, `46.4%`, `66.9%`) on the brushed-aluminum **Wall Rack**—or the centered mobile snap rail—presenting a featured **Silhouette** with hover elevation, sibling dimming (`opacity-60`), and below-shelf hairline pricing tag.
_Avoid_: Card, tile

**Silhouette**:
A footwear design in the Season 26 collection (`KA-01` through `KA-16`), carrying its model code, name, **Category**, edition, price, technical specs, description, `0px`-baseline studio cutout, and selectable **Colorways**.
_Avoid_: Item, product, model

**Garment**:
A tailored architectural dress or coat-dress in the Season 26 collection (`GA-01` through `GA-04`), photographed on a minimalist matte-black hanger and carrying its code, name, edition, price, fabric specs, selectable **Colorways**, and atelier sizing (`XS`–`L`).
_Avoid_: Clothing item, apparel product, outfit

**Garment Rail**:
The horizontal brushed-aluminum hanging rail inside the flagship showroom (toggled cleanly against the **Wall Rack**) where featured **Garments** hook directly onto the machined bar with directional microcement shadows and gentle gallery lift on hover.
_Avoid_: Clothes rack, wardrobe bar, hanger grid

**Category**:
One of the four editorial collection groupings used to filter **Silhouettes** and **Garments** inside the **Archive**: `COLLECTOR`, `ATELIER LOWS`, `TAILORED FOOTWEAR`, or `ATELIER GARMENTS`.
_Avoid_: Tag, department, collection type

**Colorway**:
A selectable tonal material finish on a **Silhouette** inside the **Inspection Stage**, paired with an `accentColor` driving the subtle ambient radial glow.
_Avoid_: Variant, finish, theme

**Archive**:
The `/archive` catalog route presenting all 16 Season 26 **Silhouettes** (`Season 26 Archive.`) in a gallery filtered by **Category** and connected to `TopNav` and the shared **Inspection Stage**.
_Avoid_: Storefront, shop page, catalog grid

**Inspection Stage**:
The full-screen frosted gallery stage overlay (`bg-black/75 backdrop-blur-2xl`) shared across `/` and `/archive`, featuring pure vertical suspension (`y: [-6, 6, -6]`, `rotate: 0`), **Colorway** and EU size selection, and **Reservation** issuance (`RESERVE SILHOUETTE`).
_Avoid_: Modal, popup, dialog

**Reservation**:
A simulated in-browser allocation confirmation issued from the **Inspection Stage** for a chosen **Silhouette**, **Colorway**, and EU size, returning a synthetic allocation code.
_Avoid_: Order, checkout, purchase
