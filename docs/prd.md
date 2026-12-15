# StudySprint — PRD

## Problem and users
Students who want to memorise facts need a tiny, fast way to make flashcards and review them so that
hard cards come first and easy cards come later. StudySprint is a no-login, single-user flashcard
app: create decks, add cards (front = question, back = answer) and study them with Leitner boxes.

## User stories
1. As a student, I can create a deck with a name and see all my decks in a list.
2. As a student, I can open a deck and add a card with a front and a back.
3. As a student, I get a clear error if a card is invalid.
4. As a student, I can study a deck: I see a card front, reveal the back, then mark "Got it" or "Missed it".
5. As a student, cards I get right come later in the next study session; cards I miss come back first.
6. As a student, I can use the app comfortably on my phone.
7. As a student, I know when an answer was not saved, and I can try again.
8. As a student, I can rename a deck and edit a card to fix mistakes.
9. As a student, I can delete a deck or a card I no longer need, after confirming.

## Acceptance criteria
- AC1: Creating a deck named "Spanish" shows "Spanish" in the deck list after reload.
- AC2: A deck name that is empty (or only spaces) is rejected with "Name is required".
- AC3: A deck name longer than 80 characters is rejected with "Name must be 80 characters or fewer".
- AC4: Saving a card with an empty front shows "Front is required".
- AC5: Saving a card with an empty back shows "Back is required".
- AC6: A front or back of 201 characters is rejected with "Front must be 200 characters or fewer" / "Back must be 200 characters or fewer"; exactly 200 is accepted.
- AC7: A newly added card starts in box 1.
- AC8: Answering "Got it" on a card in box 2 moves it to box 3.
- AC9: Answering "Got it" on a card in box 5 leaves it in box 5.
- AC10: Answering "Missed it" on a card in box 4 moves it to box 1.
- AC11: Given cards in boxes 3, 1, 2, study shows the box-1 card first.
- AC12: Opening study on a deck with no cards shows "No cards yet — add some first".
- AC13: Box changes persist (reload keeps the new box).
- AC14: The database is never accessed from the browser; only server code uses the secret key.
- AC15: While an answer is being saved, "Got it" and "Missed it" are disabled; a double tap on "Got it" moves a card from box 2 to box 3, not box 4.
- AC16: If saving an answer fails, study shows "Could not save answer. Try again." and stays on the same card with the answer still revealed.
- AC17: Renaming a deck follows AC2 and AC3; the new name shows after reload.
- AC18: Editing a card follows AC4 to AC6; the new text shows after reload.
- AC19: Editing a card in box 3 leaves it in box 3.
- AC20: Deleting a card asks for confirmation; cancelling keeps the card, confirming removes it for good.
- AC21: Deleting a deck "Spanish" with 12 cards asks "Delete Spanish and its 12 cards?"; cancelling keeps everything, confirming removes the deck and its cards and returns to the deck list.

## Leitner rules (exact)
- Boxes are numbered 1 to 5. A new card starts in box 1.
- Correct answer: box = min(box + 1, 5).
- Wrong answer: box = 1.
- Study order: cards sorted by box ascending (lowest box first). Ties are broken by oldest `created_at` first.
- A study session goes through the deck's cards in that order once; the card order is computed when the session starts (and after each answer, the next card is the first remaining card in that order that has not been answered this session).
- There is no date scheduling (no due dates) in the MVP.

## Data model (Supabase Postgres)
`decks`: id uuid pk (default gen_random_uuid()), name text not null (1–80 chars), created_at timestamptz default now().
`cards`: id uuid pk, deck_id uuid not null references decks(id) on delete cascade, front text not null (1–200), back text not null (1–200), box int not null default 1 (1–5), created_at timestamptz default now().
Row level security is enabled on both tables with no policies; only the server (secret key) can read/write.

## Test seams
- `lib/leitner.ts`: `nextBox(box, correct)`, `sortForStudy(cards)`.
- `lib/answer.ts`: `saveAnswer(startBox, correct, save)`; the database write is passed in as `save`.
- `lib/edit.ts`: `saveDeckName(name, save)`, `saveCardEdit({front, back}, save)`; same pattern.
- `lib/delete.ts`: `deckDeleteQuestion(name, cardCount)`, `tryDelete(remove, message)`.
- `lib/validation.ts`: `validateCard({front, back})`, `validateDeckName(name)`.
None of these touch the database directly; all logic tests go through them.

## Known limitations
- All decks are shared and public: anyone with the URL can view, add, edit, delete and study them, which also changes card boxes.
- Delete confirmation prevents accidents, not malicious visitors. There is no undo.

## Out of scope
Login/accounts, per-user decks, passcodes; undo or restoring deleted items; session size caps; images, rich text, import/export; statistics (beyond the box counts in ticket 6), charts, streaks, reminders; due-date scheduling; any paid service or API key besides Supabase; AI features.
