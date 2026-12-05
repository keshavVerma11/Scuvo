# Demo scope (v0)

A web demo of Scuvo that runs in a tablet browser, with a **simulated scale** instead of hardware. Goal: show a shop owner the whole experience in about two minutes.

## Screens

| # | Screen | Who | Shows |
| --- | --- | --- | --- |
| 1 | Owner setup | Shop owner | Add a batch recipe (raw ingredients + cooked batch weight), see nutrition per gram, assign it to a tool, set a target portion |
| 2 | Serving line (tablet) | Line staff | New order, a "scoop" button per tool, grams with an under / on target / over guide, counted items tapped in |
| 3 | Live macro screen | Customer at the counter | Calories, protein, carbs, fat building live as the bowl is made |
| 4 | Receipt + customer view | Customer | Receipt with a QR code; the QR opens the meal's macros with a "save to my log" button |
| 5 | Owner report | Shop owner | Portion accuracy per ingredient and the food-cost effect of over-serving |

## Simulated scale

- Each tool has a "scoop" button that produces a realistic weight near its target portion.
- A slider lets the presenter over- or under-serve on purpose.
- Readings go through a `ScaleSource` interface so a Bluetooth scale can replace it later.

## Seed data

One example shop with 5–8 ingredients (rice, chicken, tofu, beans, salsa, a sauce) and counted items (tortilla, chips), so the demo works without setup.

## The 2-minute walkthrough

1. "Here's your chicken recipe, set up once."
2. "Your staff scoops; the tool shows if it's over portion."
3. "The customer watches their exact macros build."
4. "They scan the receipt and it's in their fitness app."
5. "And you see where you're losing money on portions."

## Not in the demo

Real hardware, accounts and login, payments, POS integration, multiple simultaneous orders, real syncing to MyFitnessPal / Cronometer / Apple Health (shown as a button only).
