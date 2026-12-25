COURSE.push({
id:'l07',order:7,n:7,level:2,minutes:18,title:'The rules on honest copy',blurb:'Spot a trick on a booking screen and fix it',
goals:['say what small print can and can\'t do','name three tricks found on booking screens','rewrite a checkout so the traveller chooses freely'],
sources:[
'Advertising Standards Council of India, <a href="https://www.ascionline.in/the-asci-code/">The ASCI code</a>, Chapter I.',
'Advertising Standards Council of India, 2023, <a href="https://www.ascionline.in/wp-content/uploads/2023/07/Amendments-Disclaimer-Guidelines-July-2023.pdf">Disclaimer guidelines, as amended in July 2023</a>.',
'Press Information Bureau, Government of India, 2023, <a href="https://pib.gov.in/PressReleasePage.aspx?PRID=1983994">Press release on the dark patterns guidelines</a>.',
'JSA Advocates and Solicitors, 2023, <a href="https://www.jsalaw.com/newsletters-and-updates/ccpa-issues-guidelines-for-prevention-and-regulation-of-dark-patterns-2023/">CCPA issues guidelines for prevention and regulation of dark patterns</a>. A law firm\'s summary. We could not open the official final text, so the 13 patterns here follow this summary.',
'Ministry of Electronics and Information Technology, Gazette of India, 13 November 2025, <a href="https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf">Digital Personal Data Protection Rules, 2025</a>, rules 1 and 3.',
'Press Information Bureau, Government of India, 10 September 2026, <a href="https://www.pib.gov.in/PressReleasePage.aspx?PRID=2308759">Press release on the amended e-commerce rules</a>, in force from 1 January 2027.'],
steps:[
{id:'spot',tab:'Spot',intro:"<p>A traveller complains that she nearly paid for insurance she never asked for. Your manager forwards you the checkout screen and asks, \"Did we write this?\"</p><p><strong>Tap each dashed line</strong> to see it put right.</p>",
 blocks:[
 {type:'screen',kind:'app',scene:'ghat',title:'Kashi Kinara Hotel, Varanasi',sub:'Fri 19 Feb to Sun 21 Feb, 2 guests',foot:['2 nights','Continue'],lines:[
  ['₹4,800 for 2 nights<br>+ ₹350 service fee, shown on the last screen','₹5,150 for 2 nights, including a ₹350 service fee'],
  ['☑ Travel insurance, ₹299. Untick to remove.','☐ Add travel insurance, ₹299'],
  ["No insurance: I'll gamble with my family's trip",'Continue without insurance'],
  ['By continuing, you agree to get our offers on WhatsApp.','☐ Send me offers on WhatsApp (optional)']]},
 {type:'pick',q:'What do the new lines have in common?',opts:[
  {t:'They remove the extras from the screen',why:'Look again: the insurance and the WhatsApp offers are both still there. What changed is how the traveller gets them.'},
  {t:'They make every line shorter',why:'They are shorter, but that is a side effect. Look at who makes each decision.'},
  {t:'They show the full cost and let the traveller decide',ok:1,why:'Nimbu Trips can still charge its fee and sell insurance. It just has to say so early and wait for a yes.'}]}]},
{id:'rules',tab:'Rules',title:'Three sets of rules, one habit',intro:'<p>Three sets of rules touch your work most often. This lesson covers what a copywriter should recognise. It isn\'t legal advice: when you are unsure, ask your legal team before the line goes live.</p>',
 blocks:[
 {type:'explore',q:'Open each one',options:[
  {name:'Ad claims',rows:[['Who','The Advertising Standards Council of India (ASCI), a self-regulation body for advertising [[1]]'],['It asks','Be truthful. Have proof for any factual claim, because ASCI can ask to see it. [[1]]'],['On research','If a claim rests on independent research, give the source and date [[1]]'],['Ask yourself','Could I show the proof for this today?',1]],note:'"Rated 4.4 by our guests" needs records behind it. So does "India\'s favourite".'},
  {name:'Dark patterns',rows:[['Who','The Central Consumer Protection Authority (CCPA), a government body'],['What they are','Designs or words that push people into a choice they didn\'t mean to make'],['The rule','Guidelines issued on 30 November 2023 [[3]] list 13 patterns and cover platforms, advertisers and sellers [[4]]'],['Ask yourself','Would she still choose this if the screen were plain?',1]],note:'From 1 January 2027, amended e-commerce rules also tell online platforms to follow these guidelines and check themselves for dark patterns every year. [[6]] You will practise three of the 13 in the next step.'},
  {name:'Personal data',rows:[['Who','India\'s Digital Personal Data Protection Rules, 2025 [[5]]'],['They ask','When you request consent (a person\'s yes) to use their data, the notice must make sense on its own, in clear and plain language [[5]]'],['It must list','Which data you collect, and what for [[5]]'],['It must offer','A way to withdraw that is about as easy as saying yes was [[5]]'],['Ask yourself','Does she know what she is saying yes to?',1]],note:'The rules were published on 13 November 2025 and start in phases. The rule on notices takes effect 18 months later, in May 2027. [[5]] Write to that standard now, and you won\'t have to rewrite later.'}]},
 {type:'text',html:'<h3>What small print can do</h3><p style="margin-top:8px">A <strong>disclaimer</strong> is the small print that goes with a claim. ASCI lets it explain or limit a claim. It may not contradict the claim, hide something important or correct a misleading line. [[2]]</p>'},
 {type:'compare',a:{label:'Small print cancels the claim',html:'<strong>Free airport pickup*</strong><br><small>*₹300, payable to the driver</small>'},b:{label:'Small print adds detail',html:'<strong>Airport pickup, ₹300*</strong><br><small>*Pay the driver by cash or UPI</small>'},win:'b',note:'ASCI\'s own guidance says an offer called "free" can\'t come with small print asking for payment. [[2]]'},
 {type:'big',html:'Small print can <u>explain</u> a promise. It can\'t <u>take it back</u>.'}]},
{id:'name',tab:'Name',title:'Name the trick',intro:'<p>Once you can name a dark pattern, you can object to it in a meeting. Start with these three, which can all appear in a travel checkout. [[4]]</p><ul><li><strong>Basket sneaking:</strong> a paid extra is added without the person\'s consent. A box that is already ticked can do this.</li><li><strong>Confirm shaming:</strong> the words use guilt, fear or ridicule to stop someone saying no.</li><li><strong>Drip pricing:</strong> the full price isn\'t shown at the start, and parts of it appear along the way.</li></ul><p>To tell the first from the last, ask what the money is for. If it is an extra she didn\'t choose, that is sneaking. If it is part of the price of the thing she did choose, that is dripping.</p>',
 blocks:[
 {type:'sort',q:'Which trick is this, if any?',bins:['Basket sneaking','Confirm shaming','Drip pricing','No trick'],items:[
  {t:'A bus seat is listed at ₹799. A ₹60 platform fee that everyone pays first appears on the payment page.',bin:2,why:'The seat really costs ₹859, and she learns that at the end. Show ₹859 in the search results.'},
  {t:'At payment, an airport cab for ₹450 is already in the total. She never picked one.',bin:0,why:'The cab is a separate purchase, and nobody asked her. Offer it and leave it out until she adds it.'},
  {t:'The button for skipping seat selection says "No, I don\'t mind sitting away from my child."',bin:1,why:'It makes a parent feel guilty for saying no. "Skip seat selection" is enough.'},
  {t:'An empty tick box says "Add travel insurance, ₹299."',bin:3,why:'The price is clear and she has to act to get it. Selling an extra is fine when she chooses it.'},
  {t:'A ₹20 donation to a tree-planting fund is ticked for her at checkout.',bin:0,why:'A good cause doesn\'t change it. The summary of the guidelines names donations as one example.'},
  {t:'The hotel adds free breakfast to every booking and says so.',bin:3,why:'It costs her nothing. The summary says free extras may not count as basket sneaking.'},
  {t:'The link for turning down a membership says "No thanks, I like paying more."',bin:1,why:'It mocks her for refusing. Use "No thanks" and stop there.'}],
  end:'In all the bad ones, the business hopes she won\'t notice or won\'t dare. In the two good ones, she can see the cost and say no.'},
 {type:'explore',q:'The other ten, in plain words',options:[
  {name:'Pressure',rows:[['False urgency','Pretending that time or stock is short. Lesson 8 covers this.'],['Nagging','Asking again and again after a no'],['Forced action','Making her buy or sign up for something unrelated to get what she came for']]},
  {name:'Confusion',rows:[['Trick question','Wording that hides what yes and no mean, such as a double negative'],['Interface interference','A design that highlights one thing and hides another she needs'],['Bait and switch','Offering one thing and delivering another'],['Disguised advertisement','An ad dressed up as a review, an article or part of the page']]},
  {name:'Traps',rows:[['Subscription trap','Easy to join, very hard to leave'],['SaaS billing','SaaS is software you pay for by subscription. The trick is to keep charging without telling her, for example when a free trial ends'],['Rogue malware','A fake virus warning that sells a fake cure']]}]},
 {type:'text',html:'<p class="note">These are short descriptions, based on a law firm\'s summary of the guidelines. [[4]]</p>'}]},
{id:'fix',tab:'Fix',title:'Repair a checkout',intro:'',blocks:[
 {type:'build',context:'Imran is booking one seat from Pune to Jaipur. The fact sheet says: <strong>"Fare ₹4,200, taxes included. Convenience fee ₹250 on every booking. Travel insurance ₹199, optional."</strong>',join:'<br>',end:'That works. Imran sees what he will pay, picks his own extras and can say no without a lecture.',parts:[
  {label:'The price in the search results',opts:[
   {t:'₹4,200 + fees',why:'It admits there are fees and hides how much. Imran can\'t compare this with another flight.'},
   {t:'₹4,450, including ₹250 fee',ok:1,why:'Good choice. Everyone pays the fee, so it belongs in the first price he sees.'},
   {t:'₹4,200, taxes included',why:'True as far as it goes, but he will pay ₹4,450. Leaving out the fee is drip pricing.'}]},
  {label:'The insurance line',opts:[
   {t:'☐ Add travel insurance, ₹199',ok:1,why:'Good choice. The box is empty, the price is there, and "Add" says what a tap does.'},
   {t:'☑ Travel insurance, ₹199. Remove any time.',why:'Being able to remove it isn\'t the same as asking for it. The box has to start empty.'},
   {t:'☐ Protect my trip',why:'The box is empty, which is right. But he can\'t see that it is insurance or that it costs ₹199.'}]},
  {label:'The button for saying no',opts:[
   {t:'Continue at my own risk',why:'It sounds like a warning sign. The fear is there to change his mind.'},
   {t:'Maybe later',why:'It is polite, but he is deciding now. Say what the button does.'},
   {t:'Continue without insurance',ok:1,why:'Good choice. It says exactly what happens next, with no judgement.'}]}]},
 {type:'judge',yes:'Can go live',no:'Needs a fix',end:'The three that failed took back a promise, had no proof or hid a purpose. Ask about all three when you review a page.',cards:[
  {fact:'The pool is closed for repairs until 31 March 2027. This page sells February stays.',line:'Cool off in our pool*<br><small>*Pool closed until 31 March 2027</small>',ok:0,why:'The small print cancels the line. Take the pool out, and state the closure where guests will see it.'},
  {fact:'We have no survey or ranking of travel apps.',line:"India's most loved travel app",ok:0,why:'It reads as a fact, and we have no proof to show. Use a number we can support, or drop it.'},
  {fact:'1,240 Nimbu Trips guests rated this hotel up to 31 December 2026. The average is 4.4 out of 5.',line:'Rated 4.4 out of 5 by 1,240 Nimbu Trips guests, to 31 Dec 2026',ok:1,why:'The score, the number of people and the date are all there, and we hold the records.'},
  {fact:'We use the phone number for booking updates. We also use it to send offers.',line:'Enter your phone number so we can send booking updates.',ok:0,why:'It names one use and hides the other. Ask about offers separately, with an empty box.'},
  {fact:'The app uses location only to show nearby hotels. It can be turned off in Settings at any time.',line:'Allow location to see hotels near you. Turn it off any time in Settings.',ok:1,why:'She learns what it is for and how to stop. That is the same habit the consent rule asks for.'}]}]},
{id:'write',tab:'Write',title:'Now write three',intro:'<p>Each one replaces a line that is live today. The limits are the spaces on our screens. Write yours first, then compare. There is more than one good answer.</p>',blocks:[
 {type:'write',limit:75,tasks:[
  {who:'A student choosing a bus',ask:'Your price line',fact:'Bus from Bengaluru to Hampi. Seat ₹950. Service fee ₹50 on every seat. Live today: "Only ₹950!" The fee appears at payment.',strong:'Bengaluru to Hampi by bus: ₹1,000 a seat, including ₹50 fee',weak:'Bengaluru to Hampi from ₹950*',why:'Nobody can pay ₹950, so "from" is untrue and the asterisk only hides the fee.',checks:['It shows ₹1,000','It needs no asterisk or small print','A student could compare it with another bus']},
  {who:'A traveller who doesn\'t want to add a hotel to her flight',ask:'Your button',limit:30,fact:'This button skips the hotel offer and goes to payment. Live today: "No, I\'ll sleep at the airport."',strong:'Continue without a hotel',weak:'No, I will find one myself',why:'It guesses at her reasons. She may be staying with family.',checks:['It says what happens next','It has no guilt, fear or joke at her expense','It doesn\'t guess why she said no']},
  {who:'The tick box for offers, shown at sign-up',ask:'Your tick box line',limit:100,rows:3,fact:'We send offers by email, up to twice a week, using the address she signs up with. She can stop them in Settings. The box starts empty. Live today: "Stay in the loop!"',strong:'Email me offers, up to twice a week. I can stop them any time in Settings.',weak:'Yes, keep me updated',why:'"Updated" could mean booking news. She can\'t tell that she is agreeing to offers.',checks:['It says offers will come, and that they come by email','It says how to stop them','Someone reading only this line would know what they agreed to']}]},
 {type:'text',html:'<p class="note">A full consent notice needs more than this line, including which data is used and what for. [[5]] Your legal team owns that notice. You can help them make it plain.</p>'}]},
{id:'recall',tab:'Recall',title:'What stuck?',intro:'<p>Answer without looking back.</p>',blocks:[
 {type:'quiz',end:'Show the full cost, leave the box empty, and make no as easy to say as yes.',homework:'go through a booking on any travel app and stop before you pay. Write down the first price, the last price and the words on every "no" button. Then retake this quiz tomorrow.',qs:[
  {q:'A headline says "Free cancellation". The small print says "₹500 fee applies". What do you do?',opts:['Make the small print easier to read','Change the headline','Move the small print next to it'],ok:1,why:'Small print can explain a claim, but it can\'t contradict one. The headline has to be true.'},
  {q:'A compulsory ₹150 fee first appears on the payment page. What is this called?',opts:['Drip pricing','Basket sneaking','Bait and switch'],ok:0,why:'The fee is part of the price of what she chose, and she sees it late. Basket sneaking adds a separate extra.'},
  {q:'Which button avoids confirm shaming?',opts:['"No, I like risk"','"Skip and stay unprotected"','"Continue without cover"'],ok:2,why:'It states the result. The other two use ridicule or fear.'},
  {q:'What makes a pre-ticked insurance box a problem?',opts:['The price of the insurance','She is charged without choosing it','Insurance can\'t be sold with a trip'],ok:1,why:'You can sell insurance with a trip. She has to be the one who adds it.'},
  {q:'What should a request for consent say?',opts:['Which data you collect and why','That you value her privacy','That most people agree'],ok:0,why:'She can only agree to something she understands. The other two tell her nothing about her data.'}]}]}
]});
