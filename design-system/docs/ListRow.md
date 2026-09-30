---
category: Content
---
# ListRow

One row of an iOS list: an optional Settings-style icon square, a title and subtitle, a trailing value, and an accessory (a chevron, a checkmark, or a control such as a Toggle).

Always place it inside a `List`. Rows are at least 44px tall. Separators are drawn between rows, inset to the text. Give `onClick` or `href` to make a row tappable. It then highlights on press. Use `accessory="chevron"` for rows that drill into another screen, and `accessory="checkmark"` for the selected option in a pick list. `tone="tint"` makes an action row ("Add Account"); `tone="destructive"` with `centered` makes "Sign Out".

```tsx
<ListRow title="General" icon="gearshape.fill" iconColor="system-gray" accessory="chevron" onClick={() => {}} />
<ListRow title="English" accessory="checkmark" />
<ListRow title="Sign Out" tone="destructive" centered onClick={() => {}} />
```
