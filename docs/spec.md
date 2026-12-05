# Scuvo — v1 Product Spec

Dec 5, 2026 · Keshav

Scuvo v1 is a set of weight-sensing serving tools, a counter tablet and one app that give small independent food shops measured macros for every order.

## Scope

v1 serves one order at a time on a single serving line in a small independent shop.

| In v1 | Not in v1 |
| --- | --- |
| Smart serving tools for scooped ingredients | Building several orders at once (chain scale) |
| Sauce spoon / ladle tool | Squeeze-bottle sauces |
| Counted items tapped in on the tablet | Home and meal-prep use |
| Counter tablet with a live macro screen | POS integration and bowl tags (QR/NFC) |
| One app with business and customer access | Consumer discovery app ("find Scuvo spots") |
| Receipt QR code for customers without the app | Restaurant chains |

## Hardware

Each tool weighs what it holds, shows the grams to the server, and sends each serving to the tablet.

**Serving tools**

- Tool types: a serving spoon, a ladle, and a sauce spoon or ladle.
- Each tool is assigned to one prepped ingredient, such as chicken or brown rice.
- Form factor is undecided: a full smart spoon or ladle, or a smart handle with swappable heads.

**On each tool**

- A load cell measures the weight in the head.
- An IMU corrects for tilt and tells when a reading is stable.
- A small display shows live grams and an under / on target / over guide for the portion spec. This display is required.
- Bluetooth Low Energy links the tool to the tablet, and a rechargeable battery powers it.

**How a serving is measured**

1. The tool reads a stable weight once it's loaded.
2. It reads again after the food is dumped.
3. The difference is the grams served, and it's logged to the open order.

**Kits**

| Kit | Contents |
| --- | --- |
| Starter | Tools for core proteins and bases, the tablet and chargers |
| Full line | A tool for every scooped ingredient, sauce tools, the tablet and chargers |

## Recipes and batches

Each ingredient's nutrition per gram is set from its recipe once, and stays fixed until the prep changes.

- **Who enters them:** the Scuvo team, at onboarding.
- **Two ways in:** type or import the ingredients, or weigh the raw ingredients while cooking and then weigh the finished batch.
- **Cooked weight:** nutrition per gram = the recipe's total nutrition ÷ the cooked batch weight. This accounts for water lost and oil added.
- **Counted items:** tortillas, chips and bread are stored as calories and macros per unit.
- **New batch:** staff tap "new batch" on the tablet when a fresh pan goes in.
- **Edits:** owners can add or change recipes on the business side of the app.

## Order flow

One order is open on the tablet at a time, and every serving goes to it until it closes.

1. Staff tap "new order" on the counter tablet.
2. Each scoop logs its ingredient and grams to the open order.
3. Staff tap in counted items, such as one tortilla or a side of chips.
4. A customer-facing screen shows calories, protein, carbs and fat building live.
5. Staff close the order, and the receipt prints with a QR code.
6. The meal is logged to the customer's Scuvo account, or the customer scans the QR to see it and save it.

Staff can delete a mis-scoop from the open order before it closes.

## Software

Scuvo is one app with two kinds of access: business and customer.

| Area | Business side | Customer side |
| --- | --- | --- |
| Core use | Manage recipes, batches and tool assignments | See the macros of each meal they were served |
| Portions | Set target grams per ingredient | Not shown |
| Reports | Portion accuracy and food use per ingredient | Personal food log |
| Integrations | Counter tablet and serving tools | Sync to MyFitnessPal, Cronometer and Apple Health |
| Without the app | Not applicable | Scan the receipt QR to view and save a meal |

The counter tablet runs the business side in a simplified order mode: new order, counted items, new batch, and close.

## Nutrition numbers

An order's macros are the sum of every scoop's grams times its batch's nutrition per gram, plus each counted item's per-unit values.

$$\text{order macros} = \sum_{\text{scoops}} \text{grams} \times \text{per-gram value of its batch} + \sum_{\text{items}} \text{count} \times \text{per-unit value}$$

- Customers see one exact number for calories, protein, carbs and fat, with no ranges.
- Marketing and terms describe the numbers as "measured by weight".
- Measurement error is tracked internally, not shown to customers.

## Requirements

The tools must be safe for food contact, survive a commercial dishwasher, and give a stable reading without slowing the line. Target figures come from the pilot.

| Requirement | Target |
| --- | --- |
| Food safety | NSF certification for food-contact parts |
| Cleaning | Survives repeated commercial dishwasher cycles, or has a removable head that does |
| Weighing accuracy | Open: set the target in grams after prototype testing |
| Speed | Stable reading fast enough that servers don't pause; set the target in the pilot |
| Battery | Lasts a full service shift; set the target in the pilot |
| Connection | Holds a Bluetooth link to the tablet across the serving line |

## Open decisions and later versions

**Open decisions**

- [ ] Full smart spoon/ladle or smart handle with swappable heads
- [ ] Pricing for each kit and the subscription
- [ ] Accuracy, speed and battery targets (see Requirements)

**Later versions**

- Squeeze-bottle sauce tracking
- Several orders at once for chains, through POS integration or bowl tags
- Home and meal-prep version
- Consumer discovery app to find Scuvo shops
