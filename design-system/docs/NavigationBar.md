---
category: Navigation
---
# NavigationBar

The iOS navigation bar: a back button labelled with the previous screen, a centred title (or a 34pt bold large title below the bar), and trailing bar buttons.

Top-level screens use `largeTitle`: the bar is transparent until content scrolls under it. Pushed screens use the standard bar with `backLabel`: translucent material with a hairline. Put a confirming action ("Done", "Save") in `actions` with `prominent`, and a dismissing action ("Cancel") in `leading`. Children render under the large title (typically a SearchField).

```tsx
<NavigationBar title="General" backLabel="Settings" />
<NavigationBar title="Edit Profile" leading={{ label: 'Cancel' }} actions={[{ label: 'Done', prominent: true }]} />
<NavigationBar title="Settings" largeTitle><SearchField /></NavigationBar>
```
