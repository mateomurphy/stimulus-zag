# Pins provided by the stimulus-zag gem. Merged into the host app's importmap by
# the engine. Serves the self-contained bundle vendored with the gem, so the app
# needs no per-Zag-package pins. `@hotwired/stimulus` is resolved by the app's
# own importmap (via stimulus-rails).
pin "stimulus-zag", to: "stimulus-zag.js", preload: true
