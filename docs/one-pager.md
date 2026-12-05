# Scuvo — One-Pager

*Every scoop, measured.*

Dec 5, 2026 · Keshav

## Problem

People who track macros can't trust restaurant numbers, because posted calories assume a standard portion and nobody weighs what actually lands in the bowl. A heavy scoop of rice or a light scoop of chicken can move a bowl's calories and protein well past the label.

- Small independent shops (bowl, poke, meal-prep) usually post no nutrition at all; only chains with 20+ locations must list calories.
- Customers guess, log a "similar" item, or skip eating out.
- Owners have the same blind spot: portion drift raises food cost and makes bowls inconsistent.

## Solution

Scuvo is a set of weight-sensing serving tools (spoons, ladles and a sauce spoon), each assigned to one prepped ingredient. Every scoop's grams are multiplied by that batch's nutrition per gram, so each order gets measured macros instead of estimates.

- **On the tool:** a live gram readout plus an under / on target / over guide, so staff hit the portion spec.
- **On the counter:** a screen shows the bowl's macros building as it's made.
- **For the customer:** macros land in the Scuvo app or come via a QR code on the receipt, and sync to MyFitnessPal, Cronometer and Apple Health.
- **For the owner:** portion and food-cost reports, plus a "Macros measured by Scuvo" badge that draws fitness-focused customers.

## Who it's for first

The first buyers are small independent food businesses that build each order one at a time on a line: bowl, poke, burrito and meal-prep shops. Their customers, gym-goers, macro trackers and GLP-1 users who need enough protein, are why the owners buy.

| Who | What they get |
| --- | --- |
| Shop owner | Consistent portions, lower food cost, a reason for fitness customers to choose them |
| Line staff | Grams and a target guide on the tool, no guessing |
| Customer | An exact macro count for the meal they actually got, logged automatically |

Restaurant chains and home or meal-prep use come later.

## How it works

The Scuvo team sets up the recipes once. After that, staff only tap "new batch" and "new order".

**Setup (once per shop)**

1. The Scuvo team enters each batch recipe at onboarding, either typed in or by weighing raw ingredients and then the cooked batch, so water and oil changes are counted.
2. Each tool is assigned to one ingredient, with a target portion in grams.
3. Counted items (tortillas, chips, bread) get calories per unit.
4. Owners can edit recipes later in the business side of the app.

**Each order**

1. Staff tap "new order" on the tablet.
2. Every scoop logs its grams to that order, and the tool shows whether the portion is on target.
3. Counted items are tapped in.
4. The counter screen shows the bowl's calories, protein, carbs and fat building live.
5. The order closes, and the receipt prints with a QR code.
6. Customers with the app get the meal logged automatically; others scan the QR.

When a pan runs out and a fresh one goes in, staff tap "new batch". The recipe stays the same unless the prep changes.

## Why now

More people track macros and protein than ever, but no restaurant tool measures what is actually served.

- **Protein-focused eating:** GLP-1 users need to hit protein targets, and most fall short (about 88% in one survey).
- **Chains show the demand:** Sweetgreen's macro calculator uses standard portions, not what was scooped.
- **Portions are a public issue:** the 2024 Chipotle portion backlash led to retraining in about 10% of its stores.
- **Gap at small shops:** calorie labeling rules cover only chains with 20+ locations, so independents have no tool and no requirement.
- **Cheap hardware:** load cells, BLE and tablets make a weighing serving tool affordable.

Figures are from earlier desk research and should be re-sourced before the doc goes to investors.

## Competitive landscape

No player we found weighs each scoop at the point of serving and ties it to a customer's log. That is Scuvo's gap.

| Category | Examples | What they do | Where Scuvo differs |
| --- | --- | --- | --- |
| Smart eating utensils | BiteQ / Spoonified, HAPIfork, Liftware | Track bites or pace for one eater | Scuvo measures at the serving line, for every customer |
| Photo and wearable logging | Cal AI, smart-glasses food logging | Estimate food from images (about ±20% error) | Scuvo weighs instead of estimating |
| Restaurant automation and vision | Hyphen (Chipotle makeline), Agot AI, PreciTaste, Metafoodx | Automate or watch prep at large chains | Scuvo is low-cost and fits small shops' existing lines |
| Menu macro tools | Sweetgreen calculator, PlateMate, MenuScore | Show standard-portion nutrition | Scuvo reports what was actually served |
| Kitchen scales | Nourish, Cosori smart scales | Weigh food at home | Scuvo is built into the serving tool, with order tracking |

Scuvo's edge is the combination: grams on the tool, recipe-level nutrition and a customer app.

## Business model

Shops buy a hardware kit once and pay a smaller monthly subscription for the software. The customer app is free.

| Revenue line | What's included | Price |
| --- | --- | --- |
| Starter kit | A few tools for core proteins and bases, plus a tablet setup | Not set yet |
| Full-line kit | A tool for every scooped ingredient, plus sauce spoons | Not set yet |
| Monthly subscription | Business app, recipe updates, reports, customer logging and syncs | Not set yet |

Later, a consumer "find Scuvo spots" discovery app could bring fitness customers to member shops and become a second revenue stream.

## Risks and open questions

The two biggest risks are liability for the numbers and the cost of making food-safe hardware.

| Risk | Mitigation |
| --- | --- |
| Liability for posted nutrition numbers | Say "measured by weight" in marketing and terms; keep error data internal |
| Hardware cost and durability (NSF certification, dishwasher cycles) | Prove demand with off-the-shelf scales first; consider a smart handle with swappable heads |
| Effort of onboarding recipes | The Scuvo team does setup; cooked-batch weighing keeps it accurate |
| Patents (for example US12063948, weight sensors under compartments) | Run a freedom-to-operate review before the hardware design is final |
| Chains automating their makelines (Hyphen / Chipotle) | Focus on small shops that won't buy robotics |

**Open questions**

- Full smart spoon or smart handle with swappable heads?
- Kit and subscription pricing
- Name checks: scuvo.com registrar, a USPTO search in classes 9, 42 and 43, social handles

## Next steps

First, show that shops and customers want measured macros before building custom hardware.

- Interview 5–10 shop owners and 5–10 gym-goers about portions, food cost and eating out
- Build the app first, using a $35 Bluetooth kitchen scale as the sensor
- Prototype a shop line: under-pan scales, a Raspberry Pi and a "next order" button
- Pilot in one local bowl or poke shop and compare measured macros with its posted portions
- Lock the tool design (full spoon vs. smart handle) from the pilot's results
- Finish the name checks and claim scuvo.com and the social handles
