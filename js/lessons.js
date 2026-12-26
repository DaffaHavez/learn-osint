/* Lessons. A part is either HTML text or { ex: exercise id }. */
window.LESSONS = [
  { id: 'what-is-osint', title: 'What security OSINT is', mins: 4, goal: 'Explain how attackers and defenders use the same public information.',
    parts: [`<h2>See yourself from the outside</h2>
<p><b>OSINT</b> is short for <b>open-source intelligence</b>: answers built from information that anyone can legally see. “Open source” means the <em>source</em> is open. It has nothing to do with open-source software.</p>
<p>Before an attack, criminals often study a target from the outside. Which websites does it have? Which software? Which old server did everyone forget? This is called <b>reconnaissance</b>, or <b>recon</b>.</p>
<p>Defenders can do the same research <b>first</b>, and close the gaps. That is what you will learn here.</p>
<h2>Who uses it</h2>
<ul><li><b>Security teams</b> find what their own company shows to the world.</li><li><b>Penetration testers</b> plan a test that a company has ordered.</li><li><b>Threat analysts</b> follow phishing sites and criminal groups.</li><li><b>Bug bounty hunters</b> report flaws to companies that invite them to look.</li></ul>
<h2>Passive and active</h2>
<div class="pair"><div><h3>Passive</h3><p>You read what others have already collected: public logs, archives, search engines. The target’s systems do not notice you.</p></div><div><h3>Active</h3><p>You send something to the target’s systems, such as a port scan. This needs permission.</p></div></div>
<p>This course stays <b>passive</b>.</p>`, { ex: 'osint-or-not' }],
    take: ['Attackers look first, so defenders should too.', 'Passive means you read. Active means you touch.', 'No passwords, no tricks, no break-ins.'],
    quiz: [
      { q: 'Why should a company do OSINT on itself?', choices: ['To see and fix what attackers could find', 'To spy on its staff', 'To replace its firewall'], a: 0, hint: 'Who else is looking?', why: 'You can only protect what you know about.' },
      { q: 'Which of these is active?', choices: ['Reading a certificate log', 'Scanning a server’s ports', 'Looking at an archived page'], a: 1, hint: 'Which one sends traffic to the target?', why: 'A scan touches the target’s systems, so it needs permission.' }
    ] },

  { id: 'law-and-scope', title: 'Law, scope and permission', mins: 5, goal: 'Know what you may do, and when to stop.',
    parts: [`<h2>Permission is what makes it legal</h2>
<p>Security work and crime can use the same tools. The difference is <b>permission from the owner, in writing</b>. The document that says what you may do is called the <b>scope</b>.</p>
<p>A good scope names:</p>
<ul><li><b>What:</b> which domains and systems</li><li><b>How:</b> which methods are allowed and which are not</li><li><b>When:</b> the start and end date</li><li><b>Who:</b> the person to call if you find something serious</li></ul>`, { ex: 'scope-check' }, `<h2>The law in short</h2>
<ul><li>Getting into a system without permission is a crime in many countries, even if you break nothing and even if the door was open.</li><li>In some countries scanning can cause legal trouble too.</li><li>Names, email addresses and leaked data are personal data. Privacy laws such as the GDPR can apply, even when the data is public.</li><li>Buying or keeping stolen data can be a crime.</li></ul>
<h2>Practise legally</h2>
<p>Use your <b>own</b> domain, training sites made for this, or a <b>bug bounty</b> program, where a company publishes rules and invites people to look. Read the rules before you start.</p>
<p class="note"><b>Systems, not people.</b> This course looks at companies’ systems. Do not collect private details about staff, and never help anyone to find or follow a person. Laws differ between countries, and this is not legal advice.</p>`],
    take: ['Get permission in writing first.', 'If it is not in scope, ask.', 'Found a way in? Report it, and do not use it.'],
    quiz: [
      { q: 'A server has no password at all. May you look around inside?', choices: ['Yes, it is open', 'No, not without permission', 'Yes, if you tell them later'], a: 1, hint: 'Does an unlocked house belong to everyone?', why: 'An open door is not an invitation. Report it and stay out.' },
      { q: 'You have no company to practise on. What is a legal choice?', choices: ['A random small shop', 'A bug bounty program, within its rules', 'Your school, as a surprise'], a: 1, hint: 'Who has invited you?', why: 'These companies have given permission in public, with clear limits.' }
    ] },

  { id: 'safe-setup', title: 'A safe way to work', mins: 5, goal: 'Handle bad links, files and leaked data without causing harm.',
    parts: [`<h2>Set up your workspace</h2>
<ul><li>Use a separate browser profile for research, not signed in to personal accounts.</li><li>Keep your system up to date, and use a password manager with two-step sign-in.</li><li>Leave malware files alone. Studying them needs an isolated lab and training.</li></ul>
<h2>Handle links with gloves</h2>
<p><b>Defang</b> bad links before you write them down, so that nobody clicks them by accident:</p>
<p><code>https://bad-site.example</code> becomes <code>hxxps://bad-site[.]example</code></p>
<h2>Look up, don’t upload</h2>
<p>Many free tools show what you give them to other users. Ask for the <b>hash</b> of a file, its digital fingerprint, instead of uploading the file. Before you scan a link, check it for private codes or email addresses.</p>
<h2>Keep good notes</h2>
<p>For each finding write down <b>what</b> you saw, <b>where</b>, <b>when</b> (with the time zone) and <b>how</b> you found it, and take a screenshot. Hide passwords and personal data in your screenshots.</p>`, { ex: 'safe-setup' }],
    take: ['Defang links.', 'Look up the hash before you upload a file.', 'Your notes can leak too. Keep secrets out of them.'],
    quiz: [
      { q: 'Which one is defanged?', choices: ['https://evil.example', 'hxxps://evil[.]example', 'www.evil.example'], a: 1, hint: 'Which one can’t be clicked?', why: 'hxxps and [.] stop programs from turning it into a link.' },
      { q: 'Why look up a hash instead of uploading the file?', choices: ['It is faster to type', 'It does not reveal the file’s content', 'It removes the virus'], a: 1, hint: 'What do other people learn from it?', why: 'The hash identifies a known file without sharing what is in it.' }
    ] },

  { id: 'attack-surface', title: 'Mapping the attack surface', mins: 5, goal: 'Follow a clear method from first domain to finished list.',
    parts: [`<h2>Everything that can be reached</h2>
<p>A company’s <b>attack surface</b> is everything an outsider can reach: websites, login pages, mail, cloud storage, office devices, and accounts at other services.</p>
<p>The biggest risk is often what nobody remembers: the test server from 2021, the shop that was closed, the site of a company that was bought. This is called <b>shadow IT</b> when the IT team never knew about it.</p>
<h2>Start with one domain and grow</h2>
<ol class="steps"><li>Main domain: <code>ferrousfoods.example</code></li><li>Subdomains: <code>shop.</code>, <code>vpn.</code>, <code>test-2021.</code></li><li>Servers behind them: IP addresses and hosting companies</li><li>Software on them, and who looks after it</li></ol>
<p>Then check <b>ownership</b>. A name that looks right may belong to someone else, and one server may host hundreds of other companies.</p>`, { ex: 'cycle-order' }, `<h2>Your main result is a list</h2>
<div class="scroll"><table><thead><tr><th>Name</th><th>What it is</th><th>Owner</th><th>Last checked</th></tr></thead><tbody><tr><td><code>shop.</code></td><td>Online shop</td><td>Sales</td><td>4 March</td></tr><tr><td><code>test-2021.</code></td><td>Unknown</td><td>Nobody yet</td><td>4 March</td></tr></tbody></table></div>
<p>The row without an owner is the one to worry about.</p>`],
    take: ['You can’t protect what you don’t know about.', 'Check who owns it before you judge it.', 'Every system needs an owner.'],
    quiz: [
      { q: 'What is an attack surface?', choices: ['The number of attacks last year', 'Everything an outsider can reach', 'The front page of a website'], a: 1, hint: 'Think of all doors and windows, not only the front door.', why: 'It includes forgotten systems and services run by others.' },
      { q: 'You find ferrous-foods.example. What comes first?', choices: ['Add it to the list as ours', 'Check who owns it', 'Report a weak point in it'], a: 1, hint: 'Look at the hyphen.', why: 'It could belong to another company, or to a criminal. Ownership comes before everything else.' }
    ] },

  { id: 'search-operators', title: 'Searching like a defender', mins: 6, goal: 'Use search operators to find what your own company shows by mistake.',
    parts: [`<h2>Search engines see more than you think</h2>
<p>They find old PDFs, forgotten login pages and files that nobody meant to publish. <b>Operators</b> narrow the search. Write them with <b>no space</b> after the colon.</p>
<div class="scroll"><table><thead><tr><th>Write this</th><th>To get this</th></tr></thead><tbody>
<tr><td><code>"internal use only"</code></td><td>These words, in this order</td></tr>
<tr><td><code>site:example.com</code></td><td>One domain and its subdomains</td></tr>
<tr><td><code>filetype:pdf</code></td><td>One kind of file</td></tr>
<tr><td><code>-www</code></td><td>No results with this word</td></tr>
<tr><td><code>before:2022-01-01</code></td><td>Pages from before a date</td></tr>
<tr><td><code>after:2025-06-01</code></td><td>Pages from after a date</td></tr></tbody></table></div>
<p>Google explains them on its <a href="https://support.google.com/websearch/answer/2466433" target="_blank" rel="noopener noreferrer">help page</a>. In security this kind of search is often called <b>Google dorking</b>.</p>`, { ex: 'search-lab' }, `<h2>When you find something</h2>
<ul><li>Is it <b>your own</b> company? Take the file off the server first. Then ask the search engine to remove the result.</li><li>Is it <b>someone else’s</b> private file? Do not open, save or share it. Tell the owner.</li></ul>
<p>Read job adverts and help pages too. “You will run our <em>Brand X</em> firewall” tells an attacker which flaws to study.</p>`],
    take: ['Search your own domain regularly.', 'Quotation marks, site: and filetype: do most of the work.', 'Remove the file, not only the search result.'],
    quiz: [
      { q: 'Which search finds PDF files on your own domain?', choices: ['site: example.com filetype: pdf', 'site:example.com filetype:pdf', 'example.com "pdf"'], a: 1, hint: 'Look at the spaces.', why: 'The operator and its value must touch.' },
      { q: 'A private file of yours is in the search results. What comes first?', choices: ['Take the file off the server', 'Wait for it to disappear', 'Rename the web page'], a: 0, hint: 'The search engine only points to it.', why: 'As long as the file is online, anyone with the link can open it.' }
    ] },

  { id: 'domains-and-dns', title: 'Domains, DNS and certificates', mins: 8, goal: 'Find a company’s systems by reading public records.',
    parts: [`<h2>Read the address first</h2>
<p>Find the first single slash after <code>https://</code> and read back to the left. The last two pieces, such as <code>example.com</code>, show who controls the site. Some countries use three, such as <code>example.co.uk</code>.</p>`, { ex: 'real-domain' }, `<h2>Registration data</h2>
<p><b>RDAP</b>, the modern version of <b>WHOIS</b>, shows when a domain was registered and with which company. The owner’s name is usually hidden, and that is normal.</p>
<h2>DNS: the internet’s address book</h2>
<p>DNS tells computers where to find a name. It also tells you which services a company uses. Three kinds of record protect its email: <b>SPF</b> lists who may send for the domain, <b>DKIM</b> signs each message, and <b>DMARC</b> says what to do with mail that fails.</p>`, { ex: 'dns-lab' }, `<h2>Certificate logs</h2>
<p>Almost every HTTPS website needs a certificate, and almost all certificates are written in <b>public logs</b>. That makes the logs one of the best ways to find forgotten subdomains and fake sites.</p>`, { ex: 'cert-log' }],
    take: ['DNS and certificate logs are public by design.', 'Delete DNS records you no longer use.', 'Watch the logs for names that look like yours.'],
    quiz: [
      { q: 'Why are certificate logs useful to a defender?', choices: ['They show passwords', 'They list names that got a certificate, even forgotten ones', 'They block attackers'], a: 1, hint: 'What is written in the log?', why: 'You see your own forgotten systems, and lookalike domains made by others.' },
      { q: 'Which DMARC rule stops the most fake email?', choices: ['p=none', 'p=reject', 'p=mail'], a: 1, hint: 'Which word says no?', why: 'p=reject asks other servers to refuse mail that fails. Check your reports first, so that you do not block your own mail.' }
    ] },

  { id: 'exposed-services', title: 'Exposed services and known flaws', mins: 7, goal: 'Judge what should not be public, and what to fix first.',
    parts: [`<h2>Search engines for devices</h2>
<p><b>Shodan</b> and <b>Censys</b> scan the whole internet and store what they find. You search their records, so you do not scan anything yourself. They show open <b>ports</b> (numbered doors on a server), the software behind them, and when it was last seen.</p>
<p>Start with your own IP addresses. Remember that the data can be days or weeks old.</p>`, { ex: 'public-or-not' }, `<h2>Is there a known flaw?</h2>
<p>Public flaws get a number called a <b>CVE</b>, such as CVE-year-number. There are far too many to fix at once, so ask:</p>
<dl class="defs"><dt>Is it being attacked now?</dt><dd>The <b>KEV</b> catalog from the US agency CISA lists flaws that are known to be used in attacks.</dd>
<dt>Is it likely to be attacked soon?</dt><dd><b>EPSS</b> gives each flaw a probability for the next 30 days.</dd>
<dt>How bad could it be?</dt><dd><b>CVSS</b> gives a severity score from 0 to 10. High does not always mean urgent.</dd>
<dt>Does it matter here?</dt><dd>What does this system hold, and who can reach it?</dd></dl>`, { ex: 'fix-first' }, `<p class="note">Do not try out a flaw to “prove” it, unless your written scope says so. A version number and a clear note are enough for the owner to check.</p>`],
    take: ['If the public does not need it, close it.', 'Fix flaws that are under attack first.', 'An old version number is a clue, not proof.'],
    quiz: [
      { q: 'What does the KEV catalog tell you?', choices: ['Which flaws are being used in attacks', 'Which companies were hacked', 'Which passwords leaked'], a: 0, hint: 'K stands for known, E for exploited.', why: 'It stands for Known Exploited Vulnerabilities, and it is a good place to start.' },
      { q: 'Shodan shows an open database, last seen three weeks ago. What do you say?', choices: ['The database is open today', 'It was reachable three weeks ago and needs checking now', 'Shodan is wrong'], a: 1, hint: 'How old is the information?', why: 'Give the date of the data, and ask the owner to check the present.' }
    ] },

  { id: 'leaks', title: 'Leaked passwords and secrets', mins: 6, goal: 'Find and close leaks without touching stolen data.',
    parts: [`<h2>Old leaks open new doors</h2>
<p>When a website is hacked, its passwords often end up in criminal hands. Attackers then try them everywhere. This is called <b>credential stuffing</b>, and it works because people reuse passwords.</p>
<p><b>Have I Been Pwned</b> tells you whether an address was in a known leak. If you can prove that you control a domain, it can show you the affected addresses on it. It does not show you the passwords next to the addresses.</p>`, { ex: 'leak-choice' }, `<h2>Secrets in public code</h2>
<p>Developers share code on sites such as GitHub. Passwords and <b>API keys</b> sometimes slip in, and bots find them within minutes. Deleting the line does not help, because old versions stay visible.</p>`, { ex: 'code-leak' }, `<h2>Other places to check</h2>
<ul><li>Cloud storage that is set to “public”</li><li>Shared documents and boards that anyone with the link can open</li><li>Photos of the office with passwords or badges in them</li></ul>
<p>Your own accounts matter as well. <a href="#/footprint">Check your own footprint</a> with our list.</p>`],
    take: ['Cancel the secret first, clean up second.', 'Never test a leaked password.', 'Two-step sign-in makes most leaked passwords useless.'],
    quiz: [
      { q: 'A key was published by mistake and deleted after five minutes. Is it safe?', choices: ['Yes, five minutes is short', 'No, cancel it and make a new one', 'Yes, if nobody complains'], a: 1, hint: 'Who watches public code all day?', why: 'Bots copy secrets very quickly, and the old version may still be there.' },
      { q: 'What stops credential stuffing best?', choices: ['Changing the logo', 'Different passwords plus two-step sign-in', 'A longer user name'], a: 1, hint: 'Why does one leak open many doors?', why: 'Then a password from one site is useless on the next.' }
    ] },

  { id: 'phishing-and-threats', title: 'Phishing and threat intelligence', mins: 7, goal: 'Investigate a suspicious email and use what others already know.',
    parts: [`<h2>Take the email apart</h2>
<ol class="steps"><li><b>Sender:</b> read the domain after the @, not the name.</li><li><b>Link:</b> hover, do not click. Does the text match the target?</li><li><b>Domain:</b> how old is it? Does it look like one of yours?</li><li><b>Reports:</b> have others seen it?</li></ol>
<p>Services such as <b>urlscan.io</b> open a page for you and show a picture of it. <b>VirusTotal</b> asks many security scanners at once. “Nothing found” does not mean safe, because a new phishing page is unknown to everyone for the first few hours.</p>`, { ex: 'phish-check' }, `<h2>Clues that defenders share</h2>
<p>An <b>indicator of compromise</b> (IOC) is a trace of an attack: a file hash, an IP address, a domain. Public feeds such as URLhaus and ThreatFox share them, so that one company’s bad day helps the next one.</p>
<p>Always note the date. An IP address that was bad last month may belong to someone else today.</p>`, { ex: 'clue-life' }, `<p class="note"><b>Do not hit back.</b> Do not reply to criminals, log in to their pages or attack their servers. Report the link to the provider, the copied company and your national cyber security centre.</p>`],
    take: ['Read the domain, not the name.', '“Nothing found” is not “safe”.', 'Methods last longer than addresses.'],
    quiz: [
      { q: 'VirusTotal shows 0 warnings for a link in a strange email. What does that mean?', choices: ['The link is safe', 'No scanner knows it as bad yet', 'VirusTotal is broken'], a: 1, hint: 'How old might the page be?', why: 'New phishing pages often have no warnings. Look at the other evidence.' },
      { q: 'An email passes SPF, DKIM and DMARC. Can it still be phishing?', choices: ['Yes', 'No'], a: 0, hint: 'Criminals own domains too.', why: 'The checks prove the domain, not good intentions. A criminal can set them up for a lookalike domain.' }
    ] },

  { id: 'reporting', title: 'Reporting what you found', mins: 6, goal: 'Write a finding that gets fixed.',
    parts: [`<h2>Four things every finding needs</h2>
<ol class="steps"><li><b>What</b> you found, in one sentence</li><li><b>How you know,</b> with the date, so that others can check it</li><li><b>Why it matters</b> to this company</li><li><b>What to do next,</b> and who should do it</li></ol>
<h2>Say how sure you are</h2>
<div class="levels"><div><h3>High</h3><p>Several separate, recent checks agree.</p></div><div><h3>Moderate</h3><p>Good evidence, but with a gap or some reasoning of your own.</p></div><div><h3>Low</h3><p>One weak or old source. A lead to check, not a finding.</p></div></div>
<p>Keep two questions apart: how <b>sure</b> are you, and how <b>serious</b> is it? A finding can be certain and harmless.</p>`, { ex: 'confidence' }, { ex: 'write-up' }, `<h2>Telling another company</h2>
<p>If you come across a problem at another company, this is called <b>responsible</b> or <b>coordinated disclosure</b>:</p>
<ul><li>Look for <code>/.well-known/security.txt</code> or a security contact on their site.</li><li>Write privately. Say what and where, without the secret itself.</li><li>Give them time to fix it before you talk about it.</li><li>Never demand money. That can look like blackmail, and it can be a crime.</li></ul>`],
    take: ['Finding, evidence, impact, next step.', 'Sure and serious are two different things.', 'Report privately, and never demand money.'],
    quiz: [
      { q: 'Which finding is most useful?', choices: ['“Security is terrible.”', '“test-2021 is online with an old login page (seen 4 March). Nobody owns it. Please switch it off or name an owner.”', '“We may be hacked!!”'], a: 1, hint: 'Which one can someone act on today?', why: 'It says what, when, why it matters and what to do.' },
      { q: 'Where should you look first for a company’s security contact?', choices: ['Its security.txt file', 'A director’s private profile', 'A public forum'], a: 0, hint: 'Which one was made for this?', why: 'security.txt is a standard place for exactly this information.' }
    ] }
];
