COURSE.push({
id:'l03',order:3,n:3,level:1,minutes:15,title:'Features vs. benefits',blurb:'Turn dry facts into reasons to book',
goals:['tell a feature from a benefit','turn one into the other for a specific traveller','catch a benefit that promises more than the policy allows'],
sources:[
'Penn State University, BA 850, <a href="https://courses.ems.psu.edu/ba850/book/export/html/647">Means-end chains and laddering</a>. It builds on the work of Reynolds and Gutman.',
'John Morkes and Jakob Nielsen, Nielsen Norman Group, 1997, <a href="https://www.nngroup.com/articles/concise-scannable-and-objective-how-to-write-for-the-web/">Concise, scannable, and objective: how to write for the web</a>.',
'Advertising Standards Council of India, <a href="https://www.ascionline.in/the-asci-code/">The ASCI code</a>, Chapter I.',
'Yana Weinstein, Christopher R. Madan and Megan A. Sumeracki, Cognitive Research, 2018, <a href="https://cognitiveresearchjournal.springeropen.com/articles/10.1186/s41235-017-0087-y">Teaching the science of learning</a>.',
'Janelle Estes, Nielsen Norman Group, 2013, <a href="https://www.nngroup.com/articles/user-centric-language/">Writing to attract readers: user-centric vs. maker-centric language</a>. Further reading.'],
steps:[
{id:'spot',tab:'Spot',intro:"<p>It's your first week as a copywriter at Nimbu Trips. The hotel page is accurate, and nobody feels a thing when they read it.</p><p><strong>Tap each dashed line on the screen</strong> to see what a copywriter would do with it.</p>",
 blocks:[
 {type:'screen',kind:'app',scene:'lake',title:'Jheel Mahal Hotel, Udaipur',sub:'Fri 12 Feb to Sun 14 Feb, check-in 2 pm',foot:['₹6,400 a night','Book'],lines:[
  ['Free cancellation until 24 hours before check-in','Plans change. Cancel free until Thu 11 Feb, 2 pm.'],
  ['Complimentary buffet breakfast, 7:00 to 10:30','Sleep in. Breakfast is included and runs till 10:30.'],
  ['Airport pickup with name board, ₹900','Skip the taxi queue. Your driver waits with your name, ₹900.'],
  ['Property is a 400 m walk from City Palace','Walk to City Palace in about 5 minutes.']]},
 {type:'pick',q:'What really changed?',opts:[
  {t:'The new lines are friendlier',why:'They are, but a friendly line can still say nothing useful. Look at who each line is about.'},
  {t:'The new lines say what the guest gets',ok:1,why:"The facts are the same, but each line now starts from the guest's side. That is a benefit."},
  {t:'The new lines are shorter',why:'Look again: every one is longer.'}]}]},
{id:'ladder',tab:'Ladder',title:'Keep asking "so what?"',intro:'<p>A <strong>feature</strong> is a fact about the product. A <strong>benefit</strong> is what that fact does for the person reading.</p><p>To get from one to the other, ask "so what?" and take the next step. Marketing researchers call this sequence a means-end chain: it starts with something concrete and ends with something personal. [[1]]</p><p>The same feature leads to different benefits for different people. Choose a traveller, then answer the "so what?" for them. Try all three.</p>',
 blocks:[
 {type:'ladder',feature:'Free cancellation until 24 hours before check-in',who:[
  {name:'Family with a toddler',do:'We can call it off if our little one falls ill',feel:"A fever on Wednesday won't cost us the trip money",line:'Little one unwell? Cancel free until Thu, 2 pm.'},
  {name:'Work traveller',do:'I can book before the meeting is confirmed',feel:'I look organised even if the client moves the date on Wednesday',line:'Meeting not fixed? Book now, cancel free until Thu, 2 pm.'},
  {name:'Honeymoon couple',do:'We can hold this room while we keep looking',feel:'We stop worrying about choosing wrong and enjoy planning',line:'Found the one? Hold it now. Cancel free until Thu, 2 pm.'}]},
 {type:'big',html:'You can <u>do or feel this</u>, because of <u>this fact</u>.'},
 {type:'text',html:'<h3>Keep the fact in the line</h3><p style="margin-top:8px">A benefit without its fact is just a claim. "Travel worry-free" could be about anything. "Cancel free until Thursday, 2 pm" gives the reader the relief and the reason to believe it.</p><h3>Plain beats puffed up</h3><p style="margin-top:8px">In a study of 51 web users, a small website rewritten in neutral language scored 27% higher on usability (how easily people could use it) than the version full of boasts. The study dates from 1997, so read it as support for the habit, not as a number to quote. [[2]]</p>'}]},
{id:'build',tab:'Build',title:'Build one with help',intro:'',blocks:[
 {type:'build',context:'The reader is Farah, who is travelling for work and has a video call at 9 am. The hotel\'s fact sheet says: <strong>"Free Wi-Fi, 100 Mbps, in every room."</strong>',join:'. ',end:'That works. Farah knows what she gets and why she can believe it.',parts:[
  {label:'Choose what Farah gets',opts:[
   {t:'Enjoy world-class connectivity',why:'"World-class" is praise from the hotel. Farah still can\'t tell whether her call will work.'},
   {t:'Take your 9 am call from your room',ok:1,why:"Good choice. It names a moment in Farah's day, so she can picture it."},
   {t:'Never drop a call again',why:"The hotel can't promise this. Her app, laptop or office could drop the call."}]},
  {label:'Choose the fact behind it',opts:[
   {t:'The best Wi-Fi in Udaipur.',why:'Nothing on the fact sheet supports "best". You would need proof to say it.'},
   {t:'Fast Wi-Fi in the lobby.',why:'The fact sheet says every room, and "fast" tells Farah less than the number does.'},
   {t:'Free 100 Mbps Wi-Fi.',ok:1,why:'Good choice. It comes straight from the fact sheet, so Farah can check it.'}]}]}]},
{id:'check',tab:'Check',title:'Does it keep its promise?',intro:'<p>A warm line can quietly change the deal. India\'s advertising self-regulation code says ads must not mislead through "implications or omissions". [[3]] Compare each line with its fact sheet, the details the hotel has confirmed.</p>',blocks:[
 {type:'judge',end:'The three that failed got a date, a number of people and a condition wrong. Check those three things before you send any line.',cards:[
  {fact:'Free cancellation until 24 hours before check-in. Check-in is Friday, 2 pm. It is now Thursday, 5 pm.',line:'Plans changed? Cancel free till tomorrow.',ok:0,why:'Free cancellation ended at 2 pm today, so this line has to go. Before 2 pm it could have said: "Cancel free until Thu, 2 pm."'},
  {fact:'Breakfast is included for two adults. Children pay ₹250 each.',line:"Breakfast's on us for the whole family.",ok:0,why:'A parent would find the extra charge at the table. Try: "Breakfast for two adults is on us. Kids pay ₹250 each."'},
  {fact:'No card needed to book. The guest pays the full amount at check-in.',line:'Book now, pay when you arrive.',ok:1,why:'It matches the fact sheet, and it removes a real worry.'},
  {fact:'No-cost EMI (monthly instalments with no added charge) over 3 months, on cards from two banks only.',line:'Pay in three easy parts at no extra cost.',ok:0,why:'It leaves out that only two banks qualify. Try: "Pay in 3 parts at no extra cost with 2 banks", with the bank names one tap away.'},
  {fact:'Outdoor pool, heated from November to February. The guest is staying in February.',line:'Swim in February. The pool is heated.',ok:1,why:'It gives the benefit and the fact, and both are true for these dates.'}]}]},
{id:'write',tab:'Write',title:'Now write three',intro:'<p>Each line has to fit in 60 characters, the space on our booking screen. Write yours first, then compare it with a model answer. There is more than one good answer.</p>',blocks:[
 {type:'write',limit:60,tasks:[
  {who:'A couple on their anniversary',fact:'Rooftop restaurant with lake view, open until 11:30 pm',strong:'Dinner with a lake view, open until 11:30 pm.',weak:'An unforgettable night awaits.',why:'It could describe any hotel, and no fact supports it.',checks:['It is about their evening, not the building','It mentions the lake view, the rooftop or 11:30 pm',"It uses no praise the fact sheet can't support"]},
  {who:'A family travelling with a grandmother',fact:'Lift access to all floors',strong:'A lift to every floor, so Nani can skip the stairs.',weak:'Perfect for all ages.',why:'It never says what makes the hotel easier for her.',checks:['It shows why a lift matters to an older guest','It says the lift reaches every floor',"It doesn't promise extras, such as a ground-floor room"]},
  {who:'A solo backpacker on a train that arrives at 5 am',fact:'24-hour reception with free luggage storage',strong:'Off the 5 am train? Drop your bag free and explore.',weak:'Check in the moment you arrive!',why:'The fact sheet offers luggage storage, not early check-in.',checks:['It fits someone arriving at 5 am','It mentions free storage or the 24-hour reception',"It doesn't promise an early room"]}]}]},
{id:'recall',tab:'Recall',title:'What stuck?',intro:'<p>Answer without looking back. Pulling an idea from memory helps you keep it, and so does returning to it later. [[4]]</p>',blocks:[
 {type:'quiz',end:'Start with the traveller, keep the fact, and promise only what is true.',homework:'open any travel app, find three dry lines and rewrite them for one person you know. Then retake this quiz tomorrow.',qs:[
  {q:'Which of these is a benefit?',opts:['Check-out at 12 noon',"Lie in: check-out isn't until noon",'Flexible check-out policy'],ok:1,why:'It tells the guest what noon check-out lets them do. The other two only describe the policy.'},
  {q:'Which question turns a feature into a benefit?',opts:['"So what?"','"Says who?"','"What else?"'],ok:0,why:'Each "so what?" moves you from the fact towards what it means to the reader.'},
  {q:'Why might one feature need three different lines?',opts:['Search engines reward variety','To test which is shortest','Different travellers care about different outcomes'],ok:2,why:'A parent, a manager and a couple each want something different from the same policy.'},
  {q:'"Relax by our amazing pool." What is missing?',opts:['An exclamation mark','A fact that supports it','A discount'],ok:1,why:'"Amazing" is an opinion. "Heated all winter" would be a reason.'},
  {q:'The policy covers two adults. Your line says "for the whole family". What do you do?',opts:['Rewrite it so the line itself is true','Keep it and add an asterisk','Leave it for the legal team'],ok:0,why:"Fix the promise in the line. Small print can explain an offer, but it shouldn't have to correct one."}]}]}
]});
