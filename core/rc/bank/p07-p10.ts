// Passages 7-10 (written for Dolphin Preparation).
import type { Passage } from '../types';
import { c, tf } from './author';

export const P07: Passage = {
  key: 'p07', title: 'The Doctor Who Counted', area: 'history',
  paras: [
    'In the 1840s, the Vienna General Hospital ran two maternity clinics side by side. Women admitted to the First Clinic, which trained physicians and medical students, died of childbed fever far more often than women in the Second Clinic, which trained midwives. In some years the death rate in the First Clinic was several times higher. The difference was so well known that some women begged to be admitted to the Second Clinic, and a few even chose to give birth in the street rather than enter the First.',
    'Ignaz Semmelweis, a young Hungarian physician assigned to the First Clinic, set out to find the cause. He approached the problem by comparison, keeping careful records of deaths in each clinic, month by month. Both clinics served similar patients in the same building, so explanations such as crowding or bad air in the city could not account for the gap. He examined possible differences one by one, including the position in which women gave birth, and found that changing them made no difference.',
    'In 1847, a colleague died after his finger was cut during an autopsy. The colleague’s illness closely resembled childbed fever. Semmelweis reasoned that some kind of material from dead bodies had entered the wound. He then noticed a crucial difference between the clinics: physicians and students in the First Clinic often came to the delivery rooms directly from performing autopsies, while midwives did not perform autopsies at all.',
    'Semmelweis ordered everyone in the First Clinic to wash their hands in a solution of chlorinated lime before examining patients. He chose chlorine because it removed the smell of the dissection room, which ordinary soap did not. Within months the death rate in the First Clinic fell sharply, eventually approaching that of the Second Clinic. The change cost little and took only a few minutes before each examination, yet its effect was dramatic.',
    'Despite this evidence, many physicians rejected his conclusions. Germ theory had not yet been established, so his explanation lacked a clear mechanism. Some doctors were offended by the suggestion that their own hands were spreading disease. Semmelweis also published his full findings only years later, and his responses to critics were often angry, which did little to win them over. He left Vienna, and his practice was not widely adopted during his lifetime.',
    'Within a few decades, the work of Louis Pasteur and Joseph Lister showed that microorganisms cause infection, and antiseptic methods spread through hospitals. Semmelweis is now remembered as a pioneer of hand hygiene. His story is often told as a lesson about how evidence can be ignored. It also shows that data alone are not always persuasive: an idea may gain acceptance only when it is clearly explained and fits into a broader understanding.',
  ],
  qs: [
    c('main', [1, 6], 3, 'Which statement best expresses the main idea of the passage?',
      'Semmelweis used careful comparison to show that physicians’ hands spread childbed fever, but his finding was slow to be accepted.', [
        ['Childbed fever in Vienna was caused mainly by crowding and bad air in the city.', 'Paragraph 2 explains why Semmelweis ruled these out: both clinics shared the same building.'],
        ['Midwives in the 1840s were better trained than physicians.', 'The passage never compares training; the difference Semmelweis found was autopsy work.'],
        ['Pasteur and Lister were the first to discover that hand washing prevents disease.', 'Semmelweis introduced hand washing first; Pasteur and Lister later explained why infection spreads.'],
      ], 'The passage follows Semmelweis from the puzzle (paragraph 1) through his comparison and discovery (paragraphs 2 to 4) to the resistance he met and his later reputation (paragraphs 5 and 6).'),
    c('rel', [2], 0, 'Why did Semmelweis reject crowding and bad air in the city as explanations (paragraph 2)?',
      'Both clinics shared one building and similar patients, yet their death rates differed.', [
        ['He had already proved that the position of birth was the true cause.', 'Paragraph 2 says changing the birth position made no difference.'],
        ['The Second Clinic was more crowded than the First.', 'The passage never compares how crowded the clinics were.'],
        ['Bad air was already known to cause only lung disease.', 'Nothing in the passage says this; his reason was that both clinics shared the same conditions.'],
      ], 'A cause shared by both clinics could not explain why only one had a much higher death rate.'),
    c('word', [3], 2, 'As used in paragraph 3, the word <i>crucial</i> most nearly means',
      'very important.', [
        ['surprising.', 'The difference may have been surprising, but crucial means it was decisive, the key to the problem.'],
        ['minor.', 'This is the opposite; the difference turned out to explain the death rates.'],
        ['dangerous.', 'Crucial describes how important the difference was, not whether it was dangerous.'],
      ], 'The difference in autopsy work was the key to the whole problem, so it was very important.'),
    c('infer', [3], 1, 'Based on paragraph 3, why was the colleague’s death especially important to Semmelweis?',
      'It suggested that material from dead bodies could cause an illness like childbed fever.', [
        ['It proved that germs cause all kinds of infection.', 'Germ theory had not yet been established (paragraph 5); the death only suggested a cause.'],
        ['It showed that autopsies should be stopped.', 'Semmelweis responded with hand washing, not by ending autopsies.'],
        ['It suggested that midwives were the ones spreading the fever.', 'Midwives did not perform autopsies, which is why their clinic had fewer deaths.'],
      ], 'The colleague’s illness resembled childbed fever and followed a cut during an autopsy, which pointed to material from dead bodies.'),
    tf('main', [4], 'T', 'Semmelweis chose chlorinated lime partly because ordinary soap did not remove the smell of the dissection room.',
      'Paragraph 4 says he chose chlorine because it removed the smell of the dissection room, which ordinary soap did not.', {
        F: 'Paragraph 4 says exactly this, so the statement is not false.',
        N: 'Paragraph 4 gives his reason directly, so there is enough information.',
      }),
    c('rel', [5], 3, 'Paragraph 5 suggests that Semmelweis’s own actions hurt his cause because',
      'he published late and often answered critics angrily.', [
        ['he refused to let other doctors see the death rates.', 'The passage does not say he hid his data.'],
        ['he stopped requiring hand washing once he left Vienna.', 'The passage says nothing about what he required after leaving.'],
        ['he blamed the midwives for spreading childbed fever.', 'His explanation pointed to physicians and students, not midwives.'],
      ], 'Paragraph 5 says he published his full findings only years later and his angry replies did little to win critics over.'),
    c('infer', [5, 6], 0, 'Based on paragraphs 5 and 6, Semmelweis’s ideas would most likely have been accepted sooner if',
      'germ theory had already explained how infection spreads.', [
        ['he had worked in the Second Clinic instead.', 'Working in the Second Clinic would not have given him the comparison or the explanation he lacked.'],
        ['the death rate in the First Clinic had fallen more slowly.', 'A slower fall would have made his evidence weaker, not stronger.'],
        ['he had used ordinary soap instead of chlorinated lime for hand washing.', 'The passage does not suggest the choice of cleaning solution affected acceptance.'],
      ], 'Paragraph 5 says his explanation lacked a clear mechanism, and paragraph 6 says antiseptic methods spread once Pasteur and Lister supplied one.'),
    c('main', [6], 2, 'What is the author’s main point in paragraph 6?',
      'Evidence may need a clear explanation before people accept it.', [
        ['Semmelweis was wrong about the cause of childbed fever.', 'The author calls him a pioneer of hand hygiene, and later work supported him.'],
        ['Hospitals stopped using antiseptics after Semmelweis died.', 'Paragraph 6 says antiseptic methods spread through hospitals.'],
        ['Pasteur and Lister repeated Semmelweis’s experiments in Vienna to prove that he was right.', 'The passage does not say they repeated his experiments or worked in Vienna.'],
      ], 'The last sentence says data alone are not always persuasive; an idea may need to be clearly explained and fit a broader understanding.'),
  ],
};

export const P08: Passage = {
  key: 'p08', title: 'Seeing With Sound', area: 'physical',
  paras: [
    'Bats and dolphins find their way by listening to echoes, and in the twentieth century medicine learned to do something similar. Diagnostic ultrasound uses sound waves far too high in pitch for humans to hear, typically millions of vibrations per second, to build images of structures inside the body. Because it uses no ionizing radiation, it has become the standard method for examining a developing fetus, and it is used to study the heart, blood vessels, and many abdominal organs.',
    'The key component is a transducer, a handheld device containing crystals that change shape when an electric voltage is applied. Rapid changes in voltage make the crystals vibrate and send pulses of sound into the body. The same crystals work in reverse: when a returning echo strikes them, they produce a small voltage. The transducer therefore acts as both loudspeaker and microphone, sending a pulse and then listening for echoes before sending the next.',
    'Echoes arise wherever sound passes from one kind of tissue into another. The strength of each echo depends on how different the two materials are. At a boundary between soft tissue and bone, most of the sound bounces back, which is why bone appears bright on the screen and the area behind it appears dark. At a boundary between tissue and air, nearly all of the sound is reflected. For this reason, a gel is spread on the skin before an exam to remove the thin layer of air between the transducer and the body.',
    'To place each echo correctly, the machine measures the time between sending a pulse and receiving its echo. Sound travels through soft tissue at a fairly constant speed, about 1,540 meters per second, so a longer delay means a deeper boundary. By sweeping the beam across a region and repeating the process many times each second, the machine assembles a moving picture.',
    'Sonographers must constantly balance two competing goals. Higher frequencies produce sharper images because their shorter waves can distinguish finer details. However, higher-frequency sound is absorbed more quickly by tissue, so it cannot reach as deep. A structure near the skin, such as the thyroid gland, can be examined with high frequencies, while a deep organ, such as the liver of a large adult, requires lower frequencies and a blurrier picture.',
    'Ultrasound can also measure motion. When sound reflects from moving blood cells, the frequency of the echo shifts slightly, rising if the cells move toward the transducer and falling if they move away. This change, known as the Doppler effect, is the same one that makes the pitch of a passing siren drop. By measuring it, doctors can see the direction and speed of blood flow and find narrowed vessels or leaking heart valves.',
  ],
  qs: [
    c('main', [1], 1, 'The passage is mainly about',
      'how medical ultrasound uses echoes to form images and measure motion.', [
        ['why bats and dolphins use echoes to find their way.', 'Bats and dolphins appear only in the first sentence, as a comparison.'],
        ['the dangers of ionizing radiation in medical imaging.', 'The passage only notes that ultrasound uses none; it does not discuss the dangers.'],
        ['how sonographers are trained to use gel and transducers safely during pregnancy exams.', 'Training is never discussed; gel and the transducer are explained as parts of how ultrasound works.'],
      ], 'The passage explains the transducer, echoes, timing, the choice of frequency, and Doppler measurement of motion.'),
    c('rel', [2], 3, 'The author describes the transducer as both loudspeaker and microphone (paragraph 2) because it',
      'both sends out sound pulses and detects the returning echoes.', [
        ['plays sounds that the patient can hear during the exam.', 'Paragraph 1 says the sound is far too high in pitch for humans to hear.'],
        ['records the patient’s voice.', 'The microphone comparison refers to detecting echoes, not voices.'],
        ['contains two separate sets of crystals, one for each job.', 'Paragraph 2 says the same crystals send and receive.'],
      ], 'The crystals vibrate to send pulses and produce a voltage when echoes strike them, so one device does both jobs.'),
    c('infer', [3], 0, 'Based on paragraph 3, an ultrasound exam done without gel would most likely produce',
      'a poor image, because air would reflect most of the sound at the skin.', [
        ['a sharper image, because sound would travel faster through air.', 'Paragraph 3 says air reflects nearly all the sound, which would block the image, not sharpen it.'],
        ['a brighter image of the bones inside the body.', 'If most sound is reflected at the skin, less reaches the bones.'],
        ['the same image, because the gel is used only to make the patient more comfortable during the exam.', 'Paragraph 3 says the gel is used to remove the layer of air, not for comfort.'],
      ], 'At a tissue-air boundary nearly all sound is reflected, so without gel little sound would enter the body.'),
    c('word', [3], 2, 'As used in paragraph 3, the word <i>boundary</i> most nearly means',
      'a place where one material meets another.', [
        ['a limit on how deep the sound can go.', 'Depth limits are discussed in paragraph 5; here the word refers to where two tissues meet.'],
        ['a bright area on the screen.', 'Some boundaries appear bright, but the word names where materials meet, not how they look.'],
        ['an echo.', 'Echoes arise at a boundary; the boundary itself is not the echo.'],
      ], 'The paragraph describes echoes arising where sound passes from one tissue into another, such as tissue and bone.'),
    c('rel', [4], 1, 'According to paragraph 4, the machine can tell how deep a boundary is because',
      'sound travels through soft tissue at a nearly constant speed.', [
        ['deeper boundaries produce louder echoes.', 'Paragraph 3 ties echo strength to how different the materials are, not to depth.'],
        ['the transducer is pressed harder on the skin for deep organs.', 'The passage never mentions pressure on the transducer.'],
        ['deeper boundaries always send higher frequencies back to the transducer than shallow ones do.', 'Frequency shifts come from motion (paragraph 6), not depth.'],
      ], 'With a known, steady speed, the time delay of an echo tells how far the sound traveled.'),
    tf('rel', [5], 'F', 'Higher-frequency ultrasound reaches deeper into the body than lower-frequency ultrasound.',
      'Paragraph 5 says higher-frequency sound is absorbed more quickly and cannot reach as deep.', {
        T: 'This reverses paragraph 5, which says deep organs need lower frequencies.',
        N: 'Paragraph 5 compares the two directly, so the passage does give enough information.',
      }),
    c('infer', [5], 3, 'Based on paragraph 5, which choice would a sonographer most likely make to examine a structure just under the skin?',
      'a high frequency, because sharp detail matters more than depth there', [
        ['a low frequency, because low frequencies give the sharpest image', 'Paragraph 5 says higher frequencies give sharper images.'],
        ['a low frequency, because high frequencies cannot pass through skin', 'The passage says high frequencies are used for the thyroid, which lies under the skin.'],
        ['the same frequency used for the liver of a large adult', 'The liver of a large adult is deep and needs low frequencies; a shallow structure does not.'],
      ], 'Shallow structures do not need deep reach, so the sharper image of a high frequency is the better trade.'),
    c('main', [6], 0, 'Which sentence best states the main idea of paragraph 6?',
      'Shifts in echo frequency let ultrasound measure how blood is moving.', [
        ['Sirens use ultrasound to warn people.', 'The siren is only an everyday example of the Doppler effect.'],
        ['The Doppler effect makes blood cells move faster.', 'The effect is a change in the echo; it does not change how fast blood moves.'],
        ['Ultrasound cannot show blood vessels, only the heart valves that pump blood through them.', 'Paragraph 6 says Doppler ultrasound can find narrowed vessels.'],
      ], 'The paragraph explains how the Doppler shift in echoes reveals the direction and speed of blood flow.'),
  ],
};

export const P09: Passage = {
  key: 'p09', title: 'How Enamel Is Built', area: 'oral',
  paras: [
    'Tooth enamel is the hardest substance the human body makes. It is about 96 percent mineral by weight, mostly crystals of a calcium phosphate called hydroxyapatite, with only small amounts of protein and water. This composition allows enamel to withstand decades of chewing. It also explains one of enamel’s limitations: unlike bone, enamel contains no living cells once a tooth has erupted, so it cannot repair major damage by growing new tissue.',
    'Enamel is produced before a tooth ever appears in the mouth. Specialized cells called ameloblasts line the developing tooth crown. In the first, or secretory, stage, they release a mixture of proteins, the most abundant of which is amelogenin. These proteins form a soft framework, and thin ribbons of mineral begin to grow within it. As the ameloblasts lay down this material, they move outward, away from the dentin beneath, so the enamel layer thickens behind them.',
    'At this point enamel is still soft, with a consistency some researchers compare to cheese. In the maturation stage that follows, the ameloblasts change their behavior. Instead of adding protein, they release enzymes that break the protein framework down and remove most of it. At the same time, they pump in calcium and phosphate, and the mineral crystals grow wider and thicker until they nearly fill the space. Only then does enamel reach its final hardness.',
    'The crystals are not arranged at random. They are bundled into long, slender rods that run from the dentin toward the tooth surface. Each rod is formed by a single ameloblast, and neighboring rods are packed together with their crystals pointing in slightly different directions. In some regions, groups of rods weave across one another. This arrangement helps keep small cracks from spreading straight through the enamel, much as the crossing fibers of woven cloth resist tearing.',
    'When the crown is complete, the ameloblasts shrink and eventually disappear as the tooth erupts. Because they are gone, any disturbance during enamel formation leaves a permanent record. Illness, high fever, or too much fluoride during childhood can disrupt the ameloblasts and leave visible lines, spots, or pits in the enamel of teeth that erupt years later. A dentist examining such marks can sometimes estimate the age at which the disturbance occurred, because different parts of each tooth form at different times.',
    'Although enamel cannot regrow, it is not entirely static. Its surface constantly exchanges minerals with saliva, losing them during acid attacks and regaining them when conditions improve. Fluoride encourages the formation of crystals that resist acid better than the original mineral. Researchers are also studying materials that imitate the role of amelogenin, hoping to guide new crystals to grow in an orderly way on damaged enamel. Such work remains experimental.',
  ],
  qs: [
    c('main', [1, 6], 2, 'The passage is mainly about',
      'how enamel forms, why it is so hard, and what its formation means for teeth later in life.', [
        ['why bone is harder than enamel.', 'Paragraph 1 says enamel is the hardest substance the body makes.'],
        ['how fluoride is added to drinking water.', 'Fluoride is mentioned, but drinking water is not discussed.'],
        ['how dentists repair cavities with new materials.', 'Only paragraph 6 touches on research into new materials; cavity repair is not the topic.'],
      ], 'The passage covers enamel’s makeup (paragraph 1), its two stages of formation (2 and 3), its rod structure (4) and what follows from how it forms (5 and 6).'),
    c('infer', [1], 0, 'Based on paragraph 1, which statement about a large chip in the enamel of an adult tooth is most likely true?',
      'It will not grow back, because erupted enamel has no living cells to build new tissue.', [
        ['It will heal within weeks, as a broken bone would.', 'Paragraph 1 contrasts enamel with bone: enamel has no living cells to repair it.'],
        ['It will be filled in by ameloblasts.', 'Paragraph 5 says ameloblasts disappear as the tooth erupts.'],
        ['It will make the rest of the enamel softer.', 'Nothing in the passage suggests a chip softens the rest of the enamel.'],
      ], 'Paragraph 1 says enamel cannot repair major damage by growing new tissue because it has no living cells after eruption.'),
    c('rel', [2, 3], 3, 'How does the maturation stage (paragraph 3) differ from the secretory stage (paragraph 2)?',
      'Ameloblasts remove protein and add mineral instead of laying down protein.', [
        ['Ameloblasts move inward toward the dentin instead of moving outward.', 'The passage describes outward movement in the secretory stage and no change of direction later.'],
        ['The enamel becomes softer instead of harder during this stage.', 'Paragraph 3 says enamel reaches its final hardness in the maturation stage.'],
        ['Amelogenin is produced for the first time, giving the enamel its protein framework.', 'Amelogenin is released in the secretory stage; maturation breaks the framework down.'],
      ], 'In the secretory stage ameloblasts add a protein framework; in maturation they remove most of it and pump in calcium and phosphate.'),
    c('word', [3], 1, 'As used in paragraph 3, the word <i>consistency</i> most nearly means',
      'texture or firmness.', [
        ['the quality of staying the same over time.', 'That is another meaning of consistency, but here enamel is being compared to cheese, so the word describes how soft it is.'],
        ['color.', 'The comparison to cheese is about softness, not color.'],
        ['chemical makeup.', 'The sentence is about how soft the enamel is, not what it is made of.'],
      ], 'Enamel at this stage is soft, like cheese, so consistency refers to its texture or firmness.'),
    c('rel', [4], 0, 'The author compares enamel rods to the crossing fibers of woven cloth (paragraph 4) to explain how the rods',
      'help stop small cracks from spreading straight through.', [
        ['are made by many ameloblasts working together on each rod.', 'Paragraph 4 says each rod is formed by a single ameloblast.'],
        ['give the tooth its color.', 'Color is never discussed.'],
        ['allow saliva to soak deep into the enamel and reach the dentin beneath.', 'The comparison is about resisting tearing, not about letting saliva in.'],
      ], 'Crossing fibers keep cloth from tearing; crossing rods keep small cracks from running straight through the enamel.'),
    tf('main', [4], 'N', 'Enamel rods are thicker in back teeth than in front teeth.',
      'Paragraph 4 describes the rods and how they are packed, but it never compares rods in different teeth.', {
        T: 'The passage does not compare back and front teeth, so it cannot show this is true.',
        F: 'The passage does not compare back and front teeth, so it cannot show this is false.',
      }),
    c('infer', [5], 3, 'Based on paragraph 5, white spots that are already present on a child’s permanent teeth when they erupt most likely reflect',
      'a disturbance that happened while those teeth were forming years earlier.', [
        ['an acid attack that happened after the teeth erupted.', 'The spots were present when the teeth erupted, so they formed before.'],
        ['ameloblasts that are still active in the erupted teeth.', 'Paragraph 5 says ameloblasts disappear as the tooth erupts.'],
        ['brushing too hard during the first weeks.', 'Brushing could not affect a tooth that had not yet erupted.'],
      ], 'Paragraph 5 says disturbances during formation leave permanent marks that show up in teeth that erupt years later.'),
    c('main', [6], 2, 'Which sentence best states the main idea of paragraph 6?',
      'Enamel cannot regrow, but its surface still gains and loses minerals.', [
        ['Fluoride makes enamel regrow after it has been damaged.', 'Fluoride helps form acid-resistant crystals at the surface; the paragraph begins by saying enamel cannot regrow.'],
        ['Saliva removes minerals from enamel but never returns them.', 'The paragraph says the surface regains minerals when conditions improve.'],
        ['Researchers have already found a material that rebuilds lost enamel in patients.', 'Researchers are studying such materials; the paragraph does not say one is in use.'],
      ], 'The paragraph says enamel is not entirely static: its surface exchanges minerals with saliva.'),
  ],
};

export const P10: Passage = {
  key: 'p10', title: 'Bone Is Never Finished', area: 'body',
  paras: [
    'A skeleton may look like a fixed frame, but bone is living tissue that is constantly being rebuilt. In an adult, roughly a tenth of the skeleton is replaced each year, so over a decade most of it is renewed. This process, called remodeling, repairs tiny cracks caused by everyday stress, adjusts bone strength to the loads it carries, and helps keep the level of calcium in the blood within narrow limits.',
    'Remodeling depends on two kinds of cells that work in teams. Osteoclasts are large cells that attach to a bone surface and dissolve it, releasing acid to remove mineral and enzymes to digest the protein framework. Osteoblasts follow behind, laying down new protein, mostly collagen, which then hardens as calcium phosphate crystals form in it. Some osteoblasts become trapped in the new bone and change into osteocytes, which remain inside the bone for years.',
    'Osteocytes appear to direct much of the process. They sit in tiny chambers connected by thin channels and can detect how bone bends under load. The exact signals are still being studied, but several have been identified. When a region is stressed more often, the signals they send encourage new bone to form there. When a region is rarely loaded, they release signals that favor removal. In this way the skeleton tends to place bone where it is needed and remove it where it is not.',
    'The evidence for this adjustment is striking. The bones of a tennis player’s racket arm are measurably thicker than those of the other arm. Astronauts, by contrast, lose bone mass in weightlessness, particularly in the hips and legs, because those bones no longer bear the body’s weight. Returning astronauts often need months to recover the lost bone, and some never fully regain it. Long periods of bed rest have a similar effect. Exercise programs on space stations are designed in part to slow this loss.',
    'Hormones link the skeleton to the rest of the body. When blood calcium falls, the parathyroid glands release a hormone that increases bone breakdown, freeing calcium into the blood. Calcitonin, a hormone from the thyroid gland, has a smaller opposing effect. Estrogen normally restrains osteoclasts, which is one reason bone loss tends to speed up in women after menopause. Vitamin D, in turn, helps the intestine absorb calcium from food.',
    'Healthy bone depends on a balance between removal and formation. When removal outpaces formation for many years, bones become porous and fragile, a condition called osteoporosis. Many treatments act by slowing osteoclasts, while others stimulate osteoblasts. Weight-bearing exercise, along with enough calcium and vitamin D, helps maintain the balance. Advice on bone health often begins in childhood, because most bone mass is built during childhood and the teen years.',
  ],
  qs: [
    c('main', [1, 6], 0, 'Which statement best expresses the main idea of the passage?',
      'Bone is constantly removed and rebuilt, and the balance between the two keeps it healthy.', [
        ['Bone is a fixed frame that changes only when it breaks.', 'Paragraph 1 says bone only looks fixed and is constantly being rebuilt.'],
        ['Osteoporosis is caused mainly by space travel.', 'Astronauts are one example of bone loss; osteoporosis comes from long-term imbalance (paragraph 6).'],
        ['The calcium in a person’s blood comes only from food and never from bone.', 'Paragraph 5 says bone breakdown frees calcium into the blood.'],
      ], 'The passage explains remodeling, the cells and signals that drive it, and why the balance between removal and formation matters.'),
    c('word', [2], 3, 'As used in paragraph 2, the word <i>trapped</i> most nearly means',
      'enclosed so that they cannot leave.', [
        ['damaged.', 'The cells are not harmed; they change into osteocytes and live for years.'],
        ['divided in two.', 'Nothing suggests the cells divide; they become surrounded by new bone.'],
        ['moved quickly.', 'The cells stay in place inside the bone, which is the point of the word.'],
      ], 'Some osteoblasts end up surrounded by the new bone they made and stay there as osteocytes.'),
    c('rel', [2], 1, 'According to paragraph 2, how do osteoclasts and osteoblasts work together?',
      'Osteoclasts remove old bone, and osteoblasts then lay down new bone in its place.', [
        ['Osteoblasts dissolve bone, and osteoclasts harden it.', 'This reverses the two cells’ roles.'],
        ['Both kinds of cells release acid onto the bone surface.', 'Only osteoclasts are described as releasing acid.'],
        ['They work in separate bones and never meet.', 'Paragraph 2 says they work in teams, with osteoblasts following behind osteoclasts.'],
      ], 'Osteoclasts dissolve bone, and osteoblasts follow behind to lay down new protein that then hardens.'),
    c('infer', [3, 4], 2, 'Based on paragraphs 3 and 4, why do astronauts lose bone in their hips and legs?',
      'Osteocytes sense less loading there and signal for bone to be removed.', [
        ['Weightlessness destroys the osteocytes in every bone equally.', 'Paragraph 4 says the loss is greatest in the hips and legs, not equal everywhere.'],
        ['Astronauts eat food that contains no calcium.', 'The passage blames the lack of weight bearing, not diet.'],
        ['The hips and legs are pressed harder against the spacecraft seats, which slowly wears the bone away.', 'Paragraph 4 says these bones lose mass because they no longer bear weight.'],
      ], 'Paragraph 3 says rarely loaded regions get signals favoring removal; paragraph 4 says hips and legs stop bearing weight in space.'),
    c('rel', [4], 0, 'The author mentions a tennis player’s racket arm (paragraph 4) in order to',
      'give an example of bone growing thicker where it is used more.', [
        ['show that playing tennis can damage the bones of the arm.', 'The racket arm’s bones are thicker, which shows strengthening, not damage.'],
        ['explain why astronauts exercise on space stations.', 'Astronauts are a separate, contrasting example.'],
        ['suggest that the player’s other arm loses bone because it is never used in daily life.', 'The passage compares the two arms; it does not say the other arm is never used or is losing bone.'],
      ], 'The racket arm carries more load, and its bones are measurably thicker, which supports paragraph 3.'),
    tf('rel', [5], 'T', 'The hormone from the parathyroid glands raises blood calcium partly by increasing the breakdown of bone.',
      'Paragraph 5 says that when blood calcium falls, the parathyroid glands release a hormone that increases bone breakdown, freeing calcium into the blood.', {
        F: 'Paragraph 5 says exactly this, so the statement is not false.',
        N: 'Paragraph 5 describes this effect directly, so there is enough information.',
      }),
    c('infer', [5], 3, 'Based on paragraph 5, a drug that acted like estrogen on bone would most likely',
      'slow the removal of bone by osteoclasts.', [
        ['speed up bone loss after menopause.', 'Estrogen restrains osteoclasts, so a drug like it would slow bone loss.'],
        ['lower the amount of calcium the body absorbs from food.', 'The passage does not connect estrogen with absorbing calcium.'],
        ['increase the release of the hormone from the parathyroid glands.', 'Paragraph 5 does not link estrogen to the parathyroid glands.'],
      ], 'Estrogen normally restrains osteoclasts, so a drug that mimics it should slow bone removal.'),
    c('main', [6], 1, 'Which sentence best states the main idea of paragraph 6?',
      'Osteoporosis develops when bone removal outpaces formation, and care aims to restore the balance.', [
        ['Osteoporosis can be prevented only by medicine.', 'Paragraph 6 also names exercise, calcium and vitamin D.'],
        ['Children do not need to think about bone health.', 'Paragraph 6 says advice on bone health often begins in childhood.'],
        ['Most bone mass is built after menopause.', 'Paragraph 6 says most bone mass is built during childhood and the teen years.'],
      ], 'The paragraph defines osteoporosis as long-term imbalance and describes treatments and habits that help keep the balance.'),
  ],
};
