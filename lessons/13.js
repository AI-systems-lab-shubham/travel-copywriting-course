COURSE.push({
id:'l13',order:13,n:13,level:3,minutes:18,title:'A/B testing and metrics',blurb:'Read the numbers and run a fair headline test',
goals:['work out click-through, open, conversion and drop-off rates','plan a fair test of two headlines','tell a real winner from a lucky one'],
sources:[
'Google Ads Help, <a href="https://support.google.com/google-ads/answer/2615875?hl=en">Clickthrough rate (CTR): definition</a>.',
'Google Ads Help, <a href="https://support.google.com/google-ads/answer/2684489?hl=en">Conversion rate: definition</a>.',
'Apple, <a href="https://www.apple.com/legal/privacy/data/en/mail-privacy-protection/">Mail Privacy Protection and privacy</a>.',
'Tim Neusesser, Nielsen Norman Group, 2024, <a href="https://www.nngroup.com/articles/ab-testing/">A/B testing 101</a>.',
'Ron Kohavi, Randal M. Henne and Dan Sommerfield, Microsoft, 2007, <a href="https://cdn.elezea.com/pdf/GuideControlledExperiments.pdf">Practical guide to controlled experiments on the web</a>.'],
steps:[
{id:'report',tab:'Report',intro:"<p>It's Monday. Your Goa ad and email ran last week, and the report has landed in your inbox. Your manager wants to know how they did.</p><p><strong>Tap each dashed line</strong> to turn a pile of numbers into something you can use.</p>",
 blocks:[
 {type:'screen',kind:'app',scene:'beach',title:'Goa beach hotels',sub:'Report, Mon 1 Feb',foot:['60 bookings','Share'],lines:[
  ['Ad shown 50,000 times. Clicks: 1,500.','For every 100 times the ad was shown, 3 clicks.'],
  ['Email delivered: 8,000. Opens counted: 2,400.','30 in every 100 emails were counted as opened.'],
  ['Ad clicks: 1,500. Bookings: 60.','For every 100 ad clicks, 4 bookings.'],
  ['Reached the payment page: 240. Paid: 60.','Of every 4 people at the payment page, 3 left without paying.']]},
 {type:'pick',q:'What did each tap do to the numbers?',opts:[
  {t:'It picked out the good news',why:'Look at the last line. Three in four people leaving is not good news.'},
  {t:'It proved that the words worked',why:"The report only counts what people did. It can't say the words were the reason. That needs a test."},
  {t:'It turned a count into a share of a group',ok:1,why:'"60 bookings" means little alone. "4 for every 100 clicks" can be compared with last week or with another ad.'}]}]},
{id:'rates',tab:'Rates',title:'Four rates, one sum',intro:'<p>A <strong>metric</strong> is something you measure. Most of the ones you will meet are rates: divide a part by the whole it came from. Tap all four. The numbers come from the Goa report.</p>',
 blocks:[
 {type:'explore',q:'What does each rate tell you?',options:[
  {name:'Click-through',rows:[['It asks','How often did people who were shown it click?'],['The sum','Clicks ÷ times shown'],['Goa ad','1,500 ÷ 50,000 = 3%',1]],note:'Also written CTR. Each showing is called an impression. [[1]]'},
  {name:'Open',rows:[['It asks','How many delivered emails were counted as opened?'],['The sum','Opens counted ÷ emails delivered'],['Goa email','2,400 ÷ 8,000 = 30%',1]],note:'Treat this one with care. The reason is just below.'},
  {name:'Conversion',rows:[['It asks','How many went on to do the thing you wanted?'],['The sum','Bookings ÷ ad clicks'],['Goa ad','60 ÷ 1,500 = 4%',1]],note:'Google Ads divides conversions by interactions with the ad, such as clicks. [[2]] In this lesson the conversion is a booking. Another team may count sign-ups, so ask what theirs means.'},
  {name:'Drop-off',rows:[['It asks','How many reached a step and went no further?'],['The sum','People who left ÷ people who reached the step'],['Payment page','180 ÷ 240 = 75%',1]],note:'240 people reached payment and 60 paid, so 180 left.'}]},
 {type:'text',html:'<h3>Why an open may not be an open</h3><p style="margin-top:8px">Some emails carry content that loads from the internet when you open them, and that can tell the sender you did. If someone turns on Mail Privacy Protection in Apple\'s Mail app, it loads that content in the background, whether or not they engage with the email. [[3]] So some "opens" may have had no reader. Use clicks or bookings to judge an email, and treat its open rate as a rough hint.</p>'},
 {type:'funnel',title:'From ad click to booking',stages:[
  {name:'Clicked the ad',value:1500},{name:'Chose a room',value:600,rate:'Went on to choose a room'},{name:'Reached payment',value:240,rate:'Went on to payment'},{name:'Paid',value:60,rate:'Went on to pay'}],
  note:'This picture is called a funnel, because each stage is smaller than the last. Slide "Paid" up to 120. Now 50% pay, and the conversion rate for the whole path doubles from 4% to 8% (120 ÷ 1,500).'},
 {type:'pick',q:'In the original report, which step lost the biggest share of the people who reached it?',opts:[
  {t:'Payment, where 60 of 240 paid',ok:1,why:'It lost 75%. The other two steps lost 60% each. Start by asking what puts people off on that page.'},
  {t:'The hotel list, where 600 of 1,500 chose a room',why:'It lost the most people, 900, but that is 60% of those who arrived. Compare shares, not counts.'},
  {t:'The room page, where 240 of 600 went to payment',why:'It lost 360 of 600, which is 60%. One step did worse.'}]}]},
{id:'test',tab:'Test',title:'Make it a fair race',intro:'<p>You have two headlines and an opinion. An <strong>A/B test</strong> shows version A to some visitors and version B to others, chosen at random over the same days. Then you compare what they did.</p>',
 blocks:[
 {type:'text',html:'<h3>Change one thing</h3><p style="margin-top:8px">If B has a new headline and a new photo, you won\'t know which one made the difference. Ideally the two versions differ in one element only. [[4]]</p><h3>Choose the main measure first</h3><p style="margin-top:8px">Agree how you will judge the test before it runs. [[5]] If you choose afterwards, you can always find some number that likes your favourite.</p><h3>Leave room for chance</h3><p style="margin-top:8px">Toss a fair coin 10 times and you will get 7 or more heads about one time in six. The coin isn\'t special. You just haven\'t tossed it enough. Headlines are the same: with few visitors, one can lead by luck. More visitors make a lucky lead less likely to fool you.</p><p>So ask an analyst, or a sample-size calculator, how many visitors you need. Wait until you reach that number, and run for at least one to two weeks, to allow for ups and downs in how people behave. [[4]]</p>'},
 {type:'big',html:'One change. One main measure. Enough visitors. <u>Then</u> look for a winner.'},
 {type:'explore',q:'An invented test, planned for 14 days. Bookings are the main measure. Would you stop on day 2?',options:[
  {name:'Day 2',rows:[['Headline A','1,000 visitors, 36 bookings: 3.6%'],['Headline B','1,000 visitors, 50 bookings: 5.0%',1]],note:'B looks far ahead, but only 14 bookings separate them. That is still well within reach of luck.'},
  {name:'Day 7',rows:[['Headline A','3,500 visitors, 133 bookings: 3.8%'],['Headline B','3,500 visitors, 154 bookings: 4.4%',1]],note:'The gap is shrinking. Keep going.'},
  {name:'Day 14',rows:[['Headline A','7,000 visitors, 280 bookings: 4.0%'],['Headline B','7,000 visitors, 287 bookings: 4.1%',1]],note:'The planned number is reached and the two are almost level. On day 2 you would have announced a win that was not there.'}]},
 {type:'build',context:'Nimbu Trips wants to know if a new headline on a Goa hotel page brings more bookings. The analyst says each version needs <strong>7,000 visitors</strong>, which takes <strong>14 days</strong>. Build the plan.',join:' ',end:'That is a fair test. Send it to your analyst before anything goes live, so nobody can move the goalposts later.',parts:[
  {label:'Choose what changes',opts:[
   {t:'Version B has a new headline and a new photo.',why:'If B wins, was it the words or the picture? You need to be able to tell.'},
   {t:'Version B has a new headline and nothing else.',ok:1,why:'Good choice. Any real difference can now be put down to the headline.'},
   {t:'Version B is a new page, written from scratch.',why:'You might learn which page wins, but nothing about the headline.'}]},
  {label:'Choose the main measure',opts:[
   {t:'We will judge it on bookings per visitor.',ok:1,why:'Good choice. It is one number, picked early, and it is what the team wants more of.'},
   {t:'We will judge it on whichever number moves most.',why:'With enough numbers to look at, one is likely to move by luck. Choose before you start.'},
   {t:'We will judge it on how long people stay.',why:'People may stay longer because they are confused. The question was about bookings.'}]},
  {label:'Choose when to stop',opts:[
   {t:'We stop as soon as B is ahead.',why:'Think back to day 2 of the invented test. An early lead can melt.'},
   {t:'We stop after the first weekend.',why:"A weekend may not look like the rest of the week, and you won't have 7,000 visitors each."},
   {t:'We stop at 7,000 visitors each, after 14 days.',ok:1,why:'Good choice. The finish line was set by the plan, not by the score.'}]}]}]},
{id:'verdict',tab:'Verdict',title:'Would you sign it off?',intro:'<p>First, a trap. These two ad headlines led to the same page, where the cheapest room was ₹4,200 a night. Each was shown 20,000 times. The numbers are invented.</p>',
 blocks:[
 {type:'compare',a:{label:'Headline A',html:'"Goa beach hotels from ₹4,200 a night"<br><br>Clicks: 600 (3%)<br>Bookings: 60<br>10% of clicks booked'},b:{label:'Headline B',html:'"Goa beach hotels at throwaway prices"<br><br>Clicks: 1,000 (5%)<br>Bookings: 30<br>3% of clicks booked'},win:'a',note:'B won the click and lost the booking. A likely reason is that its promise did not match the page. The Microsoft authors warn against judging tests on short-term measures such as clicks. [[5]] Clicks still help you see what happened, but let bookings decide.'},
 {type:'text',html:'<p>When a test ends, an analyst or a testing tool checks how easily chance could explain the gap. If chance is an unlikely reason, the result is called <strong>statistically significant</strong>. It is not proof. At the usual 95% setting, about 5 in 100 tests of two identical versions would still show a "difference". [[5]]</p><p>Now read each set of notes and judge the conclusion.</p>'},
 {type:'judge',factLabel:'Test notes',yes:'Sound',no:'Not sound',end:'Before you sign off a result, check four things: what changed, what was measured, whether the plan was finished, and whether chance could explain the gap.',cards:[
  {fact:'Only the headline differs. Main measure: bookings. Plan: 7,000 visitors each. So far: 1,500 each, and B is ahead.',line:'B is winning, so switch everyone to B today.',ok:0,why:'The test has seen about a fifth of the visitors it needs. Wait for 7,000 each, then decide.'},
  {fact:'Only the headline differs. Main measure: bookings. All 7,000 visitors each reached. A: 320 bookings. B: 392. The analyst says chance is an unlikely reason for the gap.',line:'B brought more bookings in this test. Use B.',ok:1,why:'One change, one measure, a finished plan and a gap that chance rarely explains. "In this test" keeps the claim honest.'},
  {fact:'B has a new headline, a new photo and a "Free breakfast" badge. The plan was finished and B won on bookings.',line:'The new headline brought in more bookings.',ok:0,why:'Three things changed. You can say version B won, but not that the headline did it.'},
  {fact:'Two email subject lines. B was counted as opened by 34%, A by 31%. Many readers use Apple\'s Mail app. Clicks were the same.',line:'More people read email B.',ok:0,why:'Apple\'s Mail can load an email that nobody reads, so opens are shaky evidence. The clicks show no difference.'},
  {fact:'Only the headline differs. Main measure: bookings. All 7,000 visitors each reached. A: 280 bookings. B: 287. The analyst says chance could easily explain the gap.',line:'No clear winner. Keep A and try a bolder idea next.',ok:1,why:'A test with no winner still taught you something: this change made no difference you could detect.'}]}]},
{id:'write',tab:'Write',title:'Run your own test on paper',intro:'<p>Write the new headline, then the plan, then the result. All three use the same hotel. Write yours first, then compare.</p>',blocks:[
 {type:'write',limit:60,tasks:[
  {who:'1. The challenger',fact:'Headline A is "Goa hotel near the beach". The hotel is a 300 m walk from the beach. Breakfast for two is included. Rooms are ₹4,200 a night.',ask:'Headline B, with one idea changed',strong:'Goa hotel, 300 m walk from the beach',weak:'Best Goa hotel! Free breakfast, only ₹4,200!',why:'It changes several ideas at once, and "best" has no proof.',checks:['Only one idea is different from headline A','The new part comes from the fact sheet','You could say in a few words what you are testing']},
  {who:'2. The plan',limit:200,rows:5,min:60,fact:'A: "Goa hotel near the beach". B: "Goa hotel, 300 m walk from the beach". Each needs 7,000 visitors, which takes 14 days. The team wants more bookings.',ask:'Your plan, in a message to the team',strong:'We think an exact distance will bring more bookings than "near the beach". Only the headline changes. We will judge bookings per visitor after 14 days, at 7,000 visitors each.',weak:"Let's try the new headline for a few days and see how it does.",why:'It names no measure and no finish line, so anyone can claim any result.',checks:['It says what changes and what you expect','It names one main measure','It says when the test ends']},
  {who:'3. The result',limit:180,rows:4,min:40,fact:'After 14 days, A had 7,000 visitors and 280 bookings (4.0%). B had 7,000 visitors and 287 bookings (4.1%). The analyst says chance could easily explain the gap.',ask:'Your message to your manager',strong:'No clear winner after 14 days. A booked 4.0% of visitors and B booked 4.1%, a gap that could easily be chance. I suggest we keep A and test a bigger change next.',weak:'Great news, B wins with more bookings!',why:'Seven extra bookings in 7,000 visitors could easily be luck, and the message hides that.',checks:['It gives both rates','It says chance could explain the gap','It says what to do next']}]}]},
{id:'recall',tab:'Recall',title:'What stuck?',intro:'<p>Answer without looking back. You may use a calculator, just as you would at work.</p>',blocks:[
 {type:'quiz',end:'Know what each rate divides, plan the test before you start it, and let bookings settle the argument.',homework:'find two headlines for the same kind of trip in any travel app. Write down the one idea that differs and the one measure you would use to judge them. Then retake this quiz tomorrow.',qs:[
  {q:'An ad is shown 40,000 times and gets 1,000 clicks. What is its click-through rate?',opts:['2.5%','4%','40%'],ok:0,why:'1,000 ÷ 40,000 = 2.5%. Clicks go on top, times shown go underneath.'},
  {q:'400 people reach the payment page and 100 pay. What is the drop-off rate there?',opts:['25%','75%','300%'],ok:1,why:'300 of the 400 left, and 300 ÷ 400 = 75%. The 25% is the share who paid.'},
  {q:'Why is an email open rate only a rough hint?',opts:['People open emails on more than one device','Most readers delete emails unopened','Apple\'s Mail can load an email nobody has read'],ok:2,why:'With Mail Privacy Protection on, content loads in the background whether or not the person engages. Clicks and bookings are steadier evidence.'},
  {q:'On day 2 of a 14-day test, headline B is well ahead. What do you do?',opts:['Keep the test running to the end','Switch to B before you lose bookings','Restart it with a stronger headline A'],ok:0,why:'Early leads are often luck. The plan says when to decide, so stick to it.'},
  {q:'B gets more clicks than A but fewer bookings. Bookings were your main measure. Which do you keep?',opts:['B, because more people noticed it','A, because it did better on the main measure','Both, because each won something'],ok:1,why:'You chose bookings before the test. B may be promising something that the page does not deliver.'}]}]}
]});
