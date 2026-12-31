// Bedside case cards (app/js/game/bedside.js). BUILD writes these; the format is in
// /mnt/project-files/build-app/games/bedside/teardown.md ("Case card format").
// A case is played only when status is "checked": every clinical line has its exact quote (q)
// and its agreed row (row), and both checkers agreed. With no checked case, Bedside stays hidden.
// Built by tools/build-case.mjs from content/open/cases/<id>/card.json. Do not edit by hand.
const CASES = [];
