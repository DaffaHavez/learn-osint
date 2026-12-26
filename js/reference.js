/* Tools, glossary and footprint checklist. Links checked 26 December 2026. */
window.TOOLS = [
  { group: 'Searching', items: [
    ['Google Advanced Search', 'https://www.google.com/advanced_search', 'A form that builds operator searches for you.'],
    ['Bing', 'https://www.bing.com/', 'A second search engine, with different results.'],
    ['DuckDuckGo', 'https://duckduckgo.com/', 'A search engine that focuses on privacy.'],
    ['Google Fact Check Explorer', 'https://toolbox.google.com/factcheck/explorer', 'Search claims that fact-checkers have already looked at.']] },
  { group: 'Images and video', items: [
    ['TinEye', 'https://tineye.com/', 'Reverse image search. You can sort by oldest copy.', 'Your picture is uploaded.'],
    ['Google Lens', 'https://lens.google/', 'Search with a picture, or with one part of it.', 'Your picture is uploaded.'],
    ['Yandex Images', 'https://yandex.com/images/', 'Another image search, run by a Russian company.', 'Your picture is uploaded.'],
    ['InVID verification plugin', 'https://www.invid-project.eu/tools-and-services/invid-verification-plugin/', 'A browser add-on that splits videos into frames and helps you check them.'],
    ['FotoForensics', 'https://fotoforensics.com/', 'Shows signs of editing in a photo. The results are easy to misread, so treat them as a clue.', 'Pictures you upload are not private.'],
    ['ExifTool', 'https://exiftool.org/', 'A free program that reads metadata on your own computer, with no upload.']] },
  { group: 'Maps and places', items: [
    ['Google Earth', 'https://earth.google.com/web/', 'Satellite pictures and 3D terrain, useful for matching mountains.'],
    ['OpenStreetMap', 'https://www.openstreetmap.org/', 'A free world map made by volunteers.'],
    ['Overpass Turbo', 'https://overpass-turbo.eu/', 'Search OpenStreetMap by feature, such as every lighthouse in a region. More advanced.'],
    ['Mapillary', 'https://www.mapillary.com/app/', 'Street photos shared by the public.'],
    ['SunCalc', 'https://www.suncalc.org/', 'Shows the sun’s direction and shadow length for any place and time.'],
    ['Copernicus Browser', 'https://browser.dataspace.copernicus.eu/', 'Recent satellite pictures from the European Union’s Sentinel satellites.']] },
  { group: 'Websites and domains', items: [
    ['ICANN Lookup', 'https://lookup.icann.org/', 'Registration data: when a domain was created, and with which company.'],
    ['Google Admin Toolbox Dig', 'https://toolbox.googleapps.com/apps/dig/', 'Looks up DNS records in your browser.'],
    ['crt.sh', 'https://crt.sh/', 'Searches the public logs of website certificates.', 'Often busy. If it shows an error, try again later.'],
    ['Wayback Machine', 'https://web.archive.org/', 'Old copies of web pages. You can also save a page today.'],
    ['urlscan.io', 'https://urlscan.io/', 'Opens a page for you and shows what it loads.', 'Scans can be public. Never submit private links.'],
    ['VirusTotal', 'https://www.virustotal.com/', 'Checks links and files with many security scanners.', 'Files are shared with others. Never upload private files.']] },
  { group: 'Companies and public records', items: [
    ['UK Companies House', 'https://find-and-update.company-information.service.gov.uk/', 'The official company register of the United Kingdom.'],
    ['SEC EDGAR search', 'https://www.sec.gov/edgar/search/', 'Reports filed by companies in the United States since 2001.'],
    ['GLEIF LEI Search', 'https://search.gleif.org/', 'Worldwide ID numbers for companies, and who owns whom.'],
    ['ICIJ Offshore Leaks', 'https://offshoreleaks.icij.org/', 'Offshore companies from leaked files. Being listed does not mean wrongdoing.'],
    ['OCCRP Aleph Pro', 'https://aleph.occrp.org/', 'An archive of public records for investigative reporters.', 'You must apply for access.']] },
  { group: 'Your own safety and notes', items: [
    ['Have I Been Pwned', 'https://haveibeenpwned.com/', 'Check whether your own email address was in a data leak.'],
    ['Google: Results about you', 'https://myactivity.google.com/results-about-you', 'Ask Google to remove search results that show your contact details.', 'Needs a Google account. Not available in every country.'],
    ['Cover Your Tracks', 'https://coveryourtracks.eff.org/', 'Shows how easily websites can recognise your browser.'],
    ['Surveillance Self-Defense', 'https://ssd.eff.org/', 'Clear guides to online safety, from the EFF.'],
    ['Zotero', 'https://www.zotero.org/', 'Free program for saving and organising sources.']] },
  { group: 'Keep learning', items: [
    ['Bellingcat’s toolkit', 'https://bellingcat.gitbook.io/toolkit', 'A large, maintained list of tools with guides.'],
    ['Bellingcat guides', 'https://www.bellingcat.com/category/resources/', 'Case studies and how-to articles.'],
    ['Verification Handbook', 'https://datajournalism.com/read/handbook/verification-3', 'A free book on checking online content.'],
    ['GIJN resource centre', 'https://gijn.org/resource/', 'Guides for investigative journalists, in many languages.'],
    ['Berkeley Protocol', 'https://www.ohchr.org/en/publications/policy-and-methodological-publications/berkeley-protocol-digital-open-source', 'United Nations guidance for open-source investigations.'],
    ['Global Center for Journalism & Trauma', 'https://gcjt.org/', 'Help with the emotional side of difficult material.']] }
];

window.GLOSSARY = [
  ['Archive', 'A saved copy of a web page from a certain date.'],
  ['Attribution', 'Saying who is behind something. It needs strong evidence, because mistakes hurt people.'],
  ['Bot', 'An account run by a program. Hard to prove from the outside.'],
  ['Certificate log', 'A public list of the certificates that websites use for encrypted connections.'],
  ['Circular reporting', 'When many sources repeat one source, so it looks as if they all agree.'],
  ['Confidence level', 'How sure you are, for example low, moderate or high, and why.'],
  ['Digital footprint', 'Everything about you that can be found online.'],
  ['DNS', 'The system that connects names such as example.com to computers. Short for Domain Name System.'],
  ['Domain', 'The main name of a website, such as example.com.'],
  ['Doxxing', 'Publishing someone’s private details to harm or scare them. Never do this.'],
  ['EXIF', 'A common kind of metadata inside photo files.'],
  ['Geolocation', 'Working out where a photo or video was made.'],
  ['Lateral reading', 'Leaving a page to see what other sources say about it.'],
  ['Metadata', 'Data about data, such as the time and camera of a photo.'],
  ['Misinformation', 'False information shared by people who believe it. When it is shared on purpose to deceive, it is called disinformation.'],
  ['Operator', 'A small addition that narrows a search, such as site: or a minus sign.'],
  ['OSINT', 'Open-source intelligence: answers built from information that anyone can legally see.'],
  ['Phishing', 'Fake messages or pages that try to steal passwords or money.'],
  ['Primary source', 'The original, such as the report itself and not an article about it.'],
  ['Provenance', 'Where something came from, and how it reached you.'],
  ['RDAP', 'The modern replacement for WHOIS.'],
  ['Reverse image search', 'Searching with a picture to find copies of it.'],
  ['Social engineering', 'Tricking people into giving information or access. Not OSINT.'],
  ['Two-step sign-in', 'A second check when you sign in, such as a code. Also called 2FA.'],
  ['Verification', 'Checking whether something is true, using independent evidence.'],
  ['WHOIS', 'The older name for the public registration data of a domain.']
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
