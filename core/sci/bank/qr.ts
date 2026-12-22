// Module 5: Quantitative Reasoning written questions (the generated ones are in ../qr-gen.ts).
// Original questions written from the four content areas of the ADA ATDH User's Guide
// (March 2026): Algebra; Probability and Statistics; Interpretation of Quantitative
// Information (tables and graphs); Word Problems. Every right answer that is a number has
// `v`, the same value worked out in code, and tests/sci-bank.test.ts checks they agree.
// All data in tables and graphs is made up for practice.
import { buildQr } from './qr-author';
import { lineFig, tableFig, barFig } from '../qr-fig';
import { ALG } from './qr/alg';
import { PROB } from './qr/prob';
import { DATA } from './qr/data';
import { WORD } from './qr/word';

const sorted = (x: number[]) => [...x].sort((a, b) => a - b);

const SAMPLE = buildQr([
  // ---------------- Algebra
  { k: 'alg-001', l: 1, p: 2, q: 'Which expression is equivalent to 3(2<i>x</i> &minus; 4) &minus; (<i>x</i> &minus; 5)?',
    a: '5<i>x</i> &minus; 7',
    w: [['5<i>x</i> &minus; 17', 'This subtracts 5 instead of adding it: &minus;(<i>x</i> &minus; 5) = &minus;<i>x</i> + 5.'],
      ['5<i>x</i> + 1', 'This multiplies only 2<i>x</i> by 3; the &minus;4 must be multiplied by 3 too.'],
      ['7<i>x</i> &minus; 7', 'This adds <i>x</i> instead of subtracting it.']],
    y: '3(2<i>x</i> &minus; 4) = 6<i>x</i> &minus; 12, and &minus;(<i>x</i> &minus; 5) = &minus;<i>x</i> + 5. Combine like terms: 6<i>x</i> &minus; <i>x</i> = 5<i>x</i> and &minus;12 + 5 = &minus;7.',
    r: 'EA 1' },
  { k: 'alg-002', l: 2, p: 1, q: 'Which inequality describes all solutions of &minus;3<i>x</i> + 7 &gt; 19?',
    a: '<i>x</i> &lt; &minus;4',
    w: [['<i>x</i> &gt; &minus;4', 'Dividing both sides by a negative number (&minus;3) reverses the inequality sign.'],
      ['<i>x</i> &lt; 4', '12 divided by &minus;3 is &minus;4, not 4.'],
      ['<i>x</i> &lt; &minus;26/3', 'This adds 7 to 19 instead of subtracting 7 from both sides.']],
    y: 'Subtract 7 from both sides: &minus;3<i>x</i> &gt; 12. Divide by &minus;3 and reverse the sign: <i>x</i> &lt; &minus;4. Check with <i>x</i> = &minus;5: 15 + 7 = 22 &gt; 19.',
    r: 'EA 2' },
  { k: 'alg-003', l: 3, q: 'If <i>x</i><sup>2</sup> &minus; 5<i>x</i> &minus; 14 = 0 and <i>x</i> &gt; 0, what is the value of <i>x</i>?',
    a: '7', v: (5 + Math.sqrt(25 + 56)) / 2,
    w: [['2', 'The equation factors as (<i>x</i> &minus; 7)(<i>x</i> + 2) = 0, so the roots are 7 and &minus;2. The 2 has the wrong sign: 4 &minus; 10 &minus; 14 is not 0.'],
      ['5', '5 is the sum of the two roots (the opposite of the <i>x</i> coefficient), not a root.'],
      ['14', '14 is the size of the constant term, not a root.']],
    y: 'Find two numbers that multiply to &minus;14 and add to &minus;5: &minus;7 and 2. So (<i>x</i> &minus; 7)(<i>x</i> + 2) = 0, giving <i>x</i> = 7 or <i>x</i> = &minus;2. The positive solution is 7.',
    r: 'EA 10' },

  // ---------------- Probability and Statistics
  { k: 'prob-001', l: 1, q: 'A dental office counted the patients who missed their appointments on seven days: 4, 9, 4, 15, 7, 11, 3. What is the median?',
    a: '7', v: sorted([4, 9, 4, 15, 7, 11, 3])[3],
    w: [['4', '4 is the mode (the value that appears most often), not the median.'],
      ['7.6', 'About 7.6 is the mean (53 &divide; 7), not the median.'],
      ['15', '15 is the middle of the list as written; sort the values first.']],
    y: 'In order: 3, 4, 4, 7, 9, 11, 15. With seven values, the median is the 4th one: 7.',
    r: 'ST 2' },
  { k: 'prob-002', l: 2, q: 'A dental office has 5 hygienists and 3 dentists. Two of these 8 people are picked at random for a training course. What is the probability that both are hygienists?',
    a: '5/14', v: (5 / 8) * (4 / 7),
    w: [['5/28', 'This counts the 10 pairs of hygienists but divides by 56, which counts every pair twice (once in each order). There are 28 possible pairs.'],
      ['25/64', 'This treats the first person as put back; after one hygienist is picked, 4 of the remaining 7 are hygienists.'],
      ['5/8', 'This is the chance for the first pick only.']],
    y: 'First pick: 5/8. Second pick (4 hygienists among the 7 left): 4/7. Both: 5/8 &times; 4/7 = 20/56 = 5/14.',
    r: 'ST 3' },
  { k: 'prob-003', l: 3, q: 'A committee of 3 students is to be chosen from a group of 7 students. How many different committees are possible?',
    a: '35', v: (7 * 6 * 5) / (3 * 2 * 1),
    w: [['21', '21 is the number of ways to choose 2 students, not 3.'],
      ['210', 'This counts ordered choices (7 &times; 6 &times; 5). On a committee the order does not matter, so divide by 3 &times; 2 &times; 1 = 6.'],
      ['343', 'This is 7 &times; 7 &times; 7, which lets the same student be picked more than once.']],
    y: 'Order does not matter, so count combinations: (7 &times; 6 &times; 5) &divide; (3 &times; 2 &times; 1) = 210 &divide; 6 = 35.',
    r: 'CM 7' },

  // ---------------- Interpretation of tables and graphs
  { k: 'data-001', l: 1, p: 2, q: 'The graph shows the number of patients a clinic saw each day of one week. Between which two days in a row did the number of patients increase the most?',
    f: lineFig({ title: 'Patients seen at a clinic', cats: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], series: [{ values: [15, 20, 35, 30, 40] }], yLabel: 'Patients', xLabel: 'Day', step: 5 }),
    a: 'Tuesday to Wednesday',
    w: [['Monday to Tuesday', 'The number rose from 15 to 20 here, an increase of only 5.'],
      ['Wednesday to Thursday', 'The number fell from 35 to 30 here.'],
      ['Thursday to Friday', 'The number rose from 30 to 40 here, an increase of 10, less than 15.']],
    y: 'Changes from day to day: Monday to Tuesday +5, Tuesday to Wednesday +15, Wednesday to Thursday &minus;5, Thursday to Friday +10. The largest increase, 15 patients, is from Tuesday to Wednesday.',
    r: 'ST 2' },
  { k: 'data-002', l: 2, q: 'Based on the table, by what percent did the number of applications at Clinic B increase from Quarter 1 to Quarter 4?',
    f: tableFig({ title: 'Fluoride varnish applications by quarter', head: ['Clinic', 'Quarter 1', 'Quarter 2', 'Quarter 3', 'Quarter 4'],
      rows: [['Clinic A', 32, 36, 41, 45], ['Clinic B', 40, 44, 51, 58], ['Clinic C', 28, 25, 30, 27]] }),
    a: '45%', v: (58 - 40) / 40 * 100,
    w: [['18%', '18 is the increase in applications, not a percent.'],
      ['31%', 'This divides the increase by the Quarter 4 value (18 &divide; 58); percent change is measured from the starting value.'],
      ['145%', 'This is the Quarter 4 value as a percent of the Quarter 1 value (58 &divide; 40), not the increase.']],
    y: 'Clinic B: 40 in Quarter 1 and 58 in Quarter 4. Increase: 58 &minus; 40 = 18. Percent increase: 18 &divide; 40 = 0.45 = 45%.',
    r: 'PA 6' },
  { k: 'data-003', l: 3, q: 'The graph shows how 200 students at a college get to campus. How many more of these students come by car than by bus?',
    f: barFig({ title: 'How 200 students get to campus', cats: ['Car', 'Bus', 'Walk', 'Bike', 'Other'], series: [{ values: [40, 25, 20, 10, 5] }], yLabel: 'Percent of students', step: 5 }),
    a: '30', v: (0.40 - 0.25) * 200,
    w: [['15', '15 is the difference in percentage points; it still has to be turned into a number of students (15% of 200).'],
      ['50', '50 is the number of students who come by bus (25% of 200).'],
      ['80', '80 is the number of students who come by car (40% of 200).']],
    y: 'Car: 40%. Bus: 25%. The difference is 15 percentage points, and 15% of 200 = 0.15 &times; 200 = 30 students.',
    r: 'PA 6' },

  // ---------------- Word problems
  { k: 'word-001', l: 1, q: 'A bottle holds 750 mL of mouth rinse. A patient uses a 15 mL dose twice a day. How many days will the bottle last?',
    a: '25', v: 750 / (15 * 2),
    w: [['50', '50 is the number of doses in the bottle. At two doses a day, it lasts half as many days.'],
      ['100', 'This multiplies the 50 doses by 2 instead of dividing by 2.'],
      ['375', 'This divides 750 by 2 and ignores the 15 mL dose size.']],
    y: 'Each day uses 2 &times; 15 = 30 mL. 750 &divide; 30 = 25 days.',
    r: 'PA 1' },
  { k: 'word-002', l: 2, q: 'A disinfectant is mixed using 1 part concentrate to 7 parts water. How much concentrate is needed to make 2,000 mL of the mixed solution?',
    a: '250 mL', v: 2000 / (1 + 7),
    w: [['125 mL', 'This divides by 16; the mix has 1 + 7 = 8 equal parts.'],
      ['286 mL', 'This divides 2,000 by 7, but the 7 parts are water only. The whole mix has 8 parts.'],
      ['1,750 mL', '1,750 mL is the amount of water, not concentrate.']],
    y: 'The mix has 1 + 7 = 8 equal parts. One part is 2,000 &divide; 8 = 250 mL, and the concentrate is 1 part: 250 mL (with 1,750 mL of water).',
    r: 'PA 6' },
  { k: 'word-003', l: 3, q: 'A school play sold 40 tickets for a total of $395. Adult tickets cost $12 and child tickets cost $7. How many adult tickets were sold?',
    a: '23', v: (395 - 7 * 40) / (12 - 7),
    w: [['17', '17 is the number of child tickets.'],
      ['20', 'This assumes half the tickets were adult tickets. Check: 20 &times; $12 + 20 &times; $7 = $380, not $395.'],
      ['33', 'This divides $395 by $12, as if every ticket were an adult ticket.']],
    y: 'Let <i>a</i> = adult tickets, so 40 &minus; <i>a</i> are child tickets. 12<i>a</i> + 7(40 &minus; <i>a</i>) = 395, so 5<i>a</i> + 280 = 395, 5<i>a</i> = 115 and <i>a</i> = 23. Check: 23 &times; $12 + 17 &times; $7 = $276 + $119 = $395.',
    r: 'EA 3' },
]);

/** Review sample (approved 2026-12-14) first, then the full bank by topic. */
export const QR_BANK = [...SAMPLE, ...buildQr(ALG), ...buildQr(PROB), ...buildQr(DATA), ...buildQr(WORD)].sort((a, b) => a.key.localeCompare(b.key));
