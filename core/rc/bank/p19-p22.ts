// Passages 19-22 (written for Dolphin Preparation).
import type { Passage } from '../types';
import { c, tf } from './author';

export const P19: Passage = {
  key: 'p19', title: 'Moving Heat Uphill', area: 'physical',
  paras: [
    'Left to itself, heat always flows from a warmer object to a cooler one. A cup of coffee cools to room temperature; it never spontaneously grows hotter by drawing warmth from the air around it. This one-way tendency is a form of the second law of thermodynamics. Yet every refrigerator in the world seems to defy it, pulling heat out of a cold box and releasing it into a warmer kitchen. The trick is that moving heat in the unnatural direction is possible if work is supplied to drive it.',
    'The device that does this is called a heat pump, and a refrigerator is one example. At its heart is a fluid called a refrigerant, chosen because it boils at a low temperature. The refrigerant travels in a closed loop of tubing. In the cold part of the loop, it passes through coils at low pressure, where it evaporates. Evaporation requires energy, so the refrigerant absorbs heat from its surroundings, cooling them. This is the same reason that sweat evaporating from skin makes a person feel cooler.',
    'The refrigerant vapor then enters a compressor, which is driven by an electric motor. Squeezing the vapor raises its pressure and temperature until it is hotter than the warm surroundings. In a second set of coils, the hot vapor gives off heat and condenses back into a liquid. Finally, the liquid passes through a narrow valve that lowers its pressure and temperature, and the cycle begins again. The net result is that heat has been carried from a cold place to a warm one, with the compressor supplying the necessary work.',
    'The same machinery can warm a building. In winter, a heat pump extracts heat from the outdoor air, or from the ground, and releases it indoors. It may seem impossible to find heat in freezing air, but even cold air contains considerable thermal energy; it simply has less than warm air. Many heat pumps also run in reverse during summer, removing heat from the house and acting as air conditioners.',
    'What makes heat pumps attractive is their efficiency. An electric heater converts each unit of electrical energy into one unit of heat. A heat pump, by contrast, uses its electricity mainly to move heat rather than to create it, so under mild conditions it can deliver three or four units of heat for every unit of electricity it consumes. The advantage shrinks as the outdoor temperature falls, because the pump must lift heat across a larger temperature difference.',
    'For this reason, systems that draw heat from the ground can be especially efficient in cold climates. A few meters below the surface, the soil stays at a fairly steady temperature all year, warmer than winter air and cooler than summer air. Ground systems cost more to install, since pipes must be buried, but they keep their efficiency on the coldest days, when heating is most needed.',
  ],
  qs: [
    c('main', [1, 6], 3, 'The passage is mainly about',
      'how heat pumps use work to move heat from cooler places to warmer ones.', [
        ['why coffee cools faster in winter than in summer.', 'The coffee is an opening example of heat flowing from warm to cool.'],
        ['why electric heaters are more efficient than heat pumps.', 'Paragraph 5 says heat pumps can deliver more heat per unit of electricity.'],
        ['how refrigerants were invented and how their chemical makeup has changed over the years to reduce damage to the environment.', 'The history and chemistry of refrigerants are not discussed.'],
      ], 'The passage explains the principle (paragraph 1), the cycle (2 and 3), heating uses (4), efficiency (5) and ground systems (6).'),
    c('word', [1], 1, 'As used in paragraph 1, the word <i>defy</i> most nearly means',
      'appear to go against.', [
        ['explain in detail.', 'The refrigerant cycle explains the law later; defy describes how the refrigerator seems to break it.'],
        ['depend upon completely, without any exceptions.', 'The point is that the refrigerator seems to contradict the law, not rely on it.'],
        ['slowly weaken.', 'Nothing in the sentence suggests the law is weakening.'],
      ], 'A refrigerator seems to break the rule that heat flows only from warm to cool, though it really obeys the law by using work.'),
    c('rel', [2], 0, 'The author mentions sweat evaporating from skin (paragraph 2) in order to',
      'give a familiar example of evaporation absorbing heat.', [
        ['explain why refrigerators sometimes leak water onto the kitchen floor.', 'Leaking is never mentioned; the example is about cooling by evaporation.'],
        ['show that the human body works like a compressor.', 'Sweat illustrates evaporation, not compression.'],
        ['suggest that refrigerants are made from water.', 'The passage says refrigerants are chosen because they boil at low temperatures; it does not say they are water.'],
      ], 'Evaporating refrigerant absorbs heat and cools its surroundings, just as evaporating sweat cools skin.'),
    c('rel', [3], 2, 'According to paragraph 3, what is the role of the compressor in the cycle?',
      'It raises the vapor’s pressure and temperature so the vapor can release heat into warm surroundings.', [
        ['It lowers the refrigerant’s pressure so it can evaporate.', 'That is the job of the narrow valve.'],
        ['It turns the refrigerant directly into cold liquid without any further steps.', 'The vapor condenses in the second set of coils, and the valve then cools it.'],
        ['It creates heat from electricity, as an electric heater does.', 'Paragraph 5 contrasts heat pumps with electric heaters: heat pumps mainly move heat.'],
      ], 'Squeezing the vapor makes it hotter than the warm surroundings, so it can give off heat as it condenses.'),
    tf('infer', [4], 'T', 'A heat pump can collect heat from outdoor air even when that air is below freezing.',
      'Paragraph 4 says even cold air contains considerable thermal energy, and a heat pump extracts heat from outdoor air in winter.', {
        F: 'Paragraph 4 says heat can be found in freezing air, so the statement is not false.',
        N: 'Paragraph 4 addresses this directly, so there is enough information.',
      }),
    c('infer', [5], 3, 'Based on paragraph 5, an air-source heat pump would deliver the most heat per unit of electricity on',
      'a mild autumn day.', [
        ['the coldest night of winter.', 'Paragraph 5 says the advantage shrinks as outdoor temperatures fall.'],
        ['any day, because the outdoor temperature has no effect on how efficient a heat pump is.', 'Paragraph 5 says efficiency depends on the temperature difference.'],
        ['a day when it is switched to run as an electric heater.', 'The passage does not describe heat pumps switching to work like electric heaters.'],
      ], 'A smaller temperature difference means less lifting, so efficiency is highest in mild weather.'),
    c('main', [6], 0, 'Which sentence best states the main idea of paragraph 6?',
      'Ground systems cost more to install but stay efficient in very cold weather.', [
        ['Ground systems are cheaper to install than air systems.', 'Paragraph 6 says ground systems cost more, because pipes must be buried.'],
        ['The soil a few meters down is colder than winter air.', 'Paragraph 6 says the soil is warmer than winter air.'],
        ['Ground systems work only in summer, when they act as air conditioners and remove heat from a house.', 'Paragraph 6 stresses that ground systems keep their efficiency on the coldest days.'],
      ], 'The steady soil temperature keeps ground systems efficient in winter, though installation costs more.'),
    c('infer', [5, 6], 1, 'Which conclusion is best supported by paragraphs 5 and 6?',
      'Heat taken from the ground is lifted across a smaller temperature difference in winter than heat taken from the air.', [
        ['Heat pumps break the second law of thermodynamics.', 'Paragraph 1 explains that supplying work lets heat move this way without breaking the law.'],
        ['Electric heaters work better in cold climates than any kind of heat pump.', 'Paragraph 6 says ground systems keep their efficiency on the coldest days.'],
        ['The ground is the same temperature as the air in every season.', 'Paragraph 6 says the ground is warmer than winter air and cooler than summer air.'],
      ], 'Because winter soil is warmer than winter air, a ground system lifts heat across a smaller gap, which paragraph 5 says improves efficiency.'),
  ],
};

export const P20: Passage = {
  key: 'p20', title: 'A Glow Across the Room', area: 'history',
  paras: [
    'On a November evening in 1895, the German physicist Wilhelm Röntgen was experimenting in his laboratory at the University of Würzburg. He was passing electric current through a glass tube from which most of the air had been removed, a common setup for studying what were then called cathode rays. To block the visible glow from the tube, he had covered it with black cardboard. Yet a screen coated with a fluorescent chemical, lying some distance away, began to shine whenever the current was on.',
    'Röntgen knew that cathode rays could not travel far through air, so something else had to be reaching the screen. Over the following weeks he worked almost in secret, testing the new rays on every material he could find. Paper, wood, and even a thick book let them pass. Metals such as lead blocked them. Because the rays were invisible and their nature unknown, he called them X-rays, using the letter mathematicians use for an unknown quantity.',
    'One of his most famous images showed the bones of his wife’s hand, with her ring standing out as a dark band. Flesh had let the rays through more easily than bone, and the metal ring had stopped them almost completely. When Röntgen published his findings at the end of December, the image spread quickly. Within weeks, physicians in Europe and America were using X-rays to locate bullets and examine broken bones. Early in 1896, a dentist made one of the first X-ray images of teeth, although it required an exposure of about twenty-five minutes.',
    'Röntgen declined to patent his discovery, believing that it should benefit everyone. In 1901 he received the first Nobel Prize in Physics. Yet scientists did not yet understand what X-rays were. Only in 1912 did experiments show that they are a form of light with a very short wavelength, far shorter than anything the eye can see.',
    'The early enthusiasm also had a dark side. Because the rays seemed harmless, people exposed themselves freely. Researchers tested equipment on their own hands day after day, and decades later some shoe stores still used X-ray machines to fit customers. Within months of the discovery, reports of skin burns and hair loss appeared. Some early workers developed severe injuries, and several died of radiation-related cancers. These losses gradually led to protective measures such as lead shielding and limits on exposure.',
    'Modern dental radiography reflects those hard lessons. Exposure times are now a small fraction of a second, digital sensors need far less radiation than early photographic plates, and patients are shielded where appropriate. Each image is taken only when the information it provides is expected to outweigh its small risk. The same rays that once lit a screen across a dark laboratory now let clinicians find decay between teeth that no eye could see.',
  ],
  qs: [
    c('main', [1, 6], 2, 'Which statement best expresses the main idea of the passage?',
      'Röntgen’s accidental discovery of X-rays quickly changed medicine, though their dangers were learned only through harm.', [
        ['Röntgen became wealthy by patenting the X-ray machine.', 'Paragraph 4 says he declined to patent his discovery.'],
        ['X-rays were well understood when they were first discovered in 1895.', 'Paragraph 4 says their nature was not understood until 1912.'],
        ['Shoe stores were the first places to use X-rays safely.', 'Shoe-fitting machines are given as an example of careless use, not safe use.'],
      ], 'The passage traces the discovery, its rapid spread, the later understanding of X-rays, early injuries and today’s careful use.'),
    c('rel', [1, 2], 0, 'Why did Röntgen conclude that something other than cathode rays was reaching the screen?',
      'Cathode rays could not travel that far through air, yet the screen still glowed.', [
        ['The screen glowed only when the current was switched off.', 'Paragraph 1 says the screen shone whenever the current was on.'],
        ['The black cardboard was glowing brightly.', 'The cardboard was there to block the visible glow.'],
        ['Lead placed between the tube and the screen made the glow brighter.', 'Paragraph 2 says lead blocks the rays.'],
      ], 'Paragraph 2 says Röntgen knew cathode rays could not travel far through air, so something else had to be reaching the screen.'),
    c('word', [2], 3, 'As used in paragraph 2, the word <i>nature</i> most nearly means',
      'basic character.', [
        ['the outdoors.', 'That is a common meaning of nature, but here it refers to what the rays were.'],
        ['strength.', 'The point is that nobody knew what the rays were, not how strong they were.'],
        ['usefulness to physicians treating broken bones.', 'Medical uses came later; the word refers to what the rays actually were.'],
      ], 'Röntgen did not know what kind of thing the rays were, so he named them after the symbol for an unknown.'),
    c('infer', [3], 1, 'Based on paragraph 3, why did the ring appear as a dark band in the image of the hand?',
      'The metal stopped nearly all the rays, unlike flesh and bone.', [
        ['The ring was made of a fluorescent chemical.', 'The passage says the metal ring stopped the rays.'],
        ['The rays passed through the ring more easily than through flesh.', 'Paragraph 3 says the ring stopped the rays almost completely.'],
        ['Röntgen painted the ring black so that it would stand out clearly in the published image.', 'Nothing in the passage suggests the image was altered.'],
      ], 'Paragraph 3 explains that flesh let rays through most easily, bone less so, and the ring stopped them almost completely.'),
    tf('main', [3], 'N', 'The dentist who made one of the first X-ray images of teeth was a student of Röntgen.',
      'Paragraph 3 mentions the dental image and its long exposure, but it says nothing about who the dentist studied with.', {
        T: 'The passage does not connect the dentist to Röntgen, so it cannot show this is true.',
        F: 'The passage does not say who the dentist studied with, so it cannot show this is false either.',
      }),
    c('rel', [5], 3, 'According to paragraph 5, what led to protective measures such as lead shielding?',
      'Injuries and deaths among people exposed to the rays.', [
        ['Röntgen’s refusal to patent his discovery.', 'The patent decision is not linked to safety in the passage.'],
        ['The discovery in 1912 that X-rays are a form of light.', 'Paragraph 5 ties protective measures to the losses, not to that discovery.'],
        ['Complaints from shoe stores that their machines were too slow to fit customers properly.', 'Nothing in the passage says this.'],
      ], 'Paragraph 5 says skin burns, hair loss, injuries and deaths gradually led to shielding and limits on exposure.'),
    c('infer', [6], 2, 'Based on paragraph 6, a clinician deciding whether to take a dental X-ray would most likely consider',
      'whether the information gained is worth the small risk.', [
        ['whether the patient wants a souvenir image.', 'The paragraph says images are taken only when the information outweighs the risk.'],
        ['how long the exposure must be, since modern images take about twenty-five minutes to complete.', 'Twenty-five minutes was the exposure in 1896; today it is a fraction of a second.'],
        ['whether a photographic plate is available.', 'The paragraph says digital sensors have largely replaced plates.'],
      ], 'Paragraph 6 says each image is taken only when its information is expected to outweigh its small risk.'),
    c('main', [6], 0, 'Which sentence best states the main idea of paragraph 6?',
      'Today’s dental X-rays use far less radiation and are taken only when needed.', [
        ['Dental X-rays are no longer used.', 'The paragraph describes how they are used today.'],
        ['Dental X-rays carry no risk at all, so they can be taken as often as a patient likes.', 'The paragraph refers to their small risk.'],
        ['Modern dentists rely on photographic plates.', 'Digital sensors need far less radiation than plates.'],
      ], 'The paragraph lists short exposures, digital sensors and shielding, and says images are taken only when worthwhile.'),
  ],
};

export const P21: Passage = {
  key: 'p21', title: 'Beyond the Gumline', area: 'oral',
  paras: [
    'Bleeding gums are so common that many people ignore them. In most cases the cause is gingivitis, an inflammation of the gums triggered by plaque that collects along the gumline. The gums become red, swollen, and prone to bleeding during brushing. Gingivitis is reversible: when plaque is removed regularly, the tissue usually returns to health within a couple of weeks.',
    'If plaque remains, however, gingivitis can progress in some people to periodontitis, a more serious disease. In periodontitis, inflammation spreads below the gumline to the ligament that holds each tooth in its socket and to the surrounding bone. The gum begins to separate from the tooth, forming a gap called a pocket, where bacteria can thrive out of reach of a toothbrush. Over years, bone is lost, teeth loosen, and some may eventually be lost. Periodontitis is among the leading causes of tooth loss in adults.',
    'Much of the damage in periodontitis is caused not by bacteria directly but by the body’s own response to them. Immune cells release chemicals intended to fight infection, and when this response continues for months or years, those chemicals also break down connective tissue and bone. This helps explain why people with similar amounts of plaque can experience very different degrees of disease: the strength and regulation of the inflammatory response vary from person to person.',
    'Several factors increase risk. Smoking is one of the strongest, and it can also hide the disease, because it reduces blood flow to the gums and so masks the bleeding that would otherwise serve as a warning. Diabetes is another. People whose blood sugar is poorly controlled are more likely to develop severe periodontitis, and the relationship appears to run in both directions: several studies have found that treating periodontitis can produce a modest improvement in blood sugar control.',
    'Researchers have also found that people with periodontitis are more likely to have heart and blood vessel disease. Because inflamed gums bleed easily, bacteria from the mouth can enter the bloodstream, and the inflammation itself may affect the rest of the body. Yet an association is not proof that one condition causes the other. The two diseases share risk factors, including smoking, age, and diabetes, which could explain much of the link. Major reviews have concluded that the evidence does not yet show that treating gum disease prevents heart attacks.',
    'For dental hygienists, these findings strengthen the case for careful periodontal examinations. Measuring pocket depths with a thin probe, noting bleeding, and recording changes over time can reveal disease long before teeth loosen. Professional cleaning below the gumline removes plaque and calculus that patients cannot reach, and daily brushing and cleaning between the teeth help keep the problem from returning. Treatment can stop further loss, but bone that has already disappeared generally does not grow back on its own.',
  ],
  qs: [
    c('main', [1, 6], 1, 'The passage is mainly about',
      'how gum disease develops, what raises its risk, and how it relates to overall health.', [
        ['how to whiten teeth stained by smoking.', 'Smoking is discussed as a risk factor, not as a cause of stains.'],
        ['why gum disease has been proven to cause heart attacks.', 'Paragraph 5 says an association is not proof of cause.'],
        ['how dental hygienists measure the length of teeth with a thin probe during routine examinations of patients.', 'The probe measures pocket depths, and it is only one detail in paragraph 6.'],
      ], 'The passage moves from gingivitis to periodontitis, then to the body’s role, risk factors, links with other diseases and care.'),
    c('rel', [1, 2], 3, 'Which statement best describes how gingivitis differs from periodontitis?',
      'Gingivitis is reversible inflammation of the gums, while periodontitis damages the ligament and bone.', [
        ['Gingivitis is caused by plaque, while periodontitis has nothing to do with plaque.', 'Paragraph 2 says periodontitis can develop if plaque remains.'],
        ['Gingivitis causes tooth loss, while periodontitis causes only bleeding.', 'This reverses the two conditions.'],
        ['Gingivitis affects only smokers.', 'The passage describes gingivitis as very common and does not limit it to smokers.'],
      ], 'Paragraph 1 says gingivitis is reversible; paragraph 2 says periodontitis spreads to the ligament and bone and can lead to tooth loss.'),
    c('infer', [3], 0, 'Based on paragraph 3, why might two people with the same amount of plaque have very different gum disease?',
      'Their immune systems may respond to the bacteria with different strength and control.', [
        ['One of them must have brushed more often.', 'The question says they have the same amount of plaque.'],
        ['Plaque bacteria cause no damage in most people.', 'Paragraph 3 says the body’s response to the bacteria causes much of the damage, not that bacteria are harmless.'],
        ['Only one of them has bacteria in the mouth, while the other person’s mouth has been sterilized by daily brushing.', 'Both have plaque, which is made of bacteria.'],
      ], 'Paragraph 3 says the strength and regulation of the inflammatory response vary from person to person.'),
    c('rel', [4], 2, 'According to paragraph 4, smoking can hide gum disease because it',
      'reduces blood flow and so masks bleeding.', [
        ['kills the bacteria in plaque.', 'Nothing in the passage says this.'],
        ['makes the gums whiter.', 'The passage does not mention gum color.'],
        ['causes the teeth to loosen more slowly than usual, so patients do not notice that the disease is getting worse.', 'The passage links smoking to hidden bleeding, not to slower loosening.'],
      ], 'Less blood flow to the gums means less bleeding, which would otherwise warn of the disease.'),
    tf('rel', [4], 'T', 'According to several studies, treating periodontitis can slightly improve blood sugar control in people with diabetes.',
      'Paragraph 4 says several studies found that treating periodontitis can produce a modest improvement in blood sugar control.', {
        F: 'Paragraph 4 reports this finding, so the statement is not false.',
        N: 'Paragraph 4 addresses this directly, so there is enough information.',
      }),
    c('word', [5], 3, 'As used in paragraph 5, the word <i>association</i> most nearly means',
      'a tendency for two things to occur together.', [
        ['a club or organization.', 'That is another meaning of association, but here the word describes how two diseases are linked.'],
        ['proof that one thing causes another.', 'Paragraph 5 says an association is not proof of cause.'],
        ['a disease of the blood vessels.', 'The word describes the link between diseases, not a disease itself.'],
      ], 'People with periodontitis are more likely to have heart disease; the two tend to occur together.'),
    c('infer', [5], 1, 'Which conclusion is best supported by paragraph 5?',
      'Shared risk factors such as smoking might explain much of the link between gum and heart disease.', [
        ['Treating gum disease has been shown to prevent heart attacks.', 'Major reviews concluded the evidence does not yet show this.'],
        ['Bacteria from the mouth never enter the bloodstream.', 'Paragraph 5 says they can, because inflamed gums bleed easily.'],
        ['People with heart disease rarely have gum disease.', 'The paragraph says the two tend to occur together.'],
      ], 'Paragraph 5 notes that the diseases share risk factors, including smoking, age and diabetes, which could explain much of the link.'),
    c('main', [6], 2, 'Which sentence best states the main idea of paragraph 6?',
      'Careful examination and cleaning can detect gum disease early and stop it from getting worse.', [
        ['Lost bone grows back once the gums are cleaned.', 'Paragraph 6 says lost bone generally does not grow back on its own.'],
        ['Patients can remove all calculus at home.', 'Professional cleaning removes plaque and calculus patients cannot reach.'],
        ['Periodontal examinations are useful only after teeth have already loosened and begun to fall out.', 'The paragraph says exams can reveal disease long before teeth loosen.'],
      ], 'The paragraph describes measuring pockets, cleaning below the gumline and home care, and notes that treatment can stop further loss.'),
  ],
};

export const P22: Passage = {
  key: 'p22', title: 'The Sense of Balance', area: 'body',
  paras: [
    'Most people can name five senses, but standing upright depends on another that receives far less attention. Deep inside each inner ear, next to the spiral-shaped organ of hearing, lies the vestibular system, a set of fluid-filled structures that tell the brain how the head is moving and which way is down. People rarely notice this sense until something goes wrong with it.',
    'The vestibular system has two main parts. The first consists of three semicircular canals, curved tubes oriented roughly at right angles to one another, like the floor and two walls meeting at the corner of a room. Each canal is filled with fluid and has a swelling at its base containing a gel-like flap lined with sensory hair cells. When the head turns, the canal moves with it, but the fluid inside lags behind because of its inertia. The fluid pushes on the flap, bending the hairs and signaling the direction and speed of rotation. Because the three canals lie in different planes, together they can detect turning in any direction.',
    'The second part consists of two small chambers called otolith organs. Their sensory hairs are covered by a gel layer topped with tiny crystals of calcium carbonate. The crystals are denser than the surrounding fluid, so when the head tilts or the body speeds up in a straight line, they shift and bend the hairs. These organs sense gravity and straight-line acceleration, such as the lurch of an elevator starting upward.',
    'Signals from the vestibular system travel to the brain, where they are combined with information from the eyes and from sensors in the muscles and joints. One result is a reflex that keeps vision steady. When the head moves, the eyes automatically rotate the opposite way, so a person can read a sign while walking. Without this reflex, the world would seem to bounce with every step.',
    'When the senses disagree, trouble follows. A passenger reading in a moving car feels motion through the inner ear while the eyes report a still page. This mismatch is believed to cause motion sickness. Spinning rapidly and then stopping produces a different kind of dizziness: the fluid in the canals keeps swirling for a few moments after the body stops, so the brain receives a false signal that turning continues.',
    'Some balance disorders have surprisingly mechanical causes. In one common condition, crystals break loose from an otolith organ and drift into one of the semicircular canals. There they disturb the fluid whenever the head changes position, causing brief but intense spinning sensations, often when a person rolls over in bed. Doctors can often treat this condition by guiding the patient’s head through a series of positions that roll the loose crystals back out of the canal, without drugs or surgery.',
  ],
  qs: [
    c('main', [1, 6], 0, 'Which statement best expresses the main idea of the passage?',
      'Structures in the inner ear sense motion and gravity, and problems with them cause dizziness and imbalance.', [
        ['Hearing and balance are handled by the same spiral-shaped organ of the inner ear.', 'Paragraph 1 says the vestibular system lies next to the organ of hearing; they are separate.'],
        ['Motion sickness is caused by crystals in the semicircular canals.', 'Paragraph 5 links motion sickness to a mismatch between the senses.'],
        ['Humans have exactly five senses.', 'Paragraph 1 suggests the opposite: balance is another sense.'],
      ], 'The passage explains the canals and otolith organs, how the brain uses their signals, and what happens when they mislead.'),
    c('rel', [2], 3, 'The author compares the three semicircular canals to the floor and two walls at the corner of a room (paragraph 2) to show that the canals',
      'lie in three different planes.', [
        ['are flat rather than curved.', 'Paragraph 2 calls them curved tubes; the comparison is about their angles.'],
        ['are as large as the walls of a room.', 'The comparison is about direction, not size.'],
        ['are filled with air instead of fluid, much like an empty room.', 'Paragraph 2 says each canal is filled with fluid.'],
      ], 'Like a floor and two walls, the canals are set at right angles, which lets them detect turning in any direction.'),
    c('word', [2], 2, 'As used in paragraph 2, the word <i>lags</i> most nearly means',
      'falls behind.', [
        ['speeds ahead.', 'This is the opposite; the fluid moves later than the canal.'],
        ['leaks out.', 'Nothing leaves the canal; the fluid trails the canal’s motion.'],
        ['hardens into a gel.', 'The gel-like flap is separate from the fluid, which stays liquid.'],
      ], 'When the head turns, the fluid moves later than the canal because of its inertia.'),
    c('rel', [2, 3], 1, 'How do the otolith organs differ from the semicircular canals?',
      'They sense gravity and straight-line movement, while the canals sense turning.', [
        ['They are filled with air, while the canals are filled with fluid.', 'Paragraph 3 describes the otolith hairs as surrounded by fluid.'],
        ['They contain no sensory hair cells at all.', 'Paragraph 3 says they have sensory hairs covered by a gel layer.'],
        ['They are part of the organ of hearing, while the canals are part of the vestibular system.', 'Paragraph 3 says the otolith organs are the second part of the vestibular system.'],
      ], 'Paragraph 2 says the canals signal rotation; paragraph 3 says the otolith organs sense gravity and straight-line acceleration.'),
    tf('infer', [3], 'N', 'The crystals in the otolith organs grow larger as a person ages.',
      'Paragraph 3 describes the crystals and how they bend the hairs, but it says nothing about changes with age.', {
        T: 'The passage never discusses how the crystals change with age.',
        F: 'The passage gives no information about aging, so it cannot show this is false.',
      }),
    c('infer', [4], 0, 'Based on paragraph 4, a person whose eye-steadying reflex did not work would most likely',
      'see the world appear to jump while walking.', [
        ['be unable to hear.', 'The reflex involves vision, not hearing.'],
        ['feel dizzy only when lying still in bed.', 'The reflex works during head movement; the passage links its loss to unsteady vision while moving.'],
        ['read a sign more easily while walking, because the eyes would no longer need to rotate.', 'The reflex is what makes reading while walking possible.'],
      ], 'Paragraph 4 says that without this reflex the world would seem to bounce with every step.'),
    c('rel', [5], 2, 'According to paragraph 5, why does a person feel dizzy after spinning and then stopping?',
      'The canal fluid keeps moving, falsely signaling that turning continues.', [
        ['The eyes report motion while the inner ear reports stillness.', 'That kind of mismatch is linked to reading in a car, not to stopping after spinning.'],
        ['Crystals break loose and drift into the canals.', 'That describes the condition in paragraph 6, not ordinary dizziness.'],
        ['The otolith organs stop working for several hours, so the brain no longer knows which way is down.', 'Nothing in the passage says the otolith organs stop working.'],
      ], 'Paragraph 5 says the fluid keeps swirling after the body stops, so the brain thinks turning continues.'),
    c('main', [6], 3, 'Which sentence best states the main idea of paragraph 6?',
      'Loose crystals in a canal can cause spinning spells, which can often be treated by moving the head.', [
        ['Most balance disorders require surgery.', 'Paragraph 6 describes a treatment without drugs or surgery.'],
        ['Rolling over in bed damages the inner ear.', 'Rolling over triggers symptoms; it is not described as causing damage.'],
        ['Loose crystals improve a person’s sense of balance.', 'They cause intense spinning sensations.'],
      ], 'The paragraph explains a common condition caused by loose crystals and its treatment with head positions.'),
  ],
};
