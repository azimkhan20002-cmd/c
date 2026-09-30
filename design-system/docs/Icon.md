---
category: Foundations
---
# Icon

A single-colour glyph from the kit's own icon set. Names follow SF Symbols naming (`chevron.right`, `house.fill`, `magnifyingglass`), but the drawings are the kit's own, because SF Symbols can't be redistributed.

It inherits `currentColor`. `color` also accepts a token name such as `system-blue`. `size` is in px (22 sits beside 17pt text), and `weight` is the stroke width for outline glyphs (2 is regular, 2.6 semibold). Decorative by default; pass `title` for a meaningful icon.

```tsx
<Icon name="heart.fill" color="system-pink" size={28} />
<Icon name="chevron.right" color="tertiary-label" size={16} weight={2.8} />
```

Available names: chevron.right, chevron.left, chevron.down, checkmark, plus, xmark, xmark.circle.fill, magnifyingglass, house.fill, square.grid.2x2.fill, person.crop.circle, heart.fill, star.fill, bell.fill, bolt.fill, moon.fill, wifi, gearshape.fill, play.fill, music.note, bag, battery.100, cellularbars.
