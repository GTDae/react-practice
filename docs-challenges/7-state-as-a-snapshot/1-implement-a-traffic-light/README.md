# Implement a traffic light

From https://react.dev/learn/state-as-a-snapshot

Here is a crosswalk light component that toggles when the button is pressed:



Add an `alert` to the click handler. When the light is green and says "Walk", clicking the button should say "Stop is next". When the light is red and says "Stop", clicking the button should say "Walk is next".

Does it make a difference whether you put the `alert` before or after the `setWalk` call?
