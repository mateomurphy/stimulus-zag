# Timer

A timer / countdown. Segments carry `data-type` (`days`/`hours`/`minutes`/
`seconds`); action triggers carry `data-action`.

A countdown runs from `start-ms` **down to** `target-ms` (0 by default), so a
one-minute countdown sets `start-ms`. Leaving `start-ms` at 0 means the timer has
already reached its target and completes on the first tick.

<Demo src="timer" />

<<< ../demos/timer.html

## Parts

`root`, `area`, `control`, `item`, `item-value`, `item-label`,
`action-trigger`, `separator`.

## Values

| Attribute                         | Type    | Default | Description                                                   |
| --------------------------------- | ------- | ------- | ------------------------------------------------------------- |
| `data-zag-timer-start-ms-value`   | Number  | `0`     | Time to start from, in ms. A countdown counts down from this. |
| `data-zag-timer-target-ms-value`  | Number  | `0`     | Time to stop at, in ms.                                       |
| `data-zag-timer-countdown-value`  | Boolean | `false` | Count down instead of up.                                     |
| `data-zag-timer-interval-value`   | Number  | `1000`  | Tick interval (ms).                                           |
| `data-zag-timer-auto-start-value` | Boolean | `false` | Start automatically.                                          |

## Events

Emits `zag-timer:tick` and `zag-timer:complete`.

## Programmatic control

`running` (getter), `start()`, `pause()`, `resume()`, `reset()`.
