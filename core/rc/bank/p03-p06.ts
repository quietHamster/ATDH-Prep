// Passages 3-6 (written for Dolphin Preparation).
import type { Passage } from '../types';
import { c, tf } from './author';

export const P03: Passage = {
  key: 'p03', title: 'A City on Every Tooth', area: 'oral',
  paras: [
    'Within hours of a thorough cleaning, a tooth begins to collect a new coating. First comes the pellicle, a thin film of proteins from saliva that sticks to enamel. The pellicle is not harmful in itself; it even helps protect enamel from acid. But it also gives bacteria something to hold on to, and the first bacterial settlers arrive almost at once.',
    'These early colonizers, mostly streptococci, attach to proteins in the pellicle using specialized structures on their surfaces. As they divide, they produce sticky sugars that glue the cells together and to the tooth. Other species then attach to the early colonizers rather than to the tooth itself. Within a day or two, a layered community has formed, held together by a slimy matrix that the bacteria build around themselves. Microbiologists call such a community a biofilm.',
    'Life inside a biofilm differs sharply from life as a single floating cell. The matrix slows the movement of molecules, so conditions vary from the outer surface to the base. Near the tooth, oxygen may be scarce, favoring species that cannot tolerate it. The matrix also shields the community. Antimicrobial rinses that would quickly kill free-floating bacteria in a laboratory dish often penetrate a mature biofilm slowly and leave the deepest layers alive.',
    'The species in dental plaque also cooperate and compete. Some produce waste products that others use as food. Others release chemicals that inhibit their neighbors. When a person eats sugar frequently, acid-producing and acid-tolerant species gain an advantage, because the acid they make harms competitors more than it harms them. Over time the community shifts toward a makeup that is more likely to cause tooth decay. Many researchers now view cavities less as an infection by a single invader than as the result of such an ecological shift.',
    'Left undisturbed, plaque near the gumline can absorb minerals from saliva and harden into calculus, also called tartar. Calculus cannot be removed by brushing alone, and its rough surface collects still more plaque. Bacteria at and below the gumline can then provoke inflammation of the gums, an early stage of gum disease known as gingivitis.',
    'This view of plaque explains why daily cleaning matters even though bacteria return within hours. Brushing and flossing do not sterilize the mouth; instead, they repeatedly break up the community before it matures. A young biofilm is thinner, less organized, and dominated by early colonizers that are less harmful than the species of an older one. Regular professional cleaning removes the hardened calculus that home care cannot reach. In this sense, oral hygiene works less like a single treatment and more like gardening: the goal is not to eliminate life but to keep the wrong kinds from taking over.',
  ],
  qs: [
    c('main', [1, 6], 0, 'Which statement best expresses the main idea of the passage?',
      'Dental plaque is an organized bacterial community, and regular cleaning keeps it from maturing into a harmful one.', [
        ['The pellicle is the main cause of tooth decay, so cleaning should aim to remove it completely from the enamel surface.', 'Paragraph 1 says the pellicle is not harmful in itself and even helps protect enamel.'],
        ['Brushing and flossing work because they sterilize the mouth and keep bacteria away for several days.', 'Paragraph 6 says brushing and flossing do not sterilize the mouth, and paragraph 1 says bacteria return within hours.'],
        ['Calculus forms within hours of a professional cleaning.', 'Calculus forms when plaque is left undisturbed (paragraph 5); this is a detail, and it is not what the passage says.'],
      ], 'The passage describes how plaque builds into a biofilm community (paragraphs 1 to 5) and ends by explaining that cleaning works by breaking up that community before it matures (paragraph 6).'),
    c('word', [3], 2, 'As used in paragraph 3, the word <i>scarce</i> most nearly means',
      'in short supply.', [
        ['completely absent.', 'Scarce means there is little of something, not none at all.'],
        ['harmful to bacteria.', 'The sentence is about how much oxygen is present, not whether it is harmful.'],
        ['evenly spread throughout.', 'The paragraph says conditions vary from surface to base, so oxygen is not spread evenly; that is not what scarce means either.'],
      ], 'Near the tooth, little oxygen reaches the base of the biofilm, so oxygen is in short supply there.'),
    c('infer', [3], 1, 'Based on paragraph 3, which result would a researcher most likely see when testing an antimicrobial rinse?',
      'The rinse kills bacteria in a dish more easily than bacteria in a mature biofilm.', [
        ['The rinse works equally well on free-floating bacteria and on biofilms.', 'Paragraph 3 says rinses that quickly kill free-floating bacteria often penetrate a mature biofilm slowly.'],
        ['The rinse kills the deepest layers of a biofilm first, then works outward toward the surface.', 'The deepest layers are the ones left alive, because the matrix slows the rinse on its way in.'],
        ['The rinse has no effect on any bacteria taken from dental plaque.', 'The passage says rinses work on free-floating bacteria; only the mature biofilm is harder to reach.'],
      ], 'The matrix slows molecules and shields the community, so the same rinse works better on single floating cells in a dish than on a mature biofilm.'),
    c('rel', [4], 3, 'According to paragraph 4, frequent sugar intake changes the makeup of dental plaque mainly because',
      'acid-tolerant species are harmed less by the acid they make than their competitors are.', [
        ['sugar directly dissolves the slimy matrix that holds the biofilm together.', 'The passage never says sugar dissolves the matrix; it says sugar favors acid-producing species.'],
        ['early colonizers stop producing the sticky sugars that glue cells together.', 'Paragraph 4 does not mention early colonizers changing what they produce.'],
        ['sugar feeds every species in plaque equally, so the community grows larger without changing its makeup.', 'Paragraph 4 says the community shifts in makeup, because some species gain an advantage.'],
      ], 'Paragraph 4 says acid-producing, acid-tolerant species gain an advantage because their acid harms competitors more than it harms them.'),
    tf('infer', [4], 'F', 'Many researchers now regard tooth decay as an infection caused by one particular kind of bacterium.',
      'Paragraph 4 says many researchers now see cavities less as an infection by a single invader than as the result of a shift in the whole community.', {
        T: 'This is the view the passage says researchers are moving away from.',
        N: 'Paragraph 4 does address this directly, and it says the opposite.',
      }),
    c('main', [5], 2, 'Which sentence best states the main idea of paragraph 5?',
      'Plaque that hardens into calculus is harder to remove and helps more plaque build up.', [
        ['Calculus forms only below the gumline, where a toothbrush cannot reach it.', 'Paragraph 5 says calculus forms from plaque near the gumline; it does not say only below it.'],
        ['Saliva dissolves calculus once it has formed on the teeth.', 'This is the reverse: minerals from saliva are what harden plaque into calculus.'],
        ['Gum inflammation is usually caused by brushing too hard along the gumline rather than by bacteria.', 'Paragraph 5 links gum inflammation to bacteria at and below the gumline, not to brushing.'],
      ], 'The paragraph explains that calculus cannot be brushed away and that its rough surface collects still more plaque.'),
    c('rel', [6], 1, 'The author compares oral hygiene to gardening (paragraph 6) mainly to emphasize that',
      'the aim is to control which organisms thrive, not to remove all of them.', [
        ['plaque, like a garden, needs sugar and water to grow well.', 'The comparison is about the goal of cleaning, not about what plaque needs to grow.'],
        ['oral bacteria come from soil and plants before they reach the mouth.', 'The passage says nothing about where oral bacteria come from.'],
        ['a single thorough cleaning keeps the mouth free of bacteria for a full season.', 'The author contrasts gardening with a single treatment; bacteria return within hours.'],
      ], 'The sentence says the goal is not to eliminate life but to keep the wrong kinds from taking over, which is what a gardener does with weeds.'),
    c('infer', [2, 6], 0, 'Which conclusion is best supported by paragraphs 2 and 6?',
      'Plaque that has had only a few hours to grow is made up mostly of early colonizers.', [
        ['Streptococci attach only to other bacteria, never directly to the tooth.', 'Paragraph 2 says the early colonizers, mostly streptococci, attach to proteins in the pellicle on the tooth.'],
        ['Plaque returns only after several weeks without brushing.', 'Paragraph 6 says bacteria return within hours.'],
        ['Older plaque is thinner and less organized than young plaque, which makes it easier to remove with floss.', 'Paragraph 6 says the young biofilm is the thinner, less organized one.'],
      ], 'Early colonizers arrive first (paragraph 2), and a young biofilm is dominated by them (paragraph 6).'),
  ],
};

export const P04: Passage = {
  key: 'p04', title: 'Filter First, Then Reclaim', area: 'body',
  paras: [
    'Each day, the two kidneys of an adult filter roughly 180 liters of fluid from the blood, yet only about 1.5 liters leave the body as urine. The difference is not wasted effort. The kidneys work by first removing far more than the body wants to lose and then carefully taking back what it needs. This two-step strategy lets them clear wastes quickly while still controlling the body’s water and salt with great precision.',
    'The work is done by about a million tiny units in each kidney called nephrons. Each nephron begins with a glomerulus, a knot of capillaries wrapped in a cup-shaped capsule. Blood pressure in these capillaries pushes water and small dissolved substances, such as glucose, salts, and urea, through the capillary walls and into the capsule. Blood cells and most proteins are too large to pass, so they stay in the bloodstream. The fluid that collects in the capsule, called filtrate, then flows into a long, twisting tubule.',
    'As filtrate moves along the tubule, cells lining its walls reabsorb most of its contents and return them to nearby blood vessels. Nearly all of the glucose is recovered in the first section of the tubule, along with much of the sodium and water. In a healthy person, glucose therefore does not normally appear in urine. When blood glucose is very high, as in uncontrolled diabetes, the carriers that move glucose back become saturated, and the excess spills into the urine.',
    'Further along, a hairpin-shaped section called the loop of Henle helps create a region of very salty tissue deep in the kidney. Because of this salty surrounding, water can be drawn out of the collecting ducts by osmosis as urine passes through them on its way out of the kidney. How much water leaves the ducts depends on antidiuretic hormone, or ADH, which the body releases when it is low on water. ADH makes the duct walls more permeable to water, so more is reclaimed and the urine becomes concentrated.',
    'Not every substance is handled by filtration alone. Tubule cells also secrete certain substances, including some drugs and excess potassium and hydrogen ions, directly from the blood into the filtrate. Secretion gives the kidneys a second route for clearing materials and helps them regulate the acidity of the blood.',
    'The filter-then-reclaim design may seem wasteful, but it has an advantage. Because nearly everything small enters the filtrate, the kidneys do not need a separate mechanism to recognize each waste the body might produce, including unfamiliar ones. They need only to recover the relatively few substances the body values. Anything not taken back is lost in the urine by default. Doctors rely on this when they estimate kidney function by measuring how quickly a waste product such as creatinine is cleared from the blood.',
  ],
  qs: [
    c('main', [1, 6], 3, 'The passage is mainly about',
      'how the kidneys clear wastes by filtering broadly and then reclaiming what the body needs.', [
        ['why the kidneys waste most of the fluid they filter each day.', 'Paragraph 1 says the difference between 180 liters and 1.5 liters is not wasted effort; most of the fluid is reclaimed.'],
        ['how diabetes damages the nephrons and the glomerulus over time.', 'Diabetes is mentioned only in paragraph 3, to explain glucose in urine; damage to nephrons is not discussed.'],
        ['the role of antidiuretic hormone in controlling how much a person drinks and how thirsty a person feels.', 'ADH appears only in paragraph 4, and the passage links it to water reclaimed in the kidney, not to thirst.'],
      ], 'Paragraph 1 introduces the two-step strategy, paragraphs 2 to 5 describe each step, and paragraph 6 explains why the design works.'),
    c('rel', [3], 0, 'According to paragraph 3, glucose appears in the urine of a person with uncontrolled diabetes because',
      'the carriers that return glucose to the blood are overwhelmed.', [
        ['the glomerulus stops filtering glucose out of the blood.', 'If glucose were not filtered, it could not reach the urine at all.'],
        ['ADH makes the collecting ducts leak glucose into the urine.', 'ADH controls water in the collecting ducts (paragraph 4); it is not linked to glucose.'],
        ['tubule cells secrete extra glucose into the filtrate to bring blood sugar down quickly.', 'Paragraph 5 lists drugs, potassium and hydrogen ions as secreted substances, not glucose.'],
      ], 'When blood glucose is very high, the carriers become saturated, so the glucose they cannot move back spills into the urine.'),
    c('word', [4], 2, 'As used in paragraph 4, the word <i>permeable</i> most nearly means',
      'allowing substances to pass through.', [
        ['tightly sealed.', 'This is the opposite; ADH lets more water pass through the duct walls.'],
        ['lined with cells that secrete salt into the urine.', 'The paragraph says the salty region surrounds the ducts; it does not describe the walls as secreting salt.'],
        ['able to stretch.', 'The sentence is about water passing through the walls, not about the walls changing size.'],
      ], 'ADH makes the duct walls let more water through, so more water is reclaimed.'),
    tf('infer', [4], 'N', 'Drinking large amounts of coffee lowers the amount of ADH the body releases.',
      'Paragraph 4 says only that the body releases ADH when it is low on water. Coffee is never mentioned, so the passage cannot settle this.', {
        T: 'Whatever the facts about coffee, the passage does not mention it, so it cannot show the statement is true.',
        F: 'The passage does not say anything about coffee, so it cannot show the statement is false either.',
      }),
    c('infer', [4], 1, 'Based on paragraph 4, a person who has gone many hours without drinking would most likely produce',
      'a small amount of concentrated urine.', [
        ['a large amount of dilute urine.', 'Being low on water triggers ADH, which leads to more water being reclaimed, not less.'],
        ['urine that contains blood cells and proteins.', 'Paragraph 2 says blood cells and most proteins are too large to be filtered.'],
        ['no urine at all, because the glomerulus stops filtering until the body takes in more water.', 'Nothing in the passage says filtering stops; paragraph 4 describes water being reclaimed from urine that is still produced.'],
      ], 'Low water triggers ADH, which makes the ducts reclaim more water, so the urine is concentrated and smaller in amount.'),
    c('main', [5], 3, 'Which sentence best states the main idea of paragraph 5?',
      'Secretion lets the kidneys move some substances from the blood straight into the filtrate.', [
        ['Secretion is the main way the kidneys remove urea from the blood.', 'Urea is filtered (paragraph 2); paragraph 5 does not mention urea.'],
        ['Tubule cells reabsorb drugs and potassium to keep them in the body.', 'This reverses the paragraph: these substances are secreted into the filtrate.'],
        ['The acidity of the blood is controlled only by the lungs and not by the kidneys, which handle only water and salt.', 'Paragraph 5 says secretion helps the kidneys regulate the acidity of the blood.'],
      ], 'The paragraph describes secretion as a second route that moves drugs and excess ions directly from the blood into the filtrate.'),
    c('rel', [6], 2, 'According to paragraph 6, what is the main advantage of filtering nearly everything small and then reclaiming what is needed?',
      'The kidneys can remove wastes without having to identify each one.', [
        ['The kidneys use less energy than they would by secreting every waste.', 'Energy is never mentioned in the passage.'],
        ['The kidneys can keep blood cells and proteins out of the filtrate.', 'That is due to the size of the filter (paragraph 2), not the advantage the author describes in paragraph 6.'],
        ['The kidneys never lose any glucose, salt, or water, even when the body is already holding more than it needs.', 'The kidneys control water and salt precisely, which means they let extra amounts go.'],
      ], 'Because everything small enters the filtrate, the kidneys need only recover what is valuable; anything else, even an unfamiliar waste, is lost by default.'),
    c('infer', [6], 0, 'Which conclusion about creatinine is best supported by paragraph 6?',
      'Slower clearance of creatinine from the blood suggests the kidneys are not filtering well.', [
        ['Creatinine is a nutrient that the tubules work hard to reclaim.', 'Paragraph 6 calls creatinine a waste product.'],
        ['Measuring creatinine shows how much ADH the body is releasing.', 'The passage links creatinine to kidney function, not to ADH.'],
        ['Creatinine can be cleared only by secretion, so it does not help in judging how well the kidneys filter blood.', 'The passage says doctors use creatinine clearance to estimate kidney function.'],
      ], 'Doctors estimate kidney function from how quickly creatinine is cleared, so slow clearance points to poor kidney function.'),
  ],
};

export const P05: Passage = {
  key: 'p05', title: 'Life Without Water', area: 'life',
  paras: [
    'Tardigrades, sometimes called water bears, are animals less than a millimeter long that lumber on eight stubby legs through films of water on moss, lichen, and soil. They have been found from mountaintops to the deep sea. Their fame, however, rests less on where they live than on what they can survive. Some species tolerate conditions that would kill nearly any other animal, provided they first enter a state called anhydrobiosis, or life without water.',
    'When its surroundings begin to dry, a tardigrade pulls in its legs and head and curls into a compact, barrel-shaped form known as a tun. Over several hours, it loses almost all of the water in its body. Its metabolism slows until it can no longer be detected. In this state, a tun can remain intact for years. When water returns, the animal rehydrates and, within minutes to hours, may resume walking and feeding as if nothing had happened.',
    'Drying is dangerous for most cells. As water leaves, proteins can unfold and stick together, and membranes can rupture. For decades, researchers suspected that tardigrades relied on trehalose, a sugar that helps protect the cells of some other drought-tolerant organisms, such as brine shrimp. Yet many tardigrade species make little or no trehalose. That puzzle led scientists to look for other protective molecules.',
    'Recent studies have identified several families of proteins found mainly in tardigrades. Some of these proteins are disordered, meaning that they lack a fixed three-dimensional shape while dissolved in water. As the cell dries, they appear to form glass-like solids that trap other molecules in place, much as amber can preserve an insect. When genes for some of these proteins were placed into yeast and bacteria, those organisms became noticeably better at surviving drying, which suggests that the proteins themselves offer protection.',
    'Tuns are also remarkably resistant to other stresses. In laboratory tests, they have survived temperatures close to absolute zero, brief heating well above the boiling point of water, and high doses of radiation. In one experiment carried by a spacecraft, some even survived exposure to the vacuum of space. Popular accounts sometimes describe tardigrades as nearly indestructible. Researchers are more cautious. Active, hydrated tardigrades are far more fragile than tuns, and survival rates in the harshest tests were often low.',
    'Interest in these animals extends beyond curiosity. Many vaccines and medicines must be kept cold from the factory to the patient, which is expensive and difficult in places without reliable electricity. If the protective strategies of tardigrades could be copied, some of these products might be stored dry at room temperature. Such applications remain at an early stage, but they show how a tiny animal living in a patch of moss can raise practical questions.',
  ],
  qs: [
    c('main', [1, 6], 1, 'Which statement best expresses the main idea of the passage?',
      'Tardigrades survive extreme drying by entering a protected state that scientists are working to understand.', [
        ['Tardigrades are the only animals able to live both in the deep sea and on mountaintops.', 'Paragraph 1 says tardigrades live in both places but never claims they are the only animals that do.'],
        ['Trehalose explains how every tardigrade species survives drying.', 'Paragraph 3 says many species make little or no trehalose.'],
        ['Tardigrades cannot be harmed by any condition, whether they are active or dried into the barrel-shaped tun form.', 'Paragraph 5 says active tardigrades are fragile and many tuns died in the harshest tests.'],
      ], 'The passage describes the tun state (paragraph 2), the search for how it protects cells (paragraphs 3 and 4), its limits (paragraph 5) and possible uses (paragraph 6).'),
    c('word', [2], 3, 'As used in paragraph 2, the word <i>resume</i> most nearly means',
      'start again.', [
        ['slow down.', 'The animal is coming back to life after drying, not slowing further.'],
        ['stop permanently.', 'This is the opposite of what happens when water returns.'],
        ['try for the first time.', 'The tardigrade walked and fed before it dried, so it is not doing these things for the first time.'],
      ], 'After rehydrating, the tardigrade goes back to walking and feeding, activities it had stopped while dry.'),
    c('rel', [3, 4], 0, 'How does paragraph 4 relate to the puzzle described in paragraph 3?',
      'It describes proteins that may explain survival in species with little trehalose.', [
        ['It proves that trehalose is the only protective molecule tardigrades use.', 'Paragraph 4 is about proteins, not trehalose.'],
        ['It explains why brine shrimp survive drying less well than tardigrades.', 'Brine shrimp are not compared with tardigrades in paragraph 4.'],
        ['It shows that drying does not actually harm the proteins and membranes of most cells in any measurable way.', 'Paragraph 3 says drying is dangerous for most cells; paragraph 4 does not dispute this.'],
      ], 'Paragraph 3 asks how tardigrades survive without much trehalose; paragraph 4 offers an answer, the tardigrade proteins that form glass-like solids.'),
    c('word', [4], 2, 'In paragraph 4, the comparison to an insect preserved in <i>amber</i> suggests that the proteins',
      'hold the cell’s other molecules in a fixed position.', [
        ['attract insects that feed on tardigrades.', 'The insect is part of a comparison; no real insects are involved.'],
        ['turn the cell a yellow color as it dries.', 'The comparison is about trapping molecules in place, not about color.'],
        ['slowly break down the cell’s contents so they can be rebuilt when water returns to the cell.', 'Amber preserves rather than breaks down; the proteins trap molecules in place.'],
      ], 'Amber traps an insect and keeps it intact; the glass-like proteins likewise trap other molecules in place.'),
    c('infer', [4], 1, 'Which conclusion is best supported by the experiment with yeast and bacteria described in paragraph 4?',
      'The tardigrade proteins can protect cells even outside a tardigrade.', [
        ['Yeast and bacteria naturally make the same proteins as tardigrades.', 'The genes had to be placed into yeast and bacteria, and the proteins are described as found mainly in tardigrades.'],
        ['Drying is harmless to yeast and bacteria.', 'The organisms became better at surviving drying, which means drying normally harms them.'],
        ['Tardigrades survive drying only because of bacteria living in their bodies, which make the proteins for them.', 'The passage describes the proteins as the tardigrades’ own; nothing suggests bacteria make them.'],
      ], 'When the genes were added to yeast and bacteria, those organisms survived drying better, so the proteins work on their own in other cells.'),
    tf('rel', [5], 'T', 'Active, hydrated tardigrades withstand harsh conditions less well than tuns do.',
      'Paragraph 5 says active, hydrated tardigrades are far more fragile than tuns.', {
        F: 'The passage states the opposite of this choice: active tardigrades are the more fragile ones.',
        N: 'Paragraph 5 compares the two directly, so the passage does give enough information.',
      }),
    c('infer', [5], 3, 'Based on paragraph 5, researchers would most likely object to calling tardigrades nearly indestructible because',
      'many died in the harshest tests, and active ones are fragile.', [
        ['tardigrades have never been tested in space or with radiation.', 'Paragraph 5 describes both kinds of tests.'],
        ['the tests were done only on tardigrades that live in the deep sea.', 'The passage does not say where the tested tardigrades came from.'],
        ['tuns can survive only a few minutes before they must be rehydrated with water again.', 'Paragraph 2 says a tun can remain intact for years.'],
      ], 'Paragraph 5 notes that survival rates in the harshest tests were often low and that active tardigrades are far more fragile than tuns.'),
    c('main', [6], 0, 'Which sentence best states the main idea of paragraph 6?',
      'Copying the tardigrade’s tricks might help store medicines without refrigeration.', [
        ['Vaccines must always be kept cold, so tardigrade research cannot help with them.', 'The paragraph suggests the research might let some products be stored at room temperature.'],
        ['Tardigrades are already used to keep vaccines dry in many countries.', 'The paragraph says such applications remain at an early stage.'],
        ['Scientists study tardigrades mainly because they live in moss, which is easy to collect and keep in a laboratory.', 'Moss is mentioned only as where tardigrades live, not as the reason they are studied.'],
      ], 'Paragraph 6 explains that copying tardigrade protection could let some vaccines and medicines be stored dry at room temperature.'),
  ],
};

export const P06: Passage = {
  key: 'p06', title: 'Rivers of Ice', area: 'earth',
  paras: [
    'A glacier can look as permanent as the mountains around it, yet almost every glacier is moving. Some creep only a few centimeters a day; others advance tens of meters. The motion begins with snow. In places where more snow falls each winter than melts each summer, layers build up year after year. The weight of the upper layers squeezes the snow beneath, forcing out air and turning it first into grainy firn and eventually into dense glacial ice.',
    'Once the ice is thick enough, typically several tens of meters, it begins to flow under its own weight. Ice may seem brittle, and near the surface it is: it cracks open into deep crevasses where the glacier speeds up or bends. Deeper down, under great pressure, ice crystals slowly deform and slide past one another. The glacier behaves less like a block of stone than like an extremely thick fluid, spreading downhill much as cold syrup spreads across a plate.',
    'A second kind of motion occurs at the base. Where the bed of the glacier reaches the melting point, a thin layer of water can form between ice and rock. Pressure from the overlying ice and heat from the ground or from friction both help produce it. This water acts as a lubricant, allowing the whole glacier to slide over its bed. Glaciers in cold, dry regions are often frozen to the rock beneath them and move mainly by internal flow, while many in milder climates move largely by sliding.',
    'Because glacial ice carries rock frozen into its base, a moving glacier works like coarse sandpaper. It scrapes and polishes the bedrock, leaving long scratches that point in the direction of flow. It also plucks loose blocks and carries them away, sometimes for hundreds of kilometers. Geologists have used such scratches, along with boulders stranded far from their source, to map the paths of ice sheets that disappeared thousands of years ago.',
    'Whether a glacier grows or shrinks depends on its budget. Snowfall adds ice in the upper zone, while melting and the breaking off of icebergs remove it lower down. If gains exceed losses, the glacier’s end, or terminus, advances. If losses exceed gains, the terminus retreats uphill, even though the ice itself continues to flow downhill. A retreating glacier is not one that is moving backward; it is one that is losing ice faster than its flow can replace it.',
    'This distinction matters for people who depend on glaciers. In many mountain regions, meltwater from glaciers sustains rivers during dry summers. A shrinking glacier may for a time release more water than usual as it melts, but over the long term, less ice means less stored water for the seasons when it is needed most.',
  ],
  qs: [
    c('main', [1, 5], 2, 'The passage is mainly about',
      'how glaciers form, move, shape the land, and grow or shrink.', [
        ['why glaciers in cold regions never move.', 'Paragraph 3 says cold-region glaciers move mainly by internal flow; they do move.'],
        ['how geologists date boulders stranded far from their sources.', 'Boulders are mentioned once in paragraph 4, for mapping ice paths, and dating is not discussed.'],
        ['the way rivers in mountain regions carve valleys during dry summers when glaciers melt quickly.', 'Rivers appear only in paragraph 6, and valley carving by rivers is not discussed.'],
      ], 'The paragraphs cover formation (1), flow (2), sliding (3), erosion (4), the ice budget (5) and why it matters (6).'),
    c('word', [2], 0, 'As used in paragraph 2, the word <i>brittle</i> most nearly means',
      'likely to break rather than bend.', [
        ['smooth and slippery.', 'The paragraph links brittleness to cracking into crevasses, not to slipperiness.'],
        ['slow-moving.', 'Brittle describes how a material breaks, not how fast it moves.'],
        ['dense and heavy because the air has been squeezed out of it.', 'That describes how glacial ice forms (paragraph 1), not what brittle means.'],
      ], 'Near the surface, ice cracks open into crevasses, which shows it breaks instead of bending.'),
    c('rel', [2], 1, 'The author compares glacial ice to cold syrup (paragraph 2) in order to',
      'show that deep ice flows slowly instead of acting like solid rock.', [
        ['explain why crevasses form near the surface.', 'Crevasses come from the brittle surface ice; the syrup comparison is about the deep ice that flows.'],
        ['suggest that glaciers contain sugar or other dissolved substances.', 'The comparison is about how the ice moves, not what it contains.'],
        ['show that glaciers move fastest in summer, when warmer weather makes the syrup-like ice thinner.', 'The paragraph says nothing about seasons or the ice becoming thinner.'],
      ], 'The sentence says the glacier behaves less like stone than like a very thick fluid, spreading downhill the way cold syrup spreads.'),
    c('rel', [3], 3, 'According to paragraph 3, why do many glaciers in milder climates move largely by sliding?',
      'Their beds reach the melting point, so water can lubricate the base.', [
        ['Their ice is too thin to flow under its own weight.', 'The paragraph does not say these glaciers are thin; sliding depends on water at the bed.'],
        ['They are frozen tightly to the rock beneath them.', 'That describes glaciers in cold, dry regions, which move mainly by internal flow.'],
        ['They carry more rock in their bases, which acts like ball bearings and rolls the glacier forward over its bed.', 'Rock in the base scrapes the bedrock (paragraph 4); it is not described as helping the glacier slide.'],
      ], 'Where the bed reaches the melting point, a thin water layer forms and lets the glacier slide; milder climates make this more likely.'),
    tf('infer', [4], 'N', 'Glacial scratches in bedrock are usually deeper in hard rock than in soft rock.',
      'Paragraph 4 describes scratches that point in the direction of flow but says nothing about how deep they are in different kinds of rock.', {
        T: 'The passage never compares scratches in hard and soft rock, so it cannot show this is true.',
        F: 'The passage never compares scratches in hard and soft rock, so it cannot show this is false.',
      }),
    c('infer', [4], 1, 'Based on paragraph 4, a geologist who finds a large boulder of a rock type that occurs nowhere nearby would most likely conclude that',
      'a glacier may once have carried it there.', [
        ['the boulder formed in the place where it now sits.', 'If the rock type occurs nowhere nearby, it most likely came from somewhere else.'],
        ['a river must have rolled it uphill.', 'Nothing in the passage suggests rivers move boulders uphill.'],
        ['the area was once covered by a deep sea that dissolved all the other rocks of that type around it.', 'The passage does not mention seas dissolving rock; it says glaciers carry blocks far from their source.'],
      ], 'Paragraph 4 says glaciers carry plucked blocks hundreds of kilometers and that stranded boulders help map old ice sheets.'),
    c('main', [5], 0, 'Which sentence best states the main idea of paragraph 5?',
      'A glacier advances or retreats depending on whether it gains or loses more ice.', [
        ['A retreating glacier is one whose ice flows back uphill.', 'Paragraph 5 says the ice keeps flowing downhill even while the terminus retreats.'],
        ['Icebergs form only in the upper zone of a glacier.', 'Icebergs break off lower down, where ice is lost.'],
        ['Glaciers grow mainly in summer, when meltwater refreezes on the surface and adds new layers of ice.', 'Paragraph 5 says snowfall adds ice; paragraph 1 says layers build when winter snow exceeds summer melt.'],
      ], 'The paragraph explains the glacier’s budget: if gains exceed losses the terminus advances, and if losses exceed gains it retreats.'),
    c('infer', [5, 6], 2, 'Which conclusion is best supported by paragraphs 5 and 6?',
      'A river fed by a shrinking glacier may run high for a time and lower in later summers.', [
        ['A shrinking glacier stops sending any water downstream.', 'Paragraph 6 says a shrinking glacier may release more water than usual for a time.'],
        ['A glacier’s terminus retreats only when its ice stops flowing.', 'Paragraph 5 says the terminus can retreat while the ice continues to flow downhill.'],
        ['Rivers fed by glaciers usually carry more water in winter than in summer, because winter snow adds to the glacier.', 'Paragraph 6 says glacier meltwater sustains rivers during dry summers.'],
      ], 'Melting can briefly raise the flow, but less ice means less stored water later, so summer flow eventually drops.'),
  ],
};
