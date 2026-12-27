// Passages 11-14 (written for Dolphin Preparation).
import type { Passage } from '../types';
import { c, tf } from './author';

export const P11: Passage = {
  key: 'p11', title: 'The Partners Beneath the Soil', area: 'life',
  paras: [
    'When people picture a plant taking in water and nutrients, they usually imagine roots doing the work alone. For most land plants, that picture is incomplete. Roughly four out of five plant species form partnerships with fungi in their roots, an arrangement known as mycorrhiza, from Greek words meaning fungus and root. In many cases the fungus does a large share of the gathering.',
    'The fungal partner grows as a network of threads called hyphae, each far thinner than the finest root hair. Because the hyphae are so thin, a given amount of fungal material can spread through much more soil than the same amount of root could. The threads reach into tiny spaces between soil particles and extend well beyond the zone that roots have already drained. They are especially good at collecting phosphorus, a nutrient that moves very slowly through soil and is quickly used up near a root.',
    'The exchange runs in both directions. The fungus passes phosphorus, nitrogen, and water to the plant, and the plant supplies the fungus with sugars made by photosynthesis. The cost to the plant is real: estimates suggest that some plants send a tenth or more of the carbon they fix to their fungal partners. Plants appear able to adjust this flow, sending more carbon to fungi that deliver more nutrients, though how they do so is still being studied.',
    'Two main forms of the partnership are common. In the more widespread form, found in most crops and grasses, the hyphae enter the root cells themselves and form tiny branched structures where nutrients are traded. In the other, typical of many forest trees such as pines and oaks, the fungus wraps the outside of the root in a dense sheath and grows between, but not into, the root cells. Many of the mushrooms seen on a forest floor are the reproductive bodies of such fungi.',
    'The partnership is ancient. Fossils of some of the earliest land plants, about 400 million years old, contain fungal structures that closely resemble those of modern mycorrhizae. Many scientists believe these alliances helped plants colonize dry land, where soils were thin and nutrients were hard to obtain.',
    'Some popular accounts go further, describing forests as linked by a fungal internet through which trees share food and warnings. Researchers have shown that fungal networks can connect neighboring plants, but how much material actually moves between trees, and whether it makes a real difference to their survival, is debated. Meanwhile, the partnership has practical importance. When farmers apply large amounts of phosphorus fertilizer, plants often form fewer fungal connections, since they can obtain the nutrient without help. Some researchers are now asking whether crops could be grown with less fertilizer by encouraging these underground partners instead.',
  ],
  qs: [
    c('main', [1, 6], 1, 'Which statement best expresses the main idea of the passage?',
      'Most land plants depend on root fungi that trade soil nutrients for sugars, a partnership with a long history and practical uses.', [
        ['Plant roots gather water and nutrients without help from any other organism.', 'Paragraph 1 says this picture is incomplete for most land plants.'],
        ['Forests are linked by a fungal internet through which trees share warnings.', 'Paragraph 6 says this popular claim is debated; it is not the author’s main point.'],
        ['Phosphorus fertilizer is the best way to help crops grow.', 'Paragraph 6 raises the possibility of using less fertilizer, not more.'],
      ], 'The passage explains what mycorrhizae are, how the exchange works, its forms and history, and why it matters today.'),
    c('rel', [2], 3, 'According to paragraph 2, hyphae are better than roots at reaching nutrients mainly because they',
      'are so thin that the same amount of material spreads through much more soil.', [
        ['produce sugars that dissolve phosphorus in the soil.', 'The fungus receives sugars from the plant; it does not make them, and dissolving phosphorus is not mentioned.'],
        ['grow only in the zone that roots have already drained.', 'Paragraph 2 says hyphae extend beyond that zone.'],
        ['move phosphorus quickly through the soil toward the plant’s roots, so the roots never run short of it.', 'Paragraph 2 says phosphorus moves very slowly through soil; the hyphae reach it rather than moving it through the soil.'],
      ], 'Thin threads cover far more soil for the same amount of material and reach tiny spaces and soil that roots have not drained.'),
    c('word', [3], 0, 'As used in paragraph 3, the word <i>fix</i> most nearly means',
      'capture and build into their own compounds.', [
        ['repair.', 'That is a common meaning of fix, but plants are not repairing carbon; they are taking it in through photosynthesis.'],
        ['attach firmly in one place.', 'The sentence is about the carbon plants obtain, not about attaching anything.'],
        ['lose.', 'Plants gain carbon through photosynthesis; some of it is then sent to the fungus.'],
      ], 'In photosynthesis plants take in carbon and build it into sugars; that captured carbon is what they fix.'),
    c('infer', [3], 2, 'Based on paragraph 3, a fungus that delivered very few nutrients to its plant would most likely',
      'receive less sugar from the plant.', [
        ['receive more sugar, to help it grow and improve.', 'Paragraph 3 says plants appear to send more carbon to fungi that deliver more, which suggests the reverse.'],
        ['begin supplying the plant with sugar instead.', 'The passage never describes the fungus supplying sugar.'],
        ['be unaffected, because plants share carbon equally among all their fungal partners.', 'Paragraph 3 says plants appear able to adjust the flow, so the share is not equal.'],
      ], 'If plants send more carbon to fungi that deliver more nutrients, a fungus that delivers little would likely get less.'),
    c('rel', [4], 1, 'How does the partnership typical of pines and oaks differ from the more widespread form (paragraph 4)?',
      'The fungus wraps the root and grows between its cells instead of entering them.', [
        ['The fungus takes sugars from the tree without giving anything back.', 'Paragraph 4 describes both forms as partnerships; neither is one-sided.'],
        ['It occurs mainly in crops and grasses rather than in trees.', 'That describes the more widespread form, not the form typical of forest trees.'],
        ['The fungus produces the mushrooms that pines and oaks use to spread their seeds across the forest floor.', 'The mushrooms are the fungi’s own reproductive bodies; they do not spread the trees’ seeds.'],
      ], 'In the common form hyphae enter root cells; in the tree form the fungus forms a sheath and grows between, not into, the cells.'),
    tf('infer', [5], 'F', 'Mycorrhizal partnerships appeared only after flowering plants had spread across the land.',
      'Paragraph 5 says fossils of some of the earliest land plants, about 400 million years old, contain structures like modern mycorrhizae.', {
        T: 'The fossil evidence in paragraph 5 shows the partnership existed in the earliest land plants.',
        N: 'Paragraph 5 gives enough information: the partnership is as old as some of the earliest land plants.',
      }),
    c('main', [6], 3, 'What is the author’s attitude toward the idea of a fungal internet linking forests (paragraph 6)?',
      'cautious, noting that connections exist but their importance is unsettled', [
        ['enthusiastic, treating it as proven that trees share food and warnings', 'The author says how much moves between trees, and whether it matters, is debated.'],
        ['dismissive, claiming that fungal networks never connect plants', 'The author says researchers have shown networks can connect neighboring plants.'],
        ['uninterested, because the idea has nothing to do with mycorrhizae', 'The idea is about the same fungal networks the passage describes.'],
      ], 'The author accepts that networks can connect plants but points out that the amount shared and its effect are debated.'),
    c('infer', [6], 0, 'Based on paragraph 6, which result would researchers most likely expect in a field that receives little phosphorus fertilizer?',
      'Crop roots form more connections with fungi than in heavily fertilized fields.', [
        ['Crop roots form no fungal connections at all.', 'Paragraph 6 says heavy fertilizer is what reduces connections; low fertilizer should not eliminate them.'],
        ['The fungi stop collecting phosphorus.', 'Nothing suggests fungi stop collecting phosphorus when less fertilizer is applied.'],
        ['Crops grow faster because they no longer need to send any carbon to fungi.', 'With less fertilizer, crops would rely more on fungi and keep paying them in carbon.'],
      ], 'Plants form fewer fungal connections when they can get phosphorus from fertilizer, so with little fertilizer they should form more.'),
  ],
};

export const P12: Passage = {
  key: 'p12', title: 'Oases in the Dark', area: 'earth',
  paras: [
    'In 1977, scientists diving in a small research submarine near the Galápagos Islands expected to find hot water seeping from the seafloor. They did find it, more than two kilometers down. What they had not expected was life: dense clusters of clams, mussels, and tall tubeworms crowded around the vents in a part of the ocean that had been thought to be nearly barren.',
    'Hydrothermal vents form along the boundaries where plates of Earth’s crust are pulling apart. Cold seawater seeps down through cracks in the young rock and is heated by magma not far below. The water can reach temperatures above 350 degrees Celsius, yet it does not boil, because the weight of the overlying ocean keeps it under enormous pressure. As it heats, the water dissolves metals and sulfur from the surrounding rock, then rises back to the seafloor.',
    'When this hot, mineral-rich fluid meets near-freezing seawater, the dissolved minerals come out of solution almost instantly. Dark particles of metal sulfides billow upward like smoke, giving some vents the name black smokers. Over time, the minerals build chimneys that can grow several stories tall. Similar ancient deposits, now found on land, have been mined for copper and zinc.',
    'The animals at vents could not depend on the usual food source of the deep sea, a slow rain of material sinking from sunlit waters far above. Instead, the community rests on bacteria that obtain energy from chemicals in the vent fluid, especially hydrogen sulfide, a compound poisonous to most animals. The bacteria use this chemical energy to build sugars from carbon dioxide, a process called chemosynthesis. In place of sunlight, the base of this food web runs on the chemistry of the planet’s interior.',
    'Some vent animals have formed remarkably close partnerships with these bacteria. Adult giant tubeworms have no mouth or gut. Young tubeworms do have a simple mouth and gut, which they appear to lose once the bacteria have settled inside them. Instead, a specialized organ inside the worm houses billions of bacteria, and the worm’s red plume absorbs oxygen and hydrogen sulfide from the water and delivers them to its partners. The bacteria, in turn, produce the food on which the worm lives.',
    'Vents are not permanent. Shifts in the crust can shut off the flow of hot fluid within years or decades, and the community around a vent then dies. New vents open elsewhere along the ridge, and young animals drifting in the current colonize them. The discovery of these communities also changed scientific thinking about where life might exist. Some researchers propose that life on Earth may have begun at vents, and others have suggested that similar environments could exist beneath the ice of moons such as Jupiter’s Europa.',
  ],
  qs: [
    c('main', [1, 6], 0, 'The passage is mainly about',
      'how deep-sea vents form and how their communities survive without sunlight.', [
        ['how small submarines are designed to dive safely more than two kilometers below the ocean surface.', 'The submarine is mentioned only in passing; the passage is about what was found.'],
        ['how copper and zinc are mined from deposits on land.', 'Mining is a single detail in paragraph 3.'],
        ['why life on Earth definitely began at hydrothermal vents.', 'Paragraph 6 presents this only as a proposal some researchers make.'],
      ], 'The passage explains how vents form (paragraphs 2 and 3), how their food webs run on chemical energy (4 and 5), and what that means (6).'),
    c('rel', [2], 2, 'According to paragraph 2, the water at hydrothermal vents does not boil because',
      'the pressure of the ocean above it is very high.', [
        ['it is cooled by near-freezing seawater before it reaches 100 degrees Celsius.', 'Paragraph 2 says the water reaches more than 350 degrees Celsius.'],
        ['the dissolved metals and sulfur keep it from heating.', 'The passage says the water dissolves minerals as it heats; the minerals are not said to stop heating.'],
        ['it never comes near the magma below the seafloor.', 'Paragraph 2 says the water is heated by magma not far below.'],
      ], 'Paragraph 2 says the weight of the overlying ocean keeps the water under enormous pressure, so it stays liquid.'),
    c('word', [3], 3, 'As used in paragraph 3, the word <i>billow</i> most nearly means',
      'rise in swelling clouds.', [
        ['sink slowly.', 'The particles move upward, like smoke.'],
        ['dissolve.', 'The particles are coming out of solution, the opposite of dissolving.'],
        ['harden into rock right away, forming the chimneys that can grow several stories tall.', 'The chimneys build over time; billow describes the smoke-like clouds rising.'],
      ], 'The particles rise in clouds that look like smoke, which is how black smokers got their name.'),
    c('infer', [4], 1, 'Based on paragraph 4, which change would most threaten a vent community?',
      'The vent stops releasing fluid that contains hydrogen sulfide.', [
        ['Less material sinks from the sunlit waters far above.', 'The vent community does not depend on sinking material.'],
        ['Clouds block sunlight over the surface of the ocean for weeks.', 'The vent food web does not use sunlight.'],
        ['The amount of carbon dioxide in the water rises slightly near the vent.', 'Bacteria use carbon dioxide to build sugars, so a rise would not threaten them.'],
      ], 'The food web rests on bacteria that get their energy from chemicals such as hydrogen sulfide in the vent fluid.'),
    tf('infer', [5], 'T', 'An adult giant tubeworm depends on bacteria living inside its body for its food.',
      'Paragraph 5 says adult tubeworms have no mouth or gut and that bacteria inside a special organ produce the food the worm lives on.', {
        F: 'The passage says exactly this in paragraph 5, so the statement is not false.',
        N: 'Paragraph 5 describes this relationship directly, so there is enough information.',
      }),
    c('rel', [5], 2, 'What role does the tubeworm’s red plume play in its partnership with bacteria (paragraph 5)?',
      'It gathers oxygen and hydrogen sulfide from the water and supplies them to the bacteria.', [
        ['It catches food particles drifting in the water.', 'Adult tubeworms have no mouth or gut; their food comes from the bacteria.'],
        ['It produces sugars from carbon dioxide.', 'The bacteria, not the plume, make the food by chemosynthesis.'],
        ['It protects the worm from the heat of the vent.', 'The passage never says the plume protects against heat.'],
      ], 'The plume absorbs oxygen and hydrogen sulfide and delivers them to the bacteria, which make the worm’s food in return.'),
    c('main', [6], 0, 'Which sentence best states the main idea of paragraph 6?',
      'Vent communities are short-lived, but their discovery widened ideas about where life can exist.', [
        ['Vent communities survive unchanged for millions of years.', 'Paragraph 6 says vents can shut off within years or decades.'],
        ['Scientists have found life beneath the ice of Europa.', 'The paragraph says only that similar environments could exist there.'],
        ['Young vent animals cannot reach new vents.', 'Paragraph 6 says drifting young animals colonize new vents.'],
      ], 'The paragraph explains that individual vents die out and new ones are colonized, then notes how vents changed thinking about life elsewhere.'),
    c('infer', [6], 3, 'Based on paragraph 6, why might a vent community be found where no community existed a few years earlier?',
      'A new vent opened, and drifting young animals settled there.', [
        ['Adult tubeworms crawled there from an old vent.', 'The passage says young animals drifting in the current colonize new vents.'],
        ['Sunlight reached that part of the seafloor for the first time.', 'Vents are far too deep for sunlight, and the community does not need it.'],
        ['Shifts in the crust shut off the flow of hot fluid there, which allowed animals to move in.', 'When the flow shuts off, the community dies; new communities form where vents open.'],
      ], 'New vents open along the ridge and are colonized by young animals carried by the current.'),
  ],
};

export const P13: Passage = {
  key: 'p13', title: 'Why the Sky Is Blue', area: 'physical',
  paras: [
    'Sunlight looks white, but it is a mixture of all the colors of the rainbow, each corresponding to a different wavelength. Red light has the longest wavelength the eye can see, and violet the shortest, with blue near the violet end. When sunlight enters the atmosphere, it meets countless molecules of nitrogen and oxygen. These molecules are far smaller than the wavelength of visible light, and they redirect a small part of the light in every direction, a process called scattering.',
    'In the nineteenth century, the British physicist Lord Rayleigh showed that scattering by such small particles depends strongly on wavelength. Shorter wavelengths are scattered much more than longer ones; blue light is scattered several times more strongly than red. As sunlight crosses the atmosphere, blue light is therefore sent off in all directions, while most of the red and yellow light continues straight on. When we look at any part of the sky away from the sun, we see this scattered light arriving from every direction, and it looks blue.',
    'This explanation raises an obvious question. If shorter wavelengths scatter most, why is the sky not violet? Several factors combine. Sunlight contains less violet than blue to begin with, and some violet is absorbed high in the atmosphere. Most important, the human eye is much less sensitive to violet than to blue, so the mixture of scattered colors that reaches us is perceived as sky blue.',
    'Scattering also explains the colors of sunrise and sunset. When the sun is low, its light must travel through far more air to reach an observer than when it is overhead. Along that long path, most of the blue is scattered out of the beam. The light that remains is dominated by orange and red, which color the sun and the clouds it lights.',
    'Clouds themselves are white for a different reason. Cloud droplets are much larger than gas molecules, comparable to or larger than the wavelengths of visible light. Particles of this size scatter all colors about equally, so the light they send toward us stays white. A heavy haze of fine dust or smoke can likewise turn a blue sky pale or gray.',
    'The same physics produces different skies elsewhere. Mars has a thin atmosphere filled with fine reddish dust, so its daytime sky usually looks pale tan rather than blue. At sunset on Mars, however, the region around the sun can take on a bluish glow, because the dust there scatters blue light forward toward the observer. Images sent back by robotic rovers have shown this reversal of the familiar pattern, a reminder that the color of a sky depends on what the air contains as well as on the light passing through it.',
  ],
  qs: [
    c('main', [1, 6], 2, 'Which statement best expresses the main idea of the passage?',
      'The colors of skies, sunsets, and clouds depend on how particles of different sizes scatter light.', [
        ['The sky is blue because the atmosphere is made mostly of blue-colored nitrogen and oxygen.', 'The gases are not described as blue; they scatter blue light more than red.'],
        ['Lord Rayleigh was the first person to observe a sunset on Mars.', 'Rayleigh lived in the nineteenth century; images of Mars came much later from rovers.'],
        ['Violet light does not exist in sunlight.', 'Paragraph 3 says sunlight contains less violet than blue, not none.'],
      ], 'Each paragraph applies scattering to a different case: the blue sky, the missing violet, sunsets, clouds and the sky of Mars.'),
    c('rel', [2], 0, 'According to paragraph 2, we see blue when looking away from the sun because',
      'blue light scattered by air molecules reaches our eyes from every direction.', [
        ['red light is absorbed by nitrogen and oxygen before it reaches the ground.', 'Paragraph 2 says most red light continues straight on; it is not absorbed.'],
        ['the sun gives off mostly blue light.', 'Paragraph 1 says sunlight is a mixture of all colors.'],
        ['blue light travels in a straight line from the sun, while all the other colors bend away from the observer.', 'This reverses the paragraph: blue is the color that is sent off in all directions.'],
      ], 'Blue light is scattered in all directions by air molecules, so any part of the sky away from the sun sends blue light to our eyes.'),
    c('infer', [3], 3, 'Based on paragraph 3, if human eyes were as sensitive to violet as to blue, the sky would most likely look',
      'more violet than it does now.', [
        ['red, because red light would be scattered more.', 'Eye sensitivity does not change how light is scattered.'],
        ['white, like a cloud.', 'Clouds are white because of large droplets, not because of eye sensitivity.'],
        ['exactly the same, because how sensitive our eyes are has no effect on the color we perceive.', 'Paragraph 3 calls eye sensitivity the most important reason the sky does not look violet.'],
      ], 'The main reason we do not see a violet sky is our low sensitivity to violet; with greater sensitivity, the scattered violet would show more.'),
    c('word', [3], 1, 'As used in paragraph 3, the word <i>perceived</i> most nearly means',
      'seen or understood by the senses.', [
        ['scattered.', 'Scattering happens in the air; perceived refers to how our eyes and brain register the light.'],
        ['absorbed high in the atmosphere.', 'Absorption is a separate factor mentioned earlier in the paragraph.'],
        ['made brighter.', 'The word is about how the color appears to us, not about brightness.'],
      ], 'The mixture of colors reaching us is registered by our eyes as sky blue, which is what perceived means here.'),
    tf('rel', [4], 'N', 'Sunsets are more colorful over the ocean than over land.',
      'Paragraph 4 explains why sunsets are orange and red, but it never compares sunsets over the ocean and over land.', {
        T: 'The passage gives no information about sunsets over water compared with land.',
        F: 'The passage gives no information about sunsets over water compared with land, so it cannot show this is false.',
      }),
    c('rel', [4, 5], 3, 'How does the explanation for white clouds (paragraph 5) differ from the explanation for orange sunsets (paragraph 4)?',
      'Clouds depend on the size of the particles, while sunsets depend on how far the light travels through air.', [
        ['Clouds scatter only blue light, while sunsets scatter only red light.', 'Paragraph 5 says cloud droplets scatter all colors about equally.'],
        ['Clouds are explained by eye sensitivity, while sunsets are explained by absorption.', 'Neither paragraph relies on those factors; those appear in paragraph 3.'],
        ['Clouds contain violet light, while sunsets contain none.', 'Neither paragraph says this.'],
      ], 'Paragraph 5 says large droplets scatter all colors equally; paragraph 4 says a long path through air scatters the blue out of sunlight.'),
    c('main', [5], 0, 'Which sentence best states the main idea of paragraph 5?',
      'Large particles such as cloud droplets scatter all colors equally, so they look white.', [
        ['Clouds are white because they are made of gas molecules.', 'Paragraph 5 says cloud droplets are much larger than gas molecules.'],
        ['Dust and smoke make the sky a deeper blue.', 'The paragraph says haze turns the sky pale or gray.'],
        ['Clouds absorb all the blue light that passes through them, so only white light is left.', 'The paragraph says droplets scatter all colors about equally, not that they absorb blue.'],
      ], 'Droplets comparable to or larger than visible wavelengths scatter all colors about equally, so the light stays white.'),
    c('infer', [6], 1, 'The example of Mars in paragraph 6 mainly supports the idea that',
      'what a planet’s air contains affects the color of its sky.', [
        ['Mars receives no blue light from the sun.', 'The bluish sunset glow on Mars shows that blue light is present.'],
        ['Rayleigh’s explanation is wrong for Earth.', 'The paragraph says the same physics applies; Mars differs because of its dust.'],
        ['sunsets on every planet are orange and red, just as they are on Earth when the sun is low.', 'Sunsets on Mars can have a bluish glow, which the paragraph calls a reversal.'],
      ], 'The last sentence says the color of a sky depends on what the air contains; Mars’s dust gives it a tan sky and blue sunsets.'),
  ],
};

export const P14: Passage = {
  key: 'p14', title: 'The Broad Street Pump', area: 'history',
  paras: [
    'In late August 1854, cholera struck the Soho district of London with terrifying speed. Within about ten days, more than five hundred people living within a few streets of one another had died. Most physicians of the time believed that cholera, like many other diseases, spread through miasma, a poisonous vapor rising from filth and decaying matter. By this view, the outbreak reflected the foul air of a crowded, poorly drained neighborhood.',
    'John Snow, a London physician known for his work on anesthesia, doubted this explanation. Cholera attacked the intestines, causing severe diarrhea, and Snow reasoned that a disease of the gut was more likely to enter the body through something swallowed than through something breathed. Five years earlier he had published an essay arguing that cholera spread through water contaminated with waste. The Soho outbreak gave him a chance to test the idea.',
    'Snow obtained records of the deaths and visited the neighborhood, questioning families. When he marked each death on a street map, the cases clustered around a public water pump on Broad Street. The exceptions proved as revealing as the cluster. Workers at a nearby brewery, who were given beer and had their own well, were largely spared. So were residents of a workhouse that had its own water supply. Meanwhile, a woman living miles away died after having water from the Broad Street pump delivered to her home because she preferred its taste.',
    'Snow presented his evidence to local officials, and on September 8 they removed the handle from the pump. The outbreak was already declining by then, partly because many residents had fled, so the removal alone cannot be credited with ending it. Later investigation found that a cesspool only a few feet from the well had been leaking into it.',
    'Snow also gathered a second, broader line of evidence. In parts of south London, two water companies supplied houses on the same streets. One drew water from the Thames downstream of sewage outlets, the other from a cleaner source upstream. Snow found that households served by the first company suffered many times more cholera deaths than those served by the second. Because the customers of the two companies were otherwise similar, the water supply stood out as the key difference.',
    'Many authorities remained unconvinced during Snow’s lifetime, and miasma theory faded only gradually. Not until 1883 did Robert Koch identify the bacterium that causes cholera, confirming the waterborne route Snow had proposed. Today Snow is often called a founder of epidemiology, the study of how disease spreads in populations, and his map of Broad Street is reproduced in textbooks. His most lasting contribution may be his method: comparing groups that differ in only one important respect to identify the cause of a disease.',
  ],
  qs: [
    c('main', [2, 6], 3, 'Which statement best expresses the main idea of the passage?',
      'John Snow used careful comparisons of where and how people got their water to show that cholera spread through contaminated water.', [
        ['The 1854 Soho outbreak was caused by foul air from crowded streets.', 'This is the miasma view that Snow’s evidence challenged.'],
        ['Removing the pump handle immediately ended the cholera outbreak.', 'Paragraph 4 says the outbreak was already declining and the removal alone cannot be credited.'],
        ['Robert Koch drew the first map of cholera deaths in London.', 'Snow made the map; Koch later identified the bacterium.'],
      ], 'The passage presents Snow’s reasoning, his map, his comparison of water companies and the method he left behind.'),
    c('rel', [2], 1, 'According to paragraph 2, why did Snow doubt that cholera spread through the air?',
      'A disease that attacks the gut seemed more likely to be swallowed than breathed.', [
        ['He had seen the bacterium that causes cholera under a microscope.', 'Paragraph 6 says the bacterium was identified only in 1883, by Koch.'],
        ['His work on anesthesia had shown that gases cannot carry disease.', 'The passage mentions his anesthesia work only to say what he was known for.'],
        ['Officials had already removed the handle of the Broad Street pump.', 'That happened later, after Snow presented his evidence.'],
      ], 'Paragraph 2 says Snow reasoned that a disease of the intestines more likely entered through something swallowed.'),
    c('infer', [3], 0, 'The author mentions the woman who lived miles away (paragraph 3) because her death',
      'linked the disease to the pump’s water rather than to the neighborhood’s air.', [
        ['showed that cholera could spread through the air over long distances.', 'She drank water from the pump; her case points to the water, not to air.'],
        ['proved that brewery workers were protected by drinking beer.', 'The brewery workers are a separate example.'],
        ['showed that the Broad Street water tasted worse than water from other pumps.', 'She preferred its taste, so this choice gets the detail backward.'],
      ], 'She did not breathe Soho’s air, but she drank Broad Street water and died, which supports Snow’s water explanation.'),
    c('word', [3], 2, 'As used in paragraph 3, the word <i>spared</i> most nearly means',
      'left unharmed.', [
        ['given extra.', 'Spare can mean extra, but here the workers escaped the disease.'],
        ['punished.', 'This is close to the opposite of the meaning here.'],
        ['moved to a different neighborhood so that they would be safe from the outbreak.', 'The workers stayed at the brewery; they simply avoided the disease.'],
      ], 'The brewery workers largely escaped cholera, so they were left unharmed.'),
    tf('main', [4], 'F', 'The cholera outbreak was still growing quickly when officials removed the handle from the Broad Street pump.',
      'Paragraph 4 says the outbreak was already declining by the time the handle was removed.', {
        T: 'The passage says the opposite: the outbreak was already declining.',
        N: 'Paragraph 4 does address this, so there is enough information.',
      }),
    c('rel', [5], 3, 'Why was it important to Snow’s argument that the customers of the two water companies were otherwise similar (paragraph 5)?',
      'It meant the water supply was the main difference that could explain the death rates.', [
        ['It showed that both companies drew water from the same place.', 'Paragraph 5 says one drew downstream of sewage and the other upstream.'],
        ['It proved that cholera spread through foul air.', 'Snow’s comparison pointed to water, not air.'],
        ['It showed that the second company’s customers lived much farther from the Thames.', 'The houses were on the same streets.'],
      ], 'When groups differ in only one important respect, that difference stands out as the likely cause.'),
    c('infer', [6], 1, 'Which conclusion is best supported by paragraph 6?',
      'Snow’s method of comparison can be used to study other diseases as well.', [
        ['Snow’s ideas were widely accepted as soon as he published his map.', 'Paragraph 6 says many authorities remained unconvinced during his lifetime.'],
        ['Koch disproved Snow’s idea that cholera spreads through water.', 'Koch’s discovery confirmed the waterborne route.'],
        ['Miasma theory disappeared completely in 1854.', 'Paragraph 6 says miasma theory faded only gradually.'],
      ], 'The author says Snow’s most lasting contribution may be his method, comparing groups to find the cause of a disease, which applies beyond cholera.'),
    c('main', [4], 2, 'Which sentence best states the main idea of paragraph 4?',
      'The pump handle was removed, but other factors also helped end the outbreak.', [
        ['Officials refused to act on Snow’s evidence.', 'Paragraph 4 says officials removed the handle after Snow presented his evidence.'],
        ['The Broad Street well was never contaminated.', 'Investigators found a cesspool leaking into it.'],
        ['Most residents of Soho stayed in their homes throughout the outbreak, drinking only water from the pump.', 'Paragraph 4 says many residents had fled.'],
      ], 'The handle was removed on September 8, but the outbreak was already declining, partly because many residents had left.'),
  ],
};
