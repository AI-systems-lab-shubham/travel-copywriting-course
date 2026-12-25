COURSE.push({
id:'l04',order:4,n:4,level:1,minutes:16,title:'Know your traveller',blurb:'Find their words before you write yours',
goals:['find what travellers say in their own words','spot the worry that keeps coming back','turn those words into a line without faking a quote'],
sources:[
'Jakob Nielsen, Nielsen Norman Group, 2010, <a href="https://www.nngroup.com/articles/interviewing-users/">Interviewing users</a>.',
'Maria Rosala, Nielsen Norman Group, 2024, <a href="https://www.nngroup.com/articles/open-ended-questions/">Open-ended vs. closed questions in user research</a>.',
'Maria Rosala and Kate Moran, Nielsen Norman Group, 2024, <a href="https://www.nngroup.com/articles/synthetic-users/">Synthetic users</a>.',
'Ministry of Consumer Affairs, Food and Public Distribution, Government of India, 2023, <a href="https://pib.gov.in/PressReleasePage.aspx?PRID=1897389">press release on the 2022 guidelines for misleading advertisements and endorsements</a>.'],
steps:[
{id:'spot',tab:'Spot',intro:"<p>Your manager wants a better page for a hotel in Jaipur. Before you write a word, a colleague in support sends you four questions that guests keep asking.</p><p>The small text on the screen is the guest's question. <strong>Tap each dashed line</strong> to see the hotel's wording turn into an answer.</p>",
 blocks:[
 {type:'screen',kind:'app',scene:'fort',title:'Neem Haveli, Jaipur',sub:'Fri 5 Mar to Sun 7 Mar',foot:['₹3,200 a night','Book'],lines:[
  ['Check-in facility operational 24x7','Landing at 1 am? You can check in at any hour.','"We land at 1 am, is that ok?"'],
  ['In-house restaurant with Jain menu','Yes, our restaurant has a Jain menu.','"Will my parents get Jain food?"'],
  ['Local ID proof accepted','Live in Jaipur? Your local ID is fine.','"I live in Jaipur, will they refuse me?"'],
  ['Round-the-clock hot water supply','Hot water at any hour, even at 5 am.','"Leaving at 5, will there be hot water?"']]},
 {type:'pick',q:'Where did the better lines come from?',opts:[
  {t:'From new facts about the hotel',why:'Compare each pair. The hotel offers exactly what it offered before.'},
  {t:'From a livelier choice of words',why:'The words are quite plain. Look at the small text above each line.'},
  {t:'From questions guests had already asked',ok:1,why:'The guest supplied the worry and the hotel supplied the fact. The copywriter put them together.'}]}]},
{id:'listen',tab:'Listen',title:'Go where travellers already talk',intro:"<p>You are not the traveller, and neither is your manager. So collect real words first. Open all four places below.</p>",
 blocks:[
 {type:'explore',q:'Four places to listen',options:[
  {name:'Reviews',rows:[['What you get','What went right or wrong, told afterwards'],['It sounds like','"Reached at 1 am and the gate was locked."',1],['Watch out for','Many guests never write a review, so you hear from some of them only']],note:'Read the middling reviews too. They often name one clear problem.'},
  {name:'Support chats',rows:[['What you get','Doubts people have before or during a trip'],['It sounds like','"Will they hold my room if the flight is late?"',1],['Watch out for','Names, phone numbers and booking details. Leave them out of your notes']],note:'Ask the support team which question they are tired of answering.'},
  {name:'Search terms',rows:[['What you get','The words people type when nobody is watching'],['It sounds like','"jaipur hotel near station late check in"',1],['Watch out for','A search shows what someone typed, but not why']],note:'Ask your web team for the searches made on your own site.'},
  {name:'Interviews',rows:[['What you get','The story behind the words, and the chance to ask more'],['It sounds like','"I kept refreshing the page because I was sure it hadn\'t gone through."',1],['Watch out for','People are poor at remembering what they did and guessing what they will do [[1]]']],note:'Ask about one real trip that went very well or very badly. Those tend to stay vivid. [[1]]'}]},
 {type:'text',html:'<h3>Ask questions that let people talk</h3><p style="margin-top:8px">A <strong>closed question</strong> offers a limited set of answers, such as yes or no. An <strong>open question</strong> lets people answer in their own words. Good openers are "Walk me through..." and "Tell me about a time..." [[2]]</p><p>Your question can also plant the answer. "Was that helpful?" suggests that it was. "How did you find it?" doesn\'t. [[2]]</p>'},
 {type:'big',html:'Don\'t ask <u>what they would like</u>. Ask <u>what happened</u>.'},
 {type:'text',html:'<p>Here are five questions for a guest interview. Is each one ready to ask, or does it need rewording?</p>'},
 {type:'judge',yes:'Ask it',no:'Reword it',end:'Open questions start a story. Closed ones still have a use later, when you need to confirm one detail.',cards:[
  {line:'"Was our booking page easy to use?"',ok:0,why:'It invites a polite yes. Try: "Walk me through how you booked."'},
  {line:'"Would you pay extra for late check-in?"',ok:0,why:'It asks for a guess about the future. Try: "Tell me about a time you reached a hotel late."'},
  {line:'"Tell me about your last hotel booking."',ok:1,why:'It asks about one real event and leaves the person free to choose what matters.'},
  {line:'"What annoyed you most about our hidden charges?"',ok:0,why:'It starts with "what", but it has already decided that the guest was annoyed. Try: "How did you find paying at the hotel?"'},
  {line:'"What happened when you got to the front desk?"',ok:1,why:'It names a moment without hinting at good or bad.'}]}]},
{id:'sort',tab:'Sort',title:'Find the worry that repeats',intro:'<p>Here are eight comments from guests at hotels on Nimbu Trips. All are invented for practice. Ignore the star ratings and the mood, and ask one thing: what was this person worried about?</p>',
 blocks:[
 {type:'sort',q:'What is the worry?',bins:['Arriving at night','Surprise charges','Food'],end:'Four of the eight are about arriving at night, so start there. Eight comments give you a lead, not a statistic. Read more before you tell anyone "half our guests" say it.',items:[
  {t:'"Reached at 1 am and the gate was locked. Called four times."',bin:0,why:'The problem is getting in at 1 am.'},
  {t:'"Site said ₹2,400, desk asked for ₹2,900."',bin:1,why:'The guest met a different price at the desk.'},
  {t:'"Flight delayed till 11 pm. Kept thinking they\'d give our room away."',bin:0,why:'Nothing went wrong here, but the fear was real. Fears count as much as complaints.'},
  {t:'"No Jain options, so we lived on biscuits."',bin:2,why:'They could not find a meal they eat.'},
  {t:'"Lovely staff, spotless room. Didn\'t expect to pay for the extra mattress."',bin:1,why:'The praise comes first, but the worry is the charge nobody mentioned.'},
  {t:'"Is somebody at the desk after midnight? My mother is travelling alone."',bin:0,why:'She is asking whether anyone will be there at night.'},
  {t:'"Taxes were added at checkout. Felt cheated."',bin:1,why:'"Felt cheated" is the feeling. The cause is a charge that appeared late.'},
  {t:'"Train came at 3 am. Stood outside with two kids till someone woke up."',bin:0,why:'Another guest who could not get in at night.'}]},
 {type:'pick',q:'The fact sheet says: "Front desk staffed 24 hours. Paid bookings are held all night." Which line answers the biggest worry?',opts:[
  {t:'Running late? Someone is at the desk all night.',ok:1,why:'It speaks to the night-time worry and rests on the 24-hour desk.'},
  {t:'Our guests always praise our round-the-clock service.',why:'The comments above say otherwise, and the line is about the hotel. Look for one that starts with the late arrival.'},
  {t:'Flight delayed? We will send a car to fetch you.',why:'It has the right worry, but check the fact sheet. Nobody offered a car.'}]}]},
{id:'lift',tab:'Lift',title:'Borrow the words, not the person',intro:"<p>A traveller's phrase can shape your line. It becomes a testimonial, a customer's recommendation, only when you present it as somebody's opinion. That needs much more care.</p>",
 blocks:[
 {type:'text',html:'<h3>Three habits to keep</h3><p style="margin-top:8px"><strong>Lift the phrase.</strong> "Will anybody be there at 1 am?" can become "Arriving at 1 am? Someone will be there", if the fact sheet agrees.</p><p><strong>Remove the person.</strong> Before a quote goes into your notes, take out names, phone numbers, booking and room numbers, and health or family details that could point to someone. Check your company\'s privacy rules too.</p><p><strong>Ask before you quote.</strong> Get the person\'s permission and keep their meaning. India\'s 2022 guidelines say an endorsement in an ad must reflect the "genuine, reasonably current opinion" of whoever gives it. [[4]]</p><h3>What about customers made by AI?</h3><p style="margin-top:8px">Some tools will play the part of a "typical traveller" and answer your questions. Researchers at Nielsen Norman Group found that these synthetic users often give shallow or overly favourable feedback. They can help you prepare questions, but they can\'t replace talking to real people. [[3]]</p><p>The same goes for a persona you made up at your desk. Treat both as guesses to check.</p><h3>Can you use it?</h3><p style="margin-top:8px">Each card shows what you have, and what someone wants to do with it.</p>'},
 {type:'judge',yes:'Fine to use',no:'Stop',factLabel:'What you have',end:'You can use a worry freely once the facts support your answer. A quote needs a real person, their permission and their full meaning.',cards:[
  {fact:'A guest wrote: "Reached at 1 am and the gate was locked." This hotel has a front desk staffed 24 hours.',line:'Reaching at 1 am? The front desk is open.',ok:1,why:'It borrows the situation, names nobody, and the hotel can keep the promise.'},
  {fact:'Support chat: "Meera Iyer, room 204, with her father after his surgery, asked about ramps."',line:'Your research note: "Guest travelling with a parent asked about ramps."',ok:1,why:'The name, room and health detail are gone. What you need as a writer is still there.'},
  {fact:'A review: "Good place once you get in, but the desk took an hour." The guest has not been asked for permission.',line:'On the hotel page: "Good place." Rohit, Pune',ok:0,why:'The cut hides his complaint, and he never agreed to be quoted. Two good reasons to stop.'},
  {fact:'You asked an AI tool to answer as a busy mother. It wrote: "Nimbu Trips makes my life so easy."',line:'On the home page: "Nimbu Trips makes my life so easy." A busy mother',ok:0,why:'No such customer exists, so it is not anyone\'s genuine opinion. Find a real guest and ask.'},
  {fact:'Support chat: "Will they give my room away if my flight is late?" Paid bookings at this hotel are held all night.',line:'Flight late? Your paid room is held all night.',ok:1,why:'It answers the question in the guest\'s own terms, and "paid" keeps the condition.'}]}]},
{id:'write',tab:'Write',title:'From their words to your line',intro:"<p>Each task gives you something a traveller said and what the fact sheet confirms. Use the worry, keep the fact, and leave the person out. The last one asks for a question instead of a line.</p>",
 blocks:[
 {type:'write',limit:60,tasks:[
  {who:'A guest booking for her mother',label:'What you have',fact:'They said: "Mummy finds stairs hard. Is there a lift?" Fact sheet: lift to every floor. Three steps at the entrance.',strong:'There is a lift to every floor, after 3 steps at the door.',weak:'Easy access for everyone!',why:'It never mentions the lift, and three steps are not easy for everyone.',checks:['It answers the worry about stairs','It says that there is a lift','It mentions the three steps, so nobody is surprised at the door']},
  {who:'A family worried about extra charges',label:'What you have',fact:'They said: "We paid online, then the desk wanted more." Fact sheet: booking price includes taxes and breakfast. Extra mattress costs ₹500 a night.',strong:'Taxes and breakfast included. Extra mattress ₹500 a night.',weak:'No hidden charges, ever.',why:'The mattress does cost extra. The guest needs to see that now, not at the desk.',checks:['It says what the price includes','It gives the mattress charge, or at least says that there is one',"It doesn't claim there is nothing more to pay"]},
  {who:'An interview with a work traveller',label:'What you need to learn',fact:'What goes wrong when people book hotels for work trips.',ask:'Your first question',limit:90,strong:'Tell me about the last time you booked a hotel for work.',weak:'Do you find booking hotels for work stressful?',why:'It can be answered with one word, and it suggests the word "stressful".',checks:["It can't be answered with yes or no",'It asks about something that really happened',"It doesn't hint at the answer you expect"]}]}]},
{id:'recall',tab:'Recall',title:'What stuck?',intro:'<p>Answer without looking back. If one catches you out, reopen that step.</p>',blocks:[
 {type:'quiz',end:'Listen first, look for the worry that repeats, and answer it with a fact.',homework:'read ten reviews of any one hotel. Note the worry in each, without names, and count which comes up most. Write one line that would answer it.',qs:[
  {q:'Which question will tell you most?',opts:['"Did you like the hotel?"','"Walk me through the evening you arrived."','"Would you stay in a hotel like this again?"'],ok:1,why:'It asks for a real event in the guest\'s own words. The others can end at yes or no.'},
  {q:'Four of eight comments mention arriving late. What can you say?',opts:['Late arrival is worth looking into first','Half of all our guests arrive late','The other four comments can be ignored'],ok:0,why:'A small pile of comments shows where to look. It can\'t tell you a share of all guests.'},
  {q:'A review says "Clean rooms, but the lift was broken for two days." What may you do with it?',opts:['Quote "Clean rooms" beside the guest\'s name','Quote it all and add the room number','Ask the hotel about the lift before you mention it'],ok:2,why:'The review points you to a fact to check. Trimming it hides the complaint, and a room number can identify the guest.'},
  {q:'What can an AI-made "traveller" help you with?',opts:['Supplying a quote for the home page','Proving that an idea will work','Trying out your questions before real interviews'],ok:2,why:'It can help you prepare. Its answers are not evidence from a customer, so they can\'t prove an idea or serve as a quote.'},
  {q:'What should you take from a guest\'s comment into your line?',opts:['The worry, and some of the wording','The name and home city','The star rating'],ok:0,why:'The worry and the wording help the next guest recognise themselves. The rest belongs to the person who wrote it.'}]}]}
]});
