COURSE.push({
id:'l17',order:17,n:17,level:3,minutes:17,title:'Working with AI',blurb:'Brief it well, check every claim, decide yourself',
goals:['brief an AI assistant so the draft is worth reading','catch invented facts before a traveller does','know what to keep out of the tool, and when an ad needs a label'],
sources:[
'National Institute of Standards and Technology (US), 2024, <a href="https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf">Artificial intelligence risk management framework: generative AI profile</a>, sections 2.2 and 2.4.',
'Advertising Standards Council of India, signed September 2026, <a href="https://www.ascionline.in/wp-content/uploads/2026/09/Guidelines-for-Responsible-Labelling-of-Synthetically-Generated-Content-in-Advertising.pdf">Guidelines for responsible labelling of synthetically generated content in advertising</a>.',
'Maria Rosala and Kate Moran, Nielsen Norman Group, 2024, <a href="https://www.nngroup.com/articles/synthetic-users/">Synthetic users: if, when, and how to use AI-generated research</a>.'],
steps:[
{id:'spot',tab:'Spot',intro:"<p>You asked an AI assistant for a hotel page and got a smooth draft in seconds. Your manager wants it live today. Here is all the hotel has confirmed:</p><p><strong>Neem Aangan, Jaipur. 2 km from Hawa Mahal. Rooftop restaurant, open until 10:30 pm. Breakfast for two included, 7:30 to 10:00. Free cancellation until 48 hours before check-in.</strong></p><p><strong>Tap each dashed line</strong> to see it after a check.</p>",
 blocks:[
 {type:'screen',kind:'app',scene:'fort',title:'Neem Aangan, Jaipur',sub:'Fri 5 Mar to Sun 7 Mar, check-in 2 pm',foot:['₹4,200 a night','Book'],lines:[
  ['Nestled just steps from iconic Hawa Mahal','2 km from Hawa Mahal.','Location'],
  ['Unwind at our award-winning rooftop pool','Dinner on the rooftop, open until 10:30 pm.','Facilities'],
  ['A lavish breakfast for the whole family','Breakfast for two is included, 7:30 to 10:00.','Breakfast'],
  ['Cancel anytime, completely stress-free','Cancel free until Wed 3 Mar, 2 pm.','Cancellation']]},
 {type:'pick',q:'What was the most serious problem with the draft?',opts:[
  {t:'It sounded too formal for a holiday',why:'It was gushing, if anything. Compare each draft line with what the hotel confirmed.'},
  {t:'It used the same words as other hotels',why:'True, and worth fixing. But a dull line annoys people, while another fault here could spoil a trip.'},
  {t:'It promised things the hotel never confirmed',ok:1,why:'There is no pool and no award on the list, and the location, breakfast and cancellation are all wrong. A guest would have found out on arrival.'}]}]},
{id:'brief',tab:'Brief',title:'A good brief has six parts',intro:"<p>A <strong>brief</strong> is the set of instructions you give before any writing starts. Assume an AI assistant knows nothing reliable about this hotel except what you give it. Where you leave a gap, it may fill the gap with something that sounds right.</p><p>Open all six parts and compare.</p>",
 blocks:[
 {type:'explore',q:'What goes in the brief?',options:[
  {name:'Reader',rows:[['Vague','Write for travellers'],['Useful','Couples in Delhi planning a two-night break by train',1]],note:'One clear reader gives the draft something to choose by.'},
  {name:'Facts',rows:[['Vague','A lovely hotel in Jaipur'],['Useful','The full fact sheet, pasted in, with "Use only these facts. If something is missing, ask me."',1]],note:'This lowers the risk of invented details. It does not remove it, so you still check.'},
  {name:'Action',rows:[['Vague','Make it engaging'],['Useful','The reader should tap "See rooms"',1]],note:'Name the one thing the reader should do next.'},
  {name:'Limit',rows:[['Vague','Keep it short'],['Useful','Three options, each up to 60 characters',1]],note:'Ask for several options, then count the characters yourself.'},
  {name:'Tone',rows:[['Vague','Make it fun'],['Useful','Warm and plain, like a friend who has stayed there',1]],note:'One or two lines you have already approved make a good sample to paste in.'},
  {name:"Don'ts",rows:[['Vague','Nothing cheesy'],['Useful','No "luxury", no "paradise", no countdowns, no awards',1]],note:'List the words and claims you will not accept.'}]},
 {type:'text',html:'<h3>Why it sounds so sure</h3><p style="margin-top:8px">The US standards institute, NIST, uses the word <strong>confabulation</strong> for AI systems confidently presenting wrong or false content. It calls this a natural result of how these systems are designed. They work by predicting likely text. [[1]]</p><p>"Rooftop pool" is a likely thing to read on a hotel page. That is not evidence that this hotel has one. A smooth sentence tells you nothing about whether it is true.</p>'},
 {type:'big',html:'The tool <u>drafts</u>. You <u>check</u>, and you <u>decide</u>.'}]},
{id:'build',tab:'Build',title:'Build a brief, keep people out of it',intro:'<p>First put a brief together. Then decide what should never go into an AI tool.</p>',
 blocks:[
 {type:'build',context:'You need push notifications for Neem Aangan. The fact sheet says: <strong>"₹4,200 a night for two, breakfast included, Fri 5 Mar to Sun 7 Mar. Free cancellation until Wed 3 Mar, 2 pm."</strong> Choose the four sentences you would send.',join:' ',end:'That is a brief a colleague could work from too, which is a good test. The draft will still need checking.',parts:[
  {label:'The job and the reader',opts:[
   {t:'Write 3 push notifications for couples in Delhi planning a March weekend.',ok:1,why:'Good choice. It gives the format, the number of options, the reader and the moment.'},
   {t:'Write the best push notifications ever for all our travellers.',why:'"Best" gives no direction, and "all our travellers" means writing for nobody in particular.'},
   {t:'Write some notifications that people in Delhi will really love.',why:'How many, and for which people? The draft will have to guess.'}]},
  {label:'The facts',opts:[
   {t:'Look up the hotel and add its most attractive facts.',why:'You would then have to trace every fact back to a source. Start from what the hotel confirmed.'},
   {t:'Use only this: ₹4,200 a night for two, breakfast included, 5 to 7 March.',ok:1,why:'Good choice. The facts are exact, and "only" makes additions easy to spot.'},
   {t:'Mention the low price, the breakfast and the flexible dates.',why:'The dates are not flexible, and "low price" leaves out the number.'}]},
  {label:'The action and the limit',opts:[
   {t:'Make people tap, and keep each one snappy.',why:'Tap to do what? "Snappy" also means something different to everyone.'},
   {t:'Aim for a high click rate, as short as you can.',why:'A click rate is a result for you. The brief should say what the reader does and how much space there is.'},
   {t:'Goal: open the hotel page. Up to 90 characters each.',ok:1,why:'Good choice. There is one action, and a limit you can count.'}]},
  {label:'The tone and what to avoid',opts:[
   {t:'Be exciting, but not too exciting.',why:'Nobody can act on that. Name the words or claims you mean.'},
   {t:'Calm and plain. No urgency, no "luxury", no added claims.',ok:1,why:'Good choice. Each item is something you can check in the draft.'},
   {t:'Use the tone of a leading travel brand.',why:'That invites a copy of someone else. Describe your own voice, or paste a line you have approved.'}]}]},
 {type:'pick',q:'A guest has complained, and you want help with a reply. What can you put into an AI tool your company has not approved?',opts:[
  {t:'The email, with the surname removed',why:'A first name, booking number or phone number can still identify her. Think about what is left in the email.'},
  {t:'The problem in general terms: "A guest found the lift out of order"',ok:1,why:'No person or booking can be recognised from it, and it is enough to get help with wording. Check your company\'s AI policy too, as some rule out unapproved tools altogether.'},
  {t:'The whole email, if you delete the chat later',why:'Once it is sent, you no longer control where it is kept. Deleting your view may not delete every copy.'}]},
 {type:'text',html:"<h3>Keep customers out of it</h3><p style=\"margin-top:8px\">Names, phone numbers, emails, passport details, booking numbers and travel dates belong to real people. Never paste them into a tool your company hasn't approved. NIST lists privacy among the risks: models may leak or correctly guess sensitive information about individuals. [[1]] If you aren't sure whether a tool is approved, ask before you paste.</p>"}]},
{id:'check',tab:'Check',title:'Catch what it made up',intro:'<p>Take the draft one claim at a time. Find each claim on the fact sheet. If it isn\'t there, cut it or ask the hotel. Five lines from an AI draft are waiting.</p>',
 blocks:[
 {type:'judge',yes:'Supported',no:'Not supported',end:'Watch for distances, facilities, reviews and awards: they are easy to invent and easy to believe. Do not ask the tool to mark its own work.',cards:[
  {fact:'2 km from Hawa Mahal.',line:'Stroll to Hawa Mahal in five minutes.',ok:0,why:'Two kilometres is nearer 25 minutes on foot. The draft turned a distance into a time and got it wrong. Try: "2 km from Hawa Mahal."'},
  {fact:'18 rooms. House built in 1931.',line:'An 18-room hotel in a house built in 1931.',ok:1,why:'Both numbers are on the fact sheet, and nothing has been added.'},
  {fact:'Rooftop restaurant, open until 10:30 pm. No reservation needed.',line:'Dinner on the rooftop until 10:30 pm. Just walk up.',ok:1,why:'"Just walk up" is a fair way to say that no reservation is needed.'},
  {fact:'The fact sheet lists no pool. You asked the tool if it was sure, and it replied: "Yes, this is confirmed on the hotel\'s website."',line:'Cool off in the pool after a day at the forts.',ok:0,why:'That reply is not proof. NIST warns that these systems can also invent the reasoning or citations behind an answer. [[1]] Open the source yourself or ask the hotel.'},
  {fact:'No guest reviews collected yet.',line:'"The best stay we\'ve had in Jaipur." Meera, Pune',ok:0,why:'There is no Meera. A made-up review misleads people however well it reads. Leave the space empty until a real guest says something.'}]},
 {type:'text',html:'<h3>Does the ad need a label?</h3><p style="margin-top:8px">In September 2026 India\'s advertising self-regulator, ASCI, issued guidelines on labelling synthetic content, meaning pictures, sound or video that a computer has made or altered so that they look real. The guidelines are signed 17 September 2026 and take effect three months after publication, so ask your legal team if they apply yet. Using AI in good faith to write or improve ad copy needs no label. The whole ASCI code still applies, so the copy must still be true. [[2]]</p>'},
 {type:'sort',q:'What do the ASCI guidelines say? Take a guess, then read the reason. [[2]]',bins:['No label needed','Label it',"Don't use it"],items:[
  {t:'A headline drafted with AI, then checked against the fact sheet',bin:0,why:'Copy written or improved with AI in good faith is exempt. It must still be true.'},
  {t:'An AI-made travel influencer who presents your Goa ad',bin:1,why:'The guidelines list synthetic influencers and ambassadors among the things to label.'},
  {t:"An AI picture that gives the hotel a pool it doesn't have",bin:2,why:"A label can't rescue a misleading picture. ASCI's own example is a travel agency showing a hotel with facilities that don't exist."},
  {t:"A copy of an actor's voice that greets each customer by name, with his consent",bin:1,why:'Copying a real person\'s voice for personalised messages needs a label, even when the person agrees.'},
  {t:'A real hotel photo with its colours corrected',bin:0,why:'Minor edits such as colour correction are exempt, as long as they don\'t change what the ad claims.'}],end:'A label tells people that something is synthetic. It never makes a false claim acceptable. When you are unsure, ask your legal or compliance team.'},
 {type:'text',html:'<h3>It can\'t be your traveller</h3><p style="margin-top:8px">You saw this in Lesson 4, and it matters here too. You can ask an AI to play a nervous first-time flyer and list questions. Treat its answers as guesses to look into. Nielsen Norman Group found that such "synthetic users" often give shallow or overly favourable feedback, and advises against using them to replace research with real people. [[3]]</p>'}]},
{id:'write',tab:'Write',title:'Brief, repair, ask',intro:'<p>These are the three jobs you will do around every AI draft. No AI is needed here. Write each one yourself first.</p>',
 blocks:[
 {type:'write',limit:300,tasks:[
  {who:'Write the brief',fact:'Job: 3 email subject lines, up to 50 characters. Reader: parents in Pune planning a March weekend. Goal: open the email. Neem Aangan, Jaipur, 5 to 7 March. ₹4,200 a night for two adults, breakfast included. House tone: calm.',ask:'Your brief to the AI',rows:6,min:80,strong:'Write 3 email subject lines, up to 50 characters each, for parents in Pune planning a March weekend. Goal: open the email. Use only these facts: Neem Aangan, Jaipur, 5 to 7 March, ₹4,200 a night for two adults, breakfast included. Calm tone. No urgency, no "luxury", no claims about children.',weak:'Write some catchy subject lines for a Jaipur hotel for families!',why:'It has no facts, limit or list of things to avoid, so the draft will fill the gaps.',checks:['It names the reader, the goal and the character limit','It gives the facts and says to use only those','It lists at least one thing not to say, such as kids staying free']},
  {who:'Repair the draft',label:'Fact sheet and draft',fact:'Fact sheet: rooftop restaurant, open until 10:30 pm, 2 km from Hawa Mahal. AI draft: "Steps from Hawa Mahal, our award-winning rooftop serves unforgettable dinners till late."',ask:'Your corrected line',limit:80,strong:'Have dinner on the rooftop until 10:30 pm, 2 km from Hawa Mahal.',weak:'Our celebrated rooftop near Hawa Mahal serves dinner till late.',why:'"Celebrated" is the invented award in another form, and "near" and "till late" hide the real facts.',checks:['It says 2 km, or leaves the distance out','The award and "unforgettable" are gone','It gives the real closing time']},
  {who:'Ask a person',fact:'The AI draft mentions a heated pool. The fact sheet doesn\'t. Ritu, on the partnerships team, can ask the hotel. The page goes live at 5 pm today.',ask:'Your message to Ritu',limit:200,rows:4,strong:"Hi Ritu, an AI draft mentions a heated pool at Neem Aangan, but it isn't on our fact sheet. Could you check with the hotel? I'll leave it out unless they confirm before we go live at 5 pm.",weak:'Hi Ritu, is the Neem Aangan page OK to go?',why:'She can\'t tell which claim worries you, so she may simply say yes.',checks:['It names the exact claim in doubt','It says what you will do if nobody confirms it','It gives the 5 pm deadline']}]}]},
{id:'recall',tab:'Recall',title:'What stuck?',intro:'<p>Answer without looking back. If one catches you out, reopen that step.</p>',blocks:[
 {type:'quiz',end:'Brief it fully, check every claim, keep customers out of it, and make the final call yourself.',homework:"write a six-part brief for one page you worked on this week. Give it to a colleague and ask what they would have to guess. If your company has an approved AI tool, try the brief there.",qs:[
  {q:'Which instruction helps most to keep a draft accurate?',opts:['"Be accurate and professional"','"Use only the facts below, and ask if one is missing"','"Write like an expert on Jaipur"'],ok:1,why:'It supplies the facts and makes additions easy to spot. You still have to check the result.'},
  {q:'A draft says "rated 4.8 by guests". The fact sheet has no rating. What do you do?',opts:['Cut it, or get the real rating from its source','Ask the tool whether it is sure','Change it to "highly rated"'],ok:0,why:'A tool can confirm its own mistake, and "highly rated" is the same claim without a number.'},
  {q:'What does "confabulation" mean here?',opts:['Copying a sentence from another site','Refusing to answer a question','Presenting something false with confidence'],ok:2,why:'That is why a confident tone can\'t stand in for a check.'},
  {q:'You used AI in good faith to draft a true headline. What does ASCI ask?',opts:['Add an "AI-generated" label','No label, but the ASCI code still applies','Nothing at all, since a tool wrote it'],ok:1,why:'Copy is exempt from the label. It is not exempt from being honest.'},
  {q:'Who is responsible for the line that goes live?',opts:['The company that made the tool','The hotel that sent the facts','You and the people who approve it'],ok:2,why:'A tool can\'t answer to a guest. The people who publish the line can, so they make the decision.'}]}]}
]});
