# Renderer time picker

The renderer uses `TimeRangeSelector` from `@grafana/ui/unstable` (13.4.1).
The renderer owns the trigger, tooltip, focus management and popover placement.
The selector owns quick ranges, absolute inputs and the inline calendar.

The 300px width override keeps the compact tabs on wide screens. Floating UI sets
`--time-picker-available-height` so the selector scrolls inside short frames.
The renderer hides clipboard controls because sandbox hosts can block clipboard access.

The shell and timezone helpers derive from [grafana/grafana PR #138415](https://github.com/grafana/grafana/pull/138415),
revision `b231896a5c7d9de5a5569e09650ea38b9962e66e` under `packages/grafana-ui/src/` (Apache-2.0).
