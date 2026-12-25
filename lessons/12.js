COURSE.push({
id:'l12',order:12,n:12,level:2,minutes:16,title:'One brand across ads, page and WhatsApp',blurb:'Make every screen repeat the same promise',
goals:['carry one offer from an ad to a page to a message','spot when the offer, dates or tone have changed on the way','change the length of a line without changing the deal'],
sources:[
'Google Ads Help, <a href="https://support.google.com/google-ads/answer/6238826?hl=en">Optimize your ads and landing pages</a>.',
'Kara Pernice, Nielsen Norman Group, 2014, <a href="https://www.nngroup.com/articles/link-promise/">A link is a promise</a>.',
'Kim Flaherty, Nielsen Norman Group, 2016, <a href="https://www.nngroup.com/articles/omnichannel-consistency/">Consistency in the omnichannel experience</a>.',
'Advertising Standards Council of India, <a href="https://www.ascionline.in/the-asci-code/">The ASCI code</a>, Chapter I.',
'Raluca Budiu, Nielsen Norman Group, 2020, <a href="https://www.nngroup.com/articles/information-scent/">Information scent: how users decide where to go next</a>. Further reading.'],
steps:[
{id:'spot',tab:'Spot',intro:"<p>It is Monday 1 February 2027. Three people wrote one campaign for Tidal House, a hotel in Palolem, Goa. The offer is <strong>15% off Sunday to Thursday nights in March, if you book by Sunday 14 February</strong>.</p><p>Nobody compared notes. <strong>Tap each line</strong> to bring it back to the offer.</p>",
 blocks:[
 {type:'screen',kind:'app',scene:'beach',title:'Tidal House campaign',sub:'What one traveller sees, in order',lines:[
  ['Up to 25% off Goa this March','15% off Tidal House, Goa. Sun to Thu nights in March.','Banner ad'],
  ['Welcome to Tidal House','15% off Sunday to Thursday nights in March','Headline on the page'],
  ['Offer valid till 31 March','Book by Sun 14 Feb','Small print on the page'],
  ['LAST CHANCE!!! Offer ends TONIGHT','15% off Sun to Thu nights in March at Tidal House is open until Sun 14 Feb.','WhatsApp message']]},
 {type:'pick',q:'What was wrong with the first version?',opts:[
  {t:'The three screens used different words',why:'They still do after the edit, and it works. Look at what each line promises.'},
  {t:'The deal changed from screen to screen',ok:1,why:'The discount was wrong, the page didn\'t mention it, and there were two false deadlines. After the edit it is one deal in several lengths.'},
  {t:'The banner was not exciting enough',why:'It promised more than any other line. That was part of the trouble.'}]}]},
{id:'match',tab:'Match',title:'Every click carries a promise',intro:'<p>When someone taps your ad, they expect the next screen to be about what they saw. Google\'s advice to advertisers says so, and adds that a discount promised in the ad should be easy to find on the page. [[1]] Many marketers call this <strong>message match</strong>.</p><p>Four kinds of copy often work together. Open each one.</p>',
 blocks:[
 {type:'explore',options:[
  {name:'Banner',rows:[['What it is','A picture ad shown on another site or app'],['The reader','Is busy with something else'],['Its job','Say one thing: the offer and the place'],['Example','15% off Tidal House, Goa. Sun to Thu nights in March.',1]]},
  {name:'Performance ad',rows:[['What it is','An ad judged by what people do next, such as clicking or booking. Ads above search results are one kind.'],['The reader','May be searching for this right now'],['Its job','Answer the search and say what the tap leads to'],['Example','Palolem hotel, 15% off Sun to Thu nights in March. See dates.',1]]},
  {name:'Landing page',rows:[['What it is','The page that opens when someone taps the ad'],['The reader','Is checking that they came to the right place'],['Its job','Repeat the offer first, then give all the terms'],['Example','15% off Sunday to Thursday nights in March. Book by Sun 14 Feb.',1]]},
  {name:'Retargeting',rows:[['What it is','A message or ad for someone who has already looked but not booked'],['The reader','Remembers a little. Has to have agreed to offers on WhatsApp.'],['Its job','Remind them of the same deal and the real deadline'],['Example','15% off Sun to Thu nights in March at Tidal House is open until Sun 14 Feb.',1]],note:'Talk about the hotel, not about watching them. "We saw you looking" makes people uneasy. That is craft advice.'}]},
 {type:'big',html:'Same <u>offer</u>. Same <u>dates</u>. Same <u>voice</u>. Only the <u>length</u> changes.'},
 {type:'text',html:'<h3>Why it matters</h3><p style="margin-top:8px">Nielsen Norman Group, which studies how people use websites, describes a link as a promise. Each broken one, even a small one, wears away trust. [[2]] It also says that being consistent across channels builds trust, and it counts tone of voice as part of that. [[3]]</p><h3>Short does not excuse wrong</h3><p style="margin-top:8px">A banner has no room for every term. Keep the ones that decide whether the offer applies, and put the rest at the top of the page. India\'s ad code says ads must not mislead by "implications or omissions". [[4]]</p>'}]},
{id:'find',tab:'Find',title:'Find the odd one out',intro:'<p>A new campaign, for Orchard Loft in Shimla (invented). Today is Monday 18 January 2027. Open all four tabs and compare them. One detail does not match.</p>',
 blocks:[
 {type:'explore',q:'The sheet and three screens',options:[
  {name:'Fact sheet',rows:[['Offer','Stay three nights and pay for two'],['Stay between','1 and 28 February 2027'],['Book by','Sun 31 Jan 2027'],['Who gets it','Everyone']]},
  {name:'Banner',rows:[['Headline','Stay 3 nights, pay for 2'],['Line','Orchard Loft, Shimla. February stays.'],['Button','See dates']]},
  {name:'Page',rows:[['Headline','Three nights in Shimla for the price of two'],['Terms','For stays from 1 to 28 February. Book by Sunday 31 January.'],['Button','See dates']]},
  {name:'WhatsApp',rows:[['Message','Your third night is on us at Orchard Loft, Shimla, when you pay for two. Stay in February or March. Book by Sun 31 Jan.'],['Button','See dates']]}]},
 {type:'pick',q:'Which detail does not match?',opts:[
  {t:'The offer: "pay for 2" became "your third night is on us"',why:'The words changed, but the deal is the same: three nights, two paid for. Check the other details.'},
  {t:'The deadline: 31 January on some screens only',why:'The banner leaves it out, which is fine if the page shows it at once. The dates that do appear agree.'},
  {t:'The stay dates: March appears in one place',ok:1,why:'Only WhatsApp mentions March. The sheet says February.'}]},
 {type:'pick',q:'How do you fix it?',opts:[
  {t:'Change WhatsApp to February',ok:1,why:'The fact sheet decides. One line is wrong, so one line changes.'},
  {t:'Add March to the banner and the page',why:'All three would match each other and all three would be false. Match the sheet first.'},
  {t:'Take the dates off all three',why:'People would learn about February only after they had picked a March weekend.'}]},
 {type:'build',context:'Now rebuild the WhatsApp message for people who agreed to get offers. Keep every fact on the sheet.',join:' ',end:'That works. It is worded like a chat and it makes the same promise as the banner and the page.',parts:[
  {label:'Choose the offer',opts:[
   {t:'Get a free holiday at Orchard Loft, Shimla.',why:'One night is free, not the holiday. The page would let them down.'},
   {t:'Stay three nights at Orchard Loft, Shimla, and pay for two.',ok:1,why:'Good choice. It is the banner\'s offer in a full sentence.'},
   {t:'Save big on Shimla stays at Orchard Loft.',why:'The deal has vanished. Someone who saw the banner may think this is a different offer.'}]},
  {label:'Choose the dates',opts:[
   {t:'For stays in February. Book by Sun 31 Jan.',ok:1,why:'Good choice. It gives the stay dates and the booking date, and says which is which.'},
   {t:'Offer valid from 31 Jan to 28 Feb.',why:'It mixes the last day to book with the last day to stay. People would try to book in February.'},
   {t:'Hurry, this ends in a few hours.',why:'It is 18 January, and there are almost two weeks left.'}]},
  {label:'Choose the next step',opts:[
   {t:'Pay now to claim it.',why:'The other screens lead to a calendar. This one asks for money first.'},
   {t:'Click here for more.',why:'More of what? Look at the button on the banner and the page.'},
   {t:'See dates?',ok:1,why:'Good choice. It repeats the action from the other two screens.'}]}]}]},
{id:'sort',tab:'Sort',title:'What changed on the way?',intro:'<p>Each card shows two screens from one campaign. Some use different words for the same deal, and that is fine. Others change something the traveller was counting on.</p>',
 blocks:[
 {type:'sort',q:'What changed between the two?',bins:['The offer','The dates','The tone','Nothing that matters'],items:[
  {t:'<small>Ad</small><br>10% off stays in Hampi<br><br><small>Page</small><br>Up to 10% off stays in Hampi',bin:0,why:'"Up to" means that some people get less. The ad promised all of it.'},
  {t:'<small>Ad</small><br>Free breakfast for two<br><br><small>Page</small><br>Breakfast for two is included',bin:3,why:'Both say that two people eat breakfast at no extra charge.'},
  {t:'<small>Ad</small><br>Stay by 31 March<br><br><small>Page</small><br>Book by 31 March',bin:1,why:'Staying by a date and booking by a date are different. Someone could book on 30 March for April and be refused.'},
  {t:'<small>Ad</small><br>A quiet lakeside room for the weekend<br><br><small>WhatsApp</small><br>Heyyy, lake scenes loading!!! You in??',bin:2,why:'The first voice is calm and the second is shouting. The reader may wonder if it is the same company.'},
  {t:'<small>Ad</small><br>₹300 off your first bus booking<br><br><small>WhatsApp</small><br>₹300 off bus bookings',bin:0,why:'The amount matches, but "first" has gone. Regular customers would think they qualify.'},
  {t:'<small>Ad</small><br>Sun to Thu nights in March<br><br><small>Page</small><br>Sunday to Thursday nights, 1 to 31 March',bin:3,why:'The page spells it out in full. The nights and the month are the same.'},
  {t:'<small>Page</small><br>Book by Sun 14 Feb<br><br><small>WhatsApp, sent Mon 8 Feb</small><br>Only today to book!',bin:1,why:'On 8 February there was still nearly a week left. The hurry is false.'}],
  end:'Check four things in order: how much, who for, which dates, and does it sound like us? Different words are fine once those agree.'}]},
{id:'write',tab:'Write',title:'One offer, three lengths',intro:'<p>It is now Monday 1 March 2027, and Tidal House has a new offer for April. Our voice at Nimbu Trips is calm and plain, like a friend who has checked the details. The limits are our own.</p><p>Write all three before you compare, then read them one after another.</p>',blocks:[
 {type:'write',limit:60,tasks:[
  {who:'The banner',ask:'Your banner line',fact:'Tidal House, Palolem, Goa. 20% off Sunday to Thursday nights, 1 to 30 April 2027. Book by Sun 14 March 2027. Everyone can use it.',strong:'20% off Tidal House, Goa. Sun to Thu nights in April.',weak:'Goa is calling! Massive April savings!',why:'It names no hotel, amount or nights, so the page has nothing to match.',checks:['It says 20%, not "up to" or "big savings"','It says where','It limits the offer to Sunday to Thursday nights']},
  {who:'The top of the landing page',ask:'Your headline and one or two lines',limit:170,rows:4,fact:'20% off Sunday to Thursday nights, 1 to 30 April 2027. Usual price ₹4,000 a night, also the lowest in the past 30 days, so ₹3,200 with the offer, taxes included. Book by Sun 14 March 2027.',strong:'20% off Sunday to Thursday nights in April. Pay ₹3,200 a night instead of ₹4,000, taxes included. Book by Sun 14 March.',weak:'Welcome to Tidal House, where the sea meets serenity.',why:'Someone who tapped "20% off" now has to hunt for it.',checks:['The first words repeat the offer from your banner','The nights, the month and the booking date are all here','The price is right: ₹3,200 is ₹4,000 less 20%']},
  {who:'WhatsApp to Sameer, who looked at the page and has agreed to get offers',ask:'Your message',limit:190,rows:5,fact:'Same offer: 20% off Sunday to Thursday nights in April. Sent on Mon 8 March. Book by Sun 14 March 2027. He can reply STOP to end offers.',strong:'Hi Sameer, 20% off Sunday to Thursday nights at Tidal House, Goa, is open until Sun 14 March. For stays in April. See dates? Reply STOP to end offers.',weak:'Sameer, we saw you looking! Extra 30% off, tonight only!',why:'It changes the discount, invents a deadline and tells him he was watched.',checks:['The discount, nights and month match your banner and page','The deadline is Sunday 14 March','It sounds like the same person wrote all three','He can say stop']}]}]},
{id:'recall',tab:'Recall',title:'What stuck?',intro:'<p>Answer without looking back.</p>',blocks:[
 {type:'quiz',end:'One fact sheet, one promise, and the same voice at every length.',homework:'tap one travel ad today. Put the ad and the page side by side and compare the offer, the dates and the tone. Write down the first thing that changed.',qs:[
  {q:'What does "message match" mean?',opts:['Every screen uses exactly the same sentence','Every ad uses the same picture','The page delivers what the ad promised'],ok:2,why:'Words and length can change. The deal can\'t.'},
  {q:'The ad says "Free airport pickup". What should the top of the page say?',opts:['That airport pickup is free, and on which bookings','A welcome message and a photo of the pool','A list of every room and its price'],ok:0,why:'It is what they tapped for. Confirm it first, with the terms, before anything else.'},
  {q:'The banner and the page agree with each other, but not with the fact sheet. What do you change?',opts:['Nothing, because they match','The fact sheet','The banner and the page'],ok:2,why:'Two screens can agree and both be wrong. The confirmed facts come first.'},
  {q:'Which change is harmless?',opts:['"10% off" becomes "up to 10% off"','"Two nights or more" becomes "2+ nights"','"Book by 28 Feb" becomes "Stay by 28 Feb"'],ok:1,why:'It is the same rule in fewer characters. "Up to" shrinks the offer, and "stay by" changes the date.'},
  {q:'A banner has no room for all the terms. What do you do?',opts:['Leave them for the payment page','Keep the terms that decide who gets it, and put the rest at the top of the page','Write "terms apply" on it, and send the full list after booking'],ok:1,why:'People should know whether the offer applies to them before they spend time on it.'}]}]}
]});
