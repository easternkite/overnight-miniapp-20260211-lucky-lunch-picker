# Lucky Lunch Picker Plan

## Scope
- Single-page mini web app that recommends Korean lunch options via a spinner.
- Inputs: budget range and mood filter (e.g., light, hearty, spicy, comfort).
- Output: a spinning picker result with a short description and estimated price.
- Mobile-first layout with responsive desktop support.
- No backend; all data and logic live in the client.

## Non-Goals
- User accounts, saved histories, or personalization across sessions.
- Real-time restaurant availability, delivery integration, or maps.
- Nutrition tracking, allergy detection, or strict dietary guarantees.
- Multi-language support beyond English/Korean dish names.

## Architecture (Files/Components)
- `index.html`: App shell and root mount.
- `styles.css`: Visual design, layout, animations, and theme variables.
- `app.js`: State, data, filtering, spin logic, and UI rendering.
- Components (in `app.js`):
  - `App`: top-level state and render.
  - `Filters`: budget slider/buttons and mood chips.
  - `Spinner`: wheel + spin animation + pointer.
  - `ResultCard`: selected item details.
  - `Data`: static list of Korean lunch items with tags and price ranges.

## Milestones
1. Define data model and static menu list with tags/price ranges.
2. Implement filter UI (budget + mood) and filtering logic.
3. Build spinner UI with animation and selection logic.
4. Display result card with dish info and reset/spin-again.
5. Polish visual design, responsive layout, and accessibility.

## Acceptance Criteria
- User can select a budget range and at least one mood.
- Spinner only includes items matching the selected filters.
- Spin action animates and lands on a single result deterministically.
- Result card shows dish name, short description, and estimated price.
- Works on mobile and desktop without layout breakage.
- No console errors during normal use.

## Today’s Implementation Checklist
- Create `index.html` with app container and basic structure.
- Create `styles.css` with layout, theme variables, and spinner styles.
- Create `app.js` with data list, state, and render loop.
- Implement budget and mood filter UI wiring.
- Implement spinner animation and result selection.
- Add result card and spin-again behavior.
- Verify responsiveness and basic accessibility labels.
