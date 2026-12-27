// Passages 23-26 (written for Dolphin Preparation).
import type { Passage } from '../types';
import { c, tf } from './author';

export const P23: Passage = {
  key: 'p23', title: 'When Reefs Turn White', area: 'life',
  paras: [
    'A healthy coral reef is one of the most colorful places on Earth, yet much of that color does not belong to the coral animals themselves. Reef-building corals are colonies of small animals called polyps, relatives of jellyfish and sea anemones, that build skeletons of limestone over many generations. Living inside the tissues of most of these polyps are microscopic algae. The algae give corals much of their color, and they do far more than decorate.',
    'The partnership is the foundation of the reef. Through photosynthesis, the algae produce sugars and other compounds, and they pass most of this food to their coral hosts. In many species, the algae supply the large majority of the coral’s energy. In return, the coral provides the algae with shelter, a place in the sunlit shallows, and nutrients from its own wastes. This exchange allows reefs to flourish in tropical waters that are clear precisely because they contain few nutrients.',
    'The partnership is sensitive to temperature. When seawater stays even one or two degrees Celsius above its usual summer maximum for several weeks, the relationship begins to break down. Under heat stress, the algae’s photosynthetic machinery is damaged and starts producing harmful byproducts. The coral responds by expelling the algae or the algae die. Without them, the coral’s tissue becomes nearly transparent, and the white limestone skeleton shows through. This loss is called bleaching.',
    'A bleached coral is not necessarily dead. If temperatures return to normal within a few weeks, the coral can regain algae from the surrounding water or from the few that remained, and its color and health may recover. But while bleached, the coral is starving. If the heat lasts too long, the coral may die from lack of energy or from disease, and the reef it built begins to erode. Repeated bleaching gives corals little time to recover between events.',
    'Large-scale bleaching was rarely reported before the 1980s. Since then, mass events affecting reefs across entire ocean regions have become more frequent as ocean temperatures have risen. Some reefs, including parts of Australia’s Great Barrier Reef, bleached severely in consecutive years. Scientists now monitor sea-surface temperatures by satellite and issue warnings when heat stress builds, allowing researchers and reef managers to prepare and to document how each reef responds.',
    'Not all corals respond equally. Some species, and some individual colonies, tolerate heat better than others, partly because they host types of algae that are more resistant to high temperatures. Researchers are studying whether this variation could be encouraged, for example by breeding tougher corals or helping them acquire heat-tolerant algae. Most scientists stress, however, that such efforts can only buy time. The long-term survival of reefs depends mainly on limiting the warming of the oceans.',
  ],
  qs: [
    c('main', [1, 6], 3, 'The passage is mainly about',
      'how heat breaks down the partnership between corals and algae, and what that means for reefs.', [
        ['why corals are related to jellyfish.', 'This is a single detail in paragraph 1.'],
        ['how satellites are built to measure the temperature of the sea surface from orbit.', 'Satellites are mentioned only as a monitoring tool in paragraph 5.'],
        ['why tropical waters contain few nutrients.', 'This is mentioned in passing in paragraph 2 and is not explained.'],
      ], 'The passage explains the partnership, how heat causes bleaching, what follows, how often it happens and what might help.'),
    c('rel', [2], 1, 'According to paragraph 2, what does the coral give the algae in exchange for food?',
      'Shelter, a sunlit place to live, and nutrients from its wastes.', [
        ['Sugars made through its own photosynthesis.', 'The algae, not the coral, carry out photosynthesis.'],
        ['Its limestone skeleton to eat.', 'The skeleton is the coral’s structure; nothing suggests the algae eat it.'],
        ['Protection from the heat of tropical waters during the warmest months of the year, when bleaching can occur.', 'Paragraph 2 lists shelter, sunlight and nutrients; it does not describe protection from heat.'],
      ], 'Paragraph 2 says the coral provides shelter, a place in the sunlit shallows and nutrients from its own wastes.'),
    c('infer', [2], 0, 'Based on paragraph 2, why can reefs thrive in tropical waters that contain few nutrients?',
      'The algae inside the corals make food from sunlight and share it with their hosts.', [
        ['Corals do not need any energy to grow.', 'Paragraph 2 says the algae supply much of the coral’s energy.'],
        ['The clear water carries large amounts of floating food.', 'The water is clear because it contains few nutrients.'],
        ['Corals catch fish that swim into the reef.', 'The passage does not describe corals catching fish.'],
      ], 'Photosynthesis by the algae supplies energy that the nutrient-poor water cannot.'),
    c('word', [3], 2, 'As used in paragraph 3, the word <i>expelling</i> most nearly means',
      'forcing out.', [
        ['feeding.', 'The coral is getting rid of the algae, not feeding them.'],
        ['hiding.', 'The algae leave the coral; they are not hidden.'],
        ['protecting from damage until the water cools again.', 'The coral is pushing the algae out, not protecting them.'],
      ], 'Under heat stress, the coral pushes the algae out of its tissue, which is why it loses its color.'),
    tf('main', [4], 'F', 'A coral that has bleached is always already dead.',
      'Paragraph 4 says a bleached coral is not necessarily dead and may recover if temperatures return to normal within a few weeks.', {
        T: 'Paragraph 4 says the opposite: bleached corals can recover.',
        N: 'Paragraph 4 addresses this directly, so there is enough information.',
      }),
    c('infer', [4, 5], 3, 'Based on paragraphs 4 and 5, why is bleaching in several consecutive years especially harmful?',
      'Corals have too little time to recover between events.', [
        ['Bleached corals grow new skeletons too quickly.', 'Nothing in the passage says bleaching speeds skeleton growth.'],
        ['Satellites cannot detect heat stress two years in a row.', 'Paragraph 5 says temperatures are monitored continuously.'],
        ['Each event makes the water clearer, which blocks sunlight from reaching the algae living in the coral’s tissue.', 'Clear water lets sunlight in; the passage never says it blocks light.'],
      ], 'Paragraph 4 says repeated bleaching gives corals little time to recover, and paragraph 5 describes reefs bleaching in consecutive years.'),
    c('main', [5], 1, 'Which sentence best states the main idea of paragraph 5?',
      'Mass bleaching has become more frequent as the oceans have warmed.', [
        ['Bleaching was common before the 1980s but has since become rare.', 'This reverses the paragraph.'],
        ['The Great Barrier Reef has never bleached.', 'Paragraph 5 says parts of it bleached severely in consecutive years.'],
        ['Satellites can prevent bleaching by cooling the water.', 'Satellites monitor temperatures and help people prepare; they do not cool water.'],
      ], 'The paragraph traces the rise of mass bleaching since the 1980s and links it to rising ocean temperatures.'),
    c('rel', [6], 0, 'Why do most scientists say that breeding tougher corals can only buy time (paragraph 6)?',
      'Reefs’ long-term survival depends mainly on limiting ocean warming.', [
        ['Tougher corals cannot host any algae.', 'Paragraph 6 says heat tolerance comes partly from hosting more resistant algae.'],
        ['No coral colony tolerates heat better than any other.', 'Paragraph 6 says some species and colonies tolerate heat better.'],
        ['Breeding corals is illegal in most countries, so the research cannot be used to protect any real reefs.', 'Laws are never mentioned.'],
      ], 'The final sentence says long-term survival depends mainly on limiting the warming of the oceans.'),
  ],
};

export const P24: Passage = {
  key: 'p24', title: 'Bacteria That Count', area: 'life',
  paras: [
    'In the shallow waters off Hawaii lives a small squid that hunts at night. On moonlit nights, a squid swimming above the sea floor would normally cast a shadow visible to predators below. This one does not, because it carries a glowing organ on its underside that matches the light coming from above. The light is not made by the squid. It is produced by bacteria living in the organ, and those bacteria glow only when enough of them are present.',
    'Outside the squid, in open seawater, the same bacteria are scattered thinly and give off no light. Inside the light organ, where they are packed densely, they shine brightly. In the 1970s and 1980s, researchers discovered how the bacteria could tell the difference. Each cell constantly releases a small signaling molecule into its surroundings. When cells are few, the molecule drifts away and stays at a low concentration. When cells are crowded together, the molecule builds up. Once its concentration passes a certain level, it switches on the genes that produce light.',
    'This system, called quorum sensing, allows a group of single-celled organisms to act together. The name borrows a term from meetings, where a quorum is the minimum number of members needed before decisions can be made. For a lone bacterium, producing light would waste energy without any effect. For billions acting at once, the light is bright enough to hide the squid, which in turn supplies the bacteria with nutrients and a sheltered home.',
    'Since that early work, quorum sensing has been found in many kinds of bacteria, controlling behaviors that pay off only in groups. Some species use it to coordinate the formation of biofilms, the protective communities that coat surfaces from rocks to teeth. Some disease-causing bacteria also use it to time their attack. They avoid producing harmful toxins while their numbers are small and might be destroyed by the immune system, then release them together once the population is large enough to overwhelm the host’s defenses.',
    'Bacteria may even listen in on other species. Researchers have identified signaling molecules that seem to be shared widely, allowing a bacterium to judge not only how many of its own kind are nearby but also how crowded the whole microbial community is.',
    'These discoveries have suggested a new approach to infection. Most antibiotics kill bacteria or stop them from growing, and in doing so they strongly favor any mutant that survives, which drives the spread of resistance. Drugs that block quorum-sensing signals would aim instead to keep harmful bacteria from coordinating, leaving them alive but less dangerous. Some researchers hope that such drugs would produce weaker pressure toward resistance, though bacteria have already been found that evolve ways around them. Whether this strategy will lead to useful medicines is still uncertain.',
  ],
  qs: [
    c('main', [3, 6], 2, 'Which statement best expresses the main idea of the passage?',
      'Bacteria can sense their own numbers and act together, which may open new ways to fight infection.', [
        ['The Hawaiian squid makes its own light to attract prey.', 'Paragraph 1 says the light is made by bacteria and serves to hide the squid.'],
        ['Antibiotics have stopped working against all bacteria.', 'The passage discusses resistance but does not say antibiotics have stopped working.'],
        ['Bacteria glow brightly whenever they are in seawater, whether they are scattered or crowded together.', 'Paragraph 2 says scattered bacteria in seawater give off no light.'],
      ], 'The passage uses the squid to introduce quorum sensing, then shows how widely it is used and how it might be targeted by medicine.'),
    c('rel', [1], 0, 'According to paragraph 1, the glowing organ helps the squid by',
      'hiding its shadow from predators below.', [
        ['attracting the bacteria it eats.', 'The squid houses the bacteria; nothing says it eats them.'],
        ['lighting the sea floor so the squid can see its prey more clearly on dark nights.', 'The light matches moonlight from above to hide the shadow; it is not described as a searchlight.'],
        ['warning other squid of danger.', 'Paragraph 1 does not mention signals to other squid.'],
      ], 'The light on the squid’s underside matches the light from above, so it casts no shadow visible to predators below.'),
    c('rel', [2], 3, 'According to paragraph 2, what causes the bacteria in the light organ to begin glowing?',
      'The signaling molecule builds up past a certain level and switches on the light genes.', [
        ['The squid releases a chemical that orders them to glow.', 'The signal comes from the bacteria themselves.'],
        ['Moonlight strikes them and makes them shine.', 'The bacteria produce their own light once the signal is high enough.'],
        ['Each cell stops releasing its signaling molecule.', 'Each cell releases the molecule constantly; crowding makes it build up.'],
      ], 'When cells are crowded, the molecule they release builds up; past a threshold it switches on the light genes.'),
    c('word', [3], 1, 'As used in paragraph 3, the word <i>quorum</i> most nearly means',
      'the minimum number needed before a group can act.', [
        ['a type of glowing organ.', 'The paragraph explains quorum as a term borrowed from meetings.'],
        ['a single bacterium working on its own.', 'The point of a quorum is that a group, not one member, is needed.'],
        ['a decision made by one leader.', 'A quorum is about how many members are present.'],
      ], 'Paragraph 3 says a quorum is the minimum number of members needed before decisions can be made.'),
    c('infer', [3], 2, 'Based on paragraph 3, why would it be wasteful for a single bacterium to produce light?',
      'One cell’s light would be too faint to have any useful effect.', [
        ['A single bacterium cannot make the signaling molecule.', 'Paragraph 2 says each cell constantly releases the molecule.'],
        ['Light kills single bacteria.', 'Nothing in the passage says this.'],
        ['The squid feeds only the bacteria that do not glow, so a glowing cell would lose its supply of nutrients.', 'The squid supplies nutrients to the glowing bacteria.'],
      ], 'The paragraph says that for a lone bacterium light would waste energy without any effect, while billions together can hide the squid.'),
    tf('infer', [4], 'T', 'Some disease-causing bacteria hold back their toxins until their population is large.',
      'Paragraph 4 says some disease-causing bacteria avoid producing toxins while their numbers are small and release them once the population is large enough.', {
        F: 'Paragraph 4 describes exactly this behavior, so the statement is not false.',
        N: 'Paragraph 4 addresses this directly, so there is enough information.',
      }),
    c('main', [5], 3, 'Which sentence best states the main idea of paragraph 5?',
      'Shared signals may let bacteria sense how crowded the whole community is.', [
        ['Bacteria can sense only members of their own species.', 'The paragraph says they may also listen in on other species.'],
        ['Quorum sensing is found only in the Hawaiian squid.', 'Paragraph 4 says it has been found in many kinds of bacteria.'],
        ['Shared signaling molecules are used by bacteria to destroy other species living in the same microbial community.', 'The paragraph describes sensing crowding, not destroying other species.'],
      ], 'The paragraph says widely shared signals may let a bacterium judge both its own numbers and the crowding of the whole community.'),
    c('rel', [6], 0, 'How do drugs that block quorum sensing differ from most antibiotics, according to paragraph 6?',
      'They aim to stop bacteria from coordinating instead of killing them.', [
        ['They kill bacteria faster.', 'The paragraph says such drugs would leave bacteria alive.'],
        ['They have already replaced antibiotics in most hospitals.', 'The paragraph says whether they will lead to useful medicines is still uncertain.'],
        ['They cannot be resisted by bacteria under any circumstances, so resistance will never appear.', 'Paragraph 6 says bacteria have already been found that evolve ways around them.'],
      ], 'Most antibiotics kill or stop growth; quorum-blocking drugs would keep harmful bacteria from coordinating, leaving them alive but less dangerous.'),
  ],
};

export const P25: Passage = {
  key: 'p25', title: 'The Water Beneath Our Feet', area: 'earth',
  paras: [
    'Not far below the ground in many places lies a vast store of fresh water. It does not usually fill underground lakes or rivers, as is often imagined. Instead, it occupies the tiny spaces between grains of sand and gravel and the cracks in solid rock, much as water fills a sponge. A layer of rock or sediment that holds such water and lets it flow readily enough to supply wells is called an aquifer.',
    'Two properties determine how useful an aquifer will be. Porosity is the share of a material’s volume made up of open space. Permeability is how easily water can move through those spaces. The two do not always go together. Clay, for example, can be highly porous, holding a great deal of water, yet its pores are so tiny and poorly connected that water barely moves through it. Coarse sand and gravel, by contrast, let water flow freely, which is why they often make excellent aquifers. Fractured limestone and sandstone can also store and carry large amounts of water.',
    'Aquifers are refilled, or recharged, when rain and melted snow soak into the ground and seep downward. The rate can be extremely slow. In dry regions, or where an aquifer is covered by layers that water cannot easily cross, recharge may add only a few millimeters a year. Some groundwater now being pumped fell as rain thousands of years ago, under a wetter climate, and is being replaced little or not at all.',
    'Because groundwater is hidden, its depletion can go unnoticed until wells run dry. Beneath the Great Plains of the United States lies one of the world’s largest aquifers, which supplies water for much of the region’s irrigated farmland. In parts of its southern reaches, the water level has fallen dramatically since large-scale pumping began in the mid-twentieth century, and some farmers have been forced to return to less water-intensive crops or to dryland farming.',
    'Overpumping can also change the land itself. When water is removed from layers that contain clay, the clay compacts, and the ground above it sinks. In parts of California’s Central Valley, the land surface dropped by several meters over the twentieth century. This compaction is largely permanent: even if water returns, the squeezed clay cannot hold as much as before, so the aquifer’s capacity is reduced. Near coasts, heavy pumping can draw salt water inland into aquifers, spoiling wells that once supplied fresh water.',
    'Managing groundwater well requires knowing how much enters and leaves an aquifer, which is difficult to measure directly. Communities increasingly track water levels in networks of monitoring wells, and some deliberately recharge aquifers by spreading water over permeable ground during wet years so that it can soak in and be stored for drier times.',
  ],
  qs: [
    c('main', [1, 6], 0, 'The passage is mainly about',
      'how groundwater is stored and refilled, and the problems that overpumping can cause.', [
        ['how underground rivers flow beneath most cities.', 'Paragraph 1 says groundwater does not usually form underground rivers.'],
        ['why clay is the best material for an aquifer.', 'Paragraph 2 says water barely moves through clay.'],
        ['how farmers in the Great Plains choose which crops to plant each spring based on the weather forecast.', 'Crop choices appear only as a result of falling water levels in paragraph 4.'],
      ], 'The passage covers what aquifers are, what makes them useful, how they refill, and the effects of depletion and how they are managed.'),
    c('rel', [1], 3, 'The author compares groundwater to water in a sponge (paragraph 1) in order to',
      'correct the idea that groundwater mostly forms underground lakes and rivers.', [
        ['show that aquifers are soft and easy to squeeze.', 'The comparison is about where water sits, not softness.'],
        ['explain why groundwater is salty.', 'Salt water is discussed only in paragraph 5, near coasts.'],
        ['suggest that aquifers can be wrung out and refilled in a single day.', 'Paragraph 3 says recharge can be extremely slow.'],
      ], 'Water fills the tiny spaces between grains and in cracks, as in a sponge, not open underground lakes.'),
    c('rel', [2], 1, 'According to paragraph 2, why can clay hold a great deal of water yet make a poor aquifer?',
      'Its pores are tiny and poorly connected, so water barely moves through it.', [
        ['It has almost no open space.', 'Paragraph 2 says clay can be highly porous.'],
        ['It lets water flow so freely that the water drains away.', 'This describes sand and gravel, and they make good aquifers.'],
        ['It dissolves when water passes through it.', 'Nothing in the passage says this.'],
      ], 'Clay is porous but not very permeable, and an aquifer must let water flow readily enough to supply wells.'),
    c('word', [3], 2, 'As used in paragraph 3, the word <i>recharged</i> most nearly means',
      'filled again.', [
        ['priced higher.', 'Charge can refer to price, but here the word describes water returning to an aquifer.'],
        ['powered with electricity.', 'Recharging a battery is a familiar meaning, but the paragraph defines it as rain and snowmelt soaking in.'],
        ['emptied.', 'This is the opposite of the meaning.'],
      ], 'The paragraph defines recharge as rain and melted snow soaking down to refill the aquifer.'),
    tf('infer', [3], 'T', 'Some groundwater pumped today is being used much faster than it is being replaced.',
      'Paragraph 3 says some groundwater fell as rain thousands of years ago and is being replaced little or not at all.', {
        F: 'Paragraph 3 supports the statement, so it is not false.',
        N: 'Paragraph 3 gives enough information to decide.',
      }),
    c('infer', [5], 0, 'Based on paragraph 5, why would refilling a compacted clay layer not restore the aquifer completely?',
      'The squeezed clay cannot hold as much water as before.', [
        ['The water would be too salty to use.', 'Salt water is a separate problem near coasts.'],
        ['The clay would expand and lift the land above its original level.', 'Paragraph 5 says compaction is largely permanent.'],
        ['Refilled water would flow straight through clay into the ocean.', 'The passage says water barely moves through clay.'],
      ], 'Paragraph 5 says compaction is largely permanent, so the aquifer’s capacity is reduced even if water returns.'),
    c('main', [5], 2, 'Which sentence best states the main idea of paragraph 5?',
      'Overpumping can make the ground sink, shrink an aquifer’s capacity, and draw in salt water.', [
        ['The Central Valley rose by several meters during the twentieth century.', 'The paragraph says the land surface dropped.'],
        ['Compaction is easily reversed once pumping stops.', 'The paragraph says compaction is largely permanent.'],
        ['Coastal wells become fresher with heavy pumping.', 'Heavy pumping can draw salt water inland and spoil wells.'],
      ], 'The paragraph describes three effects of overpumping: sinking land, lost capacity and saltwater intrusion.'),
    c('infer', [6], 3, 'Based on paragraph 6, why might a community spread water over permeable ground during a wet year?',
      'to store water underground for use in later dry years', [
        ['to wash salt out of the soil', 'The paragraph says the water soaks in to be stored, not to remove salt.'],
        ['to make clay layers compact', 'Compaction is a harm caused by overpumping, not a goal.'],
        ['to measure exactly how much water leaves the aquifer each day, which would otherwise be impossible to know', 'Measurement is done with monitoring wells; spreading water is for storage.'],
      ], 'Paragraph 6 says water is spread on permeable ground so it can soak in and be stored for drier times.'),
  ],
};

export const P26: Passage = {
  key: 'p26', title: 'Inside a Rechargeable Battery', area: 'physical',
  paras: [
    'Phones, laptops, and electric cars all depend on the same basic technology: the lithium-ion battery. First sold commercially in 1991, it quickly replaced older rechargeable batteries in portable electronics. In 2019, three scientists who had developed it shared the Nobel Prize in Chemistry. Its success comes from a simple idea carried out with careful choices of materials.',
    'Like any battery, a lithium-ion cell has two electrodes separated by an electrolyte, a substance that allows charged atoms, or ions, to pass but blocks electrons. In a typical cell, one electrode is made of graphite, a layered form of carbon, and the other of a metal oxide containing lithium. A thin porous sheet called a separator keeps the electrodes from touching. When the battery powers a device, lithium ions travel through the electrolyte from the graphite to the metal oxide. At the same time, electrons travel the long way around, through the external circuit, and that flow of electrons is the current that runs the device.',
    'Charging reverses the process. A charger pushes electrons back into the graphite, and lithium ions follow, slipping between the layers of carbon. The ions are stored there, much as books are slid back onto shelves, until the battery is used again. Because lithium is the lightest metal and gives up its electron readily, these cells store a large amount of energy for their weight, which is why they made light, long-lasting portable devices possible.',
    'No rechargeable battery lasts forever. During the first charges, and slowly afterward, a thin film forms on the surface of the graphite as the electrolyte reacts with it. This film is necessary, because it protects the electrode from further reactions, but building it consumes some lithium, which is then no longer available to carry charge. Over hundreds of cycles, the film thickens, and the battery holds less energy. High temperatures speed up these reactions, as does keeping a battery at full charge for long periods.',
    'Lithium-ion batteries also carry a safety risk. The electrolyte in most cells is flammable. If the separator is damaged, or a manufacturing flaw lets the electrodes touch, the cell can short-circuit and heat up rapidly. Heat triggers further reactions that release still more heat, a cycle called thermal runaway, which can end in fire. Such failures are rare, but because billions of cells are in use, they do occur. Manufacturers add circuits that monitor temperature and voltage, and airlines restrict how spare batteries may be carried.',
    'Researchers are pursuing several improvements. Solid electrolytes, which would not burn, could make batteries safer and might allow electrodes that store more energy. Other teams are working to reduce the use of scarce or costly metals such as cobalt. Each new design must balance energy, safety, lifespan, and cost, the same trade-offs that shaped the original battery.',
  ],
  qs: [
    c('main', [1, 6], 2, 'Which statement best expresses the main idea of the passage?',
      'Lithium-ion batteries work by moving lithium ions between electrodes, and their design balances energy, lifespan, safety, and cost.', [
        ['Lithium-ion batteries were invented in 2019.', 'Paragraph 1 says they were first sold in 1991; 2019 is when the Nobel Prize was awarded.'],
        ['Lithium-ion batteries never wear out.', 'Paragraph 4 says no rechargeable battery lasts forever.'],
        ['Airlines have banned all lithium-ion batteries.', 'Paragraph 5 says airlines restrict how spare batteries are carried, not that they are banned.'],
      ], 'The passage explains how the cell works, why it stores so much energy, how it wears out, its safety risks and future designs.'),
    c('rel', [2], 3, 'According to paragraph 2, why must electrons travel through the external circuit rather than through the electrolyte?',
      'The electrolyte lets ions through but blocks electrons.', [
        ['The separator lets electrons pass but blocks ions.', 'The separator keeps the electrodes from touching; the electrolyte is what blocks electrons.'],
        ['Graphite cannot hold electrons.', 'Charging pushes electrons back into the graphite.'],
        ['Electrons travel faster through wires than through any liquid or solid, so they always choose the circuit.', 'The passage says the electrolyte blocks electrons; speed is not the reason given.'],
      ], 'Paragraph 2 defines the electrolyte as letting ions pass but blocking electrons, so electrons take the long way around.'),
    c('word', [3], 0, 'In paragraph 3, the author compares storing lithium ions in graphite to sliding <i>books</i> onto shelves to suggest that the ions',
      'fit neatly between layers until they are needed.', [
        ['are read and erased as information.', 'The comparison is about where ions are stored, not about information.'],
        ['are too heavy for the graphite to hold for long.', 'Paragraph 3 says lithium is the lightest metal.'],
        ['are permanently glued in place.', 'The ions leave again when the battery is used.'],
      ], 'Like books slid onto shelves, the ions slip between the layers of carbon and stay there until the battery is used.'),
    c('infer', [3], 1, 'Based on paragraph 3, why were lithium-ion batteries especially important for portable devices?',
      'They store a large amount of energy for their weight.', [
        ['They are the only batteries that can be recharged.', 'Paragraph 1 says they replaced older rechargeable batteries.'],
        ['They never get warm during use.', 'Paragraph 5 discusses heating; nothing says they never get warm.'],
        ['They contain no metal at all, which makes them lighter than other batteries of the same size.', 'They contain lithium and a metal oxide.'],
      ], 'Paragraph 3 says lithium is light and gives up electrons readily, so the cells store much energy for their weight.'),
    c('rel', [4], 2, 'According to paragraph 4, how does the film on the graphite both help and harm the battery?',
      'It protects the electrode, but forming it uses up lithium that can no longer carry charge.', [
        ['It speeds charging but makes the battery flammable.', 'Flammability comes from the electrolyte (paragraph 5).'],
        ['It stores extra lithium but blocks the separator.', 'The film consumes lithium; it does not store extra.'],
        ['It cools the battery but adds weight.', 'Neither effect is mentioned.'],
      ], 'Paragraph 4 says the film is necessary for protection, but building it consumes lithium, so capacity falls over time.'),
    tf('infer', [4], 'N', 'Charging a phone overnight every night shortens its battery’s life more than charging it during the day.',
      'Paragraph 4 says keeping a battery at full charge for long periods speeds wear, but it never compares charging at night with charging during the day.', {
        T: 'The passage never compares night and day charging, so it cannot show this is true.',
        F: 'The passage never compares night and day charging, so it cannot show this is false.',
      }),
    c('main', [5], 0, 'Which sentence best states the main idea of paragraph 5?',
      'Damage or flaws can cause a dangerous chain of heating, so safety measures are used.', [
        ['Lithium-ion batteries often catch fire during normal use.', 'Paragraph 5 says such failures are rare.'],
        ['Thermal runaway cools a battery down.', 'Thermal runaway is a cycle that releases more and more heat.'],
        ['The electrolyte in most cells cannot burn.', 'Paragraph 5 says the electrolyte in most cells is flammable.'],
      ], 'The paragraph explains how a short circuit can lead to thermal runaway and fire, and what is done to reduce the risk.'),
    c('infer', [6], 3, 'Based on paragraph 6, a battery with a solid electrolyte would most likely be',
      'less likely to catch fire than a typical cell.', [
        ['heavier but unable to be recharged.', 'Nothing in the paragraph suggests solid electrolytes prevent recharging.'],
        ['made mostly of cobalt.', 'Paragraph 6 mentions efforts to use less cobalt, unrelated to solid electrolytes.'],
        ['identical in every way to the batteries sold in 1991, because the basic trade-offs never change.', 'The paragraph presents solid electrolytes as a possible improvement.'],
      ], 'Paragraph 6 says solid electrolytes would not burn and could make batteries safer.'),
  ],
};
