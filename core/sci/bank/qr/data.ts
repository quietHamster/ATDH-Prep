// Quantitative Reasoning: Interpretation of Quantitative Information (full bank, data-004 to
// data-060). Every question reads a table or graph; several questions share one figure.
// All data are made up. Answers that are numbers are worked out from the same arrays that
// draw the figures.
import type { QDraft } from '../qr-author';
import { barFig, lineFig, tableFig } from '../../qr-fig';

const sum = (v: number[]) => v.reduce((a, b) => a + b, 0);
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];

// F1: patients per day
const P1 = [35, 50, 45, 60, 40];
const F1 = barFig({ title: 'Patients seen at a clinic', cats: DAYS, series: [{ values: P1 }], yLabel: 'Patients', xLabel: 'Day', step: 5 });
// F2: average temperature
const T2 = [30, 35, 45, 60, 70, 80];
const F2 = lineFig({ title: 'Average temperature in a city', cats: MONTHS, series: [{ values: T2 }], yLabel: 'Degrees Fahrenheit', xLabel: 'Month', step: 5 });
// F3: exercise survey (two-way)
const E3 = [[22, 30, 18], [15, 35, 20], [13, 20, 27]];
const F3 = tableFig({ title: 'How often 200 adults exercise, by age', head: ['Age', 'Daily', 'Weekly', 'Rarely', 'Total'], totalRow: true,
  rows: [['18 to 34', ...E3[0], sum(E3[0])], ['35 to 54', ...E3[1], sum(E3[1])], ['55 and over', ...E3[2], sum(E3[2])], ['Total', 50, 85, 65, 200]] });
// F5: exercise hours of five students
const H5 = [4, 7, 3, 8, 3];
const F5 = tableFig({ title: 'Hours of exercise last week', head: ['Student', 'Hours'], rows: [['Ana', 4], ['Ben', 7], ['Cara', 3], ['Dev', 8], ['Eli', 3]] });
// F6: gym members, two lines
const GA = [120, 140, 160, 160, 180, 200], GB = [200, 180, 180, 160, 140, 140];
const F6 = lineFig({ title: 'Members at two gyms', cats: MONTHS, series: [{ name: 'Gym A', values: GA }, { name: 'Gym B', values: GB }], yLabel: 'Members', xLabel: 'Month', step: 20 });
// F7: fluoride treatments by month
const R7 = [24, 32, 28, 40, 36, 16];
const F7 = barFig({ title: 'Fluoride treatments given by a clinic', cats: MONTHS, series: [{ values: R7 }], yLabel: 'Treatments', xLabel: 'Month', step: 4 });
// F8: blood types
const F8 = tableFig({ title: 'Blood types of 400 donors', head: ['Blood type', 'Donors'], totalRow: true, rows: [['O', 180], ['A', 140], ['B', 50], ['AB', 30], ['Total', 400]] });
// F9: lunches (grouped bars)
const HOT = [60, 80, 40, 90, 70], PACK = [40, 30, 50, 30, 60];
const F9 = barFig({ title: 'Lunches at a school', cats: DAYS, series: [{ name: 'Hot lunch', values: HOT }, { name: 'Packed lunch', values: PACK }], yLabel: 'Students', xLabel: 'Day', step: 10 });
// F10: distance and time
const F10 = tableFig({ title: 'A car trip at a steady speed', head: ['Time (hours)', '0', '1', '2', '3', '4'], rows: [['Distance (miles)', 0, 55, 110, 165, 220]] });
// F11: car value
const V11 = [20000, 16000, 14000, 12000, 10000, 8000];
const F11 = lineFig({ title: 'Value of a car', cats: ['New', 'Yr 1', 'Yr 2', 'Yr 3', 'Yr 4', 'Yr 5'], series: [{ values: V11 }], yLabel: 'Value (dollars)', xLabel: 'Age of car', step: 2000 });
// F12: fillings by dentist
const D12 = [45, 60, 30, 75];
const F12 = barFig({ title: 'Fillings done last month', cats: ['Dr. Lee', 'Dr. Patel', 'Dr. Ruiz', 'Dr. Kim'], series: [{ values: D12 }], yLabel: 'Fillings', step: 15 });
// F13: siblings frequency table
const S13 = [6, 11, 8, 3, 2];
const F13 = tableFig({ title: 'Number of siblings of 30 students', head: ['Siblings', 'Students'], totalRow: true, rows: [['0', 6], ['1', 11], ['2', 8], ['3', 3], ['4', 2], ['Total', 30]] });
// F14: rainfall
const W14 = [4, 3, 5, 6, 2, 1];
const F14 = lineFig({ title: 'Monthly rainfall', cats: MONTHS, series: [{ values: W14 }], yLabel: 'Rainfall (inches)', xLabel: 'Month', step: 1 });
// F15: vaccination by clinic
const F15 = tableFig({ title: 'Flu vaccination of 200 patients', head: ['Clinic', 'Vaccinated', 'Not vaccinated', 'Total'], totalRow: true, rows: [['North', 84, 36, 120], ['South', 66, 14, 80], ['Total', 150, 50, 200]] });
// F16: water intake
const C16 = [6, 8, 5, 9, 7];
const F16 = barFig({ title: 'Cups of water a patient drank', cats: DAYS, series: [{ values: C16 }], yLabel: 'Cups', xLabel: 'Day', step: 1 });
// F17: two classes over four tests
const CA = [70, 75, 80, 85], CB = [80, 75, 75, 90];
const F17 = lineFig({ title: 'Class average on each test', cats: ['Test 1', 'Test 2', 'Test 3', 'Test 4'], series: [{ name: 'Class A', values: CA }, { name: 'Class B', values: CB }], yLabel: 'Average score', step: 5, yMax: 100 });
// F18: monthly bills
const F18 = tableFig({ title: 'A household\'s monthly bills', head: ['Bill', 'Amount ($)'], totalRow: true, rows: [['Electric', 85], ['Water', 40], ['Internet', 60], ['Phone', 55], ['Total', 240]] });
// F19: club members
const K19 = [16, 28, 12, 20, 24];
const F19 = barFig({ title: 'Members of school clubs', cats: ['Art', 'Band', 'Chess', 'Drama', 'Science'], series: [{ values: K19 }], yLabel: 'Members', step: 4 });
// F20: hours studied and score
const F20 = tableFig({ title: 'Study time and quiz score', head: ['Hours studied', '1', '2', '3', '4', '5'], rows: [['Quiz score', 60, 65, 70, 75, 80]] });

export const DATA: QDraft[] = [
  // F1
  { k: 'data-004', l: 1, p: 3, f: F1, q: 'According to the graph, on which day did the clinic see the most patients?', a: 'Thursday',
    w: [['Monday', 'Monday shows 35 patients.'], ['Tuesday', 'Tuesday shows 50 patients, fewer than Thursday\'s 60.'], ['Wednesday', 'Wednesday shows 45 patients.']],
    y: 'The tallest bar is Thursday, at 60 patients.', r: 'ST 2' },
  { k: 'data-005', l: 1, f: F1, q: 'According to the graph, how many patients did the clinic see in all that week?', a: '230', v: sum(P1),
    w: [['46', '46 is the mean per day (230 &divide; 5).'], ['60', '60 is the most on one day (Thursday).'], ['225', 'This misreads Wednesday as 40.']],
    y: '35 + 50 + 45 + 60 + 40 = 230.', r: 'ST 2' },
  { k: 'data-006', l: 2, f: F1, q: 'According to the graph, what percent of the week\'s patients were seen on Tuesday? Round to the nearest whole percent.', a: '22%', v: 100 * 50 / sum(P1),
    w: [['20%', 'This assumes each of the 5 days had the same share.'], ['26%', 'This is Thursday\'s share (60 &divide; 230).'], ['50%', 'This is Tuesday\'s count (50), not a percent of the total.']],
    y: 'Tuesday: 50 of 230 patients. 50 &divide; 230 = 0.217, about 22%.', r: 'PA 6' },
  // F2
  { k: 'data-007', l: 1, f: F2, q: 'According to the graph, by how many degrees did the average temperature rise from March to May?', a: '25', v: T2[4] - T2[2],
    w: [['15', 'This is the rise from March to April only.'], ['30', 'This misreads May as 75.'], ['115', 'This adds the two temperatures instead of subtracting.']],
    y: 'March: 45. May: 70. Rise: 70 &minus; 45 = 25 degrees.', r: 'ST 2' },
  { k: 'data-008', l: 2, p: 1, f: F2, q: 'According to the graph, between which two months in a row did the average temperature rise the most?', a: 'March to April',
    w: [['February to March', 'The rise here is 10 degrees (35 to 45).'], ['April to May', 'The rise here is 10 degrees (60 to 70).'], ['May to June', 'The rise here is 10 degrees (70 to 80).']],
    y: 'Rises: Jan to Feb 5, Feb to Mar 10, Mar to Apr 15, Apr to May 10, May to Jun 10. The largest is March to April.', r: 'ST 2' },
  { k: 'data-009', l: 3, f: F2, q: 'According to the graph, what is the mean of the six monthly average temperatures? Round to the nearest tenth.', a: '53.3', v: sum(T2) / 6,
    w: [['52.5', '52.5 is the median (the mean of 45 and 60).'], ['55', 'This averages only the lowest and highest months.'], ['64', 'This divides the total (320) by 5 instead of 6.']],
    y: '30 + 35 + 45 + 60 + 70 + 80 = 320, and 320 &divide; 6 = 53.3.', r: 'ST 2' },
  // F3
  { k: 'data-010', l: 1, f: F3, q: 'According to the table, how many adults aged 35 to 54 exercise weekly?', a: '35', v: E3[1][1],
    w: [['30', '30 is the number aged 18 to 34 who exercise weekly.'], ['70', '70 is the total for ages 35 to 54.'], ['85', '85 is the total who exercise weekly, of all ages.']],
    y: 'Row "35 to 54", column "Weekly": 35.', r: 'ST 2' },
  { k: 'data-011', l: 2, f: F3, q: 'According to the table, what percent of all the adults surveyed exercise rarely?', a: '32.5%', v: 100 * 65 / 200,
    w: [['33.3%', 'This assumes the three answers are equally common.'], ['45%', 'This is the percent of adults 55 and over who exercise rarely (27 &divide; 60).'], ['65%', 'This is the count (65), not a percent of 200.']],
    y: 'Column total for "Rarely": 65 of 200. 65 &divide; 200 = 0.325 = 32.5%.', r: 'PA 6' },
  { k: 'data-012', l: 3, f: F3, q: 'Of the adults who exercise daily, what percent are aged 18 to 34?', a: '44%', v: 100 * 22 / 50,
    w: [['11%', 'This divides by all 200 adults; the group is the 50 daily exercisers.'], ['25%', 'This is the share of all adults who exercise daily (50 &divide; 200).'], ['31%', 'This divides by the 18-to-34 row total (70), which answers the reverse question.']],
    y: 'Daily exercisers: 50. Of these, 22 are 18 to 34. 22 &divide; 50 = 44%.', r: 'ST 3' },
  // F5
  { k: 'data-013', l: 1, f: F5, q: 'According to the table, what is the median number of hours of exercise?', a: '4', v: 4,
    w: [['3', '3 is the mode (it appears twice).'], ['5', '5 is the mean (25 &divide; 5).'], ['8', '8 is the largest value.']],
    y: 'In order: 3, 3, 4, 7, 8. The middle value is 4.', r: 'ST 2' },
  { k: 'data-014', l: 2, f: F5, q: 'According to the table, how many more hours did the student who exercised most do than the mean for all five students?', a: '3', v: 8 - sum(H5) / 5,
    w: [['4', 'This compares with the median (4), not the mean.'], ['5', '5 is the mean itself (or the range); subtract the mean from 8.'], ['8', '8 is Dev\'s total, not the difference.']],
    y: 'Mean: (4 + 7 + 3 + 8 + 3) &divide; 5 = 25 &divide; 5 = 5. Most: 8 (Dev). 8 &minus; 5 = 3.', r: 'ST 2' },
  // F6
  { k: 'data-015', l: 1, p: 2, f: F6, q: 'According to the graph, in which month did the two gyms have the same number of members?', a: 'April',
    w: [['February', 'In February, Gym A had 140 and Gym B had 180.'], ['March', 'In March, Gym A had 160 and Gym B had 180.'], ['May', 'In May, Gym A had 180 and Gym B had 140.']],
    y: 'The lines meet in April, where both gyms had 160 members.', r: 'ST 2' },
  { k: 'data-016', l: 2, f: F6, q: 'According to the graph, how many more members did Gym A have than Gym B in June? (Gym A is the solid line with round dots.)', a: '60', v: GA[5] - GB[5],
    w: [['20', 'This misreads one of the June points by a gridline.'], ['40', '40 is the difference in May.'], ['340', 'This adds the two gyms\' members.']],
    y: 'June: Gym A 200, Gym B 140. 200 &minus; 140 = 60.', r: 'ST 2' },
  { k: 'data-017', l: 3, f: F6, q: 'According to the graph, by what percent did Gym B\'s membership decrease from January to June? (Gym B is the dashed line with square dots.) Round to the nearest whole percent.', a: '30%', v: 100 * (GB[0] - GB[5]) / GB[0],
    w: [['43%', 'This divides the drop by the June value (60 &divide; 140); use the starting value.'], ['60%', 'This is the drop in members (60), not a percent.'], ['70%', 'This is June as a percent of January (140 &divide; 200).']],
    y: 'January 200, June 140. Drop: 60. 60 &divide; 200 = 30%.', r: 'PA 6' },
  // F7
  { k: 'data-018', l: 1, p: 3, f: F7, q: 'According to the graph, in which month did the clinic give the fewest fluoride treatments?', a: 'June',
    w: [['January', 'January shows 24 treatments.'], ['March', 'March shows 28 treatments.'], ['May', 'May shows 36 treatments.']],
    y: 'The shortest bar is June, at 16 treatments.', r: 'ST 2' },
  { k: 'data-019', l: 2, f: F7, q: 'According to the graph, what is the median number of treatments per month?', a: '30', v: (28 + 32) / 2,
    w: [['28', 'This takes only the lower of the two middle values.'], ['29.3', 'About 29.3 is the mean (176 &divide; 6).'], ['34', 'This averages the two middle months as listed (March 28 and April 40); sort the values first.']],
    y: 'In order: 16, 24, 28, 32, 36, 40. The middle two are 28 and 32, so the median is 30.', r: 'ST 2' },
  { k: 'data-020', l: 3, f: F7, q: 'According to the graph, the treatments in January, February and March were what percent of the six-month total? Round to the nearest whole percent.', a: '48%', v: 100 * (24 + 32 + 28) / sum(R7),
    w: [['50%', 'This assumes half the months means half the treatments.'], ['52%', 'This is the share for April to June (92 &divide; 176).'], ['84%', 'This is the count for January to March (84), not a percent.']],
    y: 'January to March: 24 + 32 + 28 = 84. Total: 176. 84 &divide; 176 = 0.477, about 48%.', r: 'PA 6' },
  // F8
  { k: 'data-021', l: 1, f: F8, q: 'According to the table, what percent of the donors have type A blood?', a: '35%', v: 100 * 140 / 400,
    w: [['12.5%', 'This is the percent with type B (50 &divide; 400).'], ['25%', 'This assumes the four types are equally common.'], ['45%', 'This is the percent with type O (180 &divide; 400).']],
    y: '140 of 400 donors: 140 &divide; 400 = 0.35 = 35%.', r: 'PA 6' },
  { k: 'data-022', l: 2, f: F8, q: 'According to the table, how many times as many donors have type O as have type AB?', a: '6', v: 180 / 30,
    w: [['1/6', 'This divides AB by O, the reverse.'], ['3.6', 'This compares O with type B (180 &divide; 50).'], ['150', 'This subtracts (180 &minus; 30); "how many times" means divide.']],
    y: 'O has 180 donors and AB has 30. 180 &divide; 30 = 6.', r: 'PA 4' },
  { k: 'data-023', l: 3, f: F8, q: 'One donor is chosen at random. What is the probability that the donor does <i>not</i> have type O blood?', a: '11/20', v: 220 / 400,
    w: [['7/20', 'This is the probability of type A only.'], ['9/20', 'This is the probability of type O.'], ['3/4', 'This treats the four blood types as equally likely.']],
    y: 'Not type O: 140 + 50 + 30 = 220 of 400. 220/400 = 11/20.', r: 'ST 3' },
  // F9
  { k: 'data-024', l: 1, p: 2, f: F9, q: 'According to the graph, on which day did more students bring a packed lunch than buy a hot lunch?', a: 'Wednesday',
    w: [['Monday', 'Monday: 60 hot and 40 packed.'], ['Tuesday', 'Tuesday: 80 hot and 30 packed.'], ['Thursday', 'Thursday: 90 hot and 30 packed.']],
    y: 'Only on Wednesday is the packed bar (50) taller than the hot bar (40).', r: 'ST 2' },
  { k: 'data-025', l: 2, f: F9, q: 'According to the graph, how many hot lunches were bought during the whole week?', a: '340', v: sum(HOT),
    w: [['68', '68 is the mean number of hot lunches per day.'], ['210', '210 is the number of packed lunches.'], ['550', '550 is the total of both kinds of lunch.']],
    y: '60 + 80 + 40 + 90 + 70 = 340.', r: 'ST 2' },
  { k: 'data-026', l: 3, f: F9, q: 'According to the graph, what fraction of all the week\'s lunches were packed lunches? Give it in lowest terms.', a: '21/55', v: sum(PACK) / (sum(PACK) + sum(HOT)),
    w: [['2/5', 'This uses Monday only (40 of 100).'], ['1/2', 'This assumes the two kinds are equally common.'], ['21/34', 'This compares packed with hot (210 to 340); the question asks for packed out of all lunches.']],
    y: 'Packed: 40 + 30 + 50 + 30 + 60 = 210. All lunches: 210 + 340 = 550. 210/550 = 21/55.', r: 'PA 4' },
  // F10
  { k: 'data-027', l: 1, f: F10, q: 'According to the table, what is the car\'s speed in miles per hour?', a: '55', v: 220 / 4,
    w: [['44', 'This divides 220 by 5, the number of columns; the trip took 4 hours.'], ['110', '110 is the distance after 2 hours.'], ['220', '220 is the total distance, not the speed.']],
    y: 'The distance goes up by 55 miles each hour (220 &divide; 4 = 55).', r: 'EA 3' },
  { k: 'data-028', l: 2, f: F10, q: 'At the same speed, how far would the car travel in 6.5 hours?', a: '357.5', v: 55 * 6.5,
    w: [['275', 'This is the distance for 5 hours.'], ['330', 'This is the distance for 6 hours.'], ['385', 'This is the distance for 7 hours.']],
    y: '55 miles per hour &times; 6.5 hours = 357.5 miles.', r: 'EA 3' },
  { k: 'data-029', l: 3, p: 0, f: F10, q: 'Which equation gives the distance <i>d</i>, in miles, after <i>t</i> hours?', a: '<i>d</i> = 55<i>t</i>',
    w: [['<i>d</i> = <i>t</i> + 55', 'After 2 hours this gives 57, but the table shows 110.'], ['<i>d</i> = 55/<i>t</i>', 'This makes the distance shrink as time goes on.'], ['<i>d</i> = 220<i>t</i>', '220 is the distance after 4 hours, not the distance per hour.']],
    y: 'Each hour adds 55 miles, starting from 0: <i>d</i> = 55<i>t</i>. Check: 55 &times; 3 = 165.', r: 'EA 4' },
  // F11
  { k: 'data-030', l: 2, f: F11, q: 'According to the graph, by how many dollars did the car\'s value drop during its first year?', a: '4,000', v: V11[0] - V11[1],
    w: [['2,000', '2,000 is the drop in each later year.'], ['12,000', '12,000 is the total drop over 5 years.'], ['16,000', '16,000 is the value after one year, not the drop.']],
    y: 'New: $20,000. After 1 year: $16,000. Drop: $4,000.', r: 'ST 2' },
  { k: 'data-031', l: 3, f: F11, q: 'According to the graph, what was the average drop in value per year over the 5 years?', a: '2,400', v: (V11[0] - V11[5]) / 5,
    w: [['2,000', 'This is the drop in each of years 2 to 5; the first year dropped more.'], ['3,000', 'This divides the 12,000 drop by 4 instead of 5 years.'], ['12,000', 'This is the total drop, not the drop per year.']],
    y: 'From $20,000 to $8,000 is a drop of $12,000 over 5 years: 12,000 &divide; 5 = $2,400 per year.', r: 'ST 2' },
  { k: 'data-032', l: 1, f: F11, q: 'According to the graph, what was the car\'s value when it was 3 years old?', a: '12,000', v: V11[3],
    w: [['8,000', 'This is the value at 5 years.'], ['10,000', 'This is the value at 4 years.'], ['14,000', 'This is the value at 2 years.']],
    y: 'At "Yr 3" the point is on the 12,000 gridline.', r: 'ST 2' },
  // F12
  { k: 'data-033', l: 1, f: F12, q: 'According to the graph, how many more fillings did Dr. Kim do than Dr. Ruiz?', a: '45', v: 75 - 30,
    w: [['15', '15 is one gridline step. Dr. Kim\'s bar is three steps (45) taller than Dr. Ruiz\'s.'], ['30', '30 is Dr. Ruiz\'s number.'], ['105', 'This adds the two numbers.']],
    y: 'Dr. Kim: 75. Dr. Ruiz: 30. 75 &minus; 30 = 45.', r: 'ST 2' },
  { k: 'data-034', l: 2, f: F12, q: 'According to the graph, Dr. Patel\'s fillings were what percent of all the fillings? Round to the nearest whole percent.', a: '29%', v: 100 * 60 / sum(D12),
    w: [['25%', 'This assumes the four dentists did equal numbers.'], ['36%', 'This is Dr. Kim\'s share (75 &divide; 210).'], ['60%', 'This is Dr. Patel\'s count, not a percent.']],
    y: 'Total: 45 + 60 + 30 + 75 = 210. 60 &divide; 210 = 0.286, about 29%.', r: 'PA 6' },
  { k: 'data-035', l: 3, f: F12, q: 'If Dr. Ruiz had done twice as many fillings as the graph shows, what would the total for all four dentists have been?', a: '240', v: sum(D12) + 30,
    w: [['60', '60 is Dr. Ruiz\'s doubled number alone.'], ['270', 'This adds 60 to the old total; only 30 more fillings are added.'], ['420', 'This doubles the whole total.']],
    y: 'Old total 210. Doubling 30 adds 30 more: 210 + 30 = 240.', r: 'ST 2' },
  // F13
  { k: 'data-036', l: 1, f: F13, q: 'According to the table, how many students have more than 2 siblings?', a: '5', v: 3 + 2,
    w: [['8', '8 students have exactly 2 siblings.'], ['13', 'This includes students with exactly 2; "more than 2" means 3 or 4.'], ['25', '25 is the number of students with 2 or fewer siblings, the opposite group.']],
    y: '3 siblings: 3 students. 4 siblings: 2 students. 3 + 2 = 5.', r: 'ST 2' },
  { k: 'data-037', l: 2, f: F13, q: 'According to the table, what is the mean number of siblings per student? Round to the nearest tenth.', a: '1.5', v: (0 * 6 + 1 * 11 + 2 * 8 + 3 * 3 + 4 * 2) / 30,
    w: [['2', 'This averages the labels 0 to 4 without using how many students are in each row.'], ['6', 'This averages the number of students per row (30 &divide; 5).'], ['8.8', 'This divides the total number of siblings (44) by 5 rows instead of 30 students.']],
    y: 'Total siblings: 0(6) + 1(11) + 2(8) + 3(3) + 4(2) = 44. Mean: 44 &divide; 30 = 1.47, about 1.5.', r: 'ST 2' },
  { k: 'data-038', l: 3, f: F13, q: 'According to the table, what percent of the students have at most 1 sibling? Round to the nearest whole percent.', a: '57%', v: 100 * (6 + 11) / 30,
    w: [['20%', 'This counts only students with 0 siblings.'], ['37%', 'This counts only students with exactly 1 sibling.'], ['43%', 'This is the percent with more than 1 sibling.']],
    y: '"At most 1" means 0 or 1: 6 + 11 = 17 of 30. 17 &divide; 30 = 0.567, about 57%.', r: 'PA 6' },
  // F14
  { k: 'data-039', l: 1, f: F14, q: 'According to the graph, what was the total rainfall for January, February and March, in inches?', a: '12', v: 4 + 3 + 5,
    w: [['5', '5 is March alone.'], ['9', 'This leaves out February.'], ['21', '21 is the total for all six months.']],
    y: 'January 4 + February 3 + March 5 = 12 inches.', r: 'ST 2' },
  { k: 'data-040', l: 2, f: F14, q: 'According to the graph, what is the median monthly rainfall, in inches?', a: '3.5', v: (3 + 4) / 2,
    w: [['3', 'This takes only the lower of the two middle values.'], ['4', 'This takes only the upper of the two middle values.'], ['5.5', 'This averages the middle two months as listed (March and April); sort the values first.']],
    y: 'In order: 1, 2, 3, 4, 5, 6. Median: (3 + 4) &divide; 2 = 3.5.', r: 'ST 2' },
  { k: 'data-041', l: 3, f: F14, q: 'According to the graph, what percent of the six-month rainfall fell in April? Round to the nearest whole percent.', a: '29%', v: 100 * 6 / sum(W14),
    w: [['6%', 'This is April\'s rainfall (6 inches), not a percent.'], ['17%', 'This assumes each month had an equal share (1/6).'], ['40%', 'This compares April with the other five months combined (6 &divide; 15), not with the total.']],
    y: 'Total: 4 + 3 + 5 + 6 + 2 + 1 = 21 inches. April: 6. 6 &divide; 21 = 0.286, about 29%.', r: 'PA 6' },
  // F15
  { k: 'data-042', l: 1, f: F15, q: 'According to the table, how many patients in all were vaccinated?', a: '150', v: 84 + 66,
    w: [['66', '66 is the South clinic only.'], ['84', '84 is the North clinic only.'], ['200', '200 is all patients, vaccinated or not.']],
    y: 'Vaccinated: 84 + 66 = 150 (the column total).', r: 'ST 2' },
  { k: 'data-043', l: 2, f: F15, q: 'According to the table, what percent of the South clinic\'s patients were vaccinated?', a: '82.5%', v: 100 * 66 / 80,
    w: [['33%', 'This divides by all 200 patients.'], ['44%', 'This divides by all 150 vaccinated patients, which answers a different question.'], ['70%', 'This is the North clinic\'s rate (84 &divide; 120).']],
    y: 'South: 66 vaccinated of 80. 66 &divide; 80 = 0.825 = 82.5%.', r: 'PA 6' },
  { k: 'data-044', l: 3, f: F15, q: 'One of the 200 patients is picked at random. What is the probability that the patient is from the North clinic and was not vaccinated?', a: '9/50', v: 36 / 200,
    w: [['3/10', 'This is the chance a North patient was not vaccinated (36/120); the pick is from all 200.'], ['3/5', 'This is the chance of a North patient (120/200).'], ['18/25', 'This is the share of unvaccinated patients who are from North (36/50).']],
    y: 'North and not vaccinated: 36 of 200. 36/200 = 9/50.', r: 'ST 3' },
  // F16
  { k: 'data-045', l: 1, f: F16, q: 'According to the graph, on how many days did the patient drink at least 7 cups?', a: '3', v: C16.filter((c) => c >= 7).length,
    w: [['2', 'This leaves out Friday (7 cups); "at least 7" includes 7.'], ['4', 'This also counts Monday (6 cups).'], ['5', 'This counts every day.']],
    y: 'Tuesday 8, Thursday 9 and Friday 7 are 7 or more: 3 days.', r: 'ST 2' },
  { k: 'data-046', l: 2, f: F16, q: 'According to the graph, what was the mean number of cups per day?', a: '7', v: sum(C16) / 5,
    w: [['5.8', 'This divides the total (35) by 6.'], ['8.75', 'This divides the total by 4.'], ['9', '9 is the most on one day.']],
    y: '6 + 8 + 5 + 9 + 7 = 35 cups. 35 &divide; 5 = 7.', r: 'ST 2' },
  { k: 'data-047', l: 3, f: F16, q: 'How many cups would the patient need to drink on a sixth day so that the mean for all six days is 7.5 cups?', a: '10', v: 6 * 7.5 - sum(C16),
    w: [['0.5', 'This is how much the mean must rise, not the cups needed.'], ['7.5', 'Drinking 7.5 cups would leave the mean below 7.5.'], ['8', 'This adds 0.5 to 7.5; the sixth day must make up 0.5 for each of the 6 days.']],
    y: 'Six days at a mean of 7.5 need 6 &times; 7.5 = 45 cups. The first five total 35, so 45 &minus; 35 = 10.', r: 'ST 2' },
  // F17
  { k: 'data-048', l: 1, p: 0, f: F17, q: 'According to the graph, on which test did Class B\'s average beat Class A\'s by the most? (Class A is the solid line with round dots.)', a: 'Test 1',
    w: [['Test 2', 'On Test 2 the two classes were equal (75).'], ['Test 3', 'On Test 3 Class A was higher (80 to 75).'], ['Test 4', 'On Test 4 Class B led by 5 (90 to 85), less than the 10 on Test 1.']],
    y: 'Class B minus Class A: Test 1 +10, Test 2 0, Test 3 &minus;5, Test 4 +5. The largest lead is on Test 1.', r: 'ST 2' },
  { k: 'data-049', l: 2, f: F17, q: 'According to the graph, what is the mean of Class A\'s four test averages?', a: '77.5', v: sum(CA) / 4,
    w: [['15', '15 is the range (85 &minus; 70).'], ['80', '80 is the mean for Class B.'], ['85', '85 is Class A\'s last test average.']],
    y: '70 + 75 + 80 + 85 = 310, and 310 &divide; 4 = 77.5.', r: 'ST 2' },
  { k: 'data-050', l: 3, f: F17, q: 'Class A\'s average went up by the same amount from each test to the next. If that pattern continued, what would its average be on Test 6?', a: '95', v: 85 + 2 * 5,
    w: [['85', '85 is the Test 4 average.'], ['90', '90 is the Test 5 value; Test 6 is one more step.'], ['100', 'This adds 15 to the Test 4 average; it is two steps of 5.']],
    y: 'The average rises 5 points per test: Test 5 is 90 and Test 6 is 95.', r: 'EA 3' },
  // F18
  { k: 'data-051', l: 1, f: F18, q: 'According to the table, what fraction of the total monthly bills is the water bill?', a: '1/6', v: 40 / 240,
    w: [['1/5', 'This compares water with the other bills combined (40 to 200).'], ['1/4', 'This assumes the four bills are equal.'], ['2/3', 'This compares the water bill with the internet bill (40 to 60).']],
    y: '40 &divide; 240 = 1/6.', r: 'PA 4' },
  { k: 'data-052', l: 2, f: F18, q: 'If the electric bill goes up by 20% and the other bills stay the same, what is the new monthly total, in dollars?', a: '257', v: 240 + 0.2 * 85,
    w: [['102', '102 is the new electric bill alone.'], ['260', 'This adds $20 instead of 20% of the electric bill.'], ['288', 'This adds 20% of the whole total.']],
    y: '20% of $85 is $17. New total: $240 + $17 = $257.', r: 'PA 6' },
  { k: 'data-053', l: 3, f: F18, q: 'The bills are shown in a circle graph (pie chart). How many degrees is the internet slice?', a: '90', v: 60 / 240 * 360,
    w: [['25', '25 is the internet bill\'s percent of the total, not degrees.'], ['60', '60 is the internet bill in dollars.'], ['216', 'This treats $60 as 60% of the circle.']],
    y: 'Internet share: 60 &divide; 240 = 1/4. A circle has 360 degrees, and 1/4 of 360 = 90.', r: 'PA 6' },
  // F19
  { k: 'data-054', l: 1, p: 3, f: F19, q: 'According to the graph, which club has exactly twice as many members as the Chess club?', a: 'Science',
    w: [['Art', 'Art has 16 members; twice Chess (12) is 24.'], ['Band', 'Band has 28 members.'], ['Drama', 'Drama has 20 members.']],
    y: 'Chess has 12 members, and 2 &times; 12 = 24, the Science club.', r: 'ST 2' },
  { k: 'data-055', l: 2, f: F19, q: 'According to the graph, how many members do the five clubs have in all?', a: '100', v: sum(K19),
    w: [['20', '20 is the mean per club.'], ['28', '28 is the largest club (Band).'], ['96', 'This misreads one bar by one gridline (4 members).']],
    y: '16 + 28 + 12 + 20 + 24 = 100.', r: 'ST 2' },
  { k: 'data-056', l: 3, f: F19, q: 'If 5 Band members switch to the Art club, how many more members will Band have than Art?', a: '2', v: (28 - 5) - (16 + 5),
    w: [['7', 'This takes 5 from Band but forgets to add them to Art.'], ['12', '12 is the difference before the switch.'], ['22', 'This adds the 5 members to the gap twice instead of subtracting.']],
    y: 'Band: 28 &minus; 5 = 23. Art: 16 + 5 = 21. Difference: 2.', r: 'ST 2' },
  // F20
  { k: 'data-057', l: 1, f: F20, q: 'According to the table, by how many points does the quiz score go up for each extra hour of study?', a: '5', v: 65 - 60,
    w: [['4', 'This divides the 20-point rise by 5 columns; from 1 hour to 5 hours is 4 steps.'], ['20', '20 is the total rise from 1 to 5 hours.'], ['60', '60 is the score after 1 hour.']],
    y: 'Each column the score rises by 5 (60, 65, 70, 75, 80).', r: 'EA 3' },
  { k: 'data-058', l: 2, f: F20, q: 'If the pattern in the table continues, what would the quiz score be after 7 hours of study?', a: '90', v: 80 + 2 * 5,
    w: [['70', '70 is the score for 3 hours.'], ['85', '85 is the score for 6 hours.'], ['95', '95 would be the score for 8 hours.']],
    y: 'Each hour adds 5 points: 6 hours 85, 7 hours 90.', r: 'EA 3' },
  { k: 'data-059', l: 3, p: 1, f: F20, q: 'Which equation fits the table, where <i>s</i> is the quiz score and <i>h</i> is the hours studied?', a: '<i>s</i> = 5<i>h</i> + 55',
    w: [['<i>s</i> = 5<i>h</i> + 60', 'With <i>h</i> = 1 this gives 65, but the table shows 60.'], ['<i>s</i> = 55<i>h</i> + 5', 'This swaps the slope and the intercept.'], ['<i>s</i> = 60<i>h</i>', 'With <i>h</i> = 2 this gives 120, but the table shows 65.']],
    y: 'Slope: 5 points per hour. With <i>h</i> = 1, 5(1) + <i>b</i> = 60, so <i>b</i> = 55. Check <i>h</i> = 4: 20 + 55 = 75.', r: 'EA 4' },
  { k: 'data-060', l: 3, f: F20, q: 'According to the table, by what percent does the score increase from 1 hour to 5 hours of study? Round to the nearest tenth of a percent.', a: '33.3%', v: 100 * (80 - 60) / 60,
    w: [['20%', '20 is the rise in points, not a percent.'], ['25%', 'This divides the rise by the final score (20 &divide; 80); use the starting score.'], ['133.3%', 'This is the final score as a percent of the first (80 &divide; 60).']],
    y: 'Rise: 80 &minus; 60 = 20 points. 20 &divide; 60 = 0.333, about 33.3%.', r: 'PA 6' },
];
