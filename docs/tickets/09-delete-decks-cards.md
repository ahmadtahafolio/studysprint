# Ticket 9 — Delete decks and cards
Status: ready-for-agent
Depends on: 2
Delivers: delete a card or a whole deck from the deck page, after a confirmation step. Deleting a deck also deletes its cards (the schema already cascades) and the confirmation says how many. No undo.
Done when: AC20, AC21; tests cover the confirmation text (0, 1 and several cards) and failed deletes; usable at 375px width; tests/lint/build pass.
