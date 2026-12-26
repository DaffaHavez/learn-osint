/* Tools, glossary and footprint checklist. Links checked 26 December 2026. */
window.TOOLS = [
  { group: 'Domains, DNS and certificates', items: [
    ['ICANN Lookup', 'https://lookup.icann.org/', 'Registration data: when a domain was created, and with which company.'],
    ['Google Admin Toolbox Dig', 'https://toolbox.googleapps.com/apps/dig/', 'Looks up DNS records in your browser.'],
    ['crt.sh', 'https://crt.sh/', 'Searches the public certificate logs.', 'Often busy. If it shows an error, try again later.'],
    ['DNSDumpster', 'https://dnsdumpster.com/', 'Finds public DNS records and subdomains of a domain.'],
    ['MxToolbox', 'https://mxtoolbox.com/', 'Checks mail records such as MX, SPF and DMARC.'],
    ['Wayback Machine', 'https://web.archive.org/', 'Old copies of web pages, useful for finding forgotten sites.']] },
  { group: 'Exposed services', items: [
    ['Shodan', 'https://www.shodan.io/', 'Search engine for servers and devices on the internet.', 'An account is needed for most features.'],
    ['Censys', 'https://platform.censys.io/', 'Similar to Shodan, with its own scans of servers and certificates.', 'More features with an account.']] },
  { group: 'Test your own site', items: [
    ['SSL Labs', 'https://www.ssllabs.com/ssltest/', 'Tests the HTTPS setup of a server.', 'This sends traffic to the site. Results can be public unless you hide them.'],
    ['HTTP Observatory', 'https://developer.mozilla.org/en-US/observatory', 'Checks the security headers of a website.', 'This sends a request to the site.'],
    ['Internet.nl', 'https://internet.nl/', 'Tests websites and email for modern security standards.', 'This sends traffic to the site.']] },
  { group: 'Links, files and threats', items: [
    ['urlscan.io', 'https://urlscan.io/', 'Opens a page for you and shows what it loads.', 'Scans can be public. Never submit private links.'],
    ['VirusTotal', 'https://www.virustotal.com/', 'Checks links, files and hashes with many security scanners.', 'Files are shared with others. Never upload private files.'],
    ['URLhaus', 'https://urlhaus.abuse.ch/', 'A shared list of links that spread malware.', 'The links are dangerous. Read, but do not open them.'],
    ['ThreatFox', 'https://threatfox.abuse.ch/', 'A shared list of indicators from malware attacks.'],
    ['GreyNoise', 'https://viz.greynoise.io/', 'Shows whether an IP address is scanning the whole internet or may be aiming at you.'],
    ['PhishTank', 'https://phishtank.org/', 'A public collection of phishing pages.'],
    ['Report phishing to Google', 'https://safebrowsing.google.com/safebrowsing/report_phish/', 'Helps browsers to warn other people.']] },
  { group: 'Known flaws and methods', items: [
    ['CVE', 'https://www.cve.org/', 'The official list of publicly known flaws.'],
    ['NVD', 'https://nvd.nist.gov/', 'More detail about CVEs, from the US government.'],
    ['CISA KEV catalog', 'https://www.cisa.gov/known-exploited-vulnerabilities-catalog', 'Flaws that are known to be used in attacks. Fix these first.'],
    ['EPSS', 'https://www.first.org/epss/', 'Estimates how likely a flaw is to be attacked soon.'],
    ['MITRE ATT&amp;CK', 'https://attack.mitre.org/', 'A public list of how attackers work.']] },
  { group: 'Leaks and secrets', items: [
    ['Have I Been Pwned', 'https://haveibeenpwned.com/', 'Check your own address, or a domain you can prove you control, for known data leaks.'],
    ['Gitleaks', 'https://github.com/gitleaks/gitleaks', 'Free program that searches your own code for passwords and keys.'],
    ['GitHub secret scanning', 'https://docs.github.com/en/code-security/secret-scanning/introduction/about-secret-scanning', 'How GitHub warns you about secrets in your projects.'],
    ['CyberChef', 'https://gchq.github.io/CyberChef/', 'Decodes and converts text in your browser. It can also defang links.']] },
  { group: 'More advanced', items: [
    ['OWASP Amass', 'https://github.com/owasp-amass/amass', 'Free program that maps an organisation’s domains.', 'Some modes are active. Use it only within your scope.'],
    ['subfinder', 'https://github.com/projectdiscovery/subfinder', 'Free program that collects subdomains from public sources.']] },
  { group: 'Keep learning', items: [
    ['TryHackMe', 'https://tryhackme.com/', 'Hands-on security lessons on systems made for practice. Some parts are paid.'],
    ['OWASP Testing Guide', 'https://owasp.org/www-project-web-security-testing-guide/', 'The standard guide to testing websites. It begins with information gathering.'],
    ['OSINT Framework', 'https://osintframework.com/', 'A big map of OSINT tools, sorted by topic.', 'It also lists people-search tools. Stay with systems.'],
    ['Bellingcat’s toolkit', 'https://bellingcat.gitbook.io/toolkit', 'OSINT tools for journalism, if you want to see the other side of the field.'],
    ['security.txt', 'https://securitytxt.org/', 'Create a security contact file for your own website.']] }
];

window.GLOSSARY = [
  ['API key', 'A secret code that lets one program use another. Treat it like a password.'],
  ['Attack surface', 'Everything of yours that an outsider can reach.'],
  ['Attribution', 'Saying who is behind an attack. It needs very strong evidence.'],
  ['Bug bounty', 'A program in which a company invites people to report flaws, with rules and often a reward.'],
  ['Certificate log', 'A public list of the certificates that websites use for HTTPS.'],
  ['Coordinated disclosure', 'Telling a company about a flaw privately and giving it time to fix it.'],
  ['Credential stuffing', 'Trying leaked passwords from one site on many others.'],
  ['CVE', 'A public ID number for one known flaw.'],
  ['CVSS', 'A score from 0 to 10 for how severe a flaw is.'],
  ['Defang', 'To write a bad link so that it cannot be clicked, such as hxxps://bad[.]example.'],
  ['DKIM', 'A digital signature that shows an email was not changed and comes from the domain.'],
  ['DMARC', 'A rule that tells mail servers what to do with email that fails SPF and DKIM.'],
  ['DNS', 'The system that connects names such as example.com to computers.'],
  ['EPSS', 'An estimate of how likely a flaw is to be attacked in the next 30 days.'],
  ['Google dorking', 'Using search operators to find things that were published by mistake.'],
  ['Hash', 'A short digital fingerprint of a file.'],
  ['IOC', 'Indicator of compromise: a trace of an attack, such as a file hash or a domain.'],
  ['IP address', 'The number of a computer on a network.'],
  ['KEV', 'Known Exploited Vulnerabilities: a list by the US agency CISA of flaws used in attacks.'],
  ['Lookalike domain', 'A domain that looks like a real one, often used for phishing.'],
  ['OSINT', 'Open-source intelligence: answers built from information that anyone can legally see.'],
  ['Passive and active', 'Passive research reads public records. Active research sends traffic to the target.'],
  ['Penetration test', 'An attack that the owner has ordered, to find weak points.'],
  ['Phishing', 'Fake messages or pages that try to steal passwords or money.'],
  ['Port', 'A numbered door on a server. Websites normally use 443.'],
  ['RDAP and WHOIS', 'Ways to look up the registration data of a domain. RDAP is the newer one.'],
  ['Reconnaissance', 'Studying a target before an attack or a test. Also called recon.'],
  ['Scope', 'The written agreement on what you may look at, how and when.'],
  ['Shadow IT', 'Systems that staff use or set up without the IT team knowing.'],
  ['Social engineering', 'Tricking people into giving information or access.'],
  ['SPF', 'A DNS record that lists who may send email for a domain.'],
  ['Subdomain', 'A name in front of a domain, such as shop.example.com.'],
  ['Subdomain takeover', 'When an old DNS record points to an unused service and someone else claims it.'],
  ['Two-step sign-in', 'A second check when you sign in, such as a code. Also called 2FA or MFA.']
];

window.FOOTPRINT = [
  { group: 'See what others see', items: [
    ['search-name', 'Search for your own name in quotation marks, on two search engines.', 'Add your town or job. Use a private window so that the results are less personal.'],
    ['search-image', 'Run a reverse image search on your usual profile picture.', 'It shows where else the picture appears.'],
    ['leaks', 'Check your email address on <a href="https://haveibeenpwned.com/" target="_blank" rel="noopener noreferrer">Have I Been Pwned</a>.', 'If it was in a leak, change that password everywhere you used it.'],
    ['logged-out', 'Look at your social profiles while signed out.', 'This is what a stranger sees.']] },
  { group: 'Reduce it', items: [
    ['private', 'Limit who can see your posts, friends list, phone number and birthday.', 'Some networks can also limit all your old posts at once.'],
    ['old-accounts', 'Close accounts you no longer use.', 'Search your email for “welcome” and “confirm your account” to find them.'],
    ['photos', 'Check photos for street signs, school badges, tickets and window views.', 'Share holiday pictures after you are home.'],
    ['location', 'Turn off location for your camera app.', 'It is in the privacy settings of your phone.'],
    ['remove', 'Ask websites to remove your details.', 'In many countries you have a legal right to ask. Google also has a <a href="https://myactivity.google.com/results-about-you" target="_blank" rel="noopener noreferrer">removal tool</a>.']] },
  { group: 'Lock it', items: [
    ['passwords', 'Use a password manager, with a different password for each site.', 'Then one leak cannot open everything.'],
    ['two-step', 'Turn on two-step sign-in, starting with your email.', 'Your email can reset most of your other accounts.'],
    ['family', 'Agree with family and friends what they may post about you.', 'Offer them the same.']] }
];
