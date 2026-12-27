// Review sample: passages 1 and 2 (written for Dolphin Preparation).
import type { Passage } from '../types';

export const P01: Passage = {
  key: 'p01',
  title: 'The Underrated Fluid',
  area: 'oral',
  paras: [
    'Most people think about saliva only when they lack it, such as before a speech or after a long run. Yet the mouth produces roughly half a liter to a liter and a half of it each day, and that steady flow performs more work than its watery appearance suggests. Saliva is about 99 percent water, but the remaining fraction contains enzymes, proteins, minerals, and antibodies that together protect the teeth, begin digestion, and make speech and swallowing possible.',
    'Three pairs of major glands supply most of this fluid. The parotid glands, which sit in front of the ears, release a thin, watery secretion that surges during chewing. The submandibular glands beneath the jaw produce a mixed fluid and account for most of the flow while a person is at rest. The small sublingual glands under the tongue add a thick secretion rich in mucins, the slippery proteins that coat the soft tissues. Hundreds of minor glands scattered through the lips and cheeks contribute the rest.',
    'Digestion starts with saliva. The enzyme salivary amylase begins breaking starches into smaller sugars, which is why a cracker held in the mouth for a minute begins to taste faintly sweet. Lingual lipase starts the breakdown of fats. Neither enzyme finishes the job, since food rarely stays in the mouth for long, but both give later stages of digestion a head start. Mucins, meanwhile, bind chewed food into a soft mass that slides easily down the throat.',
    'Saliva’s most important role in dental health may be chemical rather than digestive. When bacteria in dental plaque ferment sugars, they release acids that lower the pH at the tooth surface. Below a pH of about 5.5, the mineral of enamel begins to dissolve. Saliva counters this attack in two ways. Bicarbonate and phosphate ions act as buffers, neutralizing acid and pulling the pH back toward neutral. Saliva also carries calcium and phosphate, which can redeposit into weakened enamel, a repair process known as remineralization.',
    'The fluid also guards against infection. Lysozyme weakens bacterial cell walls, lactoferrin binds the iron that many microbes need to grow, and secretory antibodies keep bacteria from attaching to oral surfaces. None of these defenses sterilizes the mouth, but together they keep the microbial community in check.',
    'Because saliva does so much, its absence is costly. Hundreds of common medications, including some antihistamines and antidepressants, reduce flow as a side effect, as does radiation therapy to the head and neck. Patients with persistent dry mouth, a condition called xerostomia, often develop cavities along the gumline and in other places that rarely decay. Dental hygienists are frequently the first to notice the pattern. Sipping water, chewing sugar-free gum to stimulate the glands, and using fluoride products can reduce the damage, though none fully replaces what the glands provide.',
  ],
  qs: [
    {
      type: 'rc-main', cite: [1, 6], pos: 2,
      stem: 'Which statement best expresses the main idea of the passage?',
      right: 'Saliva does several protective and digestive jobs, so losing it harms oral health.',
      wrong: [
        { t: 'Saliva is mostly water, so apart from moistening food it does little to protect the mouth.', why: 'Paragraph 1 says saliva does more work than its watery appearance suggests, and the rest of the passage lists those jobs.' },
        { t: 'Salivary enzymes complete the digestion of starches and fats.', why: 'Paragraph 3 says neither enzyme finishes the job; this is also only one detail, not the main idea.' },
        { t: 'Dry mouth is caused mainly by radiation therapy to the head and neck.', why: 'Radiation is one cause named in paragraph 6, alongside hundreds of medications; it is a detail, not the main idea.' },
      ],
      why: 'Paragraph 1 introduces saliva as doing more than it seems, paragraphs 2 to 5 describe its jobs, and paragraph 6 shows what happens when it is missing.',
    },
    {
      type: 'rc-word', cite: [2], pos: 0,
      stem: 'As used in paragraph 2, the word <i>surges</i> most nearly means',
      right: 'increases sharply.',
      wrong: [
        { t: 'thickens gradually.', why: 'The parotid secretion is described as thin and watery, and nothing suggests a slow change.' },
        { t: 'stops briefly.', why: 'This is the opposite: chewing makes the parotid flow rise, not stop.' },
        { t: 'spreads evenly.', why: 'The sentence is about how much fluid is released during chewing, not how it is distributed.' },
      ],
      why: 'The parotid glands release their secretion mainly during chewing, so the flow rises sharply at that time.',
    },
    {
      type: 'rc-infer', cite: [4], pos: 3,
      stem: 'Which conclusion is best supported by paragraph 4?',
      right: 'A person whose saliva buffers acid poorly is likely to lose more enamel after sugary snacks.',
      wrong: [
        { t: 'Once acid from plaque bacteria has begun to dissolve enamel, the lost mineral cannot be rebuilt.', why: 'Paragraph 4 describes remineralization, in which calcium and phosphate redeposit into weakened enamel.' },
        { t: 'Plaque bacteria release bicarbonate that protects the teeth.', why: 'Bicarbonate comes from saliva; the bacteria release acids.' },
        { t: 'Enamel dissolves fastest when the pH at the tooth surface is neutral.', why: 'Enamel begins to dissolve below a pH of about 5.5, which is acidic, not neutral.' },
      ],
      why: 'Buffers pull the pH back up after bacteria release acid. With weak buffering the pH stays below 5.5 longer, so more enamel dissolves.',
    },
    {
      type: 'rc-rel', cite: [3], pos: 1,
      stem: 'The author mentions that a cracker held in the mouth begins to taste sweet (paragraph 3) in order to',
      right: 'give an everyday example of salivary amylase at work.',
      wrong: [
        { t: 'show that saliva itself contains sugar.', why: 'The sweetness comes from starch in the cracker being broken into sugars, not from sugar in saliva.' },
        { t: 'warn that starchy foods are especially harmful to teeth.', why: 'Paragraph 3 is about digestion; it makes no claim about which foods harm teeth.' },
        { t: 'explain how mucins bind chewed food together.', why: 'Mucins are discussed later in the paragraph and have nothing to do with the sweet taste.' },
      ],
      why: 'Amylase breaks starch into smaller sugars; the sweet taste of a cracker is something readers can test for themselves.',
    },
    {
      type: 'rc-main', cite: [2], tfn: 'F',
      stem: 'Refer to the passage. Decide whether this statement is true, false, or not covered by the passage: <i>The sublingual glands produce most of the saliva in the mouth while a person is at rest.</i>',
      why: 'Paragraph 2 says the submandibular glands, beneath the jaw, account for most of the flow at rest. The sublingual glands are described as small.',
      whyNot: {
        T: 'The passage gives the resting role to the submandibular glands, not the sublingual glands.',
        N: 'Paragraph 2 does answer this: it names the submandibular glands as the main source at rest.',
      },
    },
    {
      type: 'rc-main', cite: [5], pos: 2,
      stem: 'Which sentence best states the main idea of paragraph 5?',
      right: 'Several parts of saliva work together to limit the growth and attachment of microbes.',
      wrong: [
        { t: 'Saliva kills every bacterium that enters the mouth.', why: 'Paragraph 5 says none of these defenses sterilizes the mouth.' },
        { t: 'Lactoferrin is the most important of the antibodies that saliva uses against bacteria.', why: 'Lactoferrin binds iron; it is not described as an antibody, and no defense is ranked as most important.' },
        { t: 'Bacteria need iron in order to attach to the teeth.', why: 'Iron is linked to microbial growth; attachment is blocked by antibodies. The choice mixes the two.' },
      ],
      why: 'The paragraph names three defenses (lysozyme, lactoferrin, antibodies) and says that together they keep microbes in check.',
    },
    {
      type: 'rc-infer', cite: [6], pos: 0,
      stem: 'Based on paragraph 6, why are dental hygienists often the first to notice that a patient has dry mouth?',
      right: 'They regularly see where decay appears, so cavities in unusual places stand out to them.',
      wrong: [
        { t: 'They prescribe the medications that reduce the flow of saliva.', why: 'The passage does not say who prescribes these medications, and hygienists are not described as prescribing them.' },
        { t: 'They measure the pH of each patient’s saliva at every visit.', why: 'Nothing in the passage mentions routine pH measurement.' },
        { t: 'Patients with dry mouth usually report it to them before anyone else.', why: 'The passage says hygienists notice a pattern, which suggests they see signs, not that patients report it.' },
      ],
      why: 'Paragraph 6 links dry mouth to cavities along the gumline and in places that rarely decay. Hygienists examine the teeth, so that pattern is what they notice.',
    },
    {
      type: 'rc-rel', cite: [4, 6], pos: 3,
      stem: 'How does the information in paragraph 4 relate to the description of xerostomia in paragraph 6?',
      right: 'Paragraph 4 shows how saliva protects enamel, which helps explain the extra cavities in dry mouth.',
      wrong: [
        { t: 'Paragraph 4 describes a cause of xerostomia that paragraph 6 then treats.', why: 'Paragraph 4 is about acid and enamel; the causes of xerostomia (medications, radiation) appear only in paragraph 6.' },
        { t: 'Paragraph 6 contradicts the claim in paragraph 4 that weakened enamel can be remineralized by saliva.', why: 'Paragraph 6 never questions remineralization; it recommends fluoride products, which fits with it.' },
        { t: 'Paragraph 4 lists the medications whose side effects paragraph 6 explains.', why: 'Medications are mentioned only in paragraph 6.' },
      ],
      why: 'Paragraph 4 explains buffering and remineralization. Without saliva those protections are lost, which is why paragraph 6 reports more decay.',
    },
  ],
};

export const P02: Passage = {
  key: 'p02',
  title: 'Finding Longitude at Sea',
  area: 'history',
  paras: [
    'For centuries, sailors could find their latitude with reasonable confidence. By measuring the angle of the noon sun or the North Star above the horizon, a navigator could tell how far north or south a ship lay. Longitude, a ship’s position east or west, was another matter. No star sits conveniently above a line of longitude, and errors in estimating it sent ships onto rocks and left crews adrift long after their supplies had run out.',
    'The difficulty was really a problem of time. Earth turns 360 degrees in about 24 hours, or 15 degrees each hour. If a navigator knew the exact time at a home port at the moment it was noon on board, the difference between the two times would reveal how far east or west the ship had traveled. A ship whose local noon arrived three hours after noon at home, for example, lay 45 degrees west of that port. The arithmetic was simple. Knowing the home time, hundreds of miles out to sea, was not.',
    'Pendulum clocks, the most accurate timekeepers of the seventeenth century, were useless on a rolling deck. Changes in temperature also caused metal parts to expand and contract, which made even the finest spring-driven watches gain or lose minutes each day. An error of only four minutes in the home time translated into an error of one degree of longitude, which near the equator amounts to roughly 110 kilometers.',
    'Many experts believed the answer lay in the sky rather than in machinery. The lunar distance method treated the moon as a clock hand moving against the background stars. By measuring the angle between the moon and a chosen star, and then consulting printed tables, a navigator could work out the time at a reference location. The approach was sound in principle, but it demanded clear skies, precise instruments, and hours of calculation.',
    'In 1714, the British Parliament offered a large reward for a practical solution. John Harrison, a self-taught carpenter and clockmaker, spent much of his life building a series of marine timekeepers that resisted motion and temperature change. His fourth design, a large pocket watch finished in 1759, lost only about five seconds on a trial voyage to Jamaica that lasted more than two months. Some members of the board overseeing the prize remained skeptical, partly because they favored the astronomical method, and Harrison received most of his reward only late in life.',
    'The two approaches eventually coexisted. Marine chronometers were expensive at first, so many ships continued to rely on lunar distances well into the nineteenth century, often using the method to check their clocks. As manufacturing improved and prices fell, the chronometer became standard equipment. The longitude problem had been solved not by a single brilliant idea but by the slow work of turning a simple principle into a reliable machine.',
  ],
  qs: [
    {
      type: 'rc-main', cite: [1, 6], pos: 1,
      stem: 'The passage is mainly about',
      right: 'why finding longitude at sea was difficult and how the problem was eventually solved.',
      wrong: [
        { t: 'why latitude was harder to measure than longitude.', why: 'This reverses paragraph 1: latitude could be found with confidence; longitude was the problem.' },
        { t: 'the early career of John Harrison, from self-taught carpenter to celebrated clockmaker.', why: 'Harrison appears only in paragraph 5, and his carpentry is mentioned in passing.' },
        { t: 'how the pendulum clock was invented.', why: 'Pendulum clocks are mentioned only to explain why they failed at sea; their invention is not discussed.' },
      ],
      why: 'Paragraph 1 states the problem, paragraphs 2 to 5 explain it and the competing solutions, and paragraph 6 tells how it was finally solved.',
    },
    {
      type: 'rc-infer', cite: [2], pos: 3,
      stem: 'Using the reasoning in paragraph 2, a ship whose local noon arrives two hours <i>before</i> noon at its home port lies',
      right: '30 degrees east of the port.',
      wrong: [
        { t: '30 degrees west of the port.', why: 'In the passage’s example, a later local noon means west. An earlier local noon means the ship is east.' },
        { t: '15 degrees east of the port.', why: 'Fifteen degrees is one hour of difference; two hours is 30 degrees.' },
        { t: '2 degrees east of the port.', why: 'This confuses hours with degrees; each hour equals 15 degrees.' },
      ],
      why: 'Earth turns 15 degrees per hour, so 2 hours is 30 degrees. Noon arrives earlier for places to the east, so the ship is 30 degrees east.',
    },
    {
      type: 'rc-word', cite: [3], pos: 0,
      stem: 'As used in paragraph 3, the phrase <i>translated into</i> most nearly means',
      right: 'resulted in.',
      wrong: [
        { t: 'was explained by.', why: 'This reverses the direction: the time error causes the longitude error; it is not explained by it.' },
        { t: 'was written in another language as.', why: 'That is the literal meaning of translate, but nothing is being put into another language here.' },
        { t: 'was reduced to.', why: 'The point is that a small time error produces a large distance error, not that something becomes smaller.' },
      ],
      why: 'A four-minute error in time leads to, or results in, a one-degree error in longitude.',
    },
    {
      type: 'rc-rel', cite: [2, 3], pos: 2,
      stem: 'Which statement best describes how paragraph 3 relates to paragraph 2?',
      right: 'Paragraph 3 explains why the requirement described in paragraph 2 was so hard to meet.',
      wrong: [
        { t: 'Paragraph 3 introduces a second, astronomical way to calculate a ship\u2019s longitude at sea.', why: 'The second method, lunar distances, appears in paragraph 4. Paragraph 3 is about why clocks failed.' },
        { t: 'Paragraph 3 shows that the arithmetic in paragraph 2 was wrong.', why: 'Paragraph 3 relies on the same arithmetic (four minutes equals one degree), so it supports paragraph 2.' },
        { t: 'Paragraph 3 describes the reward that encouraged inventors.', why: 'The reward is described in paragraph 5.' },
      ],
      why: 'Paragraph 2 says the method needs the exact home time at sea. Paragraph 3 explains that clocks of the time could not keep it on a moving, changing ship.',
    },
    {
      type: 'rc-word', cite: [4], pos: 1,
      stem: 'In paragraph 4, the author says the lunar distance method treated the moon as <i>a clock hand</i> to suggest that',
      right: 'the moon’s steady movement against the stars could be read to tell the time.',
      wrong: [
        { t: 'the moon controlled the tides that set a ship’s speed.', why: 'Tides are never mentioned; the comparison is about telling time.' },
        { t: 'navigators adjusted their clocks by turning their hands to match the moon.', why: 'The method calculated the time from angles and tables; it did not involve moving clock hands.' },
        { t: 'the moon moved too quickly to be measured accurately.', why: 'The paragraph calls the method sound in principle; its problems were weather, instruments and calculation.' },
      ],
      why: 'A clock hand moves steadily past fixed marks. The moon moves steadily past fixed stars, so its position tells the time.',
    },
    {
      type: 'rc-infer', cite: [4], tfn: 'T',
      stem: 'Refer to the passage. Decide whether this statement is true, false, or not covered by the passage: <i>Navigators using the lunar distance method could not use it when the sky was overcast.</i>',
      why: 'Paragraph 4 says the method demanded clear skies, because the navigator had to measure the angle between the moon and a star.',
      whyNot: {
        F: 'The passage says the method required clear skies, so an overcast sky would prevent it.',
        N: 'Paragraph 4 does give enough information: the method demanded clear skies.',
      },
    },
    {
      type: 'rc-infer', cite: [5], pos: 0,
      stem: 'Which statement about the board that oversaw the prize is best supported by paragraph 5?',
      right: 'Some members’ preference for another method affected how they judged Harrison’s work.',
      wrong: [
        { t: 'The board refused to pay Harrison any reward at all.', why: 'Harrison received most of his reward, though only late in life.' },
        { t: 'The board had invented the lunar distance method itself.', why: 'The passage says some members favored that method, not that they invented it.' },
        { t: 'The board found errors in the results of the trial voyage to Jamaica.', why: 'The passage reports the watch lost only about five seconds and gives no sign the board found errors.' },
      ],
      why: 'Paragraph 5 says some members stayed skeptical partly because they favored the astronomical method.',
    },
    {
      type: 'rc-main', cite: [6], pos: 3,
      stem: 'Which statement best expresses the conclusion the author draws in paragraph 6?',
      right: 'Solving the longitude problem took long, practical refinement more than a single new idea.',
      wrong: [
        { t: 'The lunar method was abandoned as soon as Harrison’s watch was tested.', why: 'Paragraph 6 says ships kept using lunar distances well into the nineteenth century.' },
        { t: 'Chronometers were always cheaper to use than lunar tables.', why: 'Paragraph 6 says chronometers were expensive at first.' },
        { t: 'Harrison’s watch was a sudden stroke of genius that changed navigation overnight.', why: 'This is the opposite of the author’s point about slow work, and adoption took many years.' },
      ],
      why: 'The last sentence says the problem was solved by slow work turning a simple principle into a reliable machine, not by a single brilliant idea.',
    },
  ],
};
