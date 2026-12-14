import type { GameState } from '../core/types';
import { test } from '../core/query';

export const accounts = {
  nara: ['Nara Luzia', 'NaraSings', 'celebrity_communications'],
  bia: ['Bia Pires', 'BiaOrdersTwo'],
  lino: ['Lino Vieira', 'LinoOnRoute'],
  lena: ['Lena Sá', 'LenaByTheSea'],
  teo: ['Teo Nunes', 'TeoAfterDark'],
  joana: ['Joana Barreto', 'FirstCrossing'],
  davi: ['Davi Melo', 'DaviInTheFields'],
  iara: ['Iara Costa', 'OneMoreFrame'],
  rui: ['Rui Vieira', 'RuiRepairs'],
  malu: ['Malu Alves', 'HemAndCuff'],
  lucas: ['Lucas Belzens', 'LucasBelzens', 'belzens'],
  solano: ['Edvar Solano', 'EdvarSolano', 'solano'],
  avros: ['Pelan Avros', 'PelanAvros', 'avros'],
  lessa: ['Augusta Lessa', 'AugustaLessa', 'lessa'],
  keln: ['Ziara Keln', 'ZiaraKeln', 'keln'],
  tuyu: ['Iracema Tuyú', 'IracemaTuyu', 'tuyu'],
  rosa: ['Rosa Delmar', 'RosaDelmar', 'delmar'],
  meals: ['Joana Reis', 'JoanaAtLunch', 'nominee_fff_centres'],
  works: ['Martin Works', 'MartinAtStrawberry', 'works'],
  muul: ['Kerner Muul', 'KernerMuul', 'muul'],
  ashby: ['Conrad Ashby', 'PresidentAshby', 'ashby'],
  kasrai: ['Daryun Kasrai', 'PremierKasrai', 'kasrai'],
  varn: ['Ottilie Varn', 'OttilieVarn', 'varn'],
  arguedas: ['Tomás Arguedas', 'TomasArguedas', 'arguedas'],
} as const;

export const snapshots = {
  recipes: 'A well-used recipe book open on a floury kitchen counter',
  thermos: 'A cream and green thermos and two cups on a classroom desk at night',
  slippers: 'White slippers and black heels at the edge of the stage',
  supper: 'Tables set for Christmas dinner overlooking the hillside',
  stitches: 'A line of yellow stitches inside a navy school skirt',
  prints: 'Photographs drying on a line in a makeshift darkroom',
  waistcoat: 'A small black waistcoat with bright red satin lining',
  ledger: 'A worn notebook and pencil on a sack of beans',
  street: 'Two figures side by side on a bench in the evening sun',
  rolls: 'Cheese rolls in a paper bag beside a cup of coffee at Dina’s cart',
  wedding: 'A yellow wedding bouquet beside a red accordion',
  nightbus: 'Hillside lights reflected in the wet road through Lino’s windscreen',
  cake: 'A slice cut from an orange cake with white icing on a blue plate',
  ferry: 'Joana’s green passenger boat tied up at a misty river landing',
  radio: 'An open cream radio on Rui’s workbench',
  keys: 'A gold star on a worn piano key',
  field: 'A straw hat on a fence post above rows of young plants at dusk',
  beans: 'Two bowls of black bean stew with sliced oranges at a café',
};
export const photos = {
  ...snapshots,
  'community-kitchen': 'The community kitchen in Vila Tamarin',
  'sertao-town': 'A street in the backcountry of Mognagna',
  'festival-square': 'The square where the Mognagna festival is held',
  'port-gates': 'The entrance to the port of Katanaí',
  'congress-gallery': 'A view of Congress from the gallery',
  'rail-yard': 'The tracks and sheds at the rail yard',
  'university-hall': 'Inside the university in Atiaiaba',
};

export type Account = keyof typeof accounts;
export const photoPath = (key: keyof typeof photos) =>
  (key in snapshots ? 'tablet/social/' : 'backgrounds/') + key + '.webp';
export interface Post {
  author: Account;
  body: string;
  photo?: keyof typeof photos;
  reply?: [Account, string];
}
const post = (author: Account, body: string, photo?: Post['photo'], reply?: Post['reply']): Post =>
  ({ author, body, photo, reply });

// Each writer can see the public notice, service or gathering they describe.
// Keep the key with the issue so a later choice cannot rewrite an earlier post.
const meetingPosts: Record<string, { scene: string; when: string; post: Post }> = {
  nightTugs: { scene: 'institution-port-accounts', when: "flag.port_accounts == 'joint'", post: post('keln',
    'One book for the night call. It lives by the radio. If the other desk rings, tell them who already took the tow. Vic at the east desk still has the red pencil. Somebody bring it round before the tide turns.') },
  towCommittee: { scene: 'institution-port-accounts', when: "flag.port_accounts == 'selective'", post: post('lucas',
    'The Senate list has one tug on it. The pilots’ log for the same night has two call signs. I asked the committee clerk for the rest of the return.') },
  clinicNotice: { scene: 'institution-health-hours', when: "flag.sugar_bay_hours_response == 'notice'", post: post('teo',
    'put the clinic times up by the lift. a patient took the one from the wall for her sister. i’m making some little ones you can take away.') },
  broadcast: { scene: 'p1-health-briefing', when: 'flag.promised_no_hunger', post: post('bia',
    'heard the president on the radio from sugar bay. dina turned the gas down so she could hear too. i’ve never seen her risk a whole pan of rolls for the news.') },
  handsets: { scene: 'p3-strawberry', when: 'flag.strawberry_protected', post: post('rui',
    'Five years of import tax on a new foreign handset. Had two customers ask if that means a tax on the phone already in their pocket. Keep your money. If the keys stick I’ll charge you for the repair.') },
  competition: { scene: 'p3-strawberry', when: 'flag.strawberry_open', post: post('works',
    'We asked for a tariff. The government turned us down. To the people on the afternoon line who heard the factory was closing, your supervisor has next week’s rota. I’ll be there for the change of shift.') },
  lab: { scene: 'p3-strawberry', when: 'flag.strawberry_research', post: post('works',
    'Our first meeting with the university is about what we can test there. Someone has already asked me for a delivery date for a new phone. Give the engineers time to unpack.') },
  dockDiscipline: { scene: 'term-katanai-terms', when: "flag.compact_enforced == 'employers_first'", post: post('keln',
    'The contractor got his fine. Our section got a notice too. If you were on the shift please bring your copy to the union office. The man who signed for the envelope had already clocked out.') },
  dockDispute: { scene: 'term-katanai-terms', when: "flag.compact_enforced == 'both'", post: post('keln',
    'We have the dispute entry. Nobody on that shift owes a penalty. I’ve left a copy behind the clock so the night crew can read it when they come in.') },
  budgetRoll: { scene: 'term-budget-vote', when: "flag.vote.term_budget == 'passed' || flag.vote.term_budget == 'watered'", post: post('avros',
    'The Senate has voted. The roll is going up at the district office. A woman rang to ask how her senator voted. I gave her my own vote first, since she lives on my street.') },
  budgetLost: { scene: 'term-budget-vote', when: "flag.vote.term_budget == 'failed'", post: post('lucas',
    'The budget fell. I have the roll here if anyone wants to check my name. What I’d like to see next is the schedule the ministries have to work from on Monday.') },
  droughtTown: { scene: 'p2-dry-season', when: 'flag.famine_relief == 1', post: post('nara',
    'The water, food and seed programme lists forty towns. Mama found our town and rang me. Then she rang her sister to see if the district spelling of her town had fooled her again.') },
  droughtConvoy: { scene: 'p2-dry-season', when: 'flag.famine_relief == 2', post: post('bia',
    'anyone in sugar bay know who keeps the list for water deliveries? the army announcement gave the town. my aunt lives past the last houses and wants to see if they count her road.') },
  researchPlaces: { scene: 'diplomacy-veldmoor-academy', when: "flag.veldmoor_terms == 'places'", post: post('solano',
    'Veldmoor has places for our researchers. If anyone at the university is collecting questions, mine is about the journey home. A year abroad is one thing. A one-way fare is another.') },
  lateRecord: { scene: 'term-public-record', when: "flag.public_record == 'released'", post: post('iara',
    'my editor wants a photo of the new returns. asked if i could go to the place in one of the returns instead. for once she said yes before i’d finished asking.') },
  landNotice: { scene: 'region-mognagna-title-report', when: "flag.mognagna_title_report == 'published'", post: post('tuyu',
    'If you want to ask for a review, bring your own notice to the counter. You can read the general findings on the wall. Please leave other families’ envelopes where they are.') },
  bondSchedule: { scene: 'term-final-forecast', when: 'flag.forecast_bonds_published', post: post('lino',
    'Pension committee tonight. I promised I’d bring the page with the bond payments on it. I printed it at the depot and left it on the machine. Can somebody on the late shift pick it up?') },
  standingBudget: { scene: 'term-budget-vote', when: 'flag.budget_deferred', post: post('lena',
    'the teaching post at my son’s school is still on the noticeboard. someone has crossed out the closing date. does anybody know if they’re keeping the applications?') },
  festivalHire: { scene: 'p2-festival', when: "flag.mognagna_festival_grant == 'event'", post: post('nara',
    'The sound crew have a booking for the next festival. If anyone at the office is reading, the woman who brought us all home in her bus is still waiting for a call.') },
  directPay: { scene: 'party-faith-count', when: "flag.faith_table == 'direct'", post: post('meals',
    'I can take the invoices to the clerk myself now. Could the depot cook wait for me on Monday? I want to see how she puts down things she bought on credit.') },
  municipalShift: { scene: 'party-faith-count', when: "flag.faith_table == 'municipal'", post: post('meals',
    'Glad there’s another sitting. We open the chapel before the first ferry. If anybody from the town kitchen wants our numbers for that hour I’ve kept them.') },
  sharedDeparture: { scene: 'term-export-dispatch', when: "flag.rail_export_review == 'released'", post: post('davi',
    'the co-op has its morning on the railway back. my sister rang the market to see if we still had a stall. same corner, different neighbour. she’s taking the awning.') },
  fullOrder: { scene: 'term-ore-review', when: "flag.export_terms == 'retained'", post: post('bia',
    'grocer downstairs is buying from a warehouse now. the last delivery came in tins big enough for the whole street. anyone near me want to split some peaches?') },
  libraryLoan: { scene: 'region-tekoku-library-report', when: "flag.tekoku_heritage_report == 'schools'", post: post('solano',
    'The library is lending its readers to the schools. My copy has my sister’s name in the front and mine under it. I’d lend it to them if I knew which of us had it last.') },
  schoolNotice: { scene: 'region-tekoku-library-report', when: "flag.tekoku_heritage_report == 'next_edition'", post: post('lino',
    'I’ve been asked for a price for taking the choirs to Tekoku again. Price sent. To the basses who left the drum behind the last time, I have included a seat for it.') },
  carrier: { scene: 'party-meal-receipts', when: "flag.meal_receipt == 'runner'", post: post('meals',
    'You can sign at the counter for a plate you’re taking upstairs. A gentleman came all the way down this morning to thank us and we made him stay for pudding.') },
  returnedSlip: { scene: 'party-meal-receipts', when: "flag.meal_receipt == 'return'", post: post('meals',
    'The slips are coming back with the plates. Someone wrote their recipe for the cabbage on the back. Same amount of butter as ours, for half the cabbage.') },
  hymn: { scene: 'party-tabernacle-visit', when: 'flag.tabernacle_spoke', post: post('lena',
    'mum sent me a video from church. the president thanked them for looking after her family. then mum put the phone in her bag still recording and i got the whole bus ride home.') },
  kitchenKeys: { scene: 'party-faith-count', when: "flag.faith_table == 'common'", post: post('muul',
    'We have the Wednesday key. The parish uses the hall on Thursdays. If you can stay to wash up on Wednesday please tell me. We owe the morning cook a clean stove.') },
  kitchenRegister: { scene: 'party-faith-count', when: "flag.faith_table == 'open'", post: post('meals',
    'Anyone who serves lunch can ask for a place in the municipal book. I’m taking our numbers over after we close. Does the woman who runs the little kitchen by the depot have a form?') },
  kitchenTrucks: { scene: 'party-faith-count', when: "flag.faith_table == 'trucks'", post: post('meals',
    'There’s a promise of a truck for the dry season. I’ll leave the delivery rota up until we have a day and a driver. Please keep your name on it if you can still come.') },
  parishFirst: { scene: 'party-faith-count', when: "flag.faith_table == 'parish'", post: post('muul',
    'The parish keeps its place in the meal book for another year. Our hall is still serving. A neighbour lent us pots on Sunday. I put one away with the lid on and now I owe her a lid as well.') },
  hallFirst: { scene: 'party-faith-count', when: "flag.faith_table == 'tabernacle'", post: post('meals',
    'People have started bringing their tickets here. A man came early because he thought he’d have to stay for the service. We gave him lunch to take to work.') },
  donations: { scene: 'party-fff-donations', when: "flag.church_donations_position == 'register'", post: post('muul',
    'Our hall will put the register beside the noticeboard. You can look up the big gifts there. The man who paid for our roof has asked us twice to spell his mother’s name correctly. I’ve asked him to come and check it himself.') },
  portRates: { scene: 'term-katanai-terms', when: 'flag.concession_terms_public', post: post('teo',
    'the port terms are up. dad went straight to the page about charges and took a picture. first time i’ve seen him use the zoom on that phone.') },
  payroll: { scene: 'term-labor-compact', when: 'flag.labor_compact', post: post('keln',
    'If your firm is on the list, keep your copy of the next pay slip. Bring it with the hours you worked. We can check them together at the gate.') },
  trial: { scene: 'region-tapira-trial', when: "flag.vote.tapira_trial_plot == 'passed'", post: post('davi',
    'found our neighbour’s plot on the trial map. my dad was already asking her about the yield. she said give her a chance to plant the stuff first.') },
  campaignHall: { scene: 'term-campaign-ibira', when: 'flag.cartel_hall', post: post('joana',
    'Plenty of people at the hall by the river today. The woman who came over on my boat with a question brought the map home folded. She wanted the early crossing back.') },
  familyLetter: { scene: 'term-families-close', when: 'flag.families_letter', post: post('rosa',
    'There’s a letter from the President. The families will have a chance to read it. If you want your copy brought round, ring me after six.') },
};

export function meetingPostsFor(scene: string, state: GameState): string[] {
  return Object.entries(meetingPosts)
    .filter(([, entry]) => entry.scene === scene && test(state, entry.when))
    .map(([id]) => id);
}

// The opening feed precedes the first speech. Each subsequent issue covers one published turn.
export const life: Record<string, Post[]> = {
  opening: [
    post('nara', 'Happy new year. To the man who proposed during my last song, I couldn’t hear her over the accordion. How did we do?', undefined, ['teo', 'she said yes. i’m her brother. you’re apparently coming to the wedding']),
    post('bia', 'in the capital for the swearing-in. little cart round the corner does coffee and a hot cheese roll for the price of a coffee inside. i’ve been round the corner three times.', 'rolls'),
    post('lino', 'Driving the early bus up to Vila Tamarin. You can bring the flags. Poles go down the aisle, please. I need both mirrors.'),
    post('lucas', 'On my way to the palace. My daughters picked out the tie, for those of you who’ve already asked. Congratulations, Lara.'),
    post('solano', 'I’m in the capital for the ceremony. Thanks to everyone back in Atiaiaba who sent messages this morning. I’ll be home tomorrow.'),
    post('joana', 'First crossing of the year. One fiddler, two coolers, a very small dog in a very expensive life jacket.', 'ferry'),
    post('rui', 'The shop’s shut today. If you’re the boy who left a radio here for his grandfather, knock on the kitchen door. I got it going.'),
    post('iara', 'first roll of film. was so careful loading it i forgot to take the cap off for the first six pictures'),
    post('malu', 'Mum wants me to take up the hem on her good dress before the speech starts. She’s watching it at home with the cat.'),
  ],
  '1.1': [
    post('bia', 'update on the cheese rolls. her name is Dina. she’s there every morning except mondays. you lot bought everything by nine.'),
    post('nara', 'Somebody’s sent me the wedding date. I’ve got a show that night. How early can you get married?'),
    post('avros', 'Our President. I have a photograph of the first room we hired in Vila Tamarin. Six chairs. We had to take two back to the bar by lunchtime.'),
    post('iara', 'every photographer in the square turned round at once when the singing started behind us. i got a beautiful shot of the backs of their heads.'),
    post('teo', 'just come off nights. apparently i slept through the bells, the band and a man selling whistles outside my bedroom window'),
    post('davi', 'Dad records the first rain in the back of the feed book. Went to put the date in and found my height at seven.'),
    post('malu', 'Seven metres of green cloth left over. Anyone who wants a school skirt made before term starts, bring the child please. A piece of string isn’t a waist.'),
  ],
  '1.2': [
    post('bia', 'asked if i could film lunch service. they handed me an apron. here’s the last picture i had time to take.', 'community-kitchen', ['lena', 'you can come back thursday. same apron.']),
    post('rui', 'This one still had a folded bus ticket inside holding the battery in place. I’ve put in a spring. Ticket’s in an envelope if you want it.', 'radio'),
    post('davi', 'Spent the afternoon looking for a hole in the fence. Watched the calf lift the latch on my way back in.'),
    post('iara', 'picked up my prints. the lab gave me six black ones for free. extremely kind of them.', undefined, ['rui', 'I have a spare strap that ties the cap to the shutter lever. Come by.']),
    post('teo', 'sister just asked if all my friends from the ward are coming to the wedding. who does she think will be at the ward'),
    post('lino', 'Two trips to the depot with a flute case. Young man finally came running up, opened it and took out his lunch.'),
  ],
  '1.3': [
    post('lino', 'Whoever keeps writing the actual times on the timetable at the foot of the hill, keep doing it. Dispatch has started using yours.'),
    post('bia', 'recipe correction. two cloves of garlic. the two bulbs in the video are a private matter.'),
    post('joana', 'The children have gone back to school. I know because I can see my deck again and because I’ve got six lunch tins to take back tomorrow.'),
    post('malu', 'A little girl picked yellow thread for the inside of her navy uniform. Her secret, she says. Showed every customer on the way out.'),
    post('nara', 'I’ve been asked to sing the short version at the wedding. I’ve just heard the groom’s speech. I’d like the same consideration.'),
    post('teo', 'anyone know where to get yellow flowers in april? my sister has a very particular yellow in mind', undefined, ['bia', 'the flower stall behind dina. take a scrap of the dress with you']),
    post('rui', 'My granddaughter’s put the shop on a map on her phone. Had our first stranger in today. Wanted directions to the bakery.'),
    post('solano', 'The invitation to Atiaiaba stands. I’ll take the President round myself. She can pick the day and the local paper can pick the questions.'),
  ],
  '2.1': [
    post('nara', 'Home for three nights. I told Mama I was resting my voice. She’s had a lovely long talk with me.', 'sertao-town'),
    post('bia', 'starting a series on places you can eat well after midnight. first review is from a nurse who sent me a map drawn on the back of her payslip.'),
    post('lino', 'Rain started at the top of the hill. Down at the terminus they were still hanging washing out. Took the picture while I was parked, before anybody asks.', 'nightbus'),
    post('iara', 'assignment was to photograph an empty place. waited forty minutes for the last man to leave the station. he was waiting for me to leave so he could lock up.'),
    post('davi', 'The first row’s up. Kneeling in the dirt counting leaves when I heard Dad behind me counting over my shoulder.'),
    post('malu', 'My new machine has a lamp. I’ve been sewing the wrong shade of blue into half this town’s trousers.'),
    post('joana', 'Last trip up to Porto Jari on Friday is for the school band. If you’re coming too, it’s about an hour and they know one song.'),
    post('avros', 'Budget week. Please put the name of the town on the first page of your request. There are seven places called Santa Luz on the pile in front of me.', undefined, ['lena', 'does the name of the street help? there are two schools here with the same name.']),
  ],
  '2.2': [
    post('teo', '@BiaOrdersTwo if you do the place opposite the hospital please leave out the bit about the back table. some of us sleep there.'),
    post('bia', 'midnight map no. 2. the woman at the bus depot will fry you an egg till the last coach leaves. if you’re the driver she’ll wrap it in bread.'),
    post('rui', 'Found a tape in a player marked MARCH. Thought it was a brass band. Forty minutes of somebody’s baby trying to say “auntie”.'),
    post('lena', 'my son’s decided he’s too big to hold my hand on the way to school. halfway there he asked me to hold his sleeve.'),
    post('davi', 'A week of getting up in the dark to take Dad to market and this morning he’s sold the lot over the phone from bed.'),
    post('iara', 'the man at the station let me in ten minutes before opening. i’ve printed him a copy. he hung it on the only bit of wall that’s in the picture.'),
    post('lucas', 'The Treasury tables have arrived. To the student who asked where I start, look at the footnotes. You’ll find out which promises expire in December.'),
  ],
  '2.3': [
    post('bia', 'today’s lunch was in the canteen at congress. you get exactly one piece of chicken. i watched a senator try.', 'congress-gallery'),
    post('nara', 'The wedding was at eleven. She wore yellow. He wept right through the accordion solo, which is generally my part.', 'wedding'),
    post('teo', 'my sister tells me i cried too. i was standing downwind of my mother’s perfume and i’m sticking to that'),
    post('malu', 'The bride wanted pockets. By the time they left she had a slice of cake in one and the little forks in the other.'),
    post('joana', 'If you were on the crossing at noon and got a picture of the two boats together, could you send it to me? Mine only has the stern.'),
    post('lino', 'Passengers on the last run, you can ask for the bakery even if the bell’s broken. I can hear you from the back.'),
    post('rui', 'The baby on the tape is thirty-two. She came in with a baby of her own. We played it twice.'),
    post('avros', 'The visitor in the gallery with the school drawing, I saw you. Leave it with the clerk if you have to catch your bus. I’ll take it home tonight.'),
  ],
  '3.1': [
    post('avros', 'A school sent me a petition for a bigger playground. Thirty-one signatures and one very good drawing of where the ball goes when it clears the wall.'),
    post('bia', 'my first paid post! the flour people want a cake that serves eight. filming with my family so we’re making three.', 'cake'),
    post('lena', 'The woman upstairs is teaching my son piano. He knows the first six notes of a song. So does the whole building.'),
    post('nara', 'Thank you to the school choir who sent me their recording. The altos have changed my harmony. We’re doing it their way on Friday.'),
    post('davi', 'Could someone bring a working scale to the co-op tomorrow? Same sack as yesterday and it’s three kilos lighter on mine. I’d like to check before I sell.'),
    post('iara', 'developed my first picture in the bathroom. nobody warned me how long you have to stand there in the dark with your brother knocking.', 'prints', ['teo', 'ten minutes is a very long time to be the brother in this story']),
    post('rui', 'If the match goes quiet when you turn the volume up, bring the set in this week. Once the match starts I’ll be listening too.'),
  ],
  '3.2': [
    post('nara', 'Left my good black dress on the bus. If you’re doing the evening run to Mognagna, it’s over the seat behind you. Please don’t fold it.'),
    post('bia', 'night shift no. 4. the soup at the gates comes with a saucer underneath. by the time you get to the bench you’ll have soup in both.', 'port-gates'),
    post('teo', 'finally got the rota i wanted. every tuesday evening free. enrolled in a course that meets on thursdays.'),
    post('malu', 'The dock boys want their names inside their collars. Four of them are called Paulo. Going to need a second line.'),
    post('lena', 'piano update. he can play the whole tune with his right hand. his left hand’s working on something of its own.', undefined, ['nara', 'Tell him my left hand took an extra year. Still tries to go home early.']),
    post('rui', 'My granddaughter made me a sign saying repairs while you wait. I’ve added two words. If lucky.'),
    post('iara', 'sold a picture to the local paper. spent the fee on every copy the kiosk had.', undefined, ['lino', 'You left one on the bus. I’ve pinned it behind my seat.']),
    post('solano', 'The university has given us the small hall again. If you’re coming from out of town, come straight to the front. The rest of us can stand.'),
  ],
  '3.3': [
    post('bia', 'festival fried cakes. had one with sugar and one without for comparison. the third was to get change for the bus.', 'festival-square'),
    post('lino', 'Found a black dress on the July coach to Mognagna. Just seen Nara Luzia asking about it. My wife has had it cleaned.'),
    post('teo', 'mum’s taped my class schedule to the fridge. i’m twenty-three and i look at it every time i go in there.'),
    post('malu', 'I keep a tin of buttons from clothes people have outgrown. A man recognised his school blazer in it today.'),
    post('davi', 'Last bit of light over our place. I went back for the hat in the morning.', 'field'),
    post('iara', 'first exhibition! six prints in the window of a shoe shop. if you stand by the sandals the light’s quite good.', undefined, ['malu', 'Saw the one of the station on my way to work. Went back at lunch to see it again.']),
    post('nara', 'Back in Mognagna. Mama’s put a towel on the good chair for my stage dress and told me to sit on the stool.'),
    post('lucas', 'My daughters gave me a book for the holidays. Inside the cover they’ve written “You may not quote this in the Senate.”'),
  ],
  '4.1': [
    post('nara', 'Wearing an old friend tonight. Thank you to Lino, his wife and, by the smell of it, a very fine lavender soap.'),
    post('bia', 'you can stop sending me the clip of me saying i’d never do a cookbook. the publisher’s already seen it.'),
    post('teo', 'night classes started again. the woman who sits next to me brought a thermos and two cups without asking. we’ve never spoken.', 'thermos'),
    post('rui', 'I’ve taken on an apprentice. She’s eleven, here on Saturdays and has already corrected the spelling on my sign.'),
    post('joana', 'New seat cushions. The first passenger to notice was a dog who refused to get off at his stop.'),
    post('davi', 'Dad’s stopped coming to market. Says I get a better price on my own. Rings me after every sale to check.'),
    post('lena', 'the neighbour upstairs is moving. she said we can have the piano if we can get it down a flight of stairs. has anybody done this without losing a friend', undefined, ['lino', 'Take the door off first. I can bring three friends on Sunday and I’d like to take all three back.']),
    post('avros', 'Several old friends have asked how I used to keep count during a long sitting. A pencil, a list and a very good view of the door.'),
  ],
  '4.2': [
    post('bia', 'guest lecture on making a living online. front row wanted to know how much i make. back row wanted to know what my mother thinks i make.', 'university-hall'),
    post('teo', 'first day back in class after a night shift. wrote my own name under “emergency contact”.'),
    post('malu', 'Made a jacket with a deep inside pocket for a student’s camera. She’s just sent me the first photograph. Me, bent double looking for my chalk.'),
    post('iara', 'paid for my camera pocket in portraits. i think i got the better end of it.', undefined, ['malu', 'You found my chalk. We’re even.']),
    post('lino', 'The boy who used to do his homework on the wheel arch is in a driver’s uniform this morning. He’s showing me how to work the new ticket machine.', undefined, ['rui', 'I have the old one on my bench. The children come in just to hear it ring.']),
    post('joana', 'Took two sacks of oranges down and brought a box of empty jam jars back. I have high hopes for the return trip.'),
    post('davi', 'Someone has put my father in the growers’ group chat. He signs every message with his full name and the farm address.'),
  ],
  '4.3': [
    post('nara', 'Last show of the year. The boys gave me a little silver accordion on a chain. It makes absolutely no sound. Perfect.'),
    post('bia', 'port lunch thread is back. tell me which gate you work at when you recommend a place. that was a very long walk with a bowl.'),
    post('lena', 'it took six people and a door off its hinges. the piano’s home. little star’s where he puts his thumb.', 'keys'),
    post('malu', 'Closing at noon tomorrow. If you still want that white suit for New Year’s Eve, this would be a very good time to come and try it on.'),
    post('rui', 'We’ve started putting a little dot on the dial where the football comes in. Saves a lot of calls on Sundays.'),
    post('teo', 'three of us have swapped shifts so we can each be home for one meal. someone check my sums because i appear to be eating twice', undefined, ['bia', 'you’re eating twice. you’re welcome. save the tin for me.']),
    post('iara', 'the shoe shop sold my last print. they’d put a little gold sticker on it that said final pair.'),
    post('keln', 'To the crews working through the holidays, the union hall will be open after the last shift. Bring the children. We have more presents than names.'),
  ],
  '5.1': [
    post('bia', 'book proofs came. my mother has crossed out “a pinch” everywhere and written “let me see your hand”.'),
    post('nara', 'I tried a new song last night. By the second chorus a woman at the front had a better ending for it.'),
    post('joana', 'A boy asked if I’d teach him to steer. He’s been on this boat every morning since he was five. I said yes before I remembered to ask his mother.'),
    post('lino', 'A new driver asked how long you wait when you see someone running. Depends how far it is to the next bus, son.'),
    post('teo', 'our lecturer fell asleep on the bus home with his papers on his lap. whole back row got off in silence.'),
    post('davi', 'Keeping the seed receipts in a biscuit tin now. Dad’s been keeping cash in an identical tin. We’ve agreed to label one.'),
    post('malu', 'Alteration of the week. A man wants his wedding suit to fit his daughter. She looks better in it than he did. He said it first.'),
    post('solano', 'The mayor came all the way down here to ask about the road and got ten minutes. I walked him back to the station so he could finish telling me.'),
  ],
  '5.2': [
    post('lena', 'My boy played a whole song today. Somebody knocked on the wall at the end. Three little knocks, like applause.'),
    post('bia', 'train crews win breakfast. one tin for the eggs, one for the bread and a third they wouldn’t open till i put the camera away.', 'rail-yard'),
    post('iara', 'trying portraits on the river this week. joana says if i want everyone looking the same way i should bring oranges.'),
    post('rui', 'First time my granddaughter’s fixed one from start to finish. She asked what her share was. I was hoping for a little longer to think about that.', undefined, ['malu', 'Pay her before she learns to do your books as well.']),
    post('nara', 'Dora sent me the last line on the back of a cake box. I’ve got it on the music stand. It’s a very good line and a very large box.'),
    post('lino', 'Left the window open at the depot. I’m now doing the afternoon run with a small wet patch exactly where nobody wants one.'),
    post('teo', 'passed anatomy. sent a picture of the mark to my sister and she sent back a picture of her ankle. this is how it starts.'),
  ],
  '5.3': [
    post('nara', 'The woman who wrote a better ending to my song from the front row has a name. Dora. You’ll see it beside mine on the new record.', undefined, ['bia', 'dora from the bakery???']),
    post('bia', 'there are six instructions for turning the cake out of the tin and the printer has put the last three on the next page. please turn the page first.'),
    post('joana', 'Mother said he could learn. Made him practise tying up in the rain. He’s the first person aboard now, even on Sundays.', undefined, ['iara', 'i’ve got a picture of him tying up. will bring it down for his mother.']),
    post('malu', 'Wedding suit update. She wore it. Her father put a handkerchief in the pocket for her and needed it back halfway through.'),
    post('lena', 'he’s started giving lessons to the little girl next door. i stood in the hall and heard him say “take your time” in exactly his teacher’s voice.'),
    post('iara', 'my river portraits came out beautifully. i’m in every one of them as a tiny bent shape in somebody’s sunglasses.'),
    post('rui', 'The new arrangement is a third of the labour and all the old knobs she can fit in her pockets.'),
    post('avros', 'The boy who drew the playground sent a second drawing. He’s put a goalpost where I was standing. Fair enough.'),
  ],
  '6.1': [
    post('bia', 'no video tonight. i’m sitting with my aunt while she goes through a box of old family papers.'),
    post('teo', 'Lost property at the hospital has a drawer just for reading glasses. You have to describe yours. I had to borrow a pair to do it.'),
    post('joana', 'If you’ve booked passage for an elderly relative please tell me which bank they’re on. I’ll come in as close as I can.'),
    post('lino', 'There’s a notebook at the depot now for anyone looking for a driver from the old routes. Leave a number. Some of the retired men still come in for coffee.', undefined, ['rosa', 'Thank you. Two of the men have already called us.']),
    post('malu', 'Mum’s asked me to let out the sleeves of a coat that’s been in her cupboard since before I was born. Found a cinema ticket in the lining.'),
    post('davi', 'Dad came out to the gate this morning with the scale under his arm. First market we’ve done together in a year.'),
    post('iara', 'printing family photographs at the library this week. bring the negatives if you have them. you keep the originals.'),
    post('lucas', 'For the families going through the records this week, our office copier is yours. Use the side entrance. The front steps are difficult with a chair.'),
  ],
  '6.2': [
    post('nara', 'Yes, Dora from the bakery. She’s had her first royalty cheque and the mixer’s paid for.'),
    post('bia', 'someone brought a copy of my book to the signing with every single page stained. best review i’ve had.', 'recipes'),
    post('teo', 'last lecture tonight. the woman with the thermos is called Vera. every thursday for a year and i only found out at the roll call for certificates.', undefined, ['bia', 'vera with the green thermos? ask her what she puts in that coffee. she won’t tell me.']),
    post('lena', 'we’ve got a recital date. my job is to sit where he can see me and absolutely under no circumstances sing along.'),
    post('rui', 'A man brought his kitchen radio in wrapped in a towel. His wife rang to ask if I could have it back by four. She meant the towel.'),
    post('malu', 'My first apprentice started today. She can put in a zip better than I can. I’ll teach her what to charge for it.'),
    post('joana', 'The young fellow did the whole crossing with me standing beside him. Smooth as glass. He’d polished his shoes.'),
    post('solano', 'A young man from Tekoku asked me what he’d earn if he came home. I gave him three employers’ numbers. He rang me back with three figures I wouldn’t come home for either.'),
  ],
  '6.3': [
    post('lino', 'Last run tonight. If you’re at the stop by the cemetery, stand under the lamp so I can see you. I’ll wait.'),
    post('bia', 'putting the phone away for supper. dad’s asked me to take a picture of the table first. just for us.'),
    post('nara', 'I always ring Mama before the last show of the year. Tonight she answered from the second row. The band were all in on it.'),
    post('iara', 'went back to the station to give the night porter his christmas print. he’d left me a card with a key drawn on the front.'),
    post('teo', 'covering the early shift so vera can catch the first coach to her daughter’s. she’s left me the thermos.'),
    post('rui', 'Shop closes at four. There’s a box by the door with working sets for anyone who’d like one. My granddaughter picked the stations.'),
    post('lucas', 'End of year accounts are out. I’m grateful to the clerk who sent the tables in a format that lets you add the columns. I’ve been asking since March.'),
  ],
  '7.1': [
    post('nara', 'Election year again. If you hear my voice coming out of a van at seven in the morning, do let me know who’s driving.'),
    post('bia', 'back where we started. dina remembers my order. she also remembers i owe her for a coffee.'),
    post('malu', 'First school uniforms of the year. Little girl came back for yellow thread again. She’s nearly as tall as me now.', 'stitches'),
    post('teo', 'first student following me round the ward today. he brought two pens. by lunchtime we were sharing one.'),
    post('joana', 'He’s got his own boat now. Passed me going the other way this morning and gave me the most formal wave I’ve ever seen.'),
    post('lena', 'he finished the piece, stood up, looked straight at me and bowed. i kept my mouth shut. the woman behind me did enough crying for both of us.', undefined, ['nara', 'You can sing at mine. Bring him.']),
    post('iara', 'the paper wants a picture of the same street every month until december. bought a piece of chalk to mark where my feet go.'),
  ],
  '7.2': [
    post('bia', 'two brothers have opened lunch counters across the street from each other. each says his mother gave him the family recipe. i have cleared my afternoon.'),
    post('lino', 'Election posters are going up. Friendly reminder that the little blue sign underneath tells people where the bus stops.'),
    post('nara', 'New record’s out. Dora has bought six copies and says the bass is too loud. She’s been working with us long enough to be right.'),
    post('davi', 'Found my name in Dad’s feed book again. After the last height mark he’d started writing down what I got for the beans.', 'ledger'),
    post('rui', 'My granddaughter has changed the shop sign again. It says Vieira & Granddaughter. Her mother has asked what happened to the intervening generation.'),
    post('teo', 'the student’s started bringing me coffee. i told him he didn’t have to. he said he knows.'),
    post('malu', 'A woman came in with a photograph of a dress I made her twenty years ago. She wants the same one again, this time with pockets.'),
    post('solano', 'Take the microphone down off the stage tonight. I want to hear the questions at the back without somebody up front explaining what the man meant.'),
  ],
  '7.3': [
    post('nara', 'Four years ago I could finish a set in a pair of heels. Tonight I did the last three songs in the slippers from the hotel. Standing ovation.', 'slippers'),
    post('bia', 'the brothers have agreed to a blind tasting. their mother’s coming. she says she’s been waiting for someone to invite her to lunch for years.'),
    post('joana', 'There’s a new baby on the morning run. The whole boat whispers for the first twenty minutes. Even the fish sellers.'),
    post('lino', 'My youngest passed her driving test. I’ve been invited to sit in the back and enjoy the view.'),
    post('iara', 'someone’s painted over my chalk mark. the woman in the corner shop knows exactly where i stand. she put me back by the drain.', undefined, ['rui', 'I’ll make you a little brass mark. Ask her where she wants it.']),
    post('davi', 'Sunday market now. Dad wears a clean shirt and spends the whole morning pretending he doesn’t know me so he can hear what people say about the fruit.'),
    post('avros', 'Old campaign rule. Write the name of the person who lent you the chairs on the underside of the seat. I’m still getting calls about a dozen from my first election.'),
  ],
  '8.1': [
    post('bia', 'same stew. same kitchen. different brothers carrying it across the street. their mother knew from the first spoonful.', 'beans'),
    post('teo', 'mum’s got a new shopping list on the fridge. half of it’s in my handwriting. apparently i wrote it after nights and we now have six lemons.'),
    post('nara', 'For everyone asking about the autumn dates, I’ve put the extra night in Mognagna up first. Mama would like me to point out that her kitchen is full.'),
    post('malu', 'Made the band matching waistcoats. The drummer has asked if his can have flames. Negotiations with his mother continue.'),
    post('rui', 'We’re opening late tomorrow. My granddaughter’s getting a prize at school and somebody has to stand up when they call her name.'),
    post('iara', 'eight months of the same street on my wall. you can watch the little tree outside the chemist’s grow past the window.'),
    post('solano', 'Our office in Atiaiaba will answer you in the language you write to us in. We managed it before the election was called. We’ll manage it afterwards.'),
  ],
  '8.2': [
    post('bia', 'last page of the new edition is blank. write your own version there. if you send me a picture i’ll cook one every sunday till i run out.'),
    post('lino', 'My youngest drove me to work this morning. I sat in the back like she asked. First time in my life I’ve been dropped off at the depot.'),
    post('nara', 'The last night at home sold out. We’ve found room for a row of stools at the side. You’ll see very little of me and quite a lot of the accordion player.'),
    post('teo', 'sister’s having a baby. she’s asked if i can be there. i said of course. she said as my brother, teo.', undefined, ['nara', 'Now I’m going to need the date again, aren’t I?']),
    post('malu', 'We settled on red lining. He opens his waistcoat at the end of every song like a magician.', 'waistcoat'),
    post('davi', 'Good market today. Let Dad write the price in the book. He’s left a blank page after mine for my daughter.', undefined, ['bia', 'will you ask her what she’d grow? i’m taking requests for the next edition.']),
    post('rui', 'She wants to study sound. I’ve put the first radio she fixed in the window with a card saying who did it. That one’s staying here.'),
    post('iara', 'i thought the pictures were about the street. laid them out on the floor and noticed the same two people getting a little closer on the bench each month.', 'street'),
  ],
};

// Keyed to the actual published items, including conditional and off-calendar stories.
export const reactions: Record<string, Post> = {
  // Regional dispatches. The issue stores the selected article, so later turns cannot rewrite a reply.
  "gov-stoppage": post('joana', "No ore on the landing board this week. The passenger boat is still on the usual hours."),
  "gov-restart": post('joana', "The yard has put up new collection hours. They’ve left the old ferry timetable underneath."),
  "gov-deeds": post('davi', "The branch will take the forms now. They still want the registry number before they approve a loan."),
  "gov-pool": post('davi', "One trip to the association office this morning. Seed delivery is down for Thursday."),
  "gov-missed": post('davi', "Next list opens in January. We can file the same survey again, which saves a fee."),
  "gov-harvest": post('davi', "Two loads before lunch today. Anyone returning empty crates can leave them at the yard."),
  "gov-divert": post('davi', "Anyone else going to the auction by road on Friday? We’ve got room for twelve more crates."),
  "gov-trial": post('rui', "For everyone asking at the shop, the sample is a motor. We’re still ordering the boards from the same distributor."),
  "gov-accepted": post('works', "Our first local assemblies passed the endurance test. The purchasing office will take enquiries from other manufacturers on Monday."),
  "gov-licences": post('rui', "The lab sent the form this morning. Repair shops can apply too, if we bring a sample."),
  "gov-works": post('lino', "The utility is taking address corrections until Friday. They still have our building down as a bakery."),
  "gov-smaller": post('teo', "The payment was twenty. The sixty people are quoting was the earlier estimate."),
  "gov-workshop": post('malu', "Second order came in. Same jacket, different pockets. We can use the old pattern."),
  "gov-vans": post('malu', "We can fit six boxes in the small van if the hangers travel separately. The depot charges by the trip."),
  "gov-cover": post('malu', "Daytime collection from now on. Leave the loading space clear after nine, please."),
  "gov-hours": post('lino', "Took the last appointment after work. The bus back is the one from the market entrance."),
  "gov-partial": post('lino', "Call before you go. The timetable outside is for the whole district, not this branch."),
  "gov-pay": post('teo', "The new table has hours worked next to pay. At last I can compare two months with different numbers of Saturdays."),
  "gov-licence-delay": post('iara', "Downloaded the register. The index goes to page 86 and the file ends at 62."),
  "gov-combined": post('davi', "The seed office has sent the growers a form asking what they sold. Usually they only ask how much we planted."),
  // End regional dispatches
  'c1t1-ledger-current': post('lucas', 'A few people have asked me about the new tax rates. I didn’t hear any figures in the speech either. I’ll ask Fontes when I see him.'),
  'c1t1-clarion-ibicui': post('solano', 'I’d hoped to hear more about Tekoku this morning. I’ve asked the President to come to Atiaiaba and take questions here.'),
  'c1t1-dispatch-sovereign': post('ashby', 'Congratulations to President Vento on taking office today. I’ve invited her to Moreya and look forward to our first meeting.'),
  'c1t1-voice-tamarin': post('lino', 'I was driving that bus. The two women you interviewed are sisters. They get on together every morning at the bakery.'),
  'c1t2-voice-families': post('rosa', 'She sat down with us. For those who couldn’t come, I wrote down the questions in the order we asked them. Come by after six and I’ll read them out.'),
  'c1t2-voice-anteroom': post('rosa', 'If the lady who helped me pick up the papers on the bus sees this, we got them all in. Thank you again.'),
  'c1t2-ledger-lessa-open': post('lessa', 'Some of you are asking if I have the President’s vote. She agreed to discuss the proposal. That’s as far as we got today.'),
  'c1t2-clarion-tekoku': post('solano', 'If you were turned away when the tables folded up, go to Daur’s office. He has the sheets. Tell him I said he could stay late.'),
  'c1t3-ledger-gp1': post('tuyu', 'The first question at our meeting was who had given permission to walk through the gardens. The man with the map had to ring somebody.'),
  'c1t3-ledger-gp4': post('lucas', 'I’m glad they picked the railway. I’d like Planning to publish the freight rates soon. The growers in Tapira need those figures when they go to the bank.'),
  'c1t3-ledger-gp6': post('lena', 'mum just rang to say we’re getting sewers. rang again to say keep the buckets.'),
  'c1t3-ledger-held': post('avros', 'Three delegations came to see me today. I told each of them their project was still in the running. For once everyone left happy.'),
  'c2t1-ledger-debt-borrow': post('lucas', 'I’ve asked Fontes for the repayment schedule on the new loan. I’ll put a copy up here when it comes through.'),
  'c2t1-ledger-debt-eased': post('lucas', 'More time is worth having. How much did we pay for it?'),
  'c2t1-ledger-debt-hold': post('lucas', 'For those checking the payment dates against last year’s calendar, Treasury has confirmed they haven’t changed.'),
  'c2t1-ledger-debt-pay': post('lucas', 'Principal now has a line of its own in the accounts. I’ve spent a good many afternoons asking for that line. My thanks to Treasury.'),
  'c2t1-voice-transfers-cut': post('keln', 'I’d like the senators who voted for this cut to come to the shops with me on payment day. Bring a pencil.'),
  'c2t2-ledger-reform-for': post('solano', 'Lessa can have my answer now. Which of our senators would she like me to send home?'),
  'c2t2-ledger-reform-against': post('lessa', 'The President won’t be taking this up this year. I’m going to see how many signatures we can get in committee.'),
  'c2t2-ledger-reform-free': post('solano', 'I’m glad Vento raised the smaller states. I’d be happy to show her our figures for Tekoku.'),
  'c2t2-ledger-reform-sub': post('solano', 'I’d welcome a meeting on state powers. Tekoku has been asking for more control over our own revenue for years.'),
  'c2t3-ledger-vote-failed': post('lessa', 'I kept the division list from the first time we tried this. There are names in the yes column today I never thought I’d see there. I’ll start with them next time.'),
  'c2t3-ledger-vote-passed': post('lessa', 'I asked the clerk if I could watch him change the register. He made room for me at his desk.'),
  'c2t3-ledger-regional': post('solano', 'When the first bill arrives for the services we’ve just taken over, I’ll post it here.'),
  'c3t1-ledger-tax-1': post('lucas', 'Yes, I shall pay more. I was rather hoping one of the six gentlemen who asked me would also ask what the money will buy.'),
  'c3t1-ledger-tax-2': post('lucas', 'Two points off the domestic rate. I intend to quote the President extensively at our next party conference. I trust she won’t mind.'),
  'c3t1-ledger-tax-3': post('lucas', 'I’ve read the list of exemptions we lost. I recognise several that were described to me, in this very building, as permanent.'),
  'c3t1-ledger-tax-none': post('keln', 'Another tax season for the people who can afford accountants to explain why they owe nothing.'),
  'c3t2-ledger-avros': post('avros', 'To my friends in Mognagna, my office will open at eight as usual. If you’ve come all that way to see me about a bridge you’ll see me about a bridge.'),
  'c3t2-ledger-strike': post('keln', 'The men who load the ships have been telling us what an hour of their time is worth. The shipowners have just put a much higher figure on it.'),
  'n32-dispatch-arenza-bilateral': post('arguedas', 'I couldn’t persuade President Vento on the commission. Next time I’ll bring a driver who has actually had to fill in those forms.'),
  'c3t3-voice-encore': post('nara', 'To the little girl at the barrier, you knew the verse, the key AND when to come in. My job is in considerable danger.', undefined, ['bia', 'and to the man who fixed the shoe please get in touch. i have a bag with a very similar problem.']),
  'n33-clarion-solano-met': post('solano', 'We spoke. She can ring me again. To the gentleman already asking which ministry I’ve been given, try ringing her yourself.'),
  'n33-clarion-solano-refused': post('solano', 'I asked her myself. She said no. Those of you who wanted me to give her a hearing can say I did.'),
  'n33-clarion-solano-rebuttal': post('solano', 'The university steps are open to everybody. I’m glad the President found them.'),
  'n41-ledger-pec-fell': post('solano', 'They’d counted us in. Somebody should have come up here and asked.'),
  'n41-ledger-pec-modest': post('solano', 'Count the seats for Tekoku again this morning. Every one still there.'),
  'n41-voice-bridge': post('lino', 'The drivers are collecting for the two families. Envelopes at the depot. Put a name on yours if you’d like a receipt.'),
  'n41-voice-trench': post('lena', 'we’ve got beds for two of the families. still looking for a room on the ground floor for the third.'),
  'n42-clarion-tax-lower': post('solano', 'Keep this month’s pay slip. Lay it beside the next one. Write to me if you can find the cut.'),
  'n42-dispatch-veldmoor-signed': post('varn', 'Our first joint academy in Arvane will be in Atiaiaba. I hope the first exchange students write home often. My own parents waited nearly a term.'),
  'n42-ledger-tax-failed': post('lucas', 'I’ve had a few calls from businesses about the vote. Keep using the forms Treasury sent you last month. The bill didn’t pass.', undefined, ['avros', 'Please tell them to keep the envelopes too. The return address has changed.']),
  'n43-clarion-berth-lease': post('solano', 'Thirty years. A child born this morning could be running the port before we get that terminal back.'),
  'n43-clarion-berth-one': post('solano', 'Zharan will pay what every other line pays for a berth. I’m pleased Vento held out for that.'),
  'n43-clarion-berth-refused': post('solano', 'I backed the President on turning down this lease. I owe a few people at the port a call to thank them for walking me through it.'),
  'n43-canopy-health-cut': post('teo', 'please ring the clinic before you make the trip. we’re down to three days a week and the days are different in each town.'),
  'n51-dispatch-creditor-federation': post('ashby', 'An Arennian bank will refinance part of Kunasai’s debt. I reminded our bankers this morning how much of our own trade passes through Katanaí.'),
  'n51-dispatch-creditor-zharan': post('kasrai', 'I welcome the confidence Kunasai has placed in Zharan. Our two finance teams have earned a quieter weekend than the one they just spent together.'),
  'n51-ledger-debt-bonds': post('lucas', 'A constituent asks if I’d buy the new bonds. Yes. He then asked if I’d put my entire pension in them. We had a much longer conversation.'),
  'n51-ledger-debt-suspend': post('lucas', 'At breakfast I was asked when payments would resume. By lunch the question was whether they would. The Minister has the floor.'),
  'n51-ledger-debt-repudiate': post('keln', 'I’m glad somebody finally asked why the people still waiting for the sewer should pay twice for digging it.'),
  'n52-ledger-tapira-crews': post('keln', 'The crews in Tapira get paid first. Keep your time sheets until the money’s in your hands.'),
  'n52-ledger-tapira-refused': post('lucas', 'The bank will have its answer from Treasury before the farmer has his. This is a particularly cruel way to find out you’re on your own.'),
  'n52-ledger-tapira-planting': post('lucas', 'Seed for Tapira. Good. May I suggest the purchase order travel a little faster than the decision did?'),
  'n52-canopy-boat-funded': post('tuyu', 'Fuel and a mechanic for the clinic boat. Please tell the families at Porto Jari to keep the dates it actually comes. We’ll compare notes at the end of the month.'),
  'n52-clarion-queue-front': post('solano', 'Take your papers to the table inside. Our people will help with the forms. Nobody needs to see a party card.'),
  'n52-clarion-queue-corrected': post('solano', 'The address on the new notice is right. There are still only two counters, so please allow time if you’re coming in by bus.'),
  'n53-clarion-north-high': post('solano', 'Daur says the figures take twelve minutes to read aloud. Give me fifteen. People will want to hear some of them twice.'),
  'n53-canopy-second-ibira': post('tuyu', 'Please send the plans to the council before the meeting. We lose half the morning every time somebody has to drive back for a larger map.'),
  'n53-ledger-pledge': post('lucas', 'Several of you asked if that promise covers next year’s taxes. So far the President has only committed to polling day.'),
  'n61-voice-files-opened': post('rosa', 'Two registers. If you’re going alone and would like someone to sit beside you while you look, I’ll be there.'),
  'n61-voice-files-sealed': post('rosa', 'They want to know who took the ledger out. I want to know who put my brother’s name in it.'),
  'n61-voice-files-curated': post('rosa', 'We have a list of names too. We’ll read it against the ministry’s list, one at a time.'),
  'n61-voice-files-compact': post('rosa', 'When the burial records come, we’ll ring the families first. Please give them time to tell their children.'),
  'n61-ledger-avros-notice': post('avros', 'Quite a few people have called to ask what I wrote to them. Friends, you have the letters.'),
  'n62-ledger-debts-renegotiated': post('lucas', 'I’m hearing from several districts that the money they were promised has been put off until next term. Please send my office a copy of the letter if yours is one of them.'),
  'n63-dispatch-arenza-signed': post('arguedas', 'We have a cattle quota and a joint commission. I suspect I know which of the two my neighbours will ask me about when I get home.'),
  'n63-dispatch-arenza-narrow': post('arguedas', 'We managed the forms. If you’ve ever spent a day at the crossing with a load of cattle, you’ll understand why I’m pleased about the forms.'),
  'n71-dispatch-arenza-arguedas': post('arguedas', 'Thank you, Arenza. I’ve just spoken to Inés Leiva. She asked after my family before we got down to the result. I appreciated that.'),
  'n71-dispatch-arenza-leiva': post('arguedas', 'I congratulate President-elect Leiva. I’ve asked my office to have the papers on the border talks ready for the incoming team.'),
  'n72-canopy-boat-year': post('tuyu', 'We kept the dates. There are names in the appointment book now where we used to put a line through the week.'),
  'n73-clarion-convention': post('solano', 'The hall chose me by acclamation. For the benefit of the three men in the back who kept shouting after we’d finished, I accept.'),
  'n71-clarion-solano-opens': post('solano', 'Forty minutes in the square and my sister says I forgot to thank the people who put the chairs out. She’s right. Thank you.'),
  'n71-ledger-accounts-arrears': post('lucas', 'If the invoice is still in your drawer on the last day of the year, you still owe the man the money.'),
  'n72-voice-families-waiting': post('rosa', 'We walk slowly so the oldest mothers can stay at the front. Please tell the photographers to leave them room.'),
  'n73-ledger-built-none': post('lucas', 'I asked for a list of opening dates. They sent me the dates on which work began. I’ve sent it back.'),
  'n73-ledger-built-four': post('lucas', 'Four in operation. I congratulate the President. Tomorrow I shall ask her what it costs to keep all four running.'),
  'n81-ledger-ticket-cp': post('lucas', 'That’s my signature below Lara Vento’s. She heads the Capital Party ticket. I’m standing for Vice President.'),
  'n81-ledger-ticket-pm': post('lucas', 'Congratulations on the nomination, Lara. I’ll see you at the forum in October.'),
  'n81-ledger-ticket-cv': post('keln', 'Lara Vento heads our ticket. Anyone who wants to know what we asked of her can pick up the programme at the hall. I’ll be there folding copies.'),
  'n81-ledger-ticket-retired': post('solano', 'I’ve just heard Vento won’t be standing again. I wish her and her family well. We’ll be in the square at the usual time tonight.'),
  'n82-voice-stop-honest': post('lena', 'first time i’ve heard somebody at that microphone say our street still isn’t finished. i’d like to hear a date next.'),
  'n82-voice-stop-boast': post('lena', 'my husband takes a book out to the gate when the tank’s due. he read most of one last wednesday.', undefined, ['malu', 'Tell him to come round for the folding stool. I’ve got it till Friday.']),
  'n82-voice-stop-none': post('lena', 'the leaflets are here. if anyone from the campaign is coming to collect them we could use a hand with the chairs.'),
  'n82-ledger-forum': post('solano', 'I’ve had messages asking why I didn’t follow up. We were allowed one question each. I’ll put the rest to her in writing.'),
};

// A published decision can change both the public debate and somebody’s working day.
export const everyday: Record<string, Post> = {
  'c1t1-canopy-arvane': post('joana', 'Taking the long bend past the sandbar till we get some rain. If you’re catching the coach, come on the earlier boat.'),
  'c1t1-voice-silence': post('lena', 'my mother stood up when she thought our street was coming. stayed standing right through the music at the end.'),
  'c1t1-clarion-silent': post('rui', 'First year my brother hasn’t put his good jacket on to listen. He took it off the hanger this morning and put it straight back.'),
  'c1t2-ledger-books': post('malu', 'Eight months. That’s how long the man who ordered those work shirts has been saying “as soon as they pay us”. I owe him an apology.'),
  'c1t2-canopy-tobacco': post('teo', 'grandad called to ask if the doctors meant his old factory. we ended up writing down every place he’d worked since he was fourteen'),
  'c1t3-ledger-gp4': post('davi', 'Dad’s dug out the old rail timetable. Trying to explain to him that we can’t book a wagon just yet.'),
  'c1t3-ledger-gp1': post('joana', 'Two men with cases full of sample jars want a regular ride up to Tauá. They’ve asked if the river runs to a timetable.'),
  'c1t3-voice-gp6': post('malu', 'The neighbour with the sewing machine in her front room has asked for help moving it before they dig. Anyone got a trolley?', undefined, ['lino', 'I’ve got a folding one under the front seat. Meet me at the top stop at six.']),
  'c1t3-ledger-held': post('lena', 'keeping the tank on the roof another summer then. my brother’s coming to patch it on sunday.'),
  'c1t3-canopy-mercury': post('iara', 'took pictures of the three places where they filled the bottles. grandpa recognised the bend where he taught me to swim.', undefined, ['joana', 'Your grandfather taught half this bank. Tell him I still hear him shouting “kick” when I go in.']),
  'c2t1-voice-transfers-start': post('lena', 'mum had the money when we got to the till. first time in months we’ve gone straight through without putting a thing back.'),
  'c2t1-voice-transfers-cut': post('lena', 'took the soap and the coffee back out of the basket. boy at the till quietly held the coffee till i came back after work.'),
  'c2t1-canopy-rains': post('davi', 'Three weeks late and it all came in a night. Dad got up twice to move the bucket so he could measure it properly.'),
  'c2t2-canopy-sertao': post('nara', 'My aunt’s sent a list of the houses out past the bend for the water drivers. There are two more behind the old dairy. You can’t see them from the road.'),
  'c2t2-canopy-sertao-wait': post('nara', 'The club at home’s collecting tins of milk for the families out by the dry creek. You can leave them at the ticket window right up to showtime.'),
  'c2t3-voice-march': post('lino', 'If you came down from the hill for the march, the return stop’s moved round the block. Look for me by the bakery.'),
  'c3t1-dispatch-phones': post('rui', 'Three people in before lunch asking if I’ll still fix the old handsets. As long as somebody keeps breaking them, yes.'),
  'c3t2-ledger-strike': post('malu', 'The shirts for the second shift are folded and waiting. If the gates are still shut on Friday you can take them and pay me later.'),
  'c3t2-voice-strike': post('lino', 'Walking down to the port with the other drivers. I’ve never seen our route from the pavement before. That hill’s worse than I thought.'),
  'c3t2-voice-celia': post('teo', 'please keep the entrance to general clear. people with cameras are standing right where we bring the wheelchairs out.'),
  'c3t3-voice-cleared-yard': post('joana', 'The third landing’s clear. Anyone who’s been carrying boxes all the way to the next bend can start using it again.'),
  'c3t3-voice-first-service': post('lena', 'upper lane’s on the first sheet. took a picture for mum. she’s made it the background on her phone.'),
  'c3t3-voice-lower-blocks': post('lena', 'they’re starting at the bottom. my sister’s thrilled. we’re six flights of steps above her.'),
  'c3t3-voice-road': post('joana', 'They need the landing for the survey. If I miss you at the usual spot, wait under the big tree upstream.'),
  'c3t3-voice-yard': post('iara', 'printed the pictures of the riverbank before the yard goes in. council asked for a second set with dates on the backs.'),
  'n32-ledger-builder-open': post('malu', 'First time I’ve had to quote for overalls in two languages. The size chart is the bit we both understand.'),
  'n32-ledger-builder-national': post('malu', 'The local builder’s rung back about the overalls. Same order, same measurements, everybody a size bigger round the middle.'),
  'n32-ledger-builder-mixed': post('malu', 'They’ve asked for a new price on the work shirts. The price of cotton’s changed twice since I sent the last one.'),
  'n32-ledger-builder-none': post('malu', 'Still no order for the work shirts. If you’d like a very hard-wearing pair of blue trousers I have quite a lot of material.'),
  'n41-voice-trench': post('malu', 'I’ve cleared the cutting table for the neighbours who need to dry out their papers. Bring them over flat if you can.'),
  'n42-dispatch-veldmoor-signed': post('iara', 'a friend is already practising the interview for the new academy. she’s put me in charge of asking difficult questions in a very nice voice.'),
  'n43-ledger-sale-bank': post('davi', 'Took the loan papers in to ask if I still come to the same desk. Woman behind it said she’d been meaning to ask the same thing.'),
  'n43-ledger-sale-utility': post('rui', 'Keep the last bill with the old company’s name on it. I’ve had three neighbours in here looking for the number off theirs.'),
  'n43-ledger-sale-port': post('malu', 'New badge for the port uniforms. I can get the old one off cleanly if you bring the shirt in before it’s washed again.'),
  'n43-canopy-health-clinics': post('teo', 'girl from my course is a year in at one of the new clinics. she knows which kids will cry when she weighs them and which ones just want to take their shoes off themselves'),
  'n43-voice-port-high': post('lena', 'church hall’s full. if you’re coming up after the late shift come round to the side door. we’ve kept plates warm.'),
  'n43-voice-port-low': post('lena', 'had enough room to put a table by the window this year. we all sat down and ate together for once.'),
  'n51-voice-port-compact': post('malu', 'Third month running the port boys have settled on payday. Ordered my own machine this morning. A little scared to say that out loud.'),
  'n51-voice-port-deal': post('malu', 'The raise came through. One of my regulars paid off his account and bought his wife the yellow cloth she’s been looking at since November.'),
  'n51-voice-port-floor': post('malu', 'One of the crews sat on my step working out what the new daily rate comes to in a short week. Left the sums on the back of my order pad.'),
  'n51-voice-port-unresolved': post('malu', 'Only one shift collecting shirts today. Keeping the rest on the rail. Let me know when you’re back.'),
  'n51-canopy-water-funded': post('nara', 'My aunt heard about the water trucks halfway through last night’s show. I could see her telling everybody in the front row while I was still singing.'),
  'n51-canopy-water-held': post('nara', 'I went home with a new guitar case and came back with two of Mama’s empty cans to get the handles fixed. It’s a long walk carrying one by the rim.'),
  'n52-canopy-boat-funded': post('joana', 'I can take the children to school on clinic day again. They’ve got fuel for the other boat every week now.'),
  'n52-canopy-boat-same': post('joana', 'Two clinic days this month. I’ll run back for a second load both mornings. Put your name on the sheet even if it looks full.'),
  'n52-canopy-boat-policing': post('joana', 'The new men at the landing asked when the doctor comes. Twice a month, same as before. One of them has a little boy here.'),
  'n52-ledger-tapira-crews': post('davi', 'We’ve laid the time sheets out on the kitchen table. Need everyone to check the half days before the bank will touch the loan.'),
  'n52-ledger-tapira-plain': post('davi', 'Bank rang. We can carry the debt over the season. Dad’s gone out to get the pump back from my uncle.'),
  'n52-ledger-tapira-planting': post('davi', 'Seed’s covered. Spent the afternoon changing the figures in the book. We can do the back field too.'),
  'n52-ledger-tapira-refused': post('davi', 'No help with the bank. Let the back field go this morning. My cousin’s taking it for grazing till we can plant again.'),
  'n52-ledger-tapira-wait': post('davi', 'We’re down to the last week I can order seed and still get it in on time. The phone’s coming out to the field with me.'),
  'n52-clarion-queue-staffed': post('iara', 'brought my reading for the registry queue and they called my number halfway through the first page. more desks today.'),
  'n52-clarion-queue-old': post('iara', 'queued at the address on the letter. a woman in a dressing gown came out and told us where the office really is. she’s made a sign.'),
  'n53-canopy-mercury-again': post('joana', 'Still bringing drinking water in from town. Leave your empties on the jetty tonight. Please write on the can as well as the lid.'),
  'n53-canopy-second-water': post('nara', 'My cousins have spread the new water map over the dining table. Half the family are on the wrong side of a fold.'),
  'n53-canopy-second-ibira': post('iara', 'the council wants a picture of each landing from the same height. joana’s put a mark on the rail where my elbow goes.'),
  'n61-canopy-built-sanitation': post('teo', 'we used to put a second row of chairs outside the children’s room after heavy rain. they’ve been folded up against the wall all month.'),
  'n61-canopy-built-rail': post('davi', 'They’ve asked us to cover the grain before we get to the siding. Went down to watch them load. I could taste the dust all the way home.'),
  'n61-canopy-built-mine': post('joana', 'First water test came back clear. Council’s taking another next month. I’ve put a crate aside for the bottles.'),
  'n61-canopy-haze': post('iara', 'went back to photograph the skyline from the same roof as last august. couldn’t get the far side of the city to show up at all.'),
  'n62-canopy-drain-high': post('rui', 'Third young engineer in this week selling tools before going overseas. I’ve got a drawer full of good pliers and nobody to pass them on to.', undefined, ['teo', 'our night school has a workshop. i’ll ask when i go in.']),
  'n62-canopy-drain-low': post('rui', 'The university rang to ask where my nephew was working. Put him on the phone. He was upstairs fixing my fan.'),
  'n62-voice-final-cut': post('teo', 'printed the opening days for the health posts again. the old sheet’s worn right through where people fold it down to pocket size'),
  'n63-voice-slopes-better': post('lena', 'both tables are ours now. the bride’s asked how early she can come and put the flowers out. told her she can start at the end where we’ve finished eating.', 'supper'),
  'n63-voice-slopes-same': post('lena', 'still need two people who can carry supper up the last set of steps. the trays come back down much lighter, i promise.', 'supper'),
  'n63-canopy-sertao-better': post('bia', 'found a grocer in the interior still selling fresh cheese when the evening coach came in. went back at nine for more and he was still there.'),
  'n63-canopy-sertao-same': post('bia', 'the driver waited for the price to come down and half the bus got off to buy tomatoes. he got a bag too.'),
  'n71-canopy-hub-full': post('rui', 'They’ve got enough equipment for the whole class. My niece rang and asked if she could have her soldering iron back. Apparently it was a loan.'),
  'n71-canopy-hub-reduced': post('rui', 'Sixty places. My niece keeps refreshing her mail. Her mother’s taken her out for a walk and left me on refresh duty.'),
  'n71-canopy-strawberry-gone': post('rui', 'My nephew’s staying on the assembly line. His wife’s desk is moving overseas. They’re at my kitchen table working out the school dates.'),
  'n71-canopy-planting': post('davi', 'Got the weighbridge slip. I checked the pump hours twice. We’ve grown almost what we used to on half the water.'),
  'n71-canopy-planting-lists': post('davi', 'The list is up at the co-op. If you’re too far out to come in today send me your farm number. I’ll look while I’m here.'),
  'n72-canopy-boat-year': post('joana', 'Last year I kept two seats free for people who’d missed the clinic boat. This morning I gave them to two boys with a very large drum.'),
  'n72-canopy-dredges': post('joana', 'More dredges upstream. Having to take the inside bend at first light now. Give me another fifteen minutes to reach the jetty.'),
  'n72-voice-services': post('lena', 'rang the number beside the school on that list. a real person answered. i’d practised what to say to a machine.'),
  'n72-voice-families-waiting': post('iara', 'asked to photograph the march again. one of the mothers wants a print of the back of her sign. that’s where her grandson wrote his name.'),
  'n73-ledger-built-four': post('iara', 'four opening pictures side by side in tomorrow’s paper. the editor let me keep the one where everybody’s looking the wrong way.', undefined, ['lino', 'The bird landed on the roof behind you. I can prove it.']),
  'n81-canopy-map-same': post('iara', 'took the district map to my aunt. she drew in the bit she walks to get to the road. it runs right off the edge.'),
  'n81-canopy-map-moved': post('iara', 'went back to the two districts we photographed last year. a woman recognised me and took me straight to the bit she wanted me to see this time.'),
  'n82-canopy-river': post('joana', 'The woman next to me asked the reporter for a roof over the landing. She had her shopping under her coat. I said she could put it in the wheelhouse till we left.'),
  'n82-voice-stop-visit': post('lena', 'we had to turn the page sideways to fit all the streets. if you missed yours i’ve got the book till friday.', undefined, ['lino', 'I’ll put a copy up in the bus if you can spare one.']),
  'n82-voice-stop-marco': post('lena', 'that’s my folding chair in the photograph. someone’s taken it home. it’s got blue tape on one leg.'),
};

// A public endorsement can outlast a friendship. File the wording with the issue.
export function ticketReaction(ids: string[], flags: GameState['flags']): string | undefined {
  if (!ids.includes('n81-ledger-ticket-cp')) return;
  if (flags.lucas_breach) return 'My name is on the Capital Party ticket. I will campaign on the programme we both signed. The party office has copies.';
  if (Number(flags['bond.lucas'] ?? 0) >= 2) return 'Lara rang to ask if I was ready to put my name next to hers. I reminded her whose idea the order was. Yes, I’ve signed.';
  return 'I signed the nomination papers this morning. Lara Vento heads the ticket. I’ll be taking questions about our programme when we meet the press.';
}

export function timeline(slot: string, ids: string[], recruited: boolean, ticketPost?: string): Post[] {
  const posts: Post[] = [];
  const seen = new Set<Account>();
  const add = (p: Post | undefined) => {
    if (!p || seen.has(p.author)) return;
    seen.add(p.author);
    posts.push(p);
  };
  if (recruited && slot === '8.1') add(post('nara', 'I said yes to Lara. Communications. Mama’s delighted to learn that all those years on the telephone were professional training.'));
  if (recruited && slot === '8.2') add(post('nara', 'For those who missed me on the radio, the address I gave out was right. The bit about bringing a sandwich was my own advice.', undefined, ['bia', 'for a long wait i’d go with cheese. tomatoes soak straight through the bread.']));
  const ordinary = life[slot] ?? [];
  const publicPosts = ids.map(id => id === 'n81-ledger-ticket-cp' && ticketPost ? post('lucas', ticketPost) : reactions[id]);
  const localPosts = ids.map(id => everyday[id]);
  // Let a resident’s first-hand account take the place of their routine update.
  const responding = new Set([...publicPosts, ...localPosts].map(p => p?.author));
  const continuing = ordinary.filter(p => !responding.has(p.author));
  const topical = [...publicPosts, ...localPosts].filter((p): p is Post => !!p);
  for (let i = 0; i < Math.max(topical.length, continuing.length); i++) {
    add(topical[i]);
    add(continuing[i]);
  }
  return posts;
}

// Rebuild text from edition IDs, preserving the choice as it stood when each issue ran.
export function socialIssues(state: GameState) {
  const latest = state.lastIssue;
  const history: NonNullable<GameState['socialIssues']> = state.socialIssues?.length ? state.socialIssues : latest
    ? [{ ...latest, ticketPost: undefined, recruited: state.flags['cabinet.communications'] === 'celebrity' }] : [];
  return [...history].reverse().map(issue => {
    const { slot, dateLabel, ids, recruited, ticketPost } = issue;
    const live: Post[] = [];
    for (const update of issue.updates ?? []) {
      for (const key of update.posts) {
        const entry = meetingPosts[key];
        if (entry) live.push(entry.post);
      }
      for (const id of update.articles) {
        const reply = id === 'n81-ledger-ticket-cp' && ticketPost ? post('lucas', ticketPost) : reactions[id];
        if (reply) live.push(reply);
        if (everyday[id]) live.push(everyday[id]!);
      }
    }
    const closing = issue.developing ? [] : timeline(slot, ids, recruited, ticketPost).filter(p => {
      const byAuthor = live.filter(sent => sent.author === p.author);
      if (!byAuthor.length) return true;
      return !life[slot]?.includes(p) && !byAuthor.some(sent => sent.body === p.body);
    });
    return { slot, dateLabel, ids, posts: [...live, ...closing] };
  }).concat([{ slot: 'opening', dateLabel: 'Before the oath', ids: [], posts: life.opening! }]);
}
