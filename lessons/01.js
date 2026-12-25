COURSE.push({
id:'l01',order:1,n:1,level:1,minutes:14,title:'Copywriting vs. content writing',blurb:'What your job is for, one action at a time',
goals:['tell copy from content by the job it does','find the one action a screen or message wants','write a short action line that says what happens next'],
sources:[
'Janine Ungvarsky, EBSCO Research Starters, 2021, <a href="https://www.ebsco.com/research-starters/literature-and-writing/copywriting">Copywriting</a>.',
'Pamela Ip, Kwantlen Polytechnic University, 2024, <a href="https://kpu.pressbooks.pub/introductiontomarketing/?p=261">Introduction to Marketing</a>, section 10.5, Advertising and direct marketing.',
'Kate Moran, Nielsen Norman Group, 2020, <a href="https://www.nngroup.com/articles/how-people-read-online/">How people read online: new and old findings</a>.',
'Aurora Harley and Kim Flaherty, Nielsen Norman Group, 2017, <a href="https://www.nngroup.com/articles/get-started/">"Get Started" stops users</a>.',
'Advertising Standards Council of India, <a href="https://www.ascionline.in/wp-content/uploads/2023/07/Code-Book.pdf">Code book</a>, guidelines on online deceptive design patterns.'],
steps:[
{id:'spot',tab:'Spot',intro:"<p>It's your first morning at Nimbu Trips. Four teams have sent you email subject lines to look at. All four are correct. None of them asks the reader to do anything.</p><p><strong>Tap each dashed line</strong> to see the copywriter's version.</p>",
 blocks:[
 {type:'screen',kind:'email',scene:'desk',title:'Inbox',sub:'Four subject lines from Nimbu Trips',lines:[
  ['₹800 coupon for Goa hotels, valid until Sun 31 Jan','Use your ₹800 Goa hotel coupon by Sun 31 Jan','Nimbu Hotels'],
  ['Web check-in for your Kochi flight is now open','Check in online for your Kochi flight','Nimbu Flights'],
  ['Seat selection is available for your Pune bus','Pick your seat on the Pune bus','Nimbu Buses'],
  ['Information about your saved Jaipur trip','Go back to your saved Jaipur trip','Nimbu Trips']]},
 {type:'pick',q:'What do all four new lines have in common?',opts:[
  {t:'Each one adds a new offer',why:'Compare the facts. The coupon, the check-in and the seats were already there. Nothing was added.'},
  {t:'Each one sounds more excited',why:'Read them aloud. They are quite calm. Look at the first word of each line instead.'},
  {t:'Each one asks for a single action',ok:1,why:'Use, check in, pick, go back. The reader knows what to do next, and that is what your job is for.'}]}]},
{id:'jobs',tab:'Jobs',title:'Two kinds of writing, two jobs',intro:'<p><strong>Copywriting</strong> is persuasive writing. It tries to get someone to do, buy or support something. <strong>Content writing</strong> sets out to educate or entertain, without directly trying to persuade. [[1]]</p>',
 blocks:[
 {type:'compare',a:{label:'Content',html:'"Goa in February: which beaches are quiet, and how to get between them."<br><br>The reader leaves knowing more.'},b:{label:'Copy',html:'"See Goa hotels for 5 to 7 February."<br><br>The reader leaves by tapping.'},note:'Neither is the better kind of writing. They do different jobs.'},
 {type:'text',html:'<h3>They often share a page</h3><p style="margin-top:8px">A business website often mixes both, so the line can blur. [[1]] A beach guide is content. The button at the end of it is copy. So don\'t ask "what page is this on?" Ask "what is this line for?"</p>'},
 {type:'sort',q:'What is each piece mainly for?',bins:['Get an action','Help them know'],items:[
  {t:'"Apply SUNNY at checkout. ₹500 off."',bin:0,why:'It asks the reader to apply a coupon. That is copy.'},
  {t:'"What to pack for Ladakh in June"',bin:1,why:'It answers a question. The reader can use it without booking anything.'},
  {t:'"How PNR status codes work"',bin:1,why:'It explains the codes on a train ticket. Nobody is asked to buy.'},
  {t:'"Add a bag now. It costs more at the airport."',bin:0,why:'It asks for one action and gives a reason to do it now. The word "add" is your clue.'},
  {t:'"See trains from Pune to Goa" (a button under a travel guide)',bin:0,why:'The guide is content, but this button is there to be tapped. Judge the line, not the page.'},
  {t:'"Five Udaipur lakes and the best time to see them"',bin:1,why:'It might make someone want to go, but its job is to inform. It asks for nothing.'}],end:'If a line has a job you could count, such as taps, coupons used or bookings, treat it as copy.'}]},
{id:'action',tab:'Action',title:'One reader, one action, a reason now',intro:'<p>Your closest relative is <strong>direct response</strong> advertising: an ad that includes an offer and a call to action. [[2]] A <strong>call to action</strong> is the line that tells the reader what to do next.</p><p>Working copywriters often boil it down to three questions. This is craft advice, not a law: who is the one reader, what is the one action, and why now?</p>',
 blocks:[
 {type:'explore',q:'Tap a screen to see its one action',options:[
  {name:'Home',rows:[['The reader','Has a trip in mind, has not chosen a hotel'],['The one action','Search',1],['The line','"Where to? Search hotels."']],note:'Asking for a booking here is too early. There is nothing to book yet.'},
  {name:'Results',rows:[['The reader','Is comparing twenty hotels'],['The one action','Open one hotel',1],['The line','"See rooms and prices"']],note:'Each result only has to earn a tap, not the whole sale.'},
  {name:'Hotel',rows:[['The reader','Likes this hotel and is checking the details'],['The one action','Choose a room',1],['The line','"Choose your room"']],note:'Reviews, photos and the map all support this one step.'},
  {name:'Pay',rows:[['The reader','Has chosen, and is about to pay'],['The one action','Pay',1],['The line','"Pay ₹6,400"']],note:'This is a poor place to advertise another trip.'}]},
 {type:'big',html:'One <u>reader</u>. One <u>action</u>. A true <u>reason now</u>.'},
 {type:'text',html:'<p>Why only one? People rarely read a web page word for word. They scan it. [[3]] If three lines all shout, a scanning reader has to work out which one matters.</p>'},
 {type:'build',context:'Now build a line from those three parts. The reader is Meera. She searched for hotels in Goa and left without booking. The fact sheet says: <strong>"Coupon GOA800: ₹800 off any Goa hotel. Book by Sunday 31 January 2027. Works in the app only."</strong> You are writing her app notification.',join:' ',end:'That works. It speaks to one reader, asks for one thing, and the reason to act now is real.',parts:[
  {label:'Choose the opening for this one reader',opts:[
   {t:'Still looking at Goa hotels?',ok:1,why:'Good choice. It picks up where Meera left off.'},
   {t:'Hello to all our lovely travellers!',why:'This is written to a crowd. Meera searched for one place, so start there.'},
   {t:'Goa is famous for its beaches.',why:'True, but Meera already knows. This is content, and she is close to booking.'}]},
  {label:'Choose the one action',opts:[
   {t:'Search, share, or explore our deals.',why:'Three actions compete here, and none of them mentions what she wants.'},
   {t:'Use GOA800 for ₹800 off.',ok:1,why:'Good choice. One verb, one coupon, and she knows what it is worth.'},
   {t:'Discover a world of savings.',why:'Try doing it. You can\'t, because it never says what to tap or what she saves.'}]},
  {label:'Choose the reason now',opts:[
   {t:'Only 2 rooms left.',why:'The fact sheet says nothing about rooms. Implying that something is scarcer than it is misleads people. [[5]]'},
   {t:'Hurry before it is too late.',why:'Too late for what? It pushes, but gives her no date to plan around.'},
   {t:'Book by Sun 31 Jan.',ok:1,why:'Good choice. It is the date on the fact sheet, so she can trust it.'}]}]}]},
{id:'check',tab:'Check',title:'Does the button say what happens?',intro:'<p>Usability researchers watched people tap "Get Started" to learn about a company, and land in a quiz or a sign-up form instead. The label was too vague. They recommend a label that says exactly what comes next. [[4]]</p><p>Each card tells you what happens after the tap. Does the label prepare the reader for it?</p>',blocks:[
 {type:'judge',yes:'Yes, clear',no:'No, fix it',factLabel:'After the tap',end:'A good label starts with a verb and makes one small promise. The next screen has to keep it.',cards:[
  {fact:'A list of hotels in Coorg opens.',line:'See Coorg hotels',ok:1,why:'The label and the next screen match. Nobody is surprised.'},
  {fact:'A sign-up form opens. It asks for a name and phone number.',line:'Get started',ok:0,why:'Started with what? Try: "Create your account".'},
  {fact:'The traveller is charged ₹6,400 straight away.',line:'Continue',ok:0,why:'Money leaves the account, and the label hides it. Try: "Pay ₹6,400".'},
  {fact:'A page of the cancellation rules opens. Nothing is cancelled.',line:'Cancel booking',ok:0,why:'A worried reader may think one tap ends the trip. Try: "Read cancellation rules".'},
  {fact:'A calendar opens, with the current dates marked.',line:'Change dates',ok:1,why:'It names the job the reader came to do, and the calendar lets them do it.'}]}]},
{id:'write',tab:'Write',title:'Write three action lines',intro:'<p>Start with a verb and ask for one thing. Write yours before you look at the model. Yours may be just as good.</p>',blocks:[
 {type:'write',limit:60,tasks:[
  {who:'Someone choosing a hotel, who is not sure about the location',fact:'A button that opens a map with the hotel marked on it',label:'What it does',ask:'Your button',limit:25,strong:'See the hotel on a map',weak:'Click here',why:'A reader who is scanning learns nothing from "here".',checks:['It starts with a verb','It says that a map will open','It asks for one thing only']},
  {who:'A traveller at checkout who has not used her coupon',fact:'Coupon TRAIN50 takes ₹50 off this train booking. It is valid until midnight today.',strong:'Apply TRAIN50 to save ₹50. It ends at midnight.',weak:'Amazing savings are waiting for you!',why:'She can\'t act on it. The coupon, the amount and the deadline are all missing.',checks:['It tells her to apply the coupon','It gives the code or the ₹50 saving','Any reason to act now is the real deadline, midnight today']},
  {who:'A reader who has just finished our guide to Hampi',fact:'The next page lists hotels in Hampi, with prices',label:'What happens next',ask:'Your line at the end of the guide',strong:'Seen enough? Compare Hampi hotels and prices.',weak:'Book now!',why:'They have not seen a single hotel yet, and the next page is a list.',checks:['It asks for the next small step, not the whole booking','It matches what the next page shows',"It doesn't promise the lowest price, because the fact sheet doesn't"]}]}]},
{id:'recall',tab:'Recall',title:'What stuck?',intro:'<p>Answer without looking back. If you miss one, the reason underneath will tell you what to revisit.</p>',blocks:[
 {type:'quiz',end:'Before you write any line, finish this sentence: "After reading this, I want one person to..."',homework:'open a travel app and find the one action on three different screens. Note any screen where you can\'t tell.',qs:[
  {q:'What makes a piece of writing copy?',opts:['It is short','It asks the reader to act','It appears in an advert'],ok:1,why:'Judge it by its job. A long email can be copy, and a short caption can be content.'},
  {q:'A travel guide ends with "See trains to Hampi". What is that last line?',opts:['Content, because it sits in a guide','Neither, because it is a link','Copy, because it wants a tap'],ok:2,why:'One page can hold both. The guide informs, and the last line asks for an action.'},
  {q:'What is the one action on a page of search results?',opts:['Open a hotel','Pay for a room','Write a review'],ok:0,why:'The reader is still comparing. The next step is to look at one hotel properly.'},
  {q:'Which label fits a button that charges the card?',opts:['Continue','Pay ₹3,200','Get started'],ok:1,why:'It says what happens and how much. The other two could lead anywhere.'},
  {q:'A colleague wants "Only 3 left" on every hotel to speed people up. What do you say?',opts:['Use it only where three rooms really are left','Fine, if the font is small','Fine, everyone does it'],ok:0,why:'A reason to act now has to be true. Invented scarcity misleads the reader.'}]}]}
]});
