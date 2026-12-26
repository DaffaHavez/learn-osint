/* Lessons. A part is either HTML text or { ex: exercise id }. */
window.LESSONS = [
  { id: 'what-is-osint', title: 'What OSINT is', mins: 4, goal: 'Explain OSINT in one sentence, and tell it apart from hacking.',
    parts: [`<h2>Finding answers in open information</h2>
<p><b>OSINT</b> is short for <b>open-source intelligence</b>. It means collecting information that anyone can legally see, checking it, and using it to answer a question.</p>
<p>“Open source” here has nothing to do with open-source software. It means the <em>source of the information</em> is open: news, maps, public registers, company reports, websites, photos and public posts.</p>
<p>The last word matters most. A pile of links is only information. It becomes intelligence when you have <b>checked it</b> and can say <b>what it means</b>.</p>
<h2>Who uses it</h2>
<ul class="who"><li><b>Journalists</b> confirm where and when a video was filmed.</li><li><b>Fact-checkers</b> trace a claim to where it began.</li><li><b>Researchers</b> follow events they cannot visit.</li><li><b>Security teams</b> find out what their own organisation shows to the world.</li><li><b>You</b> can check a shop, a job offer or a shocking photo.</li></ul>
<h2>Where the line is</h2>
<p>If you need to guess a password, trick someone or get past a barrier, it is no longer open-source research.</p>`, { ex: 'osint-or-not' }],
    take: ['Open means anyone can legally see it.', 'Collecting is only half the job. Checking is the other half.', 'No passwords, no tricks, no break-ins.'],
    quiz: [
      { q: 'What makes information “open source”?', choices: ['It is free of mistakes', 'Anyone can legally get it', 'It was made with free software'], a: 1, hint: 'Think about access, not quality.', why: 'Open describes access. Open information can still be wrong, which is why you check it.' },
      { q: 'You have saved 40 links about a topic. What is missing before it is intelligence?', choices: ['More links', 'Checking them and working out what they mean', 'A secret source'], a: 1, hint: 'More is not the same as better.', why: 'Checked and explained information helps someone decide. A list of links does not.' }
    ] },

  { id: 'law-and-ethics', title: 'Law, ethics and privacy', mins: 5, goal: 'Decide whether a piece of research is fair before you start.',
    parts: [`<h2>“I can” is not “I should”</h2>
<p>This lesson comes early on purpose. The skills in this course can protect people, and they can hurt people. The difference is what you choose to do.</p>
<h2>Four questions before you start</h2>
<ol class="steps"><li><b>Why?</b> Is there a fair reason, such as checking a public claim or protecting someone from fraud?</li><li><b>Who?</b> Is it about an organisation, an event or a public role? If it is about a private person, the answer is almost always to leave it.</li><li><b>How little?</b> What is the smallest amount of personal information you need? Collect only that.</li><li><b>What if?</b> Could someone be hurt if you are wrong, or if your notes leak?</li></ol>
<h2>The law in short</h2>
<p>Laws differ from country to country, but these ideas are common:</p>
<ul><li>Getting into an account or system without permission is a crime in many countries.</li><li>Personal data can be protected even when it is public. In the European Union, for example, the GDPR covers it.</li><li>Stalking, harassment and threats are crimes, and collecting details about someone can be part of them.</li><li>Photos and texts have copyright. Seeing them is not the same as being allowed to publish them.</li><li>Websites have terms of use. Read them before you collect a lot of data.</li></ul>
<p class="note">Working for a company, school or newsroom? Ask who gives legal advice there before you start. This course cannot replace that.</p>`, { ex: 'go-or-stop' }, `<h2>Lines this course does not cross</h2>
<p>We do not teach how to find where a private person lives, how to identify strangers, or how to get into accounts. If someone asks you to do that, say no. If you think a person is in danger, contact the emergency services.</p>`],
    take: ['Have a fair reason before you search.', 'Collect as little personal data as you can.', 'Public does not mean harmless, or free to share.'],
    quiz: [
      { q: 'A person’s old address is visible on a public page. You are checking a claim about a company. What do you do with the address?', choices: ['Save it, it may be useful', 'Leave it out of your notes', 'Post it as proof'], a: 1, hint: 'Which question are you answering?', why: 'It does not help with your question and could harm someone. Do not collect what you do not need.' },
      { q: 'Which project has the fairest reason?', choices: ['Checking whether a charity is on the official register', 'Finding out who your neighbour is dating', 'Identifying a stranger from a train photo'], a: 0, hint: 'Which one is about a public role and not a private life?', why: 'The register exists for exactly this check, and it protects people who want to give money.' }
    ] },

  { id: 'stay-safe', title: 'Staying safe while you research', mins: 5, goal: 'Set up a simple, safe way to work.',
    parts: [`<h2>Look after your device</h2>
<ul><li>Keep your system and browser up to date.</li><li>Use a password manager and two-step sign-in, first of all for your email.</li><li>Do not open files you do not trust. You can often read about a file without opening it.</li></ul>
<h2>Keep research apart from your life</h2>
<p>Make a separate <b>browser profile</b> for research. It has its own bookmarks and history, and it is not signed in to your personal accounts. That way you will not “like” a post by accident or mix up private and research notes.</p>
<p>A separate profile does not make you invisible. Websites still see your internet address. Follow the rules of the sites you use, and do not contact people under a false name.</p>
<h2>Think before you upload</h2>
<p>Free online tools often keep, and sometimes publish, what you give them. Never upload private photos, customer lists or confidential files to one.</p>
<h2>Look after yourself</h2>
<p>Some research means looking at accidents, violence or hate. That can affect anyone.</p>
<ul><li>Turn off autoplay and sound, and keep pictures small.</li><li>Take breaks, and do not do this work late at night.</li><li>Look once, write it down, and do not look again without a reason.</li><li>Talk to someone. Stopping is always allowed.</li></ul>`, { ex: 'safe-setup' }, `<h2>Check your own footprint</h2>
<p>The best person to practise on is you. Our checklist shows what others can see about you, and how to reduce it.</p><p><a class="btn" href="#/footprint">Open the footprint checklist</a></p>`],
    take: ['Use a separate browser profile.', 'Never upload anything confidential to a free tool.', 'Your wellbeing is part of the method.'],
    quiz: [
      { q: 'What does a separate browser profile do?', choices: ['Makes you anonymous online', 'Keeps research apart from your personal accounts', 'Blocks every virus'], a: 1, hint: 'It separates. It does not hide.', why: 'It prevents mix-ups. It does not hide your internet address and it is not a virus scanner.' },
      { q: 'You have watched disturbing footage for an hour and feel tense. What is best?', choices: ['Finish quickly so that it is over', 'Take a break and talk to someone', 'Turn up the sound to notice more'], a: 1, hint: 'What would you tell a friend?', why: 'Breaks and company help. Tired, upset people also make more mistakes.' }
    ] },

  { id: 'research-cycle', title: 'The research cycle and good notes', mins: 5, goal: 'Turn a vague idea into a clear question, and keep notes that others can check.',
    parts: [`<h2>Start with a question you can answer</h2>
<div class="pair"><div><h3>Too vague</h3><p>“What’s going on with that bridge?”</p></div><div><h3>Clear</h3><p>“Was the Ellery Bay footbridge closed on 3 March 2025, and what reason did the council give?”</p></div></div>
<p>A clear question names a place, a time and a thing to find out. It also tells you when to stop.</p>
<h2>Work in a loop</h2><p>Good researchers follow the same steps every time. Can you find the order?</p>`, { ex: 'cycle-order' }, `<h2>Write it down as you go</h2>
<p>For everything you may use, note:</p>
<ul><li><b>What</b> it is, and the full web address</li><li><b>When</b> you saw it, with the time zone</li><li><b>A saved copy</b>: a screenshot and, if you can, an archived page</li><li><b>What it says</b>, kept apart from <b>what you think</b></li></ul>
<p>Write down dead ends too. “I looked here and found nothing” saves time and keeps you honest.</p>`, { ex: 'good-note' }, `<p class="note">Notes about people need care. Keep only what your question needs, store it safely, and delete it when you are finished.</p>`],
    take: ['One clear question beats ten open tabs.', 'Save first, read second.', 'Keep facts and your own ideas apart.'],
    quiz: [
      { q: 'Which question is easiest to research well?', choices: ['Is the company bad?', 'Was the company listed in the official register on 1 May 2025?', 'What is everything about this company?'], a: 1, hint: 'Which one has a clear end?', why: 'It names a thing, a source and a date, so you will know when you have the answer.' },
      { q: 'You searched the archive and found nothing. What do you do?', choices: ['Write that down', 'Say nothing about it', 'Keep looking for ever'], a: 0, hint: 'Someone may ask whether you looked there.', why: 'A dead end is a result. It shows what you checked and where the gaps are.' }
    ] },

  { id: 'search-operators', title: 'Searching like a researcher', mins: 6, goal: 'Use search operators to find the one page you need.',
    parts: [`<h2>Tell the search engine exactly what you mean</h2>
<p><b>Operators</b> are small additions to a search that narrow the results. Write them with <b>no space</b> after the colon.</p>
<div class="scroll"><table><thead><tr><th>Write this</th><th>To get this</th></tr></thead><tbody>
<tr><td><code>"harbour bridge"</code></td><td>These words, in this order</td></tr>
<tr><td><code>site:example.com</code></td><td>Pages from one website only</td></tr>
<tr><td><code>filetype:pdf</code></td><td>One kind of file</td></tr>
<tr><td><code>-guitar</code></td><td>No pages with this word</td></tr>
<tr><td><code>before:2025-01-01</code></td><td>Pages from before a date</td></tr>
<tr><td><code>after:2024-06-01</code></td><td>Pages from after a date</td></tr></tbody></table></div>
<p>Google lists all six on its <a href="https://support.google.com/websearch/answer/2466433" target="_blank" rel="noopener noreferrer">help page</a>. Other search engines support many of them, but not always in the same way. Search dates are estimates, so confirm the date on the page itself.</p>`, { ex: 'search-lab' }, `<h2>Three habits that help</h2>
<ul><li><b>Think like the page.</b> What words would the author have used? A council writes “closure notice”, not “bridge shut lol”.</li><li><b>Use a second search engine.</b> Each one has different pages and a different order.</li><li><b>Go to the original.</b> If a news site quotes a report, find the report.</li></ul>
<p class="note">Operators sometimes turn up files that were put online by mistake. If you see private data, do not open, save or share it. Tell the owner.</p>`],
    take: ['Quotation marks, site: and minus solve most searches.', 'No space after the colon.', 'Follow the trail to the original source.'],
    quiz: [
      { q: 'Which search finds PDF files from example.com about water?', choices: ['water site: example.com filetype: pdf', 'water site:example.com filetype:pdf', 'water "example.com pdf"'], a: 1, hint: 'Look at the spaces.', why: 'The operator and its value must touch. A space after the colon breaks it.' },
      { q: 'You search for “Mercury” the planet and get cars. What helps?', choices: ['Mercury -car', 'MERCURY!!!', 'site:Mercury'], a: 0, hint: 'Remove what you do not want.', why: 'The minus sign removes pages with that word. Adding “planet” would help as well.' }
    ] },

  { id: 'checking-images', title: 'Checking images', mins: 7, goal: 'Find out where a picture came from before you believe it.',
    parts: [`<h2>Most false images are not edited</h2>
<p>They are real pictures with a false story: an old flood “today”, or a film scene as “news”. So the first question is not “Is it edited?” but “<b>Where was it first seen?</b>”</p>
<h2>Reverse image search</h2>
<p>You give a search engine a picture and it looks for copies. Try more than one, because each finds different things.</p>
<ol class="steps"><li>Search with the whole picture.</li><li>Cut it down to one clear detail, such as a building, and search again.</li><li>Look for the <b>oldest</b> copy, and for the <b>largest</b> one. Large copies are often closer to the original.</li><li>Read the page around the old copy. Does its story match?</li></ol>
<p>For video, take a few still frames and search for those.</p>
<h2>Look at the picture itself</h2>
<ul><li>Do shadows all fall the same way?</li><li>Do signs, weather and clothes fit the place and the season?</li><li>Has the picture been cropped to hide something?</li></ul>
<h2>Pictures made by AI</h2>
<p>Strange hands and broken text used to give AI pictures away. Newer ones often have no visible mistakes, and automatic detectors can be wrong in both directions. Ask instead: who posted it first, and does any <b>other</b> photo show the same event?</p>
<h2>Hidden data</h2>
<p>Photo files can contain <b>metadata</b> such as the date and camera. Most social networks remove it, and it can be changed. It is a clue, not proof. Your own photos may contain the place too, so check before you share them.</p>`, { ex: 'photo-check' }],
    take: ['Look for the oldest copy first.', 'Real photo plus false story is the usual trick.', '“Not enough evidence” is a proper answer.'],
    quiz: [
      { q: 'A reverse image search finds nothing. What does that mean?', choices: ['The picture is genuine', 'The picture is fake', 'Only that this search engine found no copy'], a: 2, hint: 'Has the search engine seen every picture in the world?', why: 'No result is not proof of anything. Try a different engine, and look for other evidence.' },
      { q: 'The metadata says “2019”. How strong is that?', choices: ['Final proof', 'A clue to check against other sources', 'Worthless'], a: 1, hint: 'Clocks can be wrong, and data can be edited.', why: 'It is useful when other evidence agrees with it, and weak when it stands alone.' }
    ] },

  { id: 'finding-places', title: 'Working out where a photo was taken', mins: 7, goal: 'Use visual clues to find the place in a public news image.',
    parts: [`<h2>From “somewhere” to “here”</h2>
<p>This is called <b>geolocation</b>. Newsrooms use it to test whether a video really shows the event it claims to show. Work from big clues to small ones.</p>
<ol class="steps"><li><b>Country:</b> language, driving side, road signs, plants, sun.</li><li><b>Region:</b> mountains, coast, building style.</li><li><b>Exact spot:</b> a church tower, a bridge, the order of the shops.</li><li><b>Confirm:</b> compare with maps, satellite pictures and street photos. Try to match at least three fixed things.</li></ol>
<p>Try to prove yourself <b>wrong</b>. If one fixed thing does not fit, such as a missing hill, start again.</p>`, { ex: 'guess-place' }, `<h2>What shadows tell you</h2>
<p>The sun rises roughly in the east and sets roughly in the west. Shadows always point away from it. That lets you test a claimed time or direction.</p>`, { ex: 'shadow-lab' }, `<p class="note"><b>Use this on public events, not on people.</b> Do not work out where a private person lives, or where they are now, from their photos. And remember that others could do it with yours: the view from your window says a lot.</p>`],
    take: ['Go from country to region to exact spot.', 'Match at least three fixed things.', 'Never use this on a private person’s photos.'],
    quiz: [
      { q: 'You think a video shows a certain square. The clock tower matches, but the real square has a river next to it and the video does not. What now?', choices: ['Close enough', 'Explain the difference or look for another place', 'Blame the camera'], a: 1, hint: 'Rivers do not move.', why: 'One fixed thing that does not fit is more important than one that does.' },
      { q: 'Which clue is strongest?', choices: ['Green grass', 'Cloudy weather', 'A road sign with a place name'], a: 2, hint: 'Which could be found in the fewest places?', why: 'The rarer the clue, the more it tells you. Still confirm it, because signs can point to distant towns.' }
    ] },

  { id: 'checking-websites', title: 'Checking websites and domains', mins: 7, goal: 'Find out whether a website is what it says it is.',
    parts: [`<h2>Read the address first</h2>
<p>The most useful check takes five seconds. Find the first single slash after <code>https://</code> and read back to the left. The last two pieces, such as <code>example.com</code>, show who controls the site. Some countries use three pieces, such as <code>example.co.uk</code>.</p>`, { ex: 'real-domain' }, `<h2>Five places to look</h2>
<dl class="defs"><dt>Registration data (WHOIS or RDAP)</dt><dd>When the name was registered and with which company. The owner is usually hidden, and that is normal.</dd>
<dt>DNS</dt><dd>The internet’s address book. It shows which services a domain uses for its website and its email.</dd>
<dt>Certificate logs</dt><dd>A public list of the certificates issued for websites. It can show other names used by the same site.</dd>
<dt>Web archives</dt><dd>Saved copies of old pages. They show what a site said last year, and whether it existed at all.</dd>
<dt>Company registers</dt><dd>Official lists of companies. Check that the name, number and address on the site are real and match.</dd></dl>
<p>You are looking for one thing: <b>does the story fit?</b> A “family shop since 1985” with a ten-day-old address needs explaining.</p>`, { ex: 'shop-check' }, `<p class="note">Looking up public records is fine. Testing a site for weak points without the owner’s permission is not, and it can be a crime. Think a site is a scam? Do not try to fight it. Report it to your bank, the real brand or the authorities.</p>`],
    take: ['Read the domain from the first single slash, right to left.', 'The padlock means encrypted, not honest.', 'Look for a story that does not fit.'],
    quiz: [
      { q: 'A site has a padlock in the browser. What does it prove?', choices: ['The shop is honest', 'The connection is encrypted', 'The police checked it'], a: 1, hint: 'Who can get a certificate?', why: 'Anyone can get a certificate for a domain they control, scammers too.' },
      { q: 'The owner’s name is hidden in the registration data. How worried should you be?', choices: ['Not by this alone', 'Very worried', 'It proves a scam'], a: 0, hint: 'Think about privacy.', why: 'Hiding owner details is the normal setting today. Judge by the other evidence.' }
    ] },

  { id: 'social-media', title: 'Checking social media claims', mins: 6, goal: 'Test a viral claim without joining the pile-on.',
    parts: [`<h2>Check the claim, then the account</h2>
<p>You want to know whether <b>something is true</b>. You do not need to know everything about the person who posted it.</p>
<ol class="steps"><li><b>Stop.</b> Does the post make you angry or scared? That is when people share without checking.</li><li><b>Find the first post.</b> Screenshots hide the date and the author. Look for the original.</li><li><b>Leave the page.</b> Open a new tab and see what others say about the claim. Fact-checkers call this <b>lateral reading</b>.</li><li><b>Look for someone who was there.</b> Could this account really know?</li><li><b>Check official accounts from the outside.</b> Go to the organisation’s website and follow its link to the account.</li></ol>
<h2>Signs that an account may not be what it says</h2>
<ul><li>A new account that already posts all day, every day</li><li>The same text on many accounts at the same time</li><li>A profile picture that belongs to someone else</li><li>A sudden change of name, topic or language</li></ul>
<p>Each one is only a clue. Real people do odd things as well, so be slow to call anyone a bot.</p>`, { ex: 'signal-sort' }, `<p class="note"><b>Keep it about the claim.</b> Do not dig into a private person’s family, job or old posts, and do not publish their name. If you think an account is fake or harmful, use the platform’s report button.</p>`],
    take: ['Strong feelings are a signal to slow down.', 'Leave the page to check the page.', 'Popularity is not evidence.'],
    quiz: [
      { q: 'What is lateral reading?', choices: ['Reading the whole page slowly', 'Opening new tabs to see what others say about a source', 'Reading the comments'], a: 1, hint: 'You move sideways, away from the page.', why: 'A page can say anything about itself. Independent sources tell you more.' },
      { q: 'How do you best confirm that an account belongs to a city council?', choices: ['It has the logo', 'It has many followers', 'The council’s website links to it'], a: 2, hint: 'Which one can a stranger not fake easily?', why: 'Logos can be copied and followers can be bought. A link from the official site is much harder to fake.' }
    ] },

  { id: 'writing-it-up', title: 'Writing up what you found', mins: 6, goal: 'Write a short finding that is honest about its limits.',
    parts: [`<h2>Answer first</h2>
<p>Put the answer in the first sentence. Then show how you know it, and then say what you do not know.</p>
<h2>Say how sure you are</h2>
<div class="levels"><div><h3>High</h3><p>Several independent, reliable sources agree. Nothing serious speaks against it.</p></div><div><h3>Moderate</h3><p>Good evidence, but with a gap, or with some reasoning of your own.</p></div><div><h3>Low</h3><p>One weak source, or sources that disagree. Useful as a lead, not as a finding.</p></div></div>
<p><b>Independent</b> is the key word. Ten sites that copy one post are one source.</p>`, { ex: 'confidence' }, `<h2>Choose careful words</h2>
<ul><li>Write “the photo was posted on 3 March”, not “was taken on 3 March”, unless you know.</li><li>Write “we found no record”, not “there is no record”.</li><li>Avoid “obviously”, “definitely” and “proves”. If the evidence is strong, you do not need them.</li><li>Leave out names and details of private people unless there is a very good reason.</li></ul>`, { ex: 'write-up' }, `<h2>If you were wrong</h2><p>It happens to every researcher. Correct it quickly and openly, in the same place, and say what changed. People trust those who do.</p>`],
    take: ['Answer, evidence, gaps: in that order.', 'Count independent sources, not copies.', 'Correct mistakes in the open.'],
    quiz: [
      { q: 'Which sentence is best?', choices: ['The photo definitely proves the bridge fell.', 'The photo was posted on 3 March. We could not confirm when it was taken.', 'Everyone knows the bridge fell.'], a: 1, hint: 'Which one says only what the evidence shows?', why: 'It separates what is known from what is not.' },
      { q: 'Your finding rests on one good source and your own reasoning. Which level fits?', choices: ['High', 'Moderate', 'No level needed'], a: 1, hint: 'There is a gap in it.', why: 'Good evidence with a gap is moderate. Say what the gap is.' }
    ] }
];
