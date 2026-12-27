// Passages 27-30 (written for Dolphin Preparation).
import type { Passage } from '../types';
import { c, tf } from './author';

export const P27: Passage = {
  key: 'p27', title: 'The Clock Inside', area: 'body',
  paras: [
    'People tend to feel sleepy at roughly the same time each night and alert at roughly the same time each morning. It would be natural to assume that this rhythm simply follows the rising and setting of the sun. Experiments suggest otherwise. When volunteers have lived for weeks in rooms without windows, clocks, or other clues to the time of day, they have continued to sleep and wake in a regular cycle. That cycle, however, has been slightly longer than twenty-four hours, so the volunteers gradually drifted out of step with the outside world.',
    'Such rhythms are called circadian, from Latin words meaning about a day. In mammals, the master clock is a small cluster of about twenty thousand nerve cells in the hypothalamus, at the base of the brain. Inside each of these cells, and in most other cells of the body, a set of clock genes keeps time through a feedback loop. Proteins made from these genes slowly build up and then switch off their own production. As the proteins break down, production starts again. Each turn of the loop takes about a day. Research on this mechanism, first worked out in fruit flies, earned a Nobel Prize in 2017.',
    'Because the internal cycle is not exactly twenty-four hours, it must be reset every day. Light is the most powerful signal for doing so. Special light-sensitive cells in the retina, different from the rods and cones used for vision, send information about brightness directly to the master clock. Light in the morning tends to shift the clock earlier, while light late in the evening tends to shift it later. The clock in turn signals the pineal gland to release the hormone melatonin in the evening, which helps prepare the body for sleep.',
    'The master clock coordinates many other clocks throughout the body. The liver, muscles, and digestive system all keep their own time, influenced by the brain and by when meals are eaten. Body temperature, hormone levels, and even the efficiency of digestion rise and fall on a daily schedule. When these clocks agree, the body runs smoothly.',
    'Problems arise when the internal clock and the outside world disagree. After a flight across several time zones, a traveler’s master clock shifts toward local time by only about an hour a day, and the clocks in other organs may adjust at different rates. Many travelers find that flying east, which requires shortening the day, is harder than flying west, which requires lengthening it. This fits the observation that the internal cycle naturally runs a little long.',
    'Night-shift workers face a more lasting version of the same conflict, since they are often active when their clocks call for sleep. Studies have linked long-term shift work with higher rates of sleep problems and of some metabolic disorders, although many factors are involved. Researchers continue to test whether carefully timed light, meals, and sleep can reduce these effects.',
  ],
  qs: [
    c('main', [1, 6], 1, 'Which statement best expresses the main idea of the passage?',
      'The body keeps its own daily rhythm, which light resets and which suffers when it conflicts with a person’s schedule.', [
        ['Sleep is controlled only by the rising and setting of the sun.', 'Paragraph 1 says the rhythm continues even without any clues to the time of day.'],
        ['Melatonin is the only hormone that follows a daily cycle.', 'Paragraph 4 says hormone levels in general rise and fall daily.'],
        ['Jet lag is caused by the low air pressure inside airplanes.', 'Paragraph 5 explains jet lag as a mismatch between the internal clock and local time.'],
      ], 'The passage describes the internal clock, how light resets it, how it coordinates the body and what happens when it is out of step.'),
    c('infer', [1], 2, 'Based on paragraph 1, why did the volunteers gradually drift out of step with the outside world?',
      'Their internal cycle ran slightly longer than a day, and nothing reset it.', [
        ['They slept at random times with no regular pattern.', 'Paragraph 1 says they continued to sleep and wake in a regular cycle.'],
        ['Their rooms had clocks that were set incorrectly.', 'The rooms had no clocks.'],
        ['Living without windows made their cycles much shorter than twenty-four hours, so each day began earlier than the last.', 'Paragraph 1 says their cycle was slightly longer than twenty-four hours.'],
      ], 'Without light or other cues to reset it, a cycle slightly longer than twenty-four hours slowly falls behind outside time.'),
    c('rel', [2], 2, 'According to paragraph 2, how do the clock genes keep time?',
      'Their proteins build up, shut off their own production, and then break down so the loop starts again.', [
        ['They respond to each sunrise by making a new protein.', 'The loop runs on its own; paragraph 1 shows it continues without sunlight.'],
        ['They are found only in fruit flies.', 'Paragraph 2 says they are in most cells of mammals as well; the mechanism was first worked out in flies.'],
        ['They count the number of heartbeats in a day.', 'Nothing in the passage says this.'],
      ], 'Paragraph 2 describes a feedback loop in which proteins switch off their own production and then decay, taking about a day per turn.'),
    c('word', [3], 3, 'As used in paragraph 3, the word <i>shift</i> most nearly means',
      'move.', [
        ['a period of work.', 'Shift can mean a work period, as in paragraph 6, but here it describes moving the clock earlier or later.'],
        ['stop completely.', 'Light changes the clock’s timing; it does not stop the clock.'],
        ['speed up for a single day and then return to the original setting.', 'The paragraph describes the clock being moved earlier or later, not a temporary speed change.'],
      ], 'Morning light moves the clock earlier, and late-evening light moves it later.'),
    tf('main', [3], 'F', 'The cells in the retina that reset the clock are the same rods and cones used for ordinary vision.',
      'Paragraph 3 says the cells that send brightness information to the clock are different from the rods and cones used for vision.', {
        T: 'Paragraph 3 says the opposite: these cells are different from rods and cones.',
        N: 'Paragraph 3 addresses this directly, so there is enough information.',
      }),
    c('infer', [3, 5], 1, 'Based on paragraphs 3 and 5, which advice would most likely help a traveler adjust after flying east?',
      'Get bright light in the morning to shift the clock earlier.', [
        ['Stay in bright light late into the evening.', 'Late-evening light shifts the clock later, the wrong direction after flying east.'],
        ['Avoid all light for the first several days after arriving at the destination.', 'Light is the main signal that resets the clock; avoiding it would slow adjustment.'],
        ['Eat meals at the times used back home.', 'Paragraph 4 says meal timing influences body clocks, so keeping home meal times would hold them back.'],
      ], 'Flying east requires an earlier clock, and paragraph 3 says morning light shifts the clock earlier.'),
    c('rel', [5], 0, 'According to paragraph 5, why do many travelers find flying east harder than flying west?',
      'The internal cycle naturally runs long, so shortening the day is harder.', [
        ['Planes flying east travel more slowly.', 'Flight speed is never discussed.'],
        ['The liver adjusts to local time faster after eastward flights than the brain does.', 'The passage says organs may adjust at different rates but does not tie this to direction.'],
        ['Flying west requires shortening the day.', 'Paragraph 5 says flying west requires lengthening the day.'],
      ], 'Flying east means shortening the day, which works against a cycle that naturally runs a little long.'),
    c('main', [6], 2, 'Which sentence best states the main idea of paragraph 6?',
      'Long-term shift work strains the internal clock and is linked with health problems.', [
        ['Shift work has been proven to be the only cause of metabolic disorders.', 'The paragraph says many factors are involved.'],
        ['Night-shift workers do not have internal clocks.', 'They have clocks that conflict with their schedules.'],
        ['Timed light and meals have been shown to remove every effect of night work.', 'Researchers are still testing whether these steps can reduce the effects.'],
      ], 'The paragraph describes the lasting conflict faced by night workers, the health links found, and ongoing research.'),
  ],
};

export const P28: Passage = {
  key: 'p28', title: 'Scars From Space', area: 'earth',
  paras: [
    'Through even a small telescope, the Moon’s surface is crowded with craters, from tiny pits to basins hundreds of kilometers wide. For a long time, many astronomers thought these craters were volcanic. Today it is clear that nearly all of them were blasted out by objects from space striking the surface. Earth has been hit just as often, yet its surface shows only a few such scars. The reason lies not in the sky but on the ground.',
    'The Moon has no wind, no rain, no flowing water, and almost no geological activity today, so a crater formed billions of years ago can remain nearly unchanged. Earth’s surface, by contrast, is constantly reshaped. Erosion wears down crater rims, sediments bury them, and the slow movement of the crust can carry old seafloor, along with any craters on it, down into the planet’s interior. As a result, only about two hundred impact craters have been confirmed on Earth, and most of the oldest have been erased.',
    'Recognizing an impact crater is not always easy. One of the best known, Meteor Crater in Arizona, is more than a kilometer wide and was formed roughly fifty thousand years ago. For decades its origin was disputed, with some geologists arguing that it was volcanic. The question was settled around 1960, when researchers found forms of quartz in the rocks that can be produced only by the extreme, sudden pressures of an impact. Such shocked minerals have since become one of the most reliable signs that a crater was made by a collision.',
    'Impacts release enormous energy because the objects arrive at very high speeds, often tens of kilometers per second. When an asteroid strikes, it does not simply dig a hole. Its energy creates a shock wave that compresses and melts rock and throws material outward. For this reason, a crater is typically many times wider than the object that formed it, and it is usually round even when the object arrives at a slant.',
    'The most famous impact on Earth occurred about sixty-six million years ago, when an object roughly ten kilometers across struck what is now Mexico’s Yucatán Peninsula. In 1980, scientists reported that a thin layer of clay found around the world at that point in the rock record contained unusual amounts of iridium, a metal rare in Earth’s crust but more common in asteroids. They proposed that an impact had caused the extinction that ended the age of dinosaurs. A buried crater about 180 kilometers wide was later identified beneath the Yucatán and dated to the same time, strongly supporting the idea.',
    'Large impacts are rare, but they are not merely history. Astronomers now track many asteroids whose orbits pass near Earth. In 2022, a spacecraft deliberately crashed into a small asteroid and measurably changed its orbit, the first test of whether such a collision could someday be used to steer a dangerous object away from Earth.',
  ],
  qs: [
    c('main', [1, 6], 2, 'The passage is mainly about',
      'why Earth shows few impact craters and what scientists have learned from the ones that remain.', [
        ['how the Moon formed from a collision with Earth.', 'The Moon’s formation is never discussed.'],
        ['why the volcanoes of the Moon are larger than those of Earth.', 'Paragraph 1 says lunar craters are from impacts, not volcanoes.'],
        ['how spacecraft are designed to land safely on asteroids and collect rock samples to return to Earth.', 'The 2022 spacecraft crashed into an asteroid on purpose; sample collection is not discussed.'],
      ], 'The passage explains why Earth’s craters are rare, how impacts are recognized, how they form, a famous example and today’s concerns.'),
    c('rel', [1, 2], 1, 'According to paragraph 2, why does the Moon have far more visible craters than Earth?',
      'Earth’s surface is reshaped by erosion, burial, and crust movement, while the Moon’s barely changes.', [
        ['The Moon is struck by more objects than Earth is.', 'Paragraph 1 says Earth has been hit just as often.'],
        ['Earth’s atmosphere stops every object before it lands.', 'The passage describes many impacts on Earth, including a ten-kilometer object.'],
        ['The Moon’s craters are all volcanic.', 'Paragraph 1 says nearly all lunar craters come from impacts.'],
      ], 'Without wind, water or geological activity, lunar craters last for billions of years; Earth’s are worn down, buried or carried away.'),
    c('word', [2], 0, 'As used in paragraph 2, the word <i>erased</i> most nearly means',
      'removed so that no trace remains.', [
        ['written over in pencil.', 'Erasing is usually linked to pencil marks, but here it describes craters destroyed by geological processes.'],
        ['made larger.', 'Erosion and burial shrink or hide craters rather than enlarging them.'],
        ['carefully recorded and mapped.', 'The point is that the oldest craters can no longer be found.'],
      ], 'Erosion, burial and crust movement have removed most of the oldest craters entirely.'),
    c('infer', [3], 2, 'Based on paragraph 3, finding shocked quartz at a crater would most likely lead geologists to conclude that',
      'the crater was made by an impact rather than a volcano.', [
        ['the crater formed exactly fifty thousand years ago.', 'Shocked quartz shows how a crater formed, not its exact age.'],
        ['the crater was made by a volcano that erupted with unusual force.', 'Paragraph 3 says such minerals can be produced only by the pressures of an impact.'],
        ['the rocks came from the Moon.', 'Nothing in the passage suggests shocked minerals come from the Moon.'],
      ], 'Paragraph 3 says shocked quartz forms only under the extreme, sudden pressure of an impact.'),
    tf('infer', [4], 'F', 'An impact crater is usually about the same width as the object that formed it.',
      'Paragraph 4 says a crater is typically many times wider than the object that formed it.', {
        T: 'Paragraph 4 says craters are many times wider than the impacting object.',
        N: 'Paragraph 4 compares the sizes directly, so there is enough information.',
      }),
    c('rel', [4], 1, 'According to paragraph 4, why are craters usually round even when an object strikes at a slant?',
      'The crater is made by an outward shock wave of released energy, not by the object digging.', [
        ['Most objects strike Earth straight down.', 'The paragraph says craters are round even when objects arrive at a slant.'],
        ['Wind smooths every crater into a circle.', 'Wind is not mentioned in paragraph 4.'],
        ['Objects from space are always perfectly round, so they leave round holes.', 'The shape of the crater comes from the shock wave, not the object’s shape.'],
      ], 'The object’s energy creates a shock wave that spreads outward, so the crater does not simply copy the object’s path.'),
    c('infer', [5], 3, 'Based on paragraph 5, why was the iridium in the worldwide clay layer an important clue?',
      'Iridium is rare in Earth’s crust but more common in asteroids, so it pointed to an object from space.', [
        ['Iridium is produced by volcanoes.', 'The passage does not say this; it links iridium to asteroids.'],
        ['Iridium shows exactly where the crater is located.', 'The crater beneath the Yucatán was identified later.'],
        ['Iridium is the main element in dinosaur bones.', 'Nothing in the passage says this.'],
      ], 'Unusual amounts of a metal common in asteroids but rare on Earth suggested material from a large impact.'),
    c('main', [6], 0, 'Which sentence best states the main idea of paragraph 6?',
      'Scientists track nearby asteroids and have tested a way to change one’s path.', [
        ['Large impacts on Earth happen every few years.', 'The paragraph says large impacts are rare.'],
        ['The 2022 spacecraft destroyed a dangerous asteroid heading straight for Earth.', 'It changed the orbit of a small asteroid as a test.'],
        ['Astronomers no longer study asteroids.', 'The paragraph says they track many asteroids.'],
      ], 'The paragraph describes tracking near-Earth asteroids and the 2022 test of steering one by collision.'),
  ],
};

export const P29: Passage = {
  key: 'p29', title: 'A Solid That Never Settled', area: 'physical',
  paras: [
    'Glass is so familiar that its strangeness is easy to miss. Most solids, such as metals, salt, and ice, are crystalline: their atoms are arranged in regular, repeating patterns. Glass is not. Its atoms are fixed in place like those of a solid, yet they are arranged as irregularly as those of a liquid. For this reason, scientists call glass an amorphous solid, from a Greek word meaning without form.',
    'Ordinary window glass begins mostly as sand, which is largely silica, a compound of silicon and oxygen. Pure silica melts only at about 1,700 degrees Celsius, a temperature that early glassmakers could not easily reach. Adding soda, a sodium compound, lowers the melting point considerably, and adding lime makes the finished glass resistant to water. This soda-lime recipe, in various forms, has been used for thousands of years and still accounts for most of the glass made today.',
    'The secret of glass lies in how it cools. When molten silica cools slowly, its atoms have time to arrange themselves into orderly crystals. When it cools more quickly, the liquid becomes steadily thicker and stiffer, until its atoms are effectively frozen in their disordered positions before they can organize. Glassmakers take advantage of the range of temperatures in which the material is soft but not runny, blowing, pressing, or drawing it into shape. Nature can make glass too: obsidian forms when lava cools too fast to crystallize.',
    'A popular story claims that glass is really a liquid that flows very slowly, pointing to old church windows that are thicker at the bottom than at the top. Careful study does not support this idea. Calculations suggest that at room temperature, window glass would take far longer than the age of the universe to sag noticeably. The uneven thickness of old panes comes from how they were made. Early methods produced sheets of uneven thickness, and installers often placed the thicker edge at the bottom, though panes installed thick side up have also been found.',
    'Because its atoms lack an orderly structure, glass does not have the planes of weakness found in many crystals, but it is brittle. A tiny scratch on the surface can grow into a crack under stress. Tempered glass, used in car windows and shower doors, is treated to resist this. A sheet is heated and then its surfaces are cooled rapidly with jets of air. The surfaces harden first, and as the inside cools and contracts, it pulls the surfaces into compression, which makes cracks hard to start. When tempered glass does break, it shatters into small blunt pieces rather than long, sharp shards.',
    'Glass continues to evolve. Optical fibers made of extremely pure glass carry most of the world’s internet traffic as pulses of light, and thin, chemically strengthened glass protects the screens of billions of phones.',
  ],
  qs: [
    c('main', [1, 6], 1, 'The passage is mainly about',
      'what makes glass unusual, how it is made and strengthened, and how it is used.', [
        ['why glass is really a slow-moving liquid.', 'Paragraph 4 says careful study does not support this idea.'],
        ['how sand is mined from beaches and deserts.', 'Sand is mentioned only as a raw material.'],
        ['how church windows were designed by medieval architects to show religious scenes in colored light.', 'Church windows are used only to discuss the myth of flowing glass.'],
      ], 'The passage covers glass’s structure, recipe, cooling, a common myth, tempering and modern uses.'),
    c('rel', [1], 2, 'According to paragraph 1, how does glass differ from crystalline solids such as salt?',
      'Its atoms are fixed in place but not arranged in a repeating pattern.', [
        ['Its atoms move freely, as in a liquid.', 'Paragraph 1 says glass’s atoms are fixed in place like those of a solid.'],
        ['It is made of metal atoms.', 'Paragraph 2 says glass is made mostly from silica.'],
        ['Its atoms form an even more regular pattern than those of salt, which makes it transparent.', 'Paragraph 1 says glass’s atoms are arranged irregularly.'],
      ], 'Glass is an amorphous solid: its atoms are fixed but arranged as irregularly as in a liquid.'),
    c('infer', [2], 1, 'Based on paragraph 2, why did early glassmakers add soda to sand?',
      'so they could melt it at temperatures their furnaces could reach', [
        ['to make the glass colored', 'Color is not mentioned in paragraph 2.'],
        ['to make the glass resistant to water', 'Paragraph 2 says lime does this.'],
        ['to raise the melting point so that the finished glass would not soften on hot days', 'Paragraph 2 says soda lowers the melting point.'],
      ], 'Pure silica melts at about 1,700 degrees Celsius, which early glassmakers could not easily reach; soda lowers the melting point.'),
    c('rel', [3], 3, 'According to paragraph 3, what determines whether molten silica becomes glass or crystals?',
      'how quickly it cools', [
        ['how much sand is mined', 'The amount of raw material does not decide the structure.'],
        ['whether it is blown or pressed into shape', 'Shaping happens while the glass is soft; the structure depends on cooling speed.'],
        ['whether it is made in a factory or formed in nature, since nature can make only crystals', 'Paragraph 3 says nature makes glass too, as obsidian.'],
      ], 'Slow cooling gives atoms time to form crystals; faster cooling freezes them in disordered positions.'),
    tf('infer', [3], 'N', 'Obsidian is harder than ordinary window glass.',
      'Paragraph 3 says obsidian forms when lava cools too fast to crystallize, but it never compares its hardness with window glass.', {
        T: 'The passage never compares the hardness of obsidian and window glass.',
        F: 'The passage gives no information about hardness, so it cannot show this is false.',
      }),
    c('infer', [4], 2, 'Which finding mentioned in paragraph 4 most weakens the claim that old windows are thicker at the bottom because glass flows?',
      'Some old panes have been found installed with the thick side up.', [
        ['Glass is made mostly from sand.', 'This fact has nothing to do with whether glass flows.'],
        ['Old church windows are thicker at the bottom.', 'This is the observation the claim tries to explain; it does not weaken it.'],
        ['Optical fibers carry internet traffic.', 'This appears in paragraph 6 and is unrelated to the claim.'],
      ], 'If glass flowed downward, no pane would be thicker at the top; panes installed thick side up point to manufacturing instead.'),
    c('word', [5], 0, 'As used in paragraph 5, the word <i>brittle</i> most nearly means',
      'likely to crack or break rather than bend.', [
        ['soft and easily scratched.', 'Brittleness is about breaking, not softness.'],
        ['able to flow slowly over time.', 'Paragraph 4 rejects the idea that glass flows.'],
        ['transparent.', 'Glass is transparent, but brittle describes how it fails under stress.'],
      ], 'A small scratch can grow into a crack under stress, which is what brittle means here.'),
    c('rel', [5], 1, 'According to paragraph 5, how does tempering make glass harder to crack?',
      'Cooling the surfaces first leaves them squeezed by the inside, which makes cracks hard to start.', [
        ['It removes all scratches from the surface.', 'The paragraph says tempering puts the surfaces into compression; it does not say scratches are removed.'],
        ['It turns the glass into a crystalline solid.', 'Nothing in the passage says tempering makes glass crystalline.'],
        ['It makes the glass thicker at the bottom.', 'Thickness is discussed only in paragraph 4.'],
      ], 'The surfaces harden first, then the cooling inside contracts and pulls them into compression.'),
  ],
};

export const P30: Passage = {
  key: 'p30', title: 'From Mold to Medicine', area: 'history',
  paras: [
    'In September 1928, the Scottish bacteriologist Alexander Fleming returned to his London laboratory after a summer vacation and began sorting through dishes of bacteria he had left stacked on a bench. One dish caught his attention. A blue-green mold had begun growing on it, and around the mold was a clear ring where the surrounding bacteria had been destroyed. Fleming realized that the mold was releasing something that killed bacteria, and he named the substance penicillin, after the mold’s genus, Penicillium.',
    'Fleming showed that liquid from the mold could kill several kinds of disease-causing bacteria and appeared harmless to white blood cells. But penicillin was difficult to work with. It was produced in tiny amounts, and it lost its strength quickly when chemists tried to concentrate and purify it. Fleming published his findings in 1929 and continued to use crude extracts in the laboratory, but for nearly a decade the discovery attracted little attention as a possible medicine.',
    'The turning point came at Oxford University in the late 1930s. A team led by Howard Florey and Ernst Chain set out to study natural substances that kill bacteria and chose penicillin as one of their subjects. A team member, Norman Heatley, devised methods to extract and purify it in larger quantities, using improvised equipment that included milk churns and bathtubs. In May 1940, the team infected mice with deadly bacteria and treated half of them with penicillin. By the next morning, the untreated mice were dead, while most of the treated mice survived.',
    'Human trials were harder because supplies were tiny. The first patient, a police officer with a severe infection, improved remarkably after receiving penicillin in 1941. The team was so short of the drug that they recovered it from his urine to use again. Even so, the supply ran out, and he relapsed and died. Later patients who could be treated for longer recovered, demonstrating that the drug worked if enough could be made.',
    'Making enough became a wartime priority. With Britain under attack, Florey traveled to the United States, where government and industry joined the effort. A laboratory in Illinois found that growing the mold in deep tanks fed with a by-product of corn processing greatly increased the yield, and a strain found on a moldy cantaloupe proved especially productive. By the Allied landings in Normandy in 1944, enough penicillin was available to treat wounded soldiers on a large scale.',
    'Fleming, Florey, and Chain shared the Nobel Prize in 1945. In his Nobel lecture, Fleming warned that bacteria exposed to too little of the drug could become resistant to it. His warning proved accurate. Within a few years, resistant strains were spreading in hospitals, and the problem of antibiotic resistance remains one of the central challenges in medicine today.',
  ],
  qs: [
    c('main', [1, 6], 1, 'Which statement best expresses the main idea of the passage?',
      'Penicillin became a medicine only after many people solved the problems of purifying and producing it.', [
        ['Fleming alone developed penicillin into a widely used drug.', 'The passage credits the Oxford team, American laboratories and industry with turning it into a medicine.'],
        ['Penicillin was first used to treat soldiers in 1928.', 'Fleming discovered it in 1928; large-scale treatment of soldiers came in 1944.'],
        ['Bacteria cannot become resistant to penicillin.', 'Paragraph 6 says resistant strains spread within a few years.'],
      ], 'The passage traces penicillin from Fleming’s discovery through purification, testing and mass production to the problem of resistance.'),
    c('infer', [1], 2, 'Based on paragraph 1, what did the clear ring around the mold suggest to Fleming?',
      'The mold was releasing a substance that destroyed nearby bacteria.', [
        ['The bacteria were feeding on the mold.', 'If the bacteria fed on the mold, they would not have been destroyed around it.'],
        ['The dish had been cleaned during his vacation.', 'The ring formed only around the mold, which points to the mold itself.'],
        ['The mold could grow only where no bacteria had ever been present on the dish.', 'The bacteria around the mold had been destroyed, not absent from the start.'],
      ], 'Bacteria were destroyed only in a ring around the mold, so the mold was releasing something that killed them.'),
    c('rel', [2], 0, 'According to paragraph 2, why did penicillin attract little attention as a medicine for nearly a decade?',
      'It was made in tiny amounts and lost strength when chemists tried to purify it.', [
        ['Fleming never published his findings.', 'Paragraph 2 says he published them in 1929.'],
        ['It was found to harm white blood cells.', 'Paragraph 2 says it appeared harmless to white blood cells.'],
        ['It killed only one kind of bacteria, so doctors saw no use for it in treating disease.', 'Fleming showed it killed several kinds of disease-causing bacteria.'],
      ], 'Paragraph 2 says penicillin was produced in tiny amounts and lost strength quickly when concentrated and purified.'),
    c('word', [3], 3, 'As used in paragraph 3, the word <i>improvised</i> most nearly means',
      'put together from whatever was available.', [
        ['bought new from a scientific supplier.', 'Milk churns and bathtubs are not standard laboratory equipment, which is the point.'],
        ['broken.', 'The equipment worked; it was simply makeshift.'],
        ['planned years in advance.', 'Improvised suggests the opposite: made up on the spot.'],
      ], 'Heatley used milk churns and bathtubs, everyday items adapted for the job.'),
    c('rel', [3], 2, 'Why was the 1940 mouse experiment (paragraph 3) important?',
      'It showed that penicillin could protect living animals from a deadly infection.', [
        ['It proved that penicillin was safe for every human patient.', 'Human trials came later and were harder (paragraph 4).'],
        ['It showed that mold grows faster in mice than in dishes.', 'The experiment tested treatment of infected mice, not mold growth.'],
        ['It was the first time anyone had seen penicillin kill bacteria.', 'Fleming had already seen this in 1928.'],
      ], 'Untreated infected mice died while most treated mice survived, showing the drug worked inside a living body.'),
    tf('infer', [4], 'F', 'The first patient treated with penicillin made a full recovery.',
      'Paragraph 4 says he improved, but when the supply ran out he relapsed and died.', {
        T: 'Paragraph 4 says the first patient relapsed and died.',
        N: 'Paragraph 4 tells what happened to him, so there is enough information.',
      }),
    c('main', [5], 0, 'Which sentence best states the main idea of paragraph 5?',
      'Wartime cooperation in the United States found ways to produce penicillin in large amounts.', [
        ['Penicillin was first discovered on a moldy cantaloupe.', 'The cantaloupe yielded a productive strain; Fleming discovered penicillin in 1928.'],
        ['Britain produced all of the penicillin used in Normandy.', 'The paragraph credits American government, industry and laboratories with large-scale production.'],
        ['Corn processing was harmed by the demand for penicillin, which used up most of the country’s corn supply during the war.', 'The paragraph says a corn by-product was used, not that corn processing was harmed.'],
      ], 'The paragraph describes how deep-tank growth, a corn by-product and a better strain made large-scale production possible.'),
    c('infer', [6], 3, 'Based on paragraph 6, Fleming would most likely have advised doctors to',
      'give patients enough of the drug to kill the bacteria fully.', [
        ['give penicillin in the smallest possible doses.', 'Fleming warned that too little of the drug could produce resistance.'],
        ['stop using penicillin altogether.', 'His warning was about how the drug is used, not about abandoning it.'],
        ['use penicillin only on bacteria that are already resistant to it, since it would work best on them.', 'Resistant bacteria are, by definition, not killed well by the drug.'],
      ], 'Fleming warned that exposure to too little of the drug could make bacteria resistant, so he would favor adequate doses.'),
  ],
};
