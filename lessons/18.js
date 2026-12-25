COURSE.push({
id:'l18',order:18,n:18,level:3,minutes:17,title:'Working with designers in Figma',blurb:'Write copy that survives a real layout',
goals:['read a layout the way a designer does','test a line with the longest realistic text','hand over options and every state in one clear comment'],
sources:[
'Figma Help Center, <a href="https://help.figma.com/hc/en-us/articles/360039956434-Getting-Started-with-Text">Getting started with text</a>.',
'Figma Help Center, <a href="https://help.figma.com/hc/en-us/articles/360040451373-Guide-to-auto-layout">Guide to auto layout</a>.',
'Figma Help Center, <a href="https://help.figma.com/hc/en-us/articles/360041068574">Add comments to files</a>.',
'W3C Internationalization, <a href="https://www.w3.org/International/articles/article-text-size/index.en">Text size in translation</a>.',
'Apple, App Store Connect Help, <a href="https://developer.apple.com/help/app-store-connect/manage-app-accessibility/larger-text-evaluation-criteria">Larger Text evaluation criteria</a>.',
'Figma Help Center, <a href="https://help.figma.com/hc/en-us/articles/360041539473-Frames-in-Figma-Design">Frames in Figma Design</a> and <a href="https://help.figma.com/hc/en-us/articles/360038662654-Guide-to-components-in-Figma">Guide to components in Figma</a>.',
'World Wide Web Consortium (W3C), 2026, <a href="https://www.w3.org/TR/2026/DNOTE-taml-lreq-20260315/">Tamil script resources</a>. It is written for developers.'],
steps:[
{id:'spot',tab:'Spot',intro:"<p>A designer, Kabir, shares a new hotel card and asks you to \"drop the words in\". It looks tidy because the words aren't real yet. You try these instead: the longest hotel name on your list, a real five-night total, and the message for dates with no rooms.</p><p><strong>Tap each dashed line</strong> to swap in real copy.</p>",
 blocks:[
 {type:'screen',kind:'app',scene:'hills',title:'Hotel card, draft 2',sub:'Shared by Kabir for review',foot:['Mussoorie','Draft'],lines:[
  ['Lorem ipsum','The Old Deodar Guest House and Garden Cottages','Hotel name'],
  ['₹999','₹1,24,999 for 5 nights','Price'],
  ['Button','See rooms','Button'],
  ['Nothing designed yet','No rooms on these dates. Try other dates.','When the hotel is full']]},
 {type:'pick',q:'What did the real words show Kabir?',opts:[
  {t:'Where the design has to stretch, and a screen it was missing',ok:1,why:'The name needs more room, the price is longer, and nobody had planned for a full hotel. It is cheaper to find that now than after it is built.'},
  {t:'That the copy should have been written after the design',why:'The gaps appeared because the words came late. What would have happened if they had come later still?'},
  {t:'That the hotel should shorten its name',why:"You can't rename a hotel to suit a card. What else on the screen could change?"}]}]},
{id:'layout',tab:'Layout',title:'Where your words live',intro:"<p>Figma is an app that design teams use to draw screens together. You can do this whole lesson on your phone without it. What you need is the vocabulary, so you can talk to designers and know what will happen to your line.</p><p>Open all five words.</p>",
 blocks:[
 {type:'explore',q:'Five words designers use',options:[
  {name:'Frame',rows:[['What it is','A container that holds part of a design, often a whole phone screen'],['Why you care','It shows how much space there is, and what sits around your line',1]],note:'Read the whole frame before you edit one line. The heading above may already say it. [[6]]'},
  {name:'Text layer',rows:[['What it is','A box of text made with the text tool'],['Why you care','Some boxes widen as you type. Others stay a fixed size',1]],note:'With "auto width" the box grows wider as you add text. With "fixed size" the text wraps on to a new line, and the box itself stays the size it was drawn. [[1]] [[2]]'},
  {name:'Auto layout',rows:[['What it is','A frame that arranges its contents by rules for direction, spacing and padding'],['Why you care','A button can grow or shrink as you edit its label',1]],note:"Fixed-size text layers inside it still won't grow to fit your words, so ask which kind you have. [[2]]"},
  {name:'Component',rows:[['What it is','A reusable piece, such as a button or a hotel card'],['Why you care','The same slot will hold many different texts',1]],note:'Write for the piece, not for one screen. Ask where else it appears. [[6]]'},
  {name:'Comment',rows:[['What it is','A note pinned to a spot or an area of the design'],['Why you care','Your question sits beside the words it is about',1]],note:'You can type @ and a name to bring in the right person. [[3]]'}]},
 {type:'compare',a:{label:'Fixed box',html:'<div style="border:1px solid;padding:6px 8px;width:120px;height:46px;overflow:hidden;line-height:1.35">The Old Deodar Guest House and Garden Cottages</div><br>The end of the name is lost.'},b:{label:'Box that grows',html:'<div style="border:1px solid;padding:6px 8px;width:120px;line-height:1.35">The Old Deodar Guest House and Garden Cottages</div><br>The name wraps and stays whole.'},win:'b',note:'Same words, same width. When a line doesn\'t fit, ask whether the box can change before you cut a fact.'},
 {type:'big',html:'Ask <u>how much it can hold</u>, and <u>what happens when it is full</u>.'}]},
{id:'stretch',tab:'Stretch',title:'Try the longest real text',intro:'<p>"Lorem ipsum" is dummy text that fills a space. It never has a long name, a high price or a translation. Give the design the <strong>longest realistic text</strong>: the worst case that could really happen. Open all four.</p>',
 blocks:[
 {type:'explore',q:'Four ways a line gets longer',options:[
  {name:'Names',rows:[['Looks fine','Hotel Tara'],['Try this','The Old Deodar Guest House and Garden Cottages',1]],note:'Ask for the longest name in the real hotel list. Don\'t guess.'},
  {name:'Prices',rows:[['Looks fine','₹999'],['Try this','₹1,24,999',1]],note:'Four characters become nine. Add "for 5 nights" and there are 22.'},
  {name:'Languages',rows:[['Looks fine','Sold out'],['Hindi','सभी कमरे बुक हो चुके हैं',1],['Tamil','அனைத்து அறைகளும் நிரம்பிவிட்டன',1]],note:'Text usually grows when it is translated from English, and short lines grow most. W3C shows IBM figures, averaged for European languages, where English text of up to 10 characters becomes two to three times as long. Devanagari, the script used for Hindi, often needs more height too. [[4]]'},
  {name:'Big text',rows:[['Looks fine','Your own phone at its normal text size'],['Try this','The same screen at 200%',1]],note:"Some people set larger text on their phone so they can read it. To claim Larger Text support, Apple asks that text can grow to at least 200%, or to the system's largest size. It says to let text wrap on to more lines rather than cut it until it is unclear. [[5]]"}]},
 {type:'text',html:"<h3>A character count is a first check</h3><p style=\"margin-top:8px\">Letters have different widths: \"W\" takes more room than \"i\". In Tamil, a vowel sign is stored as a character of its own, so a count can be higher than the letters you see. [[7]] So count first, then see the line in the layout. Ask a fluent speaker to approve any translation. Don't squeeze it to match the English.</p><p>Now check five lines. Each card gives the space a line has to fit, then the line.</p>"},
 {type:'judge',yes:'Ready',no:'Needs work',factLabel:'The slot',end:'Check three things: does it fit, does the important part survive, and does it still work in the hardest case?',cards:[
  {fact:'A one-line button. It holds 18 characters. The app is in English and Hindi, and the Hindi has been checked in the layout.',line:'See rooms',ok:1,why:'It is 9 characters, it says what happens, and someone has already checked the translation.'},
  {fact:'A hotel name in a fixed box that holds 24 characters. Anything longer is cut off.',line:'The Old Deodar Guest House, Mussoorie',ok:0,why:'It is 37 characters, so the town disappears and so does part of the name. Ask Kabir if the name can wrap on to two lines.'},
  {fact:'A one-line notice that holds 40 characters. The end is cut off if it runs over.',line:'Your booking at this hotel is confirmed only after you pay ₹2,000',ok:0,why:'It is 65 characters, and the cut leaves "Your booking at this hotel is confirmed". That is a false promise. Try: "Pay ₹2,000 to confirm your booking."'},
  {fact:'A price label that holds 12 characters. The highest price in the hotel list is ₹1,24,999.',line:'₹4,200',ok:0,why:'This price fits, but you have tested an easy one. ₹1,24,999 has 9 characters, so it should fit too. Put that one in the design and look.'},
  {fact:'A notice in a box that grows. It has been tested at 200% text size, and all of it can be read.',line:'Cancel free until Wed 3 Mar, 2 pm.',ok:1,why:'The box grows, someone has tested the hard case, and the deadline stays in view.'}]}]},
{id:'states',tab:'States',title:'One screen, four situations',intro:'<p>A <strong>state</strong> is what a screen shows in one situation. Designers often begin with the version where everything works. Travellers also meet the others, and each one needs words.</p>',
 blocks:[
 {type:'sort',q:'Saved hotels screen: which state is this line for?',bins:['Empty','Loading','Error','Success'],items:[
  {t:"We couldn't load your saved hotels. Check your connection and try again.",bin:2,why:'Something went wrong, and the line gives a way to fix it.'},
  {t:'No saved hotels yet. Tap the heart on any hotel to keep it here.',bin:0,why:'Nothing has failed. The person has simply not saved anything, so the line shows how to begin.'},
  {t:'Saved. Find it any time in Saved hotels.',bin:3,why:'The action worked, and the line says where to find the result.'},
  {t:'Getting your saved hotels...',bin:1,why:'The app is still working. The line says what the person is waiting for.'}],end:'Empty and error are easy to confuse. "No saved hotels" would alarm someone whose list has only failed to load.'},
 {type:'build',context:'The hotel name on Kabir\'s card is cut off after 24 characters. Write a comment to pin beside it. The facts: <strong>the longest name in the list has 46 characters, and the card must also show the town and the price.</strong>',join:' ',end:'Kabir can see the problem, the reason and two ways out, and he still makes the design decision.',parts:[
  {label:'Say what you found',opts:[
   {t:"This card doesn't work for our content.",why:'Which part, and with which content? He would have to come and ask you.'},
   {t:'The name is cut at 24 characters. Our longest has 46.',ok:1,why:'Good choice. It names the spot and gives a number he can design for.'},
   {t:'Please make the name box a bit bigger.',why:'It jumps to one solution without the problem. How much is "a bit"?'}]},
  {label:'Say why it matters',opts:[
   {t:'The brand team will be unhappy.',why:'Perhaps, but how does it affect the person choosing a hotel?'},
   {t:'It looks unprofessional on small phones.',why:'That is a matter of taste, and it is about us. What can the guest no longer do?'},
   {t:"Guests can't tell which hotel it is.",ok:1,why:'Good choice. It gives a reason both of you care about.'}]},
  {label:'Offer a way forward',opts:[
   {t:'Could it wrap on to two lines, or could the town move below?',ok:1,why:'Good choice. There are two options, nothing is lost, and he may think of a third.'},
   {t:'I will shorten all the hotel names.',why:'Those names belong to the hotels. A guest needs the same name on the card, the map and the signboard.'},
   {t:'Let me know what you think.',why:'It is polite, but it leaves him to do all the work. Bring at least one idea.'}]}]}]},
{id:'write',tab:'Write',title:'Hand it over',intro:'<p>Now write what you would send Kabir. Watch the limits. They are the space in his design.</p>',
 blocks:[
 {type:'write',limit:60,tasks:[
  {who:'Two options for one button',fact:'The button opens the list of rooms. It does not book anything. It holds 18 characters.',ask:'Option A and option B',limit:50,strong:'A: See rooms. B: Choose your room.',weak:'A: Book now! B: Continue',why:'Tapping doesn\'t book anything, and "Continue" doesn\'t say what comes next.',checks:['Each option is 18 characters or fewer','Both say what opens, and neither says "book"','One is clearly shorter, in case the space shrinks or the text is translated']},
  {who:'The empty state',fact:'Screen: My trips. The person has no bookings yet. A "Search hotels" button sits below. Trips appear here after booking.',ask:'Your message above the button',limit:80,strong:'No trips yet. Once you book, your trip will show up here.',weak:'Oops! No data found.',why:'Nothing has gone wrong, and "data" is a word for the team, not the traveller.',checks:["It doesn't sound like an error",'It says what will appear here, or how to begin',"It doesn't repeat the button below"]},
  {who:'A comment for Kabir',label:'What you know',fact:'The screen for "payment not confirmed" is missing. The bank can take up to 10 minutes to reply. Guests may pay twice if they see nothing. You have the words ready.',ask:'Your comment',limit:260,rows:5,min:40,strong:"@Kabir, we don't have a screen for when the bank hasn't replied yet. It can take up to 10 minutes, and guests may pay twice if they see nothing. Could we add one? My line: \"We're waiting for your bank. Please don't pay again yet.\"",weak:'@Kabir, some states are missing. Please check.',why:'He can\'t tell which state, why it matters or what it should say.',checks:['It names the missing state','It says what could go wrong for the guest','It includes the words, or offers them']}]}]},
{id:'recall',tab:'Recall',title:'What stuck?',intro:'<p>Answer without looking back. If one catches you out, reopen that step.</p>',blocks:[
 {type:'quiz',end:'Use real words early, try the hardest case, cover every state, and bring options.',homework:'turn your phone\'s text size up to its largest setting and open a travel app. Find one line that is cut off or hard to follow, take a screenshot, and write the comment you would leave for its designer. Then set your text size back.',qs:[
  {q:'Why put real copy in an early design?',opts:['It makes the file look finished','It means the words can never change','It shows what must fit while changes are still easy'],ok:2,why:'Dummy text hides long names, long prices and missing messages.'},
  {q:'Which price best tests a price label?',opts:['The highest one in the real list','The average one','A round one, such as ₹1,000'],ok:0,why:'If the longest realistic price fits, the shorter ones should too.'},
  {q:'A designer says the button uses auto layout. What might happen when you edit the label?',opts:['The text shrinks to fit','The button grows or shrinks with the label','The extra words are deleted'],ok:1,why:'Auto layout can adjust to its contents. A box with a fixed size will not, so ask which one it is.'},
  {q:'The Hindi line is much longer than the English one. What do you do first?',opts:['Use smaller text for Hindi','Cut the Hindi until the lengths match','Show the designer, and ask if the space can grow'],ok:2,why:'Small or clipped text makes it harder for Hindi readers. Change the space before you lose meaning.'},
  {q:'A list of trips fails to load. Which line is right?',opts:['"No trips yet. Search hotels"','"We couldn\'t load your trips. Try again."','"Your trips are saved."'],ok:1,why:'The first is an empty state and would worry someone who has booked. The third states something the screen hasn\'t shown.'}]}]}
]});
