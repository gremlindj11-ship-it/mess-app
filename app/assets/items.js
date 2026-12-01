/* Mess-made cards and questions, agreed items only, by topic: { "<topic>": { order: "students", questions: [...], cards: [...] } },
   each item as in content/open/<topic>/questions.json and cards.json, except that each question's options are in the order students
   see (tools/check-questions.mjs order()), not the stored key-first order. order: "students" says so; without it the app shows no questions. Written by BUILD's tool, never by hand. Empty until that tool exists and
   items are agreed by two checkers (tools/check-questions.mjs, tools/check-cards.mjs). Read by app/js/steps.js. */
const ITEMS = {};
