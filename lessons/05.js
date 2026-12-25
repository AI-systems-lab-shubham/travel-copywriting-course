COURSE.push({
id:'l05',order:5,n:5,level:1,minutes:16,title:'Microcopy and UX writing',blurb:'Small words that get people through a screen',
goals:['write buttons, hints and links that say what happens','fix an error or a no-results screen','stay honest about money when a payment fails'],
sources:[
'Taylor Dykes, Nielsen Norman Group, 2026, <a href="https://www.nngroup.com/articles/3-cs-microcopy/">The 3 C\'s of Informational Microcopy</a>.',
'Tim Neusesser and Evan Sunwall, Nielsen Norman Group, 2023, <a href="https://www.nngroup.com/articles/error-message-guidelines/">Error-message guidelines</a>.',
'Katie Sherwin, Nielsen Norman Group, 2014, reviewed 2018, <a href="https://www.nngroup.com/articles/form-design-placeholders/">Placeholders in form fields are harmful</a>.',
'W3C Web Accessibility Initiative, updated 2024, <a href="https://www.w3.org/WAI/tips/writing/">Writing for web accessibility: tips for getting started</a>.',
'Kate Kaplan, Nielsen Norman Group, 2021, <a href="https://www.nngroup.com/articles/empty-state-interface-design/">Designing empty states in complex applications: 3 guidelines</a>.'],
steps:[
{id:'spot',tab:'Spot',intro:"<p>A traveller is one screen away from booking a flight to Goa. The design is finished, but a developer typed in the words as a stopgap. Now they are yours to fix.</p><p><strong>Tap each dashed line</strong> to see the rewrite.</p>",
 blocks:[
 {type:'screen',kind:'app',scene:'plane',title:'Delhi to Goa',sub:'Fri 15 Jan, 1 adult',foot:['Total ₹4,850','Help'],lines:[
  ['0 records. Add to autofill.','No saved travellers yet. Add one and skip the typing.','Saved travellers'],
  ['Invalid DOB. Not DD/MM/YYYY.','Write your date of birth like this: 09/03/1998.','Form error'],
  ['Click here for baggage rules','See baggage rules','Link'],
  ['Submit','Pay ₹4,850','Button']]},
 {type:'pick',q:'What do all four rewrites do?',opts:[
  {t:'Tell the traveller what they can do here',ok:1,why:'Add a traveller, write the date this way, see the rules, pay this amount. Each line helps with the next step.'},
  {t:'Give the brand a more playful voice',why:'There are no jokes here. Ask what each line helps the traveller do.'},
  {t:'Cut the number of words on screen',why:'Three of them got longer. A few extra words are fine when they help.'}]}]},
{id:'places',tab:'Places',title:'Five small places, one job',intro:'<p><strong>Microcopy</strong> is the short text inside an app or website: buttons, hints, errors. Writing it is part of <strong>UX writing</strong>. UX means user experience, or how it feels to use something.</p><p>Nielsen Norman Group puts three qualities in order: clarity first, then concision (no wasted words), then character. [[1]] Open all five places.</p>',
 blocks:[
 {type:'explore',q:'Where will the words go?',options:[
  {name:'Button',rows:[['Its job','Say what happens on tapping it'],['Before','Proceed'],['After','Choose seats',1]],note:'Start with a verb. Read it after "I want to...": "I want to choose seats" works.'},
  {name:'Search box',rows:[['Its job','Show what can be typed'],['Before','Search'],['After','Label above: Where to? Inside the box: City or hotel name',1]],note:'The words inside an empty box are called a placeholder. They vanish when you type, so the label stays outside.'},
  {name:'Empty state',rows:[['Its job','Explain why there is nothing here, and offer a way on'],['Before','No data'],['After','No trips yet. Search flights',1]],note:'A totally empty screen leaves people unsure whether the app is working. Give a clear message and a direct link to the next task. [[5]]'},
  {name:'Error',rows:[['Its job','Say what went wrong and how to fix it'],['Before','Invalid entry'],['After','This PIN code has 5 digits. Add the missing one.',1]],note:'Avoid words that blame, such as "invalid" or "illegal". [[2]]'},
  {name:'Hint',rows:[['Its job','Prevent the mistake before it happens'],['Before','Enter valid PIN code'],['After','6 digits, for example 302001',1]],note:'State what the field needs, such as a date format, before people fill it in. [[4]]'}]},
 {type:'big',html:'Say <u>what is happening</u>, then <u>what to do next</u>.'},
 {type:'text',html:'<h3>Links need their own meaning</h3><p style="margin-top:8px">Accessible writing works for people with disabilities too, including those who listen to a page through a screen reader. The W3C, which sets web standards, advises against vague link text such as "click here" or "read more". Describe where the link goes. [[4]]</p><p>So "Read more" becomes "See the cancellation policy".</p>'}]},
{id:'forms',tab:'Forms',title:'Keep the label in sight',intro:'<p>A <strong>label</strong> names a field. A <strong>hint</strong> helps you fill it in. Designers short of space sometimes drop both and put grey text inside the box instead. Once you start typing, it is gone.</p>',
 blocks:[
 {type:'compare',a:{label:'Placeholder only',html:'[ Date of birth, DD/MM/YYYY ]<br><br>After typing:<br>[ 09/03/1998 ]<br><br>Was it day first or month first? The instruction has gone.'},b:{label:'Label and hint outside',html:'<strong>Date of birth</strong><br>Day, month, year<br>[ 09/03/1998 ]<br><br>The traveller can still see what it needs, and check it.'},win:'b',note:'Placeholders used as labels strain memory, make mistakes harder to check, and are poor for accessibility. The advice is to keep clear, visible labels and hints outside the field. [[3]]'},
 {type:'build',context:'This is the first field on a flight form. The fact sheet says: <strong>"Name must match the photo ID shown at the airport. Letters and spaces only."</strong>',join:'. ',end:'That works. The label says which name, the hint prevents a mistake, and both stay in view.',parts:[
  {label:'Choose the label above the box',opts:[
   {t:'Passenger identifier',why:'It sounds like a number from a system. Use the word people would say aloud.'},
   {t:'Name',why:'It is clear, but a traveller might type a nickname. Which name does the airport need?'},
   {t:'Full name, as on your photo ID',ok:1,why:'Good choice. It tells people exactly which name to use.'}]},
  {label:'Choose the hint, also outside the box',opts:[
   {t:'Use letters and spaces only',ok:1,why:'Good choice. It gives the rule in time to follow it.'},
   {t:'Invalid characters will be rejected',why:'It warns people without telling them which characters are allowed.'},
   {t:'You can correct the name later',why:'The fact sheet says nothing about later changes. Never fill a gap with a promise.'}]}]}]},
{id:'errors',tab:'Errors',title:'When something goes wrong',intro:'<p>A good error message uses plain language, names the exact problem, suggests a fix and doesn\'t blame the person. [[2]] With payments there is one more rule, and it comes from us: never guess about the money.</p>',
 blocks:[
 {type:'text',html:'<h3>Money lines need proof</h3><p style="margin-top:8px">"Your money is safe" sounds kind. But if the fact sheet doesn\'t say so, you don\'t know it. The same goes for "no money was taken" and "you will get a refund". Say what you do know, and tell people where to get help.</p><p>Five messages are waiting. Would you send each one, or fix it first?</p>'},
 {type:'judge',yes:'Send it',no:'Fix it',end:'Watch for three faults: a comfort nobody confirmed, a status stated too early, and blame.',cards:[
  {fact:'The bank declined the card. No booking was made. We can\'t see whether money left the account.',line:"Payment failed, but don't worry. Your money is safe.",ok:0,why:'We can\'t see the account, so we can\'t say this. Try: "Your bank declined this card, so you\'re not booked yet."'},
  {fact:'The card field needs 16 digits. The guest typed 15.',line:'This card number has 15 digits. Please enter all 16.',ok:1,why:'It names the exact problem and the fix.'},
  {fact:'The bank has not replied. We don\'t know if the payment went through. The status will update by 5:30 pm.',line:'Payment failed. Please pay again.',ok:0,why:'Nobody knows yet that it failed, and the guest could pay twice. Try: "We\'re waiting for your bank. Check back here at 5:30 pm before you pay again."'},
  {fact:'The return date is earlier than the departure date.',line:'Illegal date selection. You entered the wrong return date.',ok:0,why:'It scolds, and gives no fix. Try: "Your return is before your departure. Choose a later return date."'},
  {fact:'The bank declined the card and confirmed that no money was taken. Seats are held for 10 minutes.',line:'Your bank declined this card. No money was taken. Try another card within 10 minutes to keep your seats.',ok:1,why:'This time the bank has confirmed the money line, so you can say it. The time limit is there too.'}]},
 {type:'order',q:'Put a payment-failed screen in order',items:['Your bank declined this card.','So your flight is not booked yet.','Try another card or UPI.','Still stuck? Chat with us.'],hint:'Not yet. Think of the questions in the reader\'s head: what happened, what does it mean for me, what do I do, and what if that fails?',end:'What happened, what it means, what to do, and where to get help. Use the same order in the next step.'}]},
{id:'write',tab:'Write',title:'Fix three screens',intro:'<p>Each screen below currently shows the weak version. Read the fact sheet twice, especially the part about money, and then write your own.</p>',
 blocks:[
 {type:'write',limit:60,tasks:[
  {who:'The payment-failed screen',fact:'The bank declined the card. No booking was made. We can\'t see whether money left the account. The guest can try another card or UPI. If money has left the account, support chat will help.',ask:'Your message',limit:160,rows:4,strong:"Your bank declined this card, so you're not booked yet. Try another card or UPI. If money has left your account, chat with us first.",weak:'Oops! Payment failed, but your money is safe.',why:'Nobody has confirmed that the money is safe, and it gives no next step.',checks:['It says the bank declined the card and there is no booking','It offers another card or UPI','It says nothing about safe money or refunds that the fact sheet doesn\'t']},
  {who:'The no-results screen',fact:'Search: hotels in Udaipur, Sat 20 Feb, under ₹1,500 a night. Nothing matches. 12 hotels are free that night under ₹2,000.',ask:'Your message',limit:90,rows:3,strong:'No Udaipur hotels under ₹1,500 on Sat 20 Feb. See 12 under ₹2,000.',weak:'Uh-oh, nothing to see here!',why:'It doesn\'t say what was searched or offer a way forward.',checks:['It says clearly that nothing matched','It offers a next step, such as the 12 hotels under ₹2,000',"It doesn't suggest that Udaipur is full"]},
  {who:'The hint under "Mobile number"',fact:'The label is already on screen. The field needs 10 digits, without +91. We send the ticket to this number by SMS.',ask:'Your hint',strong:"10 digits, without +91. We'll text your ticket here.",weak:'Please enter a valid mobile number.',why:'It never says what "valid" means, so people find out by getting it wrong.',checks:['It says 10 digits or leaves out +91, ideally both','It would still make sense placed outside the box',"It doesn't mention WhatsApp or offers, which aren't on the fact sheet"]}]}]},
{id:'recall',tab:'Recall',title:'What stuck?',intro:'<p>Answer without looking back. If one catches you out, reopen that step.</p>',blocks:[
 {type:'quiz',end:'Clear first, short second, charming third. And never guess about money.',homework:'open an app you use and make a small mistake on purpose, such as a phone number with nine digits. Stop before any payment. Rewrite the message you get.',qs:[
  {q:'Which button tells the traveller most?',opts:['Continue','Confirm','Hold seats for ₹299'],ok:2,why:'It names the action and the cost. The other two leave people to guess what happens next.'},
  {q:'Why keep a label outside the field?',opts:['It stays visible after you start typing','It makes the form look fuller','It removes the need for error messages'],ok:0,why:'A placeholder disappears as you type. People need the label to check their answer.'},
  {q:'The bank hasn\'t replied to a payment. What can you write?',opts:['"Payment failed. Try again."',"\"We're waiting for your bank to confirm.\"",'"Your refund is on its way."'],ok:1,why:'It is the only one you know to be true. The others state something nobody has confirmed.'},
  {q:'Which link text works best?',opts:['Click here','More information','See visa rules for Thailand'],ok:2,why:'It says where the link goes, even when it is read out on its own.'},
  {q:'What belongs on a no-results screen?',opts:['A joke to soften the news','What was not found, and a way forward','A blank space, so people search again'],ok:1,why:'A clear message shows that the search worked. A next step keeps the traveller moving.'}]}]}
]});
