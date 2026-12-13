# Super Cowboy — pio314

A browser platform game with four worlds and 100 levels. This repository is the
separate pio314 edition; it does not replace the original Super Cowboy project.

[Play pio314 on GitHub Pages](https://botzrzit.github.io/pio314/)

## Run locally

Serve this folder over HTTP (opening index.html as a file does not work):

```sh
python3 -m http.server 8080
```

Then open http://localhost:8080. Use **Open game** for guest play; Pi sign-in
and Pi payments need the configured app origin and Pi Browser. Local and
GitHub Pages guest play do not require a payment.

## Worlds and stages

- Nature, Graveyard, Winter and Desert each have 25 numbered stages.
- Stage numbers, unlocks and the saved progression format stay the same across
  the map refresh. A small diamond marks a signature stage on the stage grid.
- Each world has its own enemy roster, scenery and breakable tiles. Landing
  squarely on an enemy from above is an alternative to firing.

No cloud-save or payment configuration is needed to run the guest build. Keep
production credentials in the hosting service rather than in this repository.

## Cowboy Crew

- From the home screen, open **Cowboy Crew**. Hidden stage stars unlock Flint,
  Mara and Sage for 6, 12 and 20 stars. Changing between unlocked outfits is free.
- Outfits are cosmetic: they retain the same hitbox, movement and damage.
  Outfit choices and redemptions are stored in this browser, separately from Pi payments
  and the existing cloud progression. They don't transfer to a different browser or device.
- Winter's sunken halls have an original crystal-cavern backdrop. Attack and
  defeat sounds are generated in the browser for eight enemy families.
