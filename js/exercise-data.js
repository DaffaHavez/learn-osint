/* All exercise content. Every company, person, address and password here is invented.
   Names end in .example and IP addresses come from blocks reserved for documentation. */
window.EXERCISES = {
  'osint-or-not': {
    type: 'sort', title: 'Open source, or over the line?', intro: 'You are helping the invented company Ferrous Foods check its own security. Which steps are open-source research?',
    choices: ['OSINT', 'Not OSINT'],
    items: [
      { q: 'Reading the public log of website certificates to list the company’s sites.', a: 0, hint: 'Who is allowed to read that log?', why: 'The log is public by design. You never touch the company’s systems.' },
      { q: 'Trying “admin / admin” on the login page.', a: 1, hint: 'Is there a lock on that door?', why: 'Guessing a login is an attempt to break in, even with an easy password. Without written permission it is a crime in many countries.' },
      { q: 'Reading job adverts to see which security products the company names.', a: 0, hint: 'Who published the advert, and for whom?', why: 'The company published it for everyone. Attackers read adverts as well, so defenders should.' },
      { q: 'Phoning the help desk and pretending to be a worker who forgot a password.', a: 1, hint: 'Is the information given honestly?', why: 'That is social engineering. It needs a signed agreement and is not open-source research.' },
      { q: 'Looking up which mail service a domain uses in DNS.', a: 0, hint: 'DNS answers anyone who asks.', why: 'DNS records are public, because other mail servers need them to deliver email.' }
    ]
  },
  'scope-check': {
    type: 'sort', title: 'In scope, or stop?', intro: 'Ferrous Foods gave you this written permission: <b>“You may collect public information about ferrousfoods.example and its subdomains until 30 June. Do not log in, scan or test anything.”</b>',
    choices: ['Go ahead', 'Stop'],
    items: [
      { q: 'Look up old copies of www.ferrousfoods.example in a web archive.', a: 0, hint: 'Is the domain covered? Is it only public information?', why: 'The domain is in scope, and an archive is a public source.' },
      { q: 'Run a port scanner against the company’s web server.', a: 1, hint: 'Read the last sentence of the permission again.', why: 'Scanning sends traffic to their systems. The permission rules it out, so ask first.' },
      { q: 'You find a page with a password in it. Try it, to see whether it still works.', a: 1, hint: 'What does the permission say about logging in?', why: 'Never test a password you find. Note where it is, tell the company quickly and privately, and let them check it.' },
      { q: 'You notice that a supplier, packright.example, has a weak setup. Study it more closely.', a: 1, hint: 'Who gave permission, and for which domain?', why: 'Ferrous Foods cannot give permission for another company’s systems. Tell your contact and leave it there.' },
      { q: 'Search the public certificate log for names that end in ferrousfoods.example.', a: 0, hint: 'Does this touch their systems at all?', why: 'You only read a public log, and all the names are covered.' }
    ]
  },
  'safe-setup': {
    type: 'sort', title: 'Safe habit or risky habit?', intro: 'Security research brings you close to bad links and files. Pick the habits that protect you and your company.',
    choices: ['Safe', 'Risky'],
    items: [
      { q: 'Writing a bad link in your report as hxxps://bad-site[.]example.', a: 0, hint: 'What happens if someone clicks a normal link?', why: 'This is called defanging. The link can still be read, but nobody can click it by accident.' },
      { q: 'Uploading a customer’s contract to a public malware scanner “to be sure”.', a: 1, hint: 'Who can download files after you upload them?', why: 'Files on many scanners are shared with other users. Look up the file’s hash first. That reveals nothing about its content.' },
      { q: 'Opening a suspicious link on your work laptop to see what it does.', a: 1, hint: 'Could something else open it for you?', why: 'Let an online scanning service open it. Check first that the link holds no private code or name, because scans can be public.' },
      { q: 'Using a separate browser profile for research, with no personal accounts signed in.', a: 0, hint: 'What could you mix up?', why: 'It keeps your accounts and your research apart. It does not make you anonymous.' },
      { q: 'Keeping screenshots of leaked customer data as proof.', a: 1, hint: 'What if your own notes leak?', why: 'Now the data has leaked twice. Write down what kind of data it was and where, without copying it.' }
    ]
  },
  'cycle-order': {
    type: 'order', title: 'Put the check in order', intro: 'Use the arrows to move each step. The first step goes at the top.',
    hint: 'You need to know what is allowed before you look. You need to know what is yours before you judge it.',
    steps: ['Agree the scope in writing', 'Discover: list every domain, site and service you can find', 'Confirm which ones really belong to the company', 'Look for weak points in what is public', 'Rank the findings by risk', 'Report, fix, and check that the fix worked'],
    start: [2, 0, 4, 5, 1, 3],
    why: 'Then start again. Companies add new systems every week, so a list from last year is already wrong.'
  },
  'search-lab': {
    type: 'search', title: 'Search lab', intro: 'This tiny search engine holds 14 invented pages. You work for Ferrous Foods and want to find what your own company shows to the world. Sadly, a rock band is also called Ferrous.',
    docs: [
      { t: 'Supplier handbook', s: 'files.ferrousfoods.example', d: '2024-05-02', f: 'pdf', x: 'For internal use only. Supplier handbook with the contact list and delivery codes.' },
      { t: 'Careers: systems engineer', s: 'ferrousfoods.example', d: '2026-01-12', f: 'html', x: 'Ferrous Foods is looking for an engineer who knows our firewall and backup software.' },
      { t: 'Network plan for the new warehouse', s: 'files.ferrousfoods.example', d: '2025-08-19', f: 'pdf', x: 'Network plan with server names for the Ferrous Foods warehouse.' },
      { t: 'Old staff portal', s: 'portal.ferrousfoods.example', d: '2020-03-11', f: 'html', x: 'Login to the Ferrous staff portal. Version 2.1.' },
      { t: 'Customer login', s: 'shop.ferrousfoods.example', d: '2026-02-01', f: 'html', x: 'Login to your Ferrous Foods customer portal.' },
      { t: 'Winter soup in 20 minutes', s: 'kitchenpost.example', d: '2023-11-20', f: 'html', x: 'Use only fresh herbs. Cook to an internal temperature of 75 degrees. Made with Ferrous Foods stock.' },
      { t: 'Fan club login', s: 'ferrousband.example', d: '2025-04-04', f: 'html', x: 'Login to the fan club of the band Ferrous.' },
      { t: 'Ferrous announces a tour', s: 'ferrousband.example', d: '2026-01-30', f: 'html', x: 'The band plays twelve cities this summer.' },
      { t: 'New warehouse opens', s: 'localpost.example', d: '2025-09-02', f: 'html', x: 'Ferrous Foods opened a warehouse. Its network of lorries now covers the whole region.' },
      { t: 'Employee handbook template', s: 'hrhelp.example', d: '2022-06-15', f: 'html', x: 'A free handbook template for small firms.' },
      { t: 'Food firm launches supplier portal', s: 'localpost.example', d: '2021-10-05', f: 'html', x: 'Ferrous Foods launched a portal for its suppliers this week.' },
      { t: 'Privacy notice', s: 'ferrousfoods.example', d: '2025-01-08', f: 'html', x: 'How Ferrous Foods uses your data.' },
      { t: 'Festival timetable', s: 'ferrousband.example', d: '2025-07-01', f: 'pdf', x: 'Stage times for every band.' },
      { t: 'Handbook for new fans', s: 'ferrousband.example', d: '2024-02-10', f: 'html', x: 'A short handbook to the songs of the band.' }
    ],
    missions: [
      { goal: 'Has a private document slipped out? Find the page with the exact words <b>internal use only</b>.', target: [0], max: 1, start: 'internal use only', hint: 'Without quotation marks, the words can be anywhere on the page. Put quotation marks around the whole phrase.', why: 'Quotation marks ask for those words, in that order. This phrase is a quick way to find documents that should not be public.', ans: '"internal use only"' },
      { goal: 'Several sites have a handbook. Show only the one on <b>your company’s own</b> domain and its subdomains.', target: [0], max: 1, start: 'handbook', hint: 'Add site: straight in front of ferrousfoods.example, with no space.', why: 'site: also covers subdomains. Here it led to files.ferrousfoods.example, a server you may not have known about.', ans: 'handbook site:ferrousfoods.example' },
      { goal: 'Find the document that shows your <b>network</b>. Such plans are often PDF files.', target: [2], max: 1, start: 'network', hint: 'Add filetype:pdf to your word.', why: 'filetype: finds reports, plans and price lists that nobody links to from a normal page.', ans: 'network filetype:pdf' },
      { goal: 'List the pages where people can <b>log in</b> to Ferrous Foods. Remove the band.', target: [3, 4], max: 2, start: 'ferrous login', hint: 'Put a minus sign straight in front of the word you do not want: -band', why: 'You found the shop login and an old staff portal from 2020. Does anyone still look after that one?', ans: 'ferrous login -band' },
      { goal: 'A <b>portal</b> was set up years ago. Which pages mention one from <b>before 1 January 2022</b>?', target: [3, 10], max: 2, start: 'portal', hint: 'Try portal before:2022-01-01', why: 'Old pages lead to old systems. These are the ones most likely to have been forgotten.', ans: 'portal before:2022-01-01' }
    ]
  },
  'real-domain': {
    type: 'url', title: 'Who controls this address?', intro: 'Tap the part of each address that shows who controls the website.',
    urls: [
      { parts: ['https://', 'shop.', 'ferrousfoods.example', '/account', '/login'], a: 2, hint: 'Find the first single slash after https://. Then read back to the left.', why: 'The two pieces just before the first single slash are the registered name. “shop” is a subdomain, which the owner can create freely.' },
      { parts: ['https://', 'ferrousfoods.example.', 'secure-login.example', '/ferrousfoods', '/mail'], a: 2, hint: 'Anyone can put any words in front of a domain they own.', why: 'This page belongs to secure-login.example. The company’s name at the front is only decoration, a common phishing trick.' },
      { parts: ['https://', 'login.', 'ferrous-foods.example', '/ferrousfoods.example'], a: 2, hint: 'Compare it letter by letter with ferrousfoods.example.', why: 'The hyphen makes it a different domain, which anyone could have registered. This is called a lookalike domain.' }
    ]
  },
  'dns-lab': {
    type: 'lookup', title: 'DNS lab', intro: 'Ask the internet’s address book about Ferrous Foods. Choose a name and a record type, then use the answers to solve three questions.',
    names: ['ferrousfoods.example', 'www.ferrousfoods.example', 'old-shop.ferrousfoods.example', '_dmarc.ferrousfoods.example'],
    types: { A: 'the IP address of a server', MX: 'who receives the email', TXT: 'notes, such as email rules', CNAME: 'another name for a different host', NS: 'who runs the address book' },
    records: {
      'ferrousfoods.example|A': '203.0.113.10', 'ferrousfoods.example|MX': '10 mx1.mailhost.example', 'ferrousfoods.example|TXT': '"v=spf1 include:mailhost.example -all"', 'ferrousfoods.example|NS': 'ns1.dnshost.example',
      'www.ferrousfoods.example|A': '203.0.113.10',
      'old-shop.ferrousfoods.example|CNAME': 'ferrous.shophost.example\n;; warning: ferrous.shophost.example does not exist (NXDOMAIN)',
      '_dmarc.ferrousfoods.example|TXT': '"v=DMARC1; p=none; rua=mailto:reports@ferrousfoods.example"'
    },
    questions: [
      { need: 'ferrousfoods.example|MX', q: 'Which company receives the email for ferrousfoods.example?', choices: ['dnshost.example', 'mailhost.example', 'shophost.example'], a: 1, hint: 'Look up the MX record of ferrousfoods.example.', why: 'The MX record names the mail server. An attacker learns which login page to copy, so staff training should use that page as its example.' },
      { need: '_dmarc.ferrousfoods.example|TXT', q: 'Someone sends fake email from “ferrousfoods.example”. What does the company’s DMARC rule ask other mail servers to do?', choices: ['Reject it', 'Put it in the spam folder', 'Nothing special, only send reports'], a: 2, hint: 'Look up the TXT record of _dmarc.ferrousfoods.example and find “p=”.', why: 'p=none means “watch only”. It is a normal first step. The goal is p=quarantine or p=reject, which stops much of the fake email.' },
      { need: 'old-shop.ferrousfoods.example|CNAME', q: 'What is the problem with old-shop.ferrousfoods.example?', choices: ['It points to a host that no longer exists', 'It has too many visitors', 'It uses the wrong mail server'], a: 0, hint: 'Look up the CNAME record of old-shop.ferrousfoods.example.', why: 'This is a dangling record. If someone else can register the missing name at that host, they may control a page on your domain. The fix is easy: delete the old record.' }
    ]
  },
  'cert-log': {
    type: 'flags', title: 'Read a certificate log', bar: 'Certificate log: names containing “ferrousfoods”', things: 'follow-ups', thing: 'follow-up', yes: 'Follow up.', button: 'Check my follow-ups',
    intro: 'The company’s list of known systems has four entries: <b>www, shop, vpn</b> and the wildcard <b>*.ferrousfoods.example</b>. Open each year and mark every name that someone should <b>follow up</b>.',
    hint: 'There are three. Compare each name with the list, letter by letter.',
    tabs: [
      { t: '2026', rows: [['www.ferrousfoods.example', 0, 'Normal. The main site, and it is on the list.'], ['vpn.ferrousfoods.example', 0, 'Normal. It is on the list. It is an important door, so keep it up to date.'], ['ferrousfoods-login.example', 1, 'This is not a subdomain. It is a different domain that uses the company’s name, and it may be made for phishing.']] },
      { t: '2025', rows: [['*.ferrousfoods.example', 0, 'Normal. A wildcard certificate covers all subdomains, so this log does not show each name.'], ['staging-admin.ferrousfoods.example', 1, 'It is not on the list. An admin page for testing should rarely be public.'], ['shop.ferrousfoods.example', 0, 'Normal. On the list.']] },
      { t: '2021', rows: [['test-2021.ferrousfoods.example', 1, 'It is not on the list, and the last certificate is years old. Does the server still run? Who looks after it?']] }
    ],
    win: 'All three follow-ups found.', why: 'You found a forgotten test server, an unknown admin page and a possible phishing domain, without touching a single system.'
  },
  'public-or-not': {
    type: 'sort', title: 'Should the whole internet reach this?', intro: 'A search engine for devices shows these Ferrous Foods services. Which ones should be open to everyone?',
    choices: ['Fine to be public', 'Should be protected'],
    items: [
      { q: 'Port 443: the company website.', a: 0, hint: 'Who is it for?', why: 'A public website has to be public. Keep its software up to date.' },
      { q: 'Port 3389: Remote Desktop to an office computer.', a: 1, hint: 'Who needs to use it?', why: 'Remote Desktop on the open internet is a favourite way in for ransomware gangs. Put it behind a VPN or another protected gateway.' },
      { q: 'Port 5432: a customer database that asks for a password.', a: 1, hint: 'Do customers connect to the database themselves?', why: 'A password is good, but nobody outside needs to reach a database. One flaw or one leaked password would be enough.' },
      { q: 'Port 25 on the mail server: it receives email from other companies.', a: 0, hint: 'How else would email arrive?', why: 'Mail servers must accept connections from strangers to receive mail.' },
      { q: 'Port 80: the settings page of an office printer.', a: 1, hint: 'Would you miss it if the public could not see it?', why: 'It should only be reachable inside the office. Printers and cameras are often forgotten when updates are due.' }
    ]
  },
  'fix-first': {
    type: 'order', title: 'What do you fix first?', intro: 'You have five findings and one small team. Put the most urgent at the top.',
    hint: 'Ask two questions: Is someone attacking this kind of flaw right now? And how bad would it be?',
    steps: ['VPN server with a flaw that criminals are using right now', 'Customer database that the whole internet can reach, with a password', 'Unused test server with old software and no real data', 'Web server that shows its version number', 'Broken link on the contact page'],
    start: [3, 1, 4, 0, 2],
    why: 'Known attacks come first. Public lists such as CISA’s KEV catalog tell you which flaws are being used. A version number is only a small hint to attackers, and a broken link is not a security problem.'
  },
  'code-leak': {
    type: 'flags', title: 'Check a public code project', bar: 'code.example/ferrousfoods/recipe-app', things: 'leaks', thing: 'leak', yes: 'Leak.', button: 'Check my leaks', mono: true,
    intro: 'Developers sometimes publish more than they mean to. Look through this invented project and mark every line that is a <b>leak</b>.',
    hint: 'There are three leaks. One line looks like a password but is only a placeholder.',
    tabs: [
      { t: 'README', rows: [['Install with: npm install', 0, 'Normal. Everyone needs this.'], ['Questions? opensource@ferrousfoods.example', 0, 'Normal. A shared address, published on purpose.']] },
      { t: 'config.sample', rows: [['db_password = "CHANGE_ME"', 0, 'Normal. A placeholder that tells people to use their own password.']] },
      { t: 'config.live', rows: [['db_password = "invented-Pa55word"', 1, 'A real password in public code. Change it at once. Deleting the line is not enough.'], ['log_level = "info"', 0, 'Normal. A harmless setting.']] },
      { t: 'Notes', rows: [['Backups: 10.0.4.12, user backup-admin', 1, 'An internal address and an account name. They do not open a door alone, but they help someone who is already inside.']] },
      { t: 'Old versions', rows: [['“Oops, removed the payment key” (3 weeks ago)', 1, 'The key is still in the old version, where anyone can read it. Treat it as stolen: cancel it and make a new one.']] }
    ],
    win: 'All three leaks found.', why: 'Remember the order: cancel the secret first, clean up second. Tools such as Gitleaks search your own projects for secrets automatically.'
  },
  'leak-choice': {
    type: 'sort', title: 'A leak appears. What now?', intro: 'Choose the response of a good defender.',
    items: [
      { q: 'A breach alert says that 12 staff addresses were in the leak of a travel website. What do you do?', choices: ['Try the leaked passwords on our email system', 'Ask those 12 people to change any reused password, and check that two-step sign-in is on', 'Nothing, it was not our website'], a: 1, hint: 'What do people often do with one password?', why: 'People reuse passwords, and attackers know it. You can fix this without ever seeing a password.' },
      { q: 'Someone on a forum offers you the full stolen database “for research”.', choices: ['Download it and look for our company', 'Buy it, so that nobody else can', 'Do not touch it. Tell your security lead or the police'], a: 2, hint: 'Whose data is in there?', why: 'Holding or buying stolen data can be a crime and harms the victims again. Breach alert services do this job legally.' },
      { q: 'You find another company’s secret key in public code.', choices: ['Test it, so that you can prove it works', 'Report it privately, and say only where it is', 'Post it so that they hurry'], a: 1, hint: 'What would you want if it were your key?', why: 'Look for a security.txt file or a security contact on their site. Never use the key, and give them time to fix it.' }
    ]
  },
  'phish-check': {
    type: 'flags', title: 'Investigate a suspicious email', bar: 'Reported by a colleague: “Is this real?”', things: 'warning signs', thing: 'warning sign', yes: 'Warning sign.', button: 'Check my warning signs',
    intro: 'The email says it comes from Ferrous IT Support. The real company uses only <b>ferrousfoods.example</b>. Mark every <b>warning sign</b>.',
    hint: 'There are five. Two things look like proof of safety or danger, but are neither.',
    tabs: [
      { t: 'Message', rows: [['“Your mailbox closes in 2 hours. Confirm now.”', 1, 'Time pressure stops people from thinking. It is one of the most common tricks.'], ['It has the company logo at the bottom.', 0, 'Normal, and it proves nothing. Anyone can copy a picture.']] },
      { t: 'Sender', rows: [['From: Ferrous IT Support <help@ferrousfoods-login.example>', 1, 'The name is free text. The domain after the @ is not the company’s.'], ['SPF and DMARC: pass, for ferrousfoods-login.example', 0, 'It is no proof of safety. It only shows that the mail really comes from that domain, and the domain is the wrong one.']] },
      { t: 'Link', rows: [['The button says ferrousfoods.example/mail, but opens ferrousfoods-login.example/verify', 1, 'Text and target do not match. Hover over a link to see where it really goes.'], ['The page uses HTTPS.', 0, 'Normal. The connection is encrypted, but the page can still be fake.']] },
      { t: 'Domain', rows: [['ferrousfoods-login.example was registered 2 days ago.', 1, 'Brand new domains are typical for phishing. Alone this would only be a clue.'], ['The owner is “Redacted for privacy”.', 0, 'Normal. Most registrations look like this today.']] },
      { t: 'Threat feeds', rows: [['Two other companies reported the same link today.', 1, 'Independent reports from others are strong support.']] }
    ],
    win: 'All five warning signs found.', why: 'This is phishing, with high confidence. Now report the link, block the domain, warn staff, and ask whether anyone typed in a password.'
  },
  'clue-life': {
    type: 'sort', title: 'How long will this clue help you?', intro: 'After an attack you collect clues called indicators. Some are useless the next day. Which can attackers change easily?',
    choices: ['Easy to change', 'Hard to change'],
    items: [
      { q: 'The hash (digital fingerprint) of the bad file.', a: 0, hint: 'What happens to the hash if one letter in the file changes?', why: 'One tiny change gives a completely new hash. It is still useful to find exact copies.' },
      { q: 'The IP address the attack came from.', a: 0, hint: 'How long does it take to rent a new server?', why: 'Attackers switch addresses in minutes. The old address may soon belong to someone innocent.' },
      { q: 'The way they work: call the help desk, get a password reset, then turn off the backups.', a: 1, hint: 'What is harder to change, an address or a habit?', why: 'Habits and methods take real effort to change. MITRE ATT&CK is a public list of such methods.' },
      { q: 'The domain in the phishing email.', a: 0, hint: 'What does a new domain cost?', why: 'A new one costs little and takes minutes. Block it, but expect the next one.' }
    ]
  },
  'confidence': {
    type: 'sort', title: 'How sure are you?', intro: 'Choose the confidence level that the evidence supports.',
    choices: ['Low', 'Moderate', 'High'],
    items: [
      { q: 'test-2021.ferrousfoods.example is online. Evidence: DNS points to a server, a device search engine saw it yesterday, and the page opens in your browser.', a: 2, hint: 'How many separate checks are there, and how fresh are they?', why: 'Three separate, recent checks agree.' },
      { q: 'The server has a serious flaw. Evidence: it shows an old version number.', a: 1, hint: 'Could the flaw have been fixed without changing the number?', why: 'Likely, but not certain. Some systems get fixes and keep the old number. Ask the owner to check.' },
      { q: 'A certain country is behind the attack. Evidence: one IP address from that country.', a: 0, hint: 'Who can rent a server there?', why: 'Anyone can rent or hijack a server anywhere. Naming an attacker needs far more evidence, and most reports do not need it.' },
      { q: 'Five blogs say that a product was hacked. All five quote the same single post.', a: 0, hint: 'Count sources, not copies.', why: 'Five copies of one post are one source.' }
    ]
  },
  'write-up': { type: 'compose', title: 'Write your first finding', intro: 'Use the facts below to write a short finding that someone can act on. The page checks the wording as you type.' }
};
