COURSE.push({
id:'l19',order:19,n:19,level:3,minutes:18,title:'Briefs, feedback and portfolio',blurb:'Ask first, give reasons, and show your work honestly',
goals:['find what a brief leaves out and ask for it','present a line with a reason and handle unclear feedback','show practice work in a portfolio without misleading anyone'],
sources:[
'Sarah Gibbons, Nielsen Norman Group, 2016, <a href="https://www.nngroup.com/articles/design-critiques/">Design critiques: encourage a positive culture to improve products</a>.',
'Rachel Krause, Nielsen Norman Group, 2021, <a href="https://www.nngroup.com/articles/derailed-design-critiques/">Derailed design critiques: tactics for getting back on track</a>.',
'Rachel Krause, Nielsen Norman Group, 2019, <a href="https://www.nngroup.com/articles/ux-design-portfolios/">5 steps to creating a UX-design portfolio</a>.',
'Booking.com job advert, on the Travel Tech Essentialist job board, <a href="https://jobs.traveltechessentialist.com/companies/booking-com/jobs/35289103-ux-writer-i-car-rental">UX Writer I, Car Rental</a>. No longer open when we checked in December 2026.',
'Booking.com job advert, on Design Project, posted August 2026, <a href="https://designproject.io/jobs/ux-writer-ii-organic-marketing-at-booking-com-bq8pr1">UX Writer II, Organic Marketing</a>. The site says it adds AI-generated insights to the advert.'],
steps:[
{id:'brief',tab:'Brief',intro:"<p>It's Monday 1 February 2027. Harish from marketing has emailed you a brief. A <strong>brief</strong> is the note that tells you what to write and why. This one is mostly gaps.</p><p><strong>Tap each line</strong> to see the question it should make you ask.</p>",
 blocks:[
 {type:'screen',kind:'email',scene:'beach',title:'Kochi offer banner',sub:'Mon 1 Feb, 10:05 am',lines:[
  ['Need a banner for the Kochi hotels offer.','What exactly is the offer, and who can get it?','Harish, marketing'],
  ['It should get people interested.','Interested enough to do what? What happens when they tap?','Harish, marketing'],
  ['Keep it short please.','How many characters fit in the space?','Harish, marketing'],
  ['We need it soon!','By which day and time, and who says yes to it?','Harish, marketing']]},
 {type:'pick',q:'Harish has one minute before his meeting. What do you ask first?',opts:[
  {t:'"Who is this for, and what should they do after reading it?"',ok:1,why:'Everything else hangs on this. Once you know the reader and the action, you can tell which facts belong in the line.'},
  {t:'"How many versions would you like to choose from?"',why:'You could write ten versions for the wrong reader. Ask something that tells you what a good version would do.'},
  {t:'"Do you have an old banner that I could copy the style from?"',why:'Useful later. An old banner shows you a style, but not who this one is for or what it has to achieve.'}]}]},
{id:'ask',tab:'Ask',title:'Six things a brief should tell you',intro:'<p>This list is craft advice from working writers, not a law. Put it in your notes app and run through it before you write a word.</p><p>Tap all six to see what Harish said when you asked.</p>',
 blocks:[
 {type:'explore',options:[
  {name:'Reader',rows:[['You ask','Who will see this?'],['Harish answers','App users who saved a hotel in Kochi',1]],note:'They already want Kochi. You don\'t have to sell them the city.'},
  {name:'Action',rows:[['You ask','What should they do next?'],['Harish answers','Tap to open the list of hotels in the offer',1]],note:'The banner has to earn a tap. The list does the rest.'},
  {name:'Facts',rows:[['You ask','What is the offer, with every condition?'],['Harish answers','10% off stays of three nights or more at five hotels in Kochi. Book by Sun 14 Feb. Stay between 15 Feb and 31 Mar.',1]],note:'"The Kochi hotels offer" turned out to cover five hotels, not all of them.'},
  {name:'Limit',rows:[['You ask','How much space is there?'],['Harish answers','45 characters, one line. The conditions sit at the top of the list, one tap away.',1]]},
  {name:'Deadline',rows:[['You ask','When do you need it?'],['Harish answers','Wed 3 Feb, 12 noon',1]],note:'"Soon" could have meant today or next week.'},
  {name:'Approver',rows:[['You ask','Who gives the final yes?'],['Harish answers','I do. Farida in Legal checks the offer wording first.',1]],note:'One name for the final yes. You will be glad of it when two people disagree.'}]},
 {type:'sort',q:'A new brief: "Write the app banner for free airport pickup at our Kochi hotels. 45 characters, by Thu 4 Feb, 3 pm." Is each point covered, or do you need to ask?',bins:['In the brief','Ask'],items:[
  {t:'Which hotels include the pickup',bin:1,why:'"Our Kochi hotels" could mean all of them or only some. Get the list before you promise a ride.'},
  {t:'How long the line can be',bin:0,why:'It says 45 characters.'},
  {t:'What the reader should do next',bin:1,why:'The brief names the topic, not the action. The tap could open a list, a form or a chat.'},
  {t:'Who gives the final yes',bin:1,why:'No name is given. Without one, everybody who sees the line can reopen it.'},
  {t:'When it is due',bin:0,why:'Thursday 4 February at 3 pm is as clear as it gets.'},
  {t:'Who will see the banner',bin:1,why:'It is in the app, but for whom? People who have booked and people still choosing need different lines.'}],end:'The brief looked complete because it had a number and a deadline. The reader, the action, the exact facts and the approver were all missing.'}]},
{id:'show',tab:'Show',title:'Show your line with a reason',intro:'<p>Wednesday morning. You have written two lines for the Kochi banner:</p><ul><li><strong>Stay 3 nights in Kochi, get 10% off</strong></li><li><strong>10% off 3+ nights at 5 Kochi hotels</strong></li></ul><p>A meeting where people judge work against its goals is called a <strong>critique</strong>. Nielsen Norman Group advises presenters to repeat the goals before anything else. Without agreed goals, it says, feedback is "subjective and baseless". [[1]]</p>',
 blocks:[
 {type:'compare',a:{label:'An opinion',html:'"Here are two lines. I like the second one, it sounds nicer. Thoughts?"'},b:{label:'A reason',html:'"We want people who saved a Kochi hotel to open the list. Line 1 starts with the trip. Line 2 starts with the saving, and says how many hotels are in the offer."'},win:'b',note:'Harish can only agree or disagree with A. He can check B against his own brief.'},
 {type:'build',context:'Now put together what you will say to Harish and Farida.',join:' ',end:'That takes 15 seconds to say. They know the goal, your choice, your reason and what to look for.',parts:[
  {label:'Open with',opts:[
   {t:'I tried eleven versions and these two survived.',why:"That is about your effort. They need to know what the line is for before they can judge it."},
   {t:'Here are both lines, so tell me which one you like.',why:'"Like" asks for taste, and taste is what you will get.'},
   {t:'We want people who saved a Kochi hotel to open the offer list.',ok:1,why:'Good start. Everyone now judges the line by the same goal.'}]},
  {label:'Give your choice and your reason',opts:[
   {t:"I'd go with line 2. It shows the saving, the 3 nights and the 5 hotels before they tap.",ok:1,why:'Each part of the reason points at something in the line, so they can check it.'},
   {t:"I'd go with line 2. It feels fresher and more modern.",why:'"Fresher" for whom? Give a reason that somebody could test or disagree with.'},
   {t:"I'd go with line 2. It's certain to get more taps.",why:"You can't know that until you test it. Say what the line does, not what it will achieve."}]},
  {label:'Ask for feedback',opts:[
   {t:'So, what do you think?',why:'Too open. You could get a view on the colour, the font or the weather in Kochi.'},
   {t:'Is anything in it unclear or untrue for that reader?',ok:1,why:'You have told them exactly what kind of feedback helps you.'},
   {t:'Are you both happy if I send it?',why:'This invites a quick yes. A wrong fact is much cheaper to find now than after launch.'}]}]}]},
{id:'reply',tab:'Reply',title:'When the feedback is "make it pop"',intro:'<p>Vague feedback usually has a real worry behind it. Your job is to find it. Don\'t guess, and don\'t defend the line yet. Ask a question that points at the line or the reader.</p>',
 blocks:[
 {type:'explore',q:'Tap each comment to see what you could ask',options:[
  {name:'"Make it pop"',rows:[['You could ask','Which part should people notice first?'],['It may turn out to mean','The 10% is buried in the middle.',1]],note:'Now you have something to fix: move the number to the front.'},
  {name:'"Too plain"',rows:[['You could ask','What would this reader want to know that is missing?'],['It may turn out to mean','It could be any city. Say Kochi.',1]],note:'They wanted a detail, and "plain" was the only word they had for it.'},
  {name:'"Not us"',rows:[['You could ask','Which word sounds wrong, and where have we got it right?'],['It may turn out to mean','We never say "avail".',1]],note:'An example from your own app is better than a page of adjectives.'}]},
 {type:'text',html:'<h3>Make three lists</h3><p style="margin-top:8px">Nielsen Norman Group suggests sorting comments into three lists. <strong>To do</strong>: you agree and can act now. <strong>To persuade</strong>: you disagree, or it works against the goal, so you make your case and keep talking until you reach a compromise. <strong>To clarify</strong>: you need to know more. [[2]]</p>'},
 {type:'sort',q:'Where does this comment on your Kochi banner go?',bins:['To do','To persuade','To clarify'],items:[
  {t:'"One hotel has dropped out. It is four hotels now."',bin:0,why:'A confirmed fact has changed. Fix the number everywhere it appears.'},
  {t:'"Something feels off, but I can\'t say what."',bin:2,why:"You can't act on this yet. Ask which word made them stop."},
  {t:'"Take out the 3 nights. It spoils the line."',bin:1,why:'Without it, someone planning one night would think they get 10% off. Explain that, and offer a smoother way to say it.'},
  {t:'"The rest of the app says \'stay\', so please don\'t use \'accommodation\'."',bin:0,why:'It is clear, it gives a reason, and it keeps the app consistent.'},
  {t:'"Add \'Last few rooms!\'" Nobody has checked how many are left.',bin:1,why:"It might be false, and a false hurry costs trust. Offer the real deadline instead: book by 14 Feb."}],end:'Send the lists round after the meeting. People can see that you heard them, including where you disagree.'},
 {type:'pick',q:'Harish wants only "10% off Kochi hotels" on the banner. Farida wants every condition on it. Both have written to you separately. What do you do?',opts:[
  {t:"Follow Farida, because Legal's comments always win",why:'She is right that the conditions matter, but four of them won\'t fit in 45 characters. If you choose in silence, Harish finds out at launch.'},
  {t:'Send each of them a version that they will like',why:'Now there are two banners and still one space. The disagreement is bigger than before.'},
  {t:'Reply to both together with the goal, one line and where each condition goes',ok:1,why:'They are solving different problems. Put "3+ nights" and "5 hotels" in the line and the dates at the top of the list. Farida checks it, then Harish gives the final yes.'}]}]},
{id:'folio',tab:'Folio',title:'Turn work into a portfolio',intro:"<p>A <strong>portfolio</strong> is a small set of your work, with the thinking behind it. In a survey of 204 people who hire for UX (user experience) jobs, Nielsen Norman Group reports that they want to understand how you work, beyond the finished product. Its advice is three to five detailed pieces. [[3]]</p><p>Travel companies ask for one too. A Booking.com advert for a UX writer, now closed, asked for a portfolio showing \"your writing and creative problem solving skills\". [[4]] A second Booking.com advert, posted in August 2026, asked for a portfolio or writing samples. The job site's version of it also suggests three to five projects, but that site adds its own AI-generated advice. [[5]]</p>",
 blocks:[
 {type:'text',html:'<h3>Five parts for each piece</h3><ul><li><strong>Brief:</strong> the reader, the action and the goal.</li><li><strong>Constraint:</strong> what made it hard, such as 45 characters.</li><li><strong>Options:</strong> two or three lines you tried, and why you dropped them.</li><li><strong>Final line:</strong> shown where it would appear.</li><li><strong>Result:</strong> what happened. If it was practice, say so and say what you would measure.</li></ul><p>Practice work is fine to show. Nielsen Norman Group warns that student projects with made-up constraints can be unconvincing, and suggests saying which parts are unrealistic. [[3]]</p>'},
 {type:'judge',yes:'Honest',no:'Misleading',factLabel:'What really happened',end:'The misleading ones left out one thing each: that the work was practice, that nobody hired you, or that something else changed too.',cards:[
  {fact:'A course exercise for Nimbu Trips, an invented brand. It was never published.',line:'"Banner for Nimbu Trips, seen by app users in February 2027."',ok:0,why:'Nobody saw it, and the brand does not exist. Say "practice project for an invented brand".'},
  {fact:"You rewrote a real airline's booking page for practice. The airline didn't ask you to.",line:'"My copy work for a leading Indian airline."',ok:0,why:'It sounds like a paid job. Try: "Unrequested practice rewrite. I have no connection with the airline."'},
  {fact:'A course exercise for an invented brand. It was never tested.',line:'"Practice piece, invented brand. Not tested. I would measure how many people tap the banner."',ok:1,why:'It is clear about what it is, and it shows that you know how the work would be judged.'},
  {fact:'You wrote a new sale email. Bookings rose 8% that month. Prices were cut in the same month.',line:'"My email raised bookings by 8%."',ok:0,why:"The price cut may have done some or all of that. Mention both, or leave the number out."},
  {fact:'You wrote a subject line. In an A/B test, 24% opened it and 20% opened the old one. A colleague designed the email.',line:'"I wrote the subject line. 24% opened it, against 20% for the old one in an A/B test. A colleague designed the email."',ok:1,why:'It gives your part, the comparison and the credit.'}]},
 {type:'text',html:'<h3>Now write three</h3><p style="margin-top:8px">The first two go back to your Kochi banner. The third is a label for your portfolio.</p>'},
 {type:'write',limit:170,tasks:[
  {who:'Answer "make it pop"',ask:'Your reply',rows:3,label:'The situation',fact:'Harish says: "Can you make it pop?" The line is "10% off 3+ nights at 5 Kochi hotels". The reader has saved a hotel in Kochi.',strong:'Happy to. What should someone who saved a Kochi hotel notice first: the 10% off, the 3 nights or the 5 hotels?',weak:'Sure, I will make it more exciting!',why:'You have agreed to something that neither of you has defined.',checks:['It asks one question he can answer quickly','It points to the reader or to a part of the line',"It doesn't defend the line or say sorry for it"]},
  {who:'Give a reason for your choice',ask:'Your reason',rows:3,label:'The situation',fact:'You chose "10% off 3+ nights at 5 Kochi hotels". The offer needs three nights and covers five hotels. The banner should bring people to the list.',strong:'It leads with the saving. It also says 3 nights and 5 hotels, so someone planning one night knows before they tap.',weak:'It is short, punchy and catchy.',why:'Those words would fit any line. None of them mentions the reader.',checks:['It points to words that are in the line','It says what they do for the reader',"It doesn't predict a result you can't know"]},
  {who:'Label it for your portfolio',ask:'Your label',rows:3,label:'The situation',fact:'You wrote the Kochi banner in this course. Nimbu Trips and the offer are invented. It was never published.',strong:'Practice project. Nimbu Trips and the offer are invented, and nothing was published. In a real test I would count taps on the banner.',weak:'Campaign for Nimbu Trips, a leading travel brand.',why:'An employer could look it up and find nothing. Then they would doubt your other pieces too.',checks:['It says the work is practice','It says the brand or the offer is invented','It claims no result']}]}]},
{id:'recall',tab:'Recall',title:'What stuck?',intro:'<p>Answer without looking back. If one catches you out, reopen that step.</p>',blocks:[
 {type:'quiz',end:'Ask before you write, give a reason with every line, and say plainly what was practice.',homework:'take one line you wrote in an earlier lesson and note its brief, constraint, options, final line and result. That is the first draft of a portfolio piece.',qs:[
  {q:'"Banner for the Goa sale: 20% off all Goa hotels, 45 characters, by Friday noon. Priya approves." What is missing?',opts:['The facts and the limit','The deadline and the approver','The reader and the action'],ok:2,why:'You know what, how long, when and who signs off. You still don\'t know who will read it or what they should do.'},
  {q:'How should you start when you present your copy?',opts:['Repeat the goal of the work','Explain how you wrote it','Ask which line people prefer'],ok:0,why:'With the goal in front of them, people can judge the line by what it has to do.'},
  {q:'A comment would make your line untrue. Which list does it go on?',opts:['To do, because they asked for it','To persuade, so you make your case','To clarify, so you wait for more'],ok:1,why:'You understand the comment and you disagree. Say why, and offer a true line that solves the same worry.'},
  {q:'Your manager says, "Can it feel more premium?" What is the most useful reply?',opts:['"I will add the word luxury."','"It already fits our style guide."','"Which word feels wrong for this reader?"'],ok:2,why:'It turns a mood into something you can fix. The other two either guess or close the conversation.'},
  {q:'A practice piece has no results. What goes under "Result"?',opts:["That it wasn't published, and what you would measure",'A sensible estimate, based on similar campaigns','Nothing, and you explain if somebody asks'],ok:0,why:'An estimate can be mistaken for a real number, and a gap looks like something hidden.'}]}]}
]});
