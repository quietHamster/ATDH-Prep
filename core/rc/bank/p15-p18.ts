// Passages 15-18 (written for Dolphin Preparation).
import type { Passage } from '../types';
import { c, tf } from './author';

export const P15: Passage = {
  key: 'p15', title: 'A Sudden, Sharp Pain', area: 'oral',
  paras: [
    'Many adults know the experience: a sip of ice water or a breath of cold winter air produces a sudden, sharp pain in a tooth that otherwise seems healthy. The pain fades within seconds once the cold is gone. Dentists call this condition dentin hypersensitivity, and it is one of the most common complaints they hear. To understand it, one has to look beneath the enamel at the layer called dentin.',
    'Dentin makes up most of a tooth’s bulk. Unlike enamel, it is riddled with microscopic tubes, called tubules, that run from the outer edge of the dentin to the pulp at the center of the tooth, where nerves and blood vessels lie. A single square millimeter of dentin can contain tens of thousands of these tubules, each filled with fluid. In a healthy tooth, the dentin is sealed off from the mouth by enamel on the crown and by the gums and a thin layer of cementum on the root.',
    'Sensitivity begins when that seal is lost and the tubules open to the mouth. Gum recession, which can follow gum disease or years of brushing too hard, exposes the root surface. Acidic foods and drinks can wear away enamel and cementum. Once the tubule openings are exposed, stimuli in the mouth can reach the fluid inside them.',
    'The most widely accepted explanation for the pain is called the hydrodynamic theory, developed in the 1960s. According to this theory, the stimulus does not reach the nerves directly. Instead, cold, air, or a sugary solution causes the fluid within the tubules to move rapidly, either outward or inward. That movement disturbs nerve endings near the pulp, which respond with a brief, intense signal. The theory helps explain why cold usually triggers stronger pain than heat: cooling makes the fluid contract and flow outward quickly.',
    'Treatments follow from this explanation and work in one of two ways. Some aim to calm the nerves. Toothpastes containing potassium nitrate, for example, are thought to reduce the nerves’ ability to fire. Others aim to block the tubules so that the fluid cannot move. Certain fluoride compounds and other ingredients form deposits that plug the tubule openings, and dentists can apply varnishes or bonding materials that seal the exposed surface. Because blocked tubules can reopen as the deposits wear away, these products typically must be used regularly to keep working.',
    'An accurate diagnosis matters, because a cracked tooth, a leaking filling, or decay can produce similar pain. Dental hygienists often begin by asking patients when the pain occurs and how long it lasts, and by examining the gumline for recession. Sensitivity that lingers long after the cold is gone is a warning sign of a different problem. Prevention focuses on gentle brushing with a soft brush and on limiting frequent contact with acidic drinks.',
  ],
  qs: [
    c('main', [1, 6], 2, 'The passage is mainly about',
      'what causes tooth sensitivity to cold and how it can be treated and prevented.', [
        ['how enamel forms on the crown of a tooth.', 'Enamel formation is not discussed.'],
        ['why acidic drinks are the main cause of gum disease.', 'Acidic drinks are linked to enamel wear, not to gum disease.'],
        ['how dentists repair cracked teeth and leaking fillings that cause pain whenever a patient drinks something cold.', 'Cracks and fillings are mentioned only as problems to rule out.'],
      ], 'The passage explains dentin’s structure, how tubules become exposed, the hydrodynamic theory, and the treatments that follow from it.'),
    c('word', [2], 0, 'As used in paragraph 2, the phrase <i>riddled with</i> most nearly means',
      'full of.', [
        ['puzzled by.', 'A riddle can be a puzzle, but here the phrase describes dentin filled with tubes.'],
        ['protected from.', 'The tubules are part of the dentin, not something it is protected from.'],
        ['slowly worn away by.', 'Wear is discussed in paragraph 3; this phrase describes how dentin is built.'],
      ], 'Dentin contains tens of thousands of tubules per square millimeter, so it is full of them.'),
    c('rel', [2, 3], 3, 'How does paragraph 3 relate to the description of a healthy tooth at the end of paragraph 2?',
      'It explains how the seal described in paragraph 2 can be lost.', [
        ['It shows that healthy teeth have no tubules at all.', 'Paragraph 2 says all dentin has tubules; in a healthy tooth they are sealed off.'],
        ['It describes how dentin is formed in children.', 'Paragraph 3 is about how tubules become exposed, not how dentin forms.'],
        ['It argues that enamel and cementum are not needed to protect the dentin from stimuli in the mouth.', 'Paragraph 3 shows that losing enamel and cementum causes the problem.'],
      ], 'Paragraph 2 says enamel, gums and cementum seal the dentin; paragraph 3 describes recession and wear that break that seal.'),
    c('rel', [4], 1, 'According to the hydrodynamic theory (paragraph 4), cold causes pain because it',
      'makes the fluid in the tubules move, which disturbs nerve endings.', [
        ['reaches the nerves in the pulp directly through the enamel.', 'The theory says the stimulus does not reach the nerves directly.'],
        ['kills the nerve endings near the pulp.', 'The pain is a brief signal from nerves that are disturbed, not killed.'],
        ['makes the tubules close tightly.', 'The theory is about fluid moving within open tubules.'],
      ], 'The theory says cold makes tubule fluid contract and flow outward quickly, and that movement disturbs nerves near the pulp.'),
    tf('infer', [4], 'T', 'According to the hydrodynamic theory, an exposed tooth would usually hurt more from ice water than from hot tea.',
      'Paragraph 4 says the theory explains why cold usually triggers stronger pain than heat.', {
        F: 'Paragraph 4 says cold usually triggers stronger pain than heat, which supports the statement.',
        N: 'Paragraph 4 compares cold and heat directly, so there is enough information.',
      }),
    c('infer', [5], 0, 'Based on paragraph 5, why might a patient’s sensitivity return after stopping a toothpaste that blocks tubules?',
      'The deposits plugging the tubules can wear away, letting the tubules reopen.', [
        ['The toothpaste damages the nerves permanently.', 'Paragraph 5 says nothing about permanent nerve damage.'],
        ['Blocking toothpastes work by calming the nerves, and that effect wears off at once.', 'Calming the nerves is the other approach; blocking toothpastes plug the tubules.'],
        ['The toothpaste causes gum recession over time.', 'The passage does not link these products to gum recession.'],
      ], 'Paragraph 5 says blocked tubules can reopen as deposits wear away, which is why these products must be used regularly.'),
    c('main', [5], 3, 'Which sentence best states the main idea of paragraph 5?',
      'Treatments either calm the nerves or block the tubules so the fluid cannot move.', [
        ['Potassium nitrate is the only treatment for sensitive teeth.', 'Paragraph 5 lists several other treatments.'],
        ['Varnishes and bonding materials make teeth more sensitive.', 'They are used to seal the exposed surface and reduce sensitivity.'],
        ['Sensitivity cannot be treated, so patients should simply avoid all cold foods and drinks for the rest of their lives.', 'The paragraph describes several treatments that work.'],
      ], 'The paragraph says treatments work in one of two ways, then gives examples of each.'),
    c('infer', [6], 2, 'Based on paragraph 6, a patient whose tooth aches for several minutes after drinking something cold most likely',
      'should be checked for a problem other than ordinary sensitivity.', [
        ['has a typical case of dentin hypersensitivity.', 'Paragraph 1 says ordinary sensitivity fades within seconds.'],
        ['needs only to switch to a harder toothbrush.', 'The passage recommends a soft brush, and a lingering ache calls for a different diagnosis.'],
        ['should drink more acidic drinks.', 'The passage advises limiting acidic drinks.'],
      ], 'Paragraph 6 says sensitivity that lingers long after the cold is gone is a warning sign of a different problem.'),
  ],
};

export const P16: Passage = {
  key: 'p16', title: 'The Body Remembers', area: 'body',
  paras: [
    'People who recover from measles almost never catch it a second time, even if they are exposed again decades later. Observers noticed this pattern long before anyone understood it. Today it is explained by immunological memory, the ability of the immune system to respond faster and more strongly to an invader it has met before.',
    'The first encounter with a new pathogen produces what is called a primary response. Among the body’s many millions of lymphocytes, the white blood cells responsible for this kind of defense, only a small number happen to carry receptors that fit that particular invader. When those few cells are activated, they divide repeatedly, building up an army of identical cells. Some become plasma cells that release antibodies, while others become killer T cells that destroy infected cells. This build-up takes time, often a week or more, which is why a person can become quite sick before the response brings the infection under control.',
    'After the infection is cleared, most of the expanded cells die off. A smaller population survives as memory cells, some of which can persist for decades. These cells remain more numerous than the original handful of matching lymphocytes, and they are more easily activated. If the same pathogen appears again, the secondary response begins within a day or two and produces far more antibody. Over the course of a response, the antibodies also tend to bind the invader more tightly, so the defense improves in quality as well as speed. Often the invader is eliminated before it causes any noticeable illness.',
    'Vaccines put this memory to work. A vaccine exposes the immune system to a harmless version of a pathogen, or to a piece of one, so that a primary response and memory cells form without the danger of a real infection. In 1796, Edward Jenner showed that material from cowpox, a mild disease, could protect people against the deadly smallpox virus. Nearly two centuries later, worldwide vaccination had eliminated smallpox entirely.',
    'Memory is not equally durable for every disease. Protection after some vaccines lasts for life, while others require booster doses years later to restore declining levels of memory cells and antibodies. Certain pathogens also change faster than memory can keep up. Influenza viruses alter their surface proteins from season to season, so antibodies made against last year’s strain may not recognize this year’s, which is why flu vaccines are updated regularly.',
    'Vaccination also protects people who cannot respond well to vaccines themselves, such as newborns and patients with weakened immune systems. When most people in a community are immune, a pathogen has difficulty finding new hosts, and its spread slows or stops. This effect, often called herd immunity, depends on high participation: if too few people are immune, outbreaks can return.',
  ],
  qs: [
    c('main', [1, 6], 3, 'Which statement best expresses the main idea of the passage?',
      'The immune system remembers past invaders, and vaccines use that memory to protect people and communities.', [
        ['Measles is the only disease that a person cannot catch twice.', 'Measles is an opening example; the passage explains memory for many diseases.'],
        ['Vaccines work by killing pathogens before they enter the body.', 'Vaccines work by creating memory in the immune system.'],
        ['Influenza vaccines are the most important vaccines.', 'Influenza is one example of a pathogen that changes; no vaccine is ranked.'],
      ], 'The passage explains primary and secondary responses, how vaccines create memory, the limits of memory, and protection for the community.'),
    c('rel', [2], 1, 'According to paragraph 2, a person often becomes quite sick during a first infection because',
      'the few matching lymphocytes need a week or more to multiply into a large defense.', [
        ['the body has no lymphocytes at all until it has been infected by a pathogen for the first time.', 'The body has many millions of lymphocytes; only a few match a new invader.'],
        ['plasma cells attack the body’s own tissues.', 'Plasma cells release antibodies against the invader.'],
        ['antibodies make the infection worse during the primary response.', 'The passage says the response brings the infection under control.'],
      ], 'Only a small number of cells fit a new pathogen, and building up an army of them takes time.'),
    c('word', [3], 2, 'As used in paragraph 3, the word <i>persist</i> most nearly means',
      'continue to exist.', [
        ['multiply quickly.', 'Rapid multiplication happens during a response; persist describes cells lasting over time.'],
        ['refuse to give up or obey, as a stubborn person does.', 'Persist can suggest stubbornness, but here it describes memory cells remaining in the body.'],
        ['die off.', 'This is the opposite; the expanded cells die off, while memory cells persist.'],
      ], 'Some memory cells remain in the body for decades.'),
    c('rel', [2, 3], 0, 'Which statement best describes how the secondary response (paragraph 3) differs from the primary response (paragraph 2)?',
      'It starts sooner and makes more antibody, often before illness appears.', [
        ['It uses plasma cells instead of antibodies.', 'Plasma cells release antibodies; both responses involve them.'],
        ['It takes longer, because the memory cells must first be destroyed.', 'Paragraph 3 says the secondary response begins within a day or two.'],
        ['It produces weaker antibodies, which bind the invader less tightly than those made during the first infection.', 'Paragraph 3 says antibodies tend to bind more tightly over the course of a response.'],
      ], 'Memory cells are more numerous and easier to activate, so the secondary response begins within a day or two and produces far more antibody.'),
    c('infer', [4], 3, 'Based on paragraph 4, why did cowpox material protect people against smallpox?',
      'It produced a response and memory that also worked against smallpox, without serious illness.', [
        ['It killed the smallpox virus in the air.', 'The passage describes protection through the immune system, not killing the virus in the air.'],
        ['It caused a severe case of smallpox that people then survived.', 'Cowpox is described as a mild disease, not smallpox.'],
        ['It replaced all of the lymphocytes that the smallpox virus destroys during a severe infection.', 'Nothing in the passage says this.'],
      ], 'A vaccine works by creating memory without a dangerous infection; cowpox did this in a way that protected against smallpox.'),
    tf('rel', [5], 'N', 'Booster doses are needed for most vaccines given to children.',
      'Paragraph 5 says some vaccines need boosters and others give lifelong protection, but it does not say how many childhood vaccines need boosters.', {
        T: 'The passage never says that most childhood vaccines need boosters.',
        F: 'The passage does not say how many childhood vaccines need boosters, so it cannot show this is false.',
      }),
    c('infer', [5], 1, 'Based on paragraph 5, why are flu vaccines updated regularly rather than given once for life?',
      'The virus changes its surface proteins, so older antibodies may miss new strains.', [
        ['Memory cells for flu last only a few days.', 'The passage does not give a lifespan for flu memory cells; the issue is that the virus changes.'],
        ['Flu vaccines contain live smallpox virus.', 'Nothing in the passage says this.'],
        ['People who get flu vaccines become more likely to catch the flu.', 'The passage gives no support for this.'],
      ], 'Influenza alters its surface proteins from season to season, so antibodies against last year’s strain may not recognize this year’s.'),
    c('main', [6], 2, 'Which sentence best states the main idea of paragraph 6?',
      'When most people are immune, the spread of disease slows, which protects those who cannot be vaccinated.', [
        ['Newborns should be vaccinated before anyone else.', 'The paragraph says newborns may not respond well to vaccines themselves.'],
        ['Herd immunity works even when few people are vaccinated.', 'The paragraph says herd immunity depends on high participation.'],
        ['Patients with weakened immune systems spread disease more easily than other people do.', 'The paragraph does not say this.'],
      ], 'The paragraph explains that widespread immunity makes it hard for a pathogen to find hosts, protecting those who cannot respond well to vaccines.'),
  ],
};

export const P17: Passage = {
  key: 'p17', title: 'Finding the Way Home', area: 'life',
  paras: [
    'Each autumn, billions of songbirds leave their breeding grounds and fly thousands of kilometers to wintering areas they may never have seen. Many travel alone and at night. In spring, a surprising number return to the same patch of woodland where they hatched. How they find their way has puzzled naturalists for centuries, and the answer turns out to involve several different senses.',
    'One of the first navigation aids to be demonstrated was a sun compass. Because the sun moves across the sky during the day, using it for direction requires knowing the time. Experiments in the 1950s showed that birds compensate for the sun’s movement using an internal clock. When researchers shifted that clock by keeping birds under artificial lighting schedules, the birds chose predictably wrong directions when released.',
    'Night migrants also use the stars. In the 1960s, the biologist Stephen Emlen raised young indigo buntings in a planetarium. Birds that grew up under a sky rotating around the usual North Star oriented correctly. Birds raised under a sky rotating around a different star treated that star as north. The experiment showed that the birds do not inherit a map of particular constellations. Instead, they learn the point around which the night sky turns.',
    'Birds can sense Earth’s magnetic field as well. Experiments with European robins in the 1970s showed that the birds do not detect which way is magnetic north, as a hiker’s compass does. Instead, they sense the angle at which field lines dip toward the ground, which tells them whether they are heading toward the pole or toward the equator. How birds detect the field is still being investigated. One leading hypothesis involves light-sensitive proteins in the eye whose chemical reactions are affected by magnetism, which might allow birds to see the field in some way.',
    'A compass alone, however, tells a bird only which way it is facing, not where it is. A classic experiment in the 1950s captured thousands of starlings migrating through the Netherlands and released them far to the south, in Switzerland. Young birds on their first migration kept flying in their usual direction and ended up in unfamiliar wintering areas. Experienced adults, by contrast, corrected their course toward their normal winter range. The young birds seemed to rely on an inherited direction and distance, while the adults had learned something like a map.',
    'What that map consists of remains one of the field’s open questions. Proposed cues include gradual changes in the magnetic field across the globe, smells carried on the wind, and familiar landmarks. Most researchers now suspect that birds combine several cues, giving more weight to one or another depending on conditions. If clouds hide the stars, for example, a bird may rely more on its magnetic sense. That flexibility may be the real secret of migration.',
  ],
  qs: [
    c('main', [1, 6], 0, 'Which statement best expresses the main idea of the passage?',
      'Migrating birds rely on several senses and cues, some of which scientists still do not fully understand.', [
        ['Birds navigate using only the position of the sun.', 'The passage describes star and magnetic compasses too.'],
        ['Young birds always find their wintering areas more accurately than adults do.', 'Paragraph 5 shows adults corrected their course while young birds did not.'],
        ['Indigo buntings inherit a detailed map of the constellations that guides them on their first migration.', 'Paragraph 3 says they do not inherit a map of constellations.'],
      ], 'The passage presents the sun, star and magnetic compasses, the evidence for a learned map, and the open questions that remain.'),
    c('infer', [2], 2, 'Based on paragraph 2, why did shifting a bird’s internal clock make it choose the wrong direction?',
      'The bird misjudged the time, so it misjudged where the sun should be.', [
        ['The bird could no longer see the sun under artificial lighting.', 'The birds were released outdoors, where the sun was visible.'],
        ['The artificial lighting damaged the bird’s magnetic sense.', 'The experiment is about the sun compass, not the magnetic sense.'],
        ['The bird began using the stars instead, even though it was flying during the day.', 'Nothing in the paragraph suggests this.'],
      ], 'Using the sun for direction requires knowing the time; a shifted clock gives the wrong time and therefore the wrong direction.'),
    c('rel', [3], 3, 'What did the planetarium experiment (paragraph 3) show about how indigo buntings use the stars?',
      'They learn which point the sky turns around rather than inheriting a star map.', [
        ['They are born knowing the position of the North Star.', 'Birds raised under a different center of rotation treated that star as north.'],
        ['They cannot use the stars at all.', 'Birds raised under a normal sky oriented correctly using it.'],
        ['They navigate using the planets and the moon rather than the stars, which is why the planetarium misled them.', 'The experiment was about the stars and the point the sky rotates around.'],
      ], 'Birds treated whatever star the sky turned around as north, so they learned the center of rotation.'),
    c('word', [4], 1, 'As used in paragraph 4, the word <i>dip</i> most nearly means',
      'slant downward.', [
        ['soak briefly in a liquid.', 'That is another meaning of dip, but here it describes the angle of field lines.'],
        ['become weaker for a short time.', 'The sentence is about the angle of the lines, not their strength.'],
        ['point toward magnetic north on a level surface.', 'The paragraph contrasts what birds sense with a compass pointing north.'],
      ], 'Field lines slant toward the ground at an angle, and that angle tells birds whether they are heading poleward or toward the equator.'),
    tf('main', [4], 'F', 'Scientists have fully worked out how birds detect Earth’s magnetic field.',
      'Paragraph 4 says how birds detect the field is still being investigated and describes only a leading hypothesis.', {
        T: 'The passage says the mechanism is still being investigated.',
        N: 'Paragraph 4 addresses this directly, so there is enough information.',
      }),
    c('rel', [5], 0, 'Why does the author describe the starling experiment (paragraph 5)?',
      'to show that experienced birds have learned something like a map, while young birds have not', [
        ['to show that starlings cannot sense the magnetic field', 'The experiment was about knowing location, not magnetic sensing.'],
        ['to show that young birds navigate better than adults', 'The adults corrected their course; the young birds did not.'],
        ['to prove that all birds winter in Switzerland', 'Switzerland was only where the birds were released.'],
      ], 'Paragraph 5 opens by saying a compass does not tell a bird where it is; the experiment shows adults could correct for being moved.'),
    c('infer', [5], 3, 'Based on paragraph 5, what would most likely happen if a young starling on its first migration were blown far off course by a storm?',
      'It would keep flying in its usual direction and end up in an unusual place.', [
        ['It would correct its course toward its normal winter range.', 'That is what the experienced adults did, not the young birds.'],
        ['It would return to its breeding ground at once.', 'Nothing in the passage describes young birds turning back.'],
        ['It would stop migrating and stay where it landed for the rest of its life.', 'The young starlings in the experiment kept flying.'],
      ], 'Young birds seemed to follow an inherited direction and distance, so they could not correct for being displaced.'),
    c('main', [6], 2, 'Which sentence best states the main idea of paragraph 6?',
      'Birds probably combine several cues and shift among them as conditions change.', [
        ['Smell is the main cue birds use to find their way.', 'Smell is one proposed cue among several.'],
        ['Birds cannot migrate when clouds hide the stars.', 'The paragraph says they may rely more on their magnetic sense then.'],
        ['The map that birds use has been fully explained by studies of magnetic changes across the globe.', 'The paragraph calls the map one of the field’s open questions.'],
      ], 'The paragraph says most researchers suspect birds combine cues and adjust which one they rely on.'),
  ],
};

export const P18: Passage = {
  key: 'p18', title: 'When North Becomes South', area: 'earth',
  paras: [
    'A compass needle points north because Earth behaves like a giant magnet. The field does not come from a solid bar of magnetized rock. It is generated deep inside the planet, in the outer core, where molten iron churns as heat escapes from below. The moving metal produces electric currents, and those currents produce a magnetic field. This self-sustaining process is called the geodynamo. The inner core, by contrast, is solid.',
    'Because the geodynamo depends on turbulent motion, the field is not perfectly steady. Its strength rises and falls, and the magnetic poles wander. Such wandering is slow but measurable; magnetic maps used by navigators and aircraft must be updated every few years to account for it. Most dramatically, the field occasionally reverses, so that magnetic north and south switch places. After a reversal, a compass needle would point toward the geographic south.',
    'The evidence for reversals is stored in rock. When lava cools, tiny grains of iron-bearing minerals within it line up with the magnetic field of the time, much like miniature compass needles, and are then locked in place. By measuring the magnetism of lava flows whose ages are known, geologists in the twentieth century found that some rocks record a field pointing in the opposite direction from today’s. Compiling many such measurements revealed a history of hundreds of reversals.',
    'The pattern is irregular. Sometimes the field has kept the same direction for tens of millions of years; at other times it has flipped several times within a million years. The most recent full reversal occurred about 780,000 years ago. Studies of rock and sediment suggest that a reversal typically takes a few thousand years to complete and that the field weakens considerably during the transition.',
    'Reversals also provided key support for one of the great ideas in geology. In the 1960s, surveys of the ocean floor found stripes of rock magnetized alternately in the normal and reversed directions, arranged in matching patterns on both sides of mid-ocean ridges. The explanation was that new crust forms at the ridges and spreads outward, recording the field as it cools. Each stripe is a record of one period between reversals. The symmetry convinced many scientists that the seafloor is spreading and that continents move.',
    'Measurements show that the field has weakened somewhat over the past two centuries, prompting speculation about an approaching reversal. Scientists caution that the field has varied in strength many times without flipping, and no reliable method can yet predict a reversal. Nor does the fossil record show mass extinctions lined up with past reversals. A weaker field would, however, let more charged particles from the sun reach the upper atmosphere, which could disrupt satellites and power grids. For that reason, the field is monitored continuously.',
  ],
  qs: [
    c('main', [1, 6], 1, 'The passage is mainly about',
      'what produces Earth’s magnetic field, how it reverses, and what reversals have taught scientists.', [
        ['how to use a compass for navigation.', 'The compass is only an opening example.'],
        ['why the magnetic field will reverse within the next century.', 'Paragraph 6 says no reliable method can predict a reversal.'],
        ['how lava flows form at mid-ocean ridges and why they spread outward to create new seafloor over time.', 'Seafloor spreading appears in paragraph 5 as one result of studying reversals.'],
      ], 'The passage moves from the geodynamo to the evidence for reversals, their pattern, their role in geology and what a weakening field might mean.'),
    c('rel', [1, 2], 2, 'According to paragraphs 1 and 2, why is Earth’s magnetic field not perfectly steady?',
      'It is produced by the turbulent motion of molten iron.', [
        ['It comes from a solid bar of magnetized rock that is slowly wearing away.', 'Paragraph 1 says the field does not come from a solid bar of rock.'],
        ['Charged particles from the sun push the poles around.', 'The passage links solar particles to effects of a weak field, not to its unsteadiness.'],
        ['Compass needles disturb it.', 'Nothing in the passage suggests this.'],
      ], 'Paragraph 2 says that because the geodynamo depends on turbulent motion, the field rises and falls, wanders and sometimes reverses.'),
    c('word', [3], 0, 'As used in paragraph 3, the word <i>compiling</i> most nearly means',
      'collecting and putting together.', [
        ['predicting.', 'The scientists gathered past measurements; they were not predicting.'],
        ['heating and melting.', 'The word describes what geologists did with measurements, not what happened to rock.'],
        ['disproving.', 'The measurements revealed a history of reversals rather than disproving anything.'],
      ], 'Putting many measurements together revealed the history of reversals.'),
    c('infer', [3], 3, 'Based on paragraph 3, why must geologists know the ages of the lava flows they measure?',
      'to place each recorded field direction in time and build a history of reversals', [
        ['because older lava is always more strongly magnetized', 'The passage does not say this.'],
        ['because the age of lava determines what minerals it contains', 'The passage does not connect age with minerals.'],
        ['because only lava younger than 780,000 years records the field', 'Lava of many ages records the field; that is how hundreds of reversals were found.'],
      ], 'Matching each flow’s magnetic direction to its age lets geologists put the reversals in order.'),
    tf('rel', [4], 'T', 'The length of time between reversals has varied greatly.',
      'Paragraph 4 says the field has sometimes kept the same direction for tens of millions of years and at other times flipped several times within a million years.', {
        F: 'Paragraph 4 describes very different intervals, so the statement is not false.',
        N: 'Paragraph 4 describes the intervals directly, so there is enough information.',
      }),
    c('rel', [5], 1, 'How did magnetic stripes on the ocean floor support the idea that the seafloor spreads (paragraph 5)?',
      'Matching stripes on both sides of ridges fit new crust forming and moving outward while recording the field.', [
        ['The stripes showed that the field has never reversed.', 'The stripes alternate between normal and reversed directions.'],
        ['The stripes were found only on one side of each ridge.', 'Paragraph 5 says the patterns match on both sides.'],
        ['The stripes were made by compass needles left on the seafloor by surveys.', 'The stripes are magnetized rock, not anything left by surveys.'],
      ], 'The symmetrical pattern makes sense if new crust forms at the ridge and spreads both ways, recording each period between reversals.'),
    c('main', [6], 3, 'Which sentence best states the main idea of paragraph 6?',
      'A weakening field does not mean a reversal is near, but it is monitored because of its effects on technology.', [
        ['A reversal is certain to happen soon.', 'Scientists caution that no reliable method can predict a reversal.'],
        ['Past reversals caused mass extinctions.', 'The paragraph says the fossil record shows no such pattern.'],
        ['The field has grown stronger over the past two centuries.', 'Measurements show it has weakened somewhat.'],
      ], 'The paragraph presents the weakening, the caution against predicting a reversal, and why the field is still monitored.'),
    c('infer', [6], 0, 'Based on paragraph 6, which group would most likely be concerned about a weakening magnetic field?',
      'operators of satellites and power grids', [
        ['geologists studying ancient extinctions', 'The paragraph says reversals do not line up with extinctions.'],
        ['farmers planting crops near mid-ocean ridges', 'Nothing in the passage connects the field to farming.'],
        ['hikers who use a compass in the mountains, because their needles would stop moving during the next few years', 'The passage does not say compasses would stop working in the coming years.'],
      ], 'A weaker field would let more charged solar particles reach the upper atmosphere, which could disrupt satellites and power grids.'),
  ],
};
