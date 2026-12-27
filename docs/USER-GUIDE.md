# Dolphin Preparation - Practice for the ATDH: User Guide

For the student, and for a parent or coach helping them. Dolphin Preparation is a practice app for the
Admission Test for Dental Hygiene (ATDH). It works fully offline and keeps your results only
on this computer.

Dolphin Preparation is not made by or connected with the American Dental Association (ADA); the app says so at the bottom of every page. All
questions are original practice questions. Check the ADA's current candidate guide for the
official test rules.

---

## 1. Install

You need Windows 10 or 11 (64-bit). No admin password is needed.

1. Double-click `Dolphin Preparation - Practice for the ATDH_0.9.2_x64-setup.exe`.
2. Windows may say **"Windows protected your PC"** because the app is not code-signed.
   Click **More info**, then **Run anyway**.
3. Keep the default folder and click through. Leave **Run Dolphin Preparation - Practice for the ATDH** ticked at the end.
4. Next time, open **Dolphin Preparation - Practice for the ATDH** from the Start menu.

**Updating:** run the newer setup file. Your saved progress is always kept.
Exception: version 0.9.1 and older used a different name, so Windows treats it as a separate app
and its progress does not move over. Uninstall it from Settings > Apps when you no longer need it.

---

## 2. Finding your way around

The top row has the six ATDH sections in the order of the real test, then **My Progress**
and **Review**:

**Reading Comprehension · Language Usage · Quantitative · Perceptual Ability · Biology ·
General Chemistry · My Progress · Review**

Click a section and a second row appears with its pages, usually **Overview**,
**Drill by topic** (or the Perceptual Ability subtests, or **Passage drill**) and **Full Test**.
The app reopens on the section you used last.

| Section | Real ATDH | Full Test in the app |
|---|---|---|
| Reading Comprehension | 40 questions, 50 min | 5 passages, 40 questions, 50:00 |
| Language Usage | 40 questions, 30 min | 40 questions, 30:00 |
| Quantitative Reasoning | 40 questions, 45 min | 40 questions, 45:00, calculator |
| Perceptual Ability | 60 questions, 45 min | 90 questions (15 per subtest), 67:30 at the same 45 s pace |
| Biology | 30 questions, 30 min | 30 questions, 30:00 |
| General Chemistry | 30 questions, 30 min | 30 questions, 30:00, calculator and periodic table |

---

## 3. Drills (practice sets)

A drill is a set of 15 questions (Reading: one passage with 8 questions). Drills are not
strictly timed; a clock shows how long you take.

1. Open a section and pick a topic (or a Perceptual Ability subtest). The **Overview** page
   lists every topic; click one to start.
2. Pick a **Set** number, or use **◀ ▶** and **Random**. Each set number always gives the same
   questions, so you can come back to a set. Higher numbers give new questions; written
   questions do not repeat until the topic has been used up.
3. Answer by clicking a choice. **Show answer** on one question reveals it while you study
   (that question is marked as revealed in your results).
4. Press **Grade set**. You see your score, your time per question against the ATDH pace, and
   an explanation under every question: why the right answer is right and why each wrong
   choice is wrong.
5. "Saved to My Progress." under the score means the result is stored.

### Section tips

- **Reading Comprehension > Passage drill.** The passage is on the left with numbered
  paragraphs; the questions are on the right. Press **Highlighter** to turn it on, drag over
  words to mark them, click a mark to remove it. Some questions are true / false / not enough
  information, like the real test. Highlights are not saved after you leave the passage.
- **Quantitative** and **General Chemistry.** Use the **Calculator** button (mouse or keyboard:
  Enter = equals, Esc = clear). Chemistry also has a **Periodic table** button. Some questions
  have new numbers in every set.
- **Perceptual Ability.** Choose a difficulty: **Mixed (easy to hard)**, Level 1, 2 or 3. The 3D
  figures in View Recognition and Apertures are drawn on your computer and appear one by one
  in a few seconds. Each subtest page starts with the official-style rules; read them once.

---

## 4. Full Tests

A Full Test copies the real section: same number of questions (except Perceptual Ability,
see the table), a countdown timer, and no answers until the end.

1. Open the section's **Full Test** page, pick a **Form** number and press **Start test**.
2. Answer in any order. Reading Comprehension has **Passage 1 to 5** buttons that show how many
   you have answered in each.
3. Press **Submit test** when done. When time runs out the test is graded automatically.
4. You see the total score, the score by topic or question type, and every explanation.

In a Full Test, a question left blank counts as wrong, like on the real test.
Different form numbers give different tests.

---

## 5. My Progress

My Progress shows every graded drill and Full Test saved on this computer.

- Pick a section with the buttons at the top.
- **Tiles:** questions answered, accuracy, seconds per question against the ATDH pace, and
  missed questions still to fix.
- **By topic / By subtest / By question type** table: accuracy, the last 30 questions, average
  time, and whether you are on pace.
- **Score trend** chart: pick all sessions, Full Tests only, or one topic. **Show as a table**
  lists the same numbers.
- **Recent sessions**, **Export my progress (CSV)** and **Uninstall...** are at the bottom.

Pace targets: 75 s per question for Reading (reading time included), 45 s for Language Usage
and Perceptual Ability, about 68 s for Quantitative, 60 s for Biology and Chemistry.

**For parents and coaches:** the "missed questions still to fix" tile and the trend chart are
the quickest way to see where practice is needed. Low accuracy with fast times usually means
rushing; good accuracy with slow times means the student needs timed practice.

---

## 6. Review missed questions

The **Review** tab lists every question answered wrong (or left blank in a Full Test). Each one
is shown again exactly as it was, with your answer, the right answer and the explanation.

1. Use **Show** to pick a section or topic, and **To fix / All missed** to filter.
2. Study the explanation, then press **Try again** and pick an answer.
3. A right answer marks the question **Fixed**. Retries never change your scores.

Every question shows its id (for example `bio.v1.cell-012`). If you think a question is
wrong, write down the id and tell the person who maintains the app.

---

## 7. Back up or move your progress

- **Export:** My Progress > **Export my progress (CSV)**, choose where to save. The file opens
  in Excel or Google Sheets, one row per question. Export before you change computers or
  uninstall.
- The CSV is a record for you; the app cannot load it back in. To keep history inside the app
  on the same computer, use the **Keep my saved progress** option when uninstalling (below).
- Advanced: the whole history is one file,
  `%APPDATA%\com.dolphinpreparation.atdh\dolphin-preparation-atdh.sqlite3`. With the app closed, copying that file
  to the same place on another computer (after installing the app there) moves the history.

---

## 8. Uninstall

Either way works:

- **In the app:** My Progress > **Uninstall...**. It offers **Export my progress first**, then
  **Uninstall now**.
- **In Windows:** Settings > Apps > Installed apps > Dolphin Preparation - Practice for the ATDH > Uninstall. It asks whether to
  export your progress first.

By default uninstalling **deletes your saved progress** from this computer. Tick
**Keep my saved progress on this computer** if you plan to reinstall. Exported CSV files are
never deleted.

---

## 9. Privacy

The app has no accounts and does not use the internet. It does not collect names, emails or
anything about the computer, and has no tracking or analytics. It saves only your answers and
times, on this computer. Details: [PRIVACY.md](PRIVACY.md).

---

## 10. Troubleshooting

| Problem | What to do |
|---|---|
| "Windows protected your PC" when installing | More info > Run anyway. |
| The window is blank | Install the Microsoft Edge WebView2 Runtime from Microsoft's website, then open the app again. |
| Figures take a while in View Recognition or Apertures | Normal the first time (the drawing engine starts); later sets are faster. |
| "Could not save this result" | Close and reopen the app, then try again. If it keeps happening, export your progress and reinstall. |
| A question seems wrong | Note its id from Review and report it. |
