/* All exercise content. Every person, town, company and address here is invented. */
window.EXERCISES = {
  'osint-or-not': {
    type: 'sort', title: 'OSINT or not?', intro: 'Decide whether each action counts as open-source research.',
    choices: ['OSINT', 'Not OSINT'],
    items: [
      { q: 'Reading a company’s yearly report on its own website.', a: 0, hint: 'Did the company mean the public to read it?', why: 'It was published for anyone to read. That is a classic open source.' },
      { q: 'Guessing the password of someone’s email account to read a message.', a: 1, hint: 'Is there a lock on this information?', why: 'Getting past a login without permission is breaking in, and it is a crime in many countries.' },
      { q: 'Comparing a news photo with satellite images to see where it was taken.', a: 0, hint: 'Can anyone look at both of these?', why: 'Both sources are open. Comparing them is what turns information into a finding.' },
      { q: 'Pretending to be a bank worker on the phone so that someone tells you their details.', a: 1, hint: 'Is the information being given freely and honestly?', why: 'Tricking people into giving information is called social engineering. It is not open-source research.' },
      { q: 'Looking up a charity in the official public register.', a: 0, hint: 'What is a public register for?', why: 'Public registers exist so that people can check things like this.' }
    ]
  },
  'go-or-stop': {
    type: 'sort', title: 'Go ahead, or stop?', intro: 'Something can be possible and still be wrong. What would you do?',
    choices: ['Go ahead', 'Stop'],
    items: [
      { q: 'You check whether a viral flood photo really shows your town before you share it.', a: 0, hint: 'Who is harmed, and who is helped?', why: 'You are testing a public claim. Nobody’s private life is touched.' },
      { q: 'A friend asks you to find out where their ex-partner lives now. “I just want to talk.”', a: 1, hint: 'Does the person being searched for want to be found?', why: 'Never. This can put someone in real danger, however kind the reason sounds. Say no.' },
      { q: 'You find an open folder online with scans of customers’ identity cards.', a: 1, hint: 'Being open by mistake is not the same as being public.', why: 'Do not download, copy or share it. Tell the organisation or your country’s data protection authority.' },
      { q: 'You look up who runs an online shop before you spend money there.', a: 0, hint: 'Is the subject a business or a private person?', why: 'Checking a business that wants your money is sensible and fair.' },
      { q: 'You found a stranger’s name behind a rude comment and want to post it so that others can “deal with them”.', a: 1, hint: 'What will other people do with that name?', why: 'That is doxxing. It invites harassment, and you may have the wrong person. Report the comment to the platform.' }
    ]
  },
  'safe-setup': {
    type: 'sort', title: 'Safe habit or risky habit?', intro: 'Research can lead you to nasty links and upsetting material. Pick the habits that protect you.',
    choices: ['Safe', 'Risky'],
    items: [
      { q: 'Using a separate browser profile for research, not signed in to your personal accounts.', a: 0, hint: 'What happens if you click “like” by accident?', why: 'It stops accidental likes and follows, and keeps your notes apart from your private life.' },
      { q: 'Opening an unknown attachment on your main computer to see what it is.', a: 1, hint: 'What could the file do once it is open?', why: 'Unknown files can carry malware. If you do not need it, leave it alone.' },
      { q: 'Uploading a confidential document to a free online scanner to check it for viruses.', a: 1, hint: 'Who can see a file after you upload it?', why: 'Many scanners share uploaded files with other users. Never upload private or confidential material.' },
      { q: 'Turning off autoplay before you look through footage of an accident.', a: 0, hint: 'Think about your own wellbeing.', why: 'You choose when to look and for how long. Small pictures, no sound and regular breaks help too.' },
      { q: 'Turning on two-step sign-in for your email.', a: 0, hint: 'Your email can reset most of your other passwords.', why: 'It keeps your most important account safe even if your password leaks.' }
    ]
  },
  'cycle-order': {
    type: 'order', title: 'Put the research cycle in order', intro: 'Use the arrows to move each step. The first step goes at the top.',
    hint: 'You cannot collect well until you know your question. You cannot explain what something means until you have checked that it is true.',
    steps: ['Ask one clear question', 'Plan: where to look, and what is off limits', 'Collect and save what you find', 'Verify: check each item against another source', 'Analyse: work out what it means together', 'Report, with sources and what you don’t know'],
    start: [2, 0, 4, 5, 1, 3],
    why: 'In real life you go round more than once. Checking often shows that you need to collect more, or ask a better question.'
  },
  'good-note': {
    type: 'sort', title: 'Which note would still help in six months?', intro: 'Choose the better research note.',
    items: [
      { q: 'You found a council page about a bridge closure. Which note do you keep?', choices: ['“Council site says bridge closed.”', '“Council page ‘Footbridge closure’, ellerybay-council.example/bridge, seen 4 Mar 2025 14:10 UTC, saved copy: 004.png. Says closed from 3 Mar.”', '“Bridge is definitely closed!!”'], a: 1, hint: 'Could another person find exactly what you saw?', why: 'It gives the title, address, time, a saved copy and what the page said. It also keeps the page’s words apart from your own opinion.' },
      { q: 'The page may change tomorrow. What should you do first?', choices: ['Save a copy and write down the time', 'Finish the article, then come back', 'Remember the main point'], a: 0, hint: 'Web pages are edited and deleted every day.', why: 'Save first, read second. A screenshot plus an archived copy is stronger than either one alone.' },
      { q: 'You think the closure is linked to a storm, but no source says so. How do you write it down?', choices: ['“Closed because of the storm.”', 'Leave it out completely', '“My idea, not confirmed: could be the storm. Check the weather service.”'], a: 2, hint: 'Facts and ideas can both go in your notes, if you can tell them apart.', why: 'Marking an idea as an idea stops it from quietly turning into a “fact” later.' }
    ]
  },
  'search-lab': {
    type: 'search', title: 'Search lab', intro: 'This is a tiny search engine with 14 invented pages about a town called Ellery Bay. Build a search for each mission.',
    docs: [
      { t: 'Footbridge closure: notice to residents', s: 'ellerybay-council.example', d: '2025-03-03', f: 'html', x: 'A temporary footbridge closure begins on 3 March while engineers inspect the harbour crossing in Ellery Bay.' },
      { t: 'Council budget summary 2025', s: 'ellerybay-council.example', d: '2025-02-10', f: 'pdf', x: 'Budget summary for Ellery Bay. Includes money for roads, the library and the footbridge.' },
      { t: 'Harbour footbridge inspection report', s: 'ellerybay-council.example', d: '2024-11-18', f: 'pdf', x: 'Inspection report by engineers. The footbridge bolts show rust and need repair within six months.' },
      { t: 'Library opening hours', s: 'ellerybay-council.example', d: '2024-09-01', f: 'html', x: 'The Ellery Bay library is open Tuesday to Saturday.' },
      { t: 'Is the footbridge safe? Residents ask questions', s: 'baynews.example', d: '2025-03-04', f: 'html', x: 'Residents of Ellery Bay ask why the closure of the footbridge was only temporary last time.' },
      { t: 'Storm batters Ellery Bay harbour', s: 'baynews.example', d: '2025-03-01', f: 'html', x: 'A storm hit the harbour on Saturday night. Boats were damaged and the ferry was cancelled.' },
      { t: 'Rust worries over harbour footbridge', s: 'baynews.example', d: '2024-12-02', f: 'html', x: 'An inspection found rust on the footbridge. The council says there is no danger today.' },
      { t: 'Council budget row: who pays for the footbridge?', s: 'baynews.example', d: '2025-02-14', f: 'html', x: 'Councillors in Ellery Bay argued about the budget for the footbridge.' },
      { t: 'Ellery guitar review: warm sound, fair price', s: 'stringtalk.example', d: '2025-01-20', f: 'html', x: 'The Ellery guitar has a cedar top. Our review covers sound and price.' },
      { t: 'Ellery guitar repair guide', s: 'stringtalk.example', d: '2023-06-11', f: 'pdf', x: 'How to repair the bridge of an Ellery guitar at home.' },
      { t: 'Used Ellery guitar for sale', s: 'marketstall.example', d: '2025-02-27', f: 'html', x: 'Ellery guitar with case. Small repair on the bridge.' },
      { t: 'Walks around Ellery Bay', s: 'coastwalks.example', d: '2024-05-15', f: 'html', x: 'Start at the harbour, cross the footbridge and follow the path to the lighthouse.' },
      { t: 'Bridge repair starts next month, says builder', s: 'harbourworks.example', d: '2025-03-10', f: 'html', x: 'Harbour Works will remove the rust and start the repair of the Ellery Bay bridge in April.' },
      { t: 'Footbridge fans forum: old photos', s: 'forum.coastwalks.example', d: '2022-08-08', f: 'html', x: 'Post your old photos of the footbridge and the temporary market, before the closure of the station.' }
    ],
    missions: [
      { goal: 'Find the page that uses the exact words <b>temporary footbridge closure</b>.', target: [0], max: 1, start: 'temporary footbridge closure', hint: 'Without quotation marks, the words can be anywhere on the page. Put quotation marks around the whole phrase.', why: 'Quotation marks ask for those words, in that order.', ans: '"temporary footbridge closure"' },
      { goal: 'Two sites write about the budget. Show only the <b>council’s own</b> page about it.', target: [1], max: 1, start: 'budget', hint: 'The council’s address is ellerybay-council.example. Add site: straight in front of it, with no space.', why: 'site: keeps results from one website. It is the quickest way to reach the original source.', ans: 'budget site:ellerybay-council.example' },
      { goal: 'Find the full <b>footbridge inspection report</b>. Official reports are often PDF files.', target: [2], max: 1, start: 'footbridge inspection', hint: 'Add filetype:pdf to your words.', why: 'filetype: finds reports, forms and slides that ordinary web pages only talk about.', ans: 'footbridge inspection filetype:pdf' },
      { goal: 'You want news about <b>repair</b> in Ellery Bay, but a guitar brand called Ellery gets in the way. Remove it.', target: [12], max: 1, start: 'ellery repair', hint: 'Put a minus sign straight in front of the word you do not want: -guitar', why: 'A minus sign removes pages with that word. It is ideal when one name means two things.', ans: 'ellery repair -guitar' },
      { goal: 'What was said about rust on the footbridge <b>before 1 January 2025</b>? Find both pages.', target: [2, 6], max: 2, start: 'rust', hint: 'Try rust before:2025-01-01', why: 'before: and after: help you see what was known at a certain time.', ans: 'rust before:2025-01-01' }
    ]
  },
  'photo-check': {
    type: 'cases', title: 'Fake or real?', intro: 'Four posts are spreading fast. Run the checks, then decide.',
    verdicts: ['Genuine', 'Real photo, false story', 'Edited or made up', 'Not enough evidence'],
    cases: [
      { pic: 'flood', claim: '“Ellery Bay high street RIGHT NOW. Stay safe everyone.”', a: 1, hint: 'Compare the date of the oldest copy with the date in the claim.',
        checks: [['Reverse image search', 'The oldest copy is on a news site from three years ago, in an article about a different town, Marrow Quay.'], ['Look for landmarks', 'The orange house and the blue house match photos of Marrow Quay. Ellery Bay has no such street.'], ['Check another source', 'The weather service lists no rain in Ellery Bay today.']],
        why: 'The photo is real, but it is old and from another place. This is the most common kind of false image, because it needs no editing at all.' },
      { pic: 'whale', claim: '“Giant whale jumps next to the pier. My uncle took this!”', a: 2, hint: 'Look at the shadows of the two people.',
        checks: [['Look closely', 'The shadow of the person on the left falls to the right. The shadow of the person on the right falls to the left. There is only one sun.'], ['Reverse image search', 'An older copy shows the same pier, sunset and people, but no whale.'], ['Ask for the original', 'The poster says the original file “was deleted”.']],
        why: 'An older copy without the whale is strong proof. The shadows agree with it. One odd detail alone would be only a clue.' },
      { pic: 'snow', claim: '“Snow on Palm Beach Cove this morning. I can’t believe it!”', a: 0, hint: 'Surprising is not the same as false. What do the independent sources say?',
        checks: [['Reverse image search', 'No copies older than this morning.'], ['Check the weather record', 'The national weather service reports 6 cm of snow at Palm Beach Cove at 07:00.'], ['Find other viewpoints', 'Two other people, who do not know each other, posted the same parasol from different angles.']],
        why: 'Three separate checks agree. Good verification also means saying “yes, this is true” when the evidence supports it.' },
      { pic: 'queue', claim: '“People queue for hours because the shop is running out of food.”', a: 3, hint: 'Does anything here tell you why the people are waiting?',
        checks: [['Reverse image search', 'No other copies found.'], ['Look closely', 'The sign only says “SHOP”. There is no date, no street name and no price list.'], ['Contact the poster', 'No answer yet.']],
        why: 'The photo shows a queue. It does not show where, when or why. “We could not confirm this” is an honest and useful result.' }
    ]
  },
  'guess-place': {
    type: 'places', title: 'Guess the place', intro: 'Tap the circles to study the clues, then choose the country. Open at least three clues first.',
    places: [
      { pic: 'ireland', a: 0, options: ['Ireland', 'United Kingdom', 'Norway', 'Spain'], hint: 'In the United Kingdom, warning signs are red and white triangles.',
        clues: [{ x: 40, y: 78, t: 'The blue car', d: 'You see its red rear lights, so it is driving away from you, on the left. Norway and Spain drive on the right.' }, { x: 29.5, y: 49, t: 'The road sign', d: 'Two languages. The upper line is in slanted letters: “An Baile…” is Irish for “The town…”.' }, { x: 83.5, y: 53, t: 'The warning sign', d: 'A yellow diamond. Most of Europe uses red and white triangles for warnings.' }, { x: 7, y: 81, t: 'The stone wall', d: 'Dry stone walls are found in many places, so this clue is weak on its own.' }],
        why: 'Driving on the left, Irish above English, and yellow diamond warnings fit Ireland. The wall and the grey sky fit too, but would never be enough alone.' },
      { pic: 'japan', a: 2, options: ['South Korea', 'China', 'Japan', 'Vietnam'], hint: 'Look at the round, simple letters on the shop. Which language uses them?',
        clues: [{ x: 21.5, y: 48, t: 'The shop sign', d: 'さくらや is written in hiragana, a script used for Japanese.' }, { x: 67, y: 59, t: 'The red sign', d: 'A red triangle pointing down with 止まれ (“stop”). Most countries use an eight-sided STOP sign.' }, { x: 42, y: 76, t: 'The white car', d: 'It is driving away on the left. South Korea, mainland China and Vietnam drive on the right.' }, { x: 19.5, y: 77, t: 'The drinks machine', d: 'Street drinks machines are very common in Japan, but they exist elsewhere too. A supporting clue.' }],
        why: 'The writing alone is strong. The stop sign and the driving side both confirm it, and they are independent of each other.' },
      { pic: 'brazil', a: 3, options: ['Portugal', 'Argentina', 'Spain', 'Brazil'], hint: 'You need a place that has both Portuguese writing and a stop sign that says PARE.',
        clues: [{ x: 67, y: 58, t: 'The eight-sided sign', d: '“PARE” means stop. It is used in much of South America. Portugal and Spain write STOP.' }, { x: 92, y: 57, t: 'The shop sign', d: '“Farmácia” with an accent on the second a is Portuguese. In Spanish it is “farmacia”, with no accent.' }, { x: 8, y: 83, t: 'The pavement', d: 'Black and white waves in small stones: a Portuguese tradition, seen in Portugal and in Brazil.' }, { x: 56, y: 84, t: 'The red car', d: 'It is driving away on the right. All four countries drive on the right, so this clue does not help here.' }],
        why: 'No single clue settles it. Portuguese writing rules out Argentina and Spain. PARE rules out Portugal. Only Brazil is left.' }
    ]
  },
  'shadow-lab': {
    type: 'shadow', title: 'Shadow lab', intro: 'Move the time and watch the shadow. This simple model works for places well outside the tropics.',
    questions: [
      { q: 'At midday the shadow points north. Where are you?', choices: ['North of the tropics', 'South of the tropics'], a: 0, hint: 'Set the time to 12:00 and switch between the two halves of the world.', why: 'North of the tropics the midday sun is in the south, so shadows point north.' },
      { q: 'A post says “taken at sunrise”, but the shadow points east. What do you think?', choices: ['The time fits', 'The time looks wrong'], a: 1, hint: 'Set the time to 06:00. Which way does the shadow go?', why: 'In the morning the sun is in the east, so shadows point west. An east-pointing shadow means afternoon or evening.' }
    ]
  },
  'real-domain': {
    type: 'url', title: 'Who really owns this address?', intro: 'Tap the part of each address that shows who controls the website.',
    urls: [
      { parts: ['https://', 'www.', 'ellerybay-council.example', '/pay', '/parking'], a: 2, hint: 'Find the first single slash after https://. Then read back to the left.', why: 'The two pieces just before the first single slash are the registered name: ellerybay-council.example.' },
      { parts: ['https://', 'riverbank.example.', 'secure-login.example', '/riverbank', '/account'], a: 2, hint: 'Anyone can put any words in front of a domain they own.', why: 'This page belongs to secure-login.example. The bank’s name at the front is only decoration, a common trick in fake messages.' },
      { parts: ['https://', 'news.', 'harbourpost.example', '/2025/', 'ellerybay-council.example'], a: 2, hint: 'What comes after the first single slash is only a page name.', why: 'The council’s name at the end is part of the page path. The site is run by harbourpost.example.' }
    ]
  },
  'shop-check': {
    type: 'flags', title: 'Investigate an online shop', site: 'northpeak-outlet.example', intro: '“NorthPeak Outlet” says it is the official shop of a hiking brand, trading since 2009. Look through each tab and mark everything that is a <b>warning sign</b>. Leave normal things unmarked.',
    hint: 'There are five warning signs. Two things look suspicious but are normal on honest sites.',
    tabs: [
      { t: 'The shop', rows: [['Everything is 80% off, and you can only pay by bank transfer.', 1, 'Huge discounts plus a payment that is hard to get back is a classic warning sign.'], ['There is a contact form.', 0, 'Normal. Most shops have one.']] },
      { t: 'Registration', rows: [['Domain created: 11 days ago.', 1, 'The shop says it has traded since 2009. That does not fit.'], ['Owner: “Redacted for privacy”.', 0, 'Normal. Most registrations hide the owner’s details today.']] },
      { t: 'DNS', rows: [['The site runs on a large shared hosting company.', 0, 'Normal. Millions of honest sites do the same.']] },
      { t: 'Certificates', rows: [['It has a valid HTTPS certificate (the padlock).', 0, 'Normal, but not proof of honesty. It only means the connection is encrypted. Scam sites have it too.'], ['The same certificate covers six other “official outlets” for six other brands.', 1, 'One owner running many “official” brand shops is a strong warning sign.']] },
      { t: 'Web archive', rows: [['Oldest saved copy: last week, an empty “coming soon” page.', 1, 'A shop from 2009 would normally have left older traces.']] },
      { t: 'Company register', rows: [['The company number on the site belongs to a bakery that closed in 2016.', 1, 'The number was probably copied. This is one of the strongest signs, because it comes from an official source.']] }
    ],
    why: 'No single sign proves a scam. Five that point the same way, from separate sources, make it very likely. A fair conclusion: “This is very likely not the official shop.” The safe step is not to buy, and to tell the real brand.'
  },
  'signal-sort': {
    type: 'sort', title: 'How much does it tell you?', intro: 'Judge each fact about this post. Does it help you decide whether the bridge has really collapsed?',
    post: { name: 'Ellery Bay Alerts', at: '@ellerybay_alerts', body: 'BREAKING: Harbour footbridge has COLLAPSED!! Share before they delete this!!', meta: '9,000 shares' },
    choices: ['Strong evidence', 'Weak clue', 'Tells you nothing'],
    items: [
      { q: 'The council’s official account, linked from the council’s own website, posts a live picture of the bridge standing.', a: 0, hint: 'How do we know that the account is really the council’s?', why: 'The link goes both ways, from the official site to the account, and the council is in a position to know.' },
      { q: 'The post has 9,000 shares.', a: 2, hint: 'What do people check before they share?', why: 'Shares measure attention, not truth. Shocking posts spread fast either way.' },
      { q: 'The account was created three days ago.', a: 1, hint: 'Everyone has a new account once.', why: 'It is a reason to be careful, but new accounts can also tell the truth.' },
      { q: 'The photo in the post appears in a 2019 article about a bridge in another country.', a: 0, hint: 'Which came first?', why: 'The picture cannot show today’s event. It does not prove that the bridge is fine, but this proof of a collapse is gone.' },
      { q: 'Forty accounts posted exactly the same text within one minute.', a: 1, hint: 'What does this say about the accounts? What does it say about the bridge?', why: 'It suggests that the posts are coordinated or automated. It does not tell you by itself whether the claim is false.' },
      { q: 'The account uses the town’s logo as its profile picture.', a: 2, hint: 'Who can copy a logo?', why: 'Anyone can copy a picture. Look for a link from the official website instead.' }
    ]
  },
  'confidence': {
    type: 'sort', title: 'How sure are you?', intro: 'Choose the confidence level that the evidence supports.',
    choices: ['Low', 'Moderate', 'High'],
    items: [
      { q: 'The bridge is closed. Sources: the council’s notice, a photo you took today, and a report by a local newspaper that visited the site.', a: 2, hint: 'How many independent sources are there? Did any of them see it directly?', why: 'Three independent sources, two of them first-hand, and nothing against it.' },
      { q: 'The bridge will open again in May. Source: one unnamed comment on a forum.', a: 0, hint: 'Who is speaking, and how could they know?', why: 'One unknown source with no evidence. You can mention it as a rumour to check, not as a finding.' },
      { q: 'Rust caused the closure. Sources: an inspection report found rust four months ago. The council has not given a reason.', a: 1, hint: 'The report is good. Does it say why the bridge closed?', why: 'A reliable source makes it likely, but the link between rust and closure is your own reasoning.' },
      { q: 'Five websites say that a famous singer will visit. All five copied the same single post.', a: 0, hint: 'Count sources, not copies.', why: 'Five copies of one post are one source. This is called circular reporting.' }
    ]
  },
  'write-up': { type: 'compose', title: 'Write your first finding', intro: 'Use the facts below to write a short, honest finding. The page checks the wording as you type.' }
};
