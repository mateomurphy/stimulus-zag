# Avatar

Shows a user image, falling back to initials or an icon while it loads or if it
fails.

<Demo src="avatar" />

<<< ../demos/avatar.html

## Parts

`root`, `image`, `fallback`.

## Events

Emits `zag-avatar:status` — `detail` is `{ status }`
(`"loaded"` or `"error"`).
