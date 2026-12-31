window.KCS = window.KCS || {};
window.KCS.en = {
meta: { title: 'Kriala Group — case study · Saba', desc: 'How Saba founded and built the Tbilisi cleaning company Kriala Group from zero: business, brand, print, uniforms, social media, domain and email, and the website krialagroup.online.' },
ui: { kicker: 'Case study', brand: 'Kriala Group', skip: 'Skip to content', chapters: 'Chapters', language: 'Language', toDark: 'Switch to dark mode', toLight: 'Switch to light mode', drag: 'Drag to compare', embedTitle: 'krialagroup.online, live' },
body: `
<section class="hero" id="top" data-no="00">
 <div class="wrap">
  <div class="hero__grid">
   <div>
    <p class="eyebrow">Case study · Founder project · 2026</p>
    <h1>Kriala Group: a cleaning company I built <em>from zero</em>.</h1>
    <p class="lead">I came up with the business, named it and drew the brand. Then I made the print, the uniforms, the social pages, the domain and email, and the website <a href="https://krialagroup.online/" target="_blank" rel="noopener noreferrer">krialagroup.online</a>. I designed every screen and built it with Claude as my AI pair programmer, then tested it with about ten people and kept changing it until it felt right.</p>
    <ul class="role" aria-label="My roles">
     <li>Founder &amp; CEO</li><li>Brand designer</li><li>Product designer</li><li>UX/UI designer</li><li>Web designer</li><li>Front-end developer (AI-assisted, building with Claude through prompting)</li>
    </ul>
    <div class="cta"><a class="btn" href="https://krialagroup.online/" target="_blank" rel="noopener noreferrer">Open the live site ↗</a><a class="btn btn--line" href="#ch-website">See the website story</a></div>
   </div>
   <div class="hero__art">
    {{site:desk-home|The Kriala Group home page with the hand-drawn house you can click room by room}}
    <div class="float">{{site:phone-home|The same home page on a phone}}</div>
   </div>
  </div>
  <dl class="meta">
   <div><dt>Roles</dt><dd>Everything: business, brand, print, social, product, UX/UI, front-end</dd></div>
   <div><dt>Tools</dt><dd>Claude (AI pair programming), HTML/CSS/JS, Cloudflare, Google Apps Script, Brevo, Canva (logo ideas), Playwright, Lighthouse</dd></div>
   <div><dt>Timeline</dt><dd>16 Dec 2026: first draft · 21 Dec: live · 31 Dec: full quality round</dd></div>
   <div><dt>Languages</dt><dd>Georgian (main) · English · Russian</dd></div>
   <div><dt>Platforms</dt><dd>Phone, tablet and desktop · light and dark · Chromium and Firefox</dd></div>
  </dl>
  <div class="nums" aria-label="Real numbers">
   <div class="num"><b data-n="10" data-s="">~10</b><span>people tested it: friends and early users</span></div>
   <div class="num"><b data-n="14">14</b><span>design rounds of the website</span></div>
   <div class="num"><b data-n="55" data-s="+">55+</b><span>saved versions on GitHub since going live</span></div>
   <div class="num"><b>3 × 2</b><span>languages × themes (light and dark)</span></div>
   <div class="num"><b data-n="21">21</b><span>live pages (7 pages in 3 languages)</span></div>
   <div class="num"><b>48 → 94</b><span>phone speed score, home page (Lighthouse)</span></div>
   <div class="num"><b>220/220</b><span>automated customer journeys passed on the live site</span></div>
   <div class="num"><b data-n="40" data-s="+">40+</b><span>brand pieces: logos, print, social, uniforms</span></div>
  </div>
 </div>
</section>

<section class="ch" id="ch-founder" data-no="01">
 <div class="wrap">
  <div class="ch__head"><div class="ch__no" aria-hidden="true">01</div><div><p class="eyebrow">The founder story</p><h2>Why a designer starts a cleaning company</h2></div></div>
  <div class="cols">
   <div>
    <p class="lead">Kriala Group is my own company. It was registered with its own team and professional equipment, but it had nothing online: no site, no pages, no name people could search for. Customers came only by word of mouth.</p>
    <p>I studied product design and UX/UI at ComSchool. This was my chance to use all of it on something real that I own. I didn't want to hand over a nice mockup. I wanted a business that a stranger in Tbilisi can find, trust and book in under a minute, in their own language.</p>
    <p>I made every decision myself, from the name and the colours to the order of the steps in the booking form. Claude wrote the code from my prompts. I reviewed every version, tested it on my phone and laptop and with friends, and asked for changes until it worked the way I wanted.</p>
   </div>
   <div class="card">
    <span class="tag">The name</span>
    <h3>From “წკრიალა” to Kriala Group</h3>
    <p>“წკრიალა” (tskriala) is Georgian for something sparkling, squeaky clean. The working names were Tskriala, Kriala, Kriano, Krialux, Elvarisi and Natelisi. I chose <b>Kriala Group</b>: it's short, easy to say in Georgian, English and Russian, and still clearly comes from the Georgian word.</p>
    <p>In Georgian I first wrote “კრიალა გრუპი” and then corrected it to <b>კრიალა ჯგუფი</b>, the proper Georgian word for “group”.</p>
   </div>
  </div>
 </div>
</section>

<section class="ch ch--alt" id="ch-business" data-no="02">
 <div class="wrap">
  <div class="ch__head"><div class="ch__no" aria-hidden="true">02</div><div><p class="eyebrow">The business</p><h2>What Kriala does, for whom, where</h2></div></div>
  <div class="cols--3 cols">
   <div class="card"><span class="tag">Services · 8</span><h3>Homes, renovations, offices</h3><ul class="ticks"><li>Apartment cleaning</li><li>Post-renovation cleaning</li><li>After-party / event cleaning</li><li>Windows</li><li>Balcony</li><li>Carpets</li><li>Commercial spaces</li><li>Lawn mowing</li></ul></div>
   <div class="card"><span class="tag">Area</span><h3>Tbilisi and around</h3><p>Tbilisi, Mtskheta, Kojori, Jokhori and Tabakhmela. Open 24/7: we take jobs at any hour, and the price can change for unusual times.</p><p class="muted small">The hours were first shown as 07:00–02:00 and later changed to 24/7 everywhere, including in Google (see chapter 09).</p></div>
   <div class="card"><span class="tag">Prices</span><h3>“From” prices, honestly</h3><p>Prices are by square metre. Post-renovation is from 10 ₾/m² (minimum 300 ₾) and an apartment from 5 ₾/m² (minimum 150 ₾). The other services show starting prices. The final price is confirmed after we see the space, and payment is after the work.</p></div>
  </div>
  <div class="gap"></div>
  <div class="cols--wide cols">
   <figure class="shot">{{site:desk-services|The services page: eight hand-drawn service cards}}</figure>
   <div class="card"><span class="tag">How booking works</span><h3>Five steps, then a real person calls</h3><ul class="ticks"><li>Pick the space: apartment, house or office, then the rooms.</li><li>Pick a service and extras.</li><li>Pick a day and time, including late hours.</li><li>Leave a name, a phone and an email. Both are checked for real formats.</li><li>Get an estimate and a confirmation email in your language. The request lands in my Google Sheet, my inbox and my private CRM.</li></ul></div>
  </div>
 </div>
</section>

<section class="ch" id="ch-research" data-no="03">
 <div class="wrap">
  <div class="ch__head"><div class="ch__no" aria-hidden="true">03</div><div><p class="eyebrow">Research</p><h2>What I learned before I drew anything</h2></div></div>
  <div class="cols">
   <div>
    <h3>The market in Tbilisi</h3>
    <p>People in Tbilisi and Batumi book cleaning through companies or private cleaners they find through recommendations and social media. The price depends on the area and the type of cleaning, and post-renovation cleaning costs more. <span class="src">(<a href="https://madloba.info/en/faq/home-services-and-repairs/cleaning-services-in-tbilisi-and-batumi/" target="_blank" rel="noopener noreferrer">Madloba</a>)</span></p>
    <p>That matched Kriala's own history: all work came from word of mouth. So the site has to do the job a recommendation does. It has to build trust fast.</p>
    <h3>Georgia is online, and on phones</h3>
    <p>In 2024, 91.5% of Georgian households had internet access (94.5% in cities, 87.5% in villages). <span class="src">(<a href="https://geostat.ge/index.php/en/single-news/3245" target="_blank" rel="noopener noreferrer">Geostat</a>, confirmed by <a href="https://freedomhouse.org/country/georgia/freedom-net/2024" target="_blank" rel="noopener noreferrer">Freedom House</a>)</span> In 2025 it was 92.0%. <span class="src">(<a href="https://gbc.ge/en/news/Economics-news/92-of-households-use-the-internet" target="_blank" rel="noopener noreferrer">GBC</a>)</span> So I designed for the phone first and checked the desktop second.</p>
   </div>
   <div>
    <h3>Why three languages</h3>
    <p>Georgian comes first. But in 2024, 56% of people in Georgia reported intermediate or advanced Russian, and only 17% none at all. <span class="src">(<a href="https://caucasusbarometer.org/en/cb2024ge/KNOWRUS" target="_blank" rel="noopener noreferrer">Caucasus Barometer 2024</a>)</span> English is growing: the share with no basic English fell from 73% in 2009 to 58% in 2019. <span class="src">(<a href="https://crrc-caucasus.blogspot.com/2019/09/young-people-are-learning-english-in.html" target="_blank" rel="noopener noreferrer">CRRC</a>)</span> Tbilisi also has many expats and visitors. Russian and English widen the audience without hurting the Georgian site.</p>
    <h3>Trust signals</h3>
    <p>97% of consumers read reviews when they look at local businesses. <span class="src">(<a href="https://www.brightlocal.com/research/local-consumer-review-survey/" target="_blank" rel="noopener noreferrer">BrightLocal</a>)</span> Kriala is new and has <b>no public reviews yet</b>. I didn't fake any. Trust comes from other places instead: clear “from” prices, a guarantee, payment after the work, real contacts (phone, WhatsApp, Messenger, Instagram, email) and a fast, careful site.</p>
    <h3>Why dark mode</h3>
    <p>People book cleaning in the evening, often at night and on a phone. A calm dark theme is easier on the eyes then. Big sites like Housekeep support it too.</p>
   </div>
  </div>
  <div class="gap"></div>
  <h3>Seven real cleaning websites I studied (all opened and checked on 31 Dec 2026)</h3>
  <div class="tbl"><table>
   <thead><tr><th>Site</th><th>Where</th><th>What they do well</th><th>What I took</th><th>Where Kriala is better</th><th>Where Kriala is still behind</th></tr></thead>
   <tbody>
    <tr><td><b><a href="https://www.vardo.ge/" target="_blank" rel="noopener noreferrer">Vardo</a></b></td><td>Georgia</td><td>Georgian and English, a price calculator, a very wide range of services (hourly, ironing, chemical cleaning)</td><td>Clear prices per m² and a calculator on the page; my main local benchmark</td><td>Russian too; a drawn house you click room by room; a calmer premium look</td><td>Fewer services; no track record or reviews yet</td></tr>
    <tr><td><b><a href="https://www.smartcleaner.ge/" target="_blank" rel="noopener noreferrer">SmartCleaner</a></b></td><td>Georgia</td><td>Georgian, English and Russian; phone-first; daily, hourly and post-renovation cleaning</td><td>Proof that three languages are normal for Tbilisi</td><td>A guided 5-step booking with estimate and confirmation email</td><td>No hourly option yet</td></tr>
    <tr><td><b><a href="https://mistercleaner.ge/" target="_blank" rel="noopener noreferrer">MisterCleaner</a></b></td><td>Georgia</td><td>Georgian and English; a tips section; says it has worked since 2017</td><td>Helpful content builds trust; I wrote a real FAQ</td><td>Russian; dark mode; a phone speed score of 94+</td><td>Years of experience: they have them, Kriala doesn't yet</td></tr>
    <tr><td><b><a href="https://www.hometress.com/" target="_blank" rel="noopener noreferrer">Hometress</a></b></td><td>Philadelphia, USA</td><td>Flat all-in prices, a bold “Book now”, a friendly illustrated house, reviews</td><td>My design reference: the drawn house, green and sky-blue, generous spacing</td><td>No login wall: contact goes straight to call, WhatsApp or Messenger</td><td>Reviews and a longer history</td></tr>
    <tr><td><b><a href="https://www.helpling.de/" target="_blank" rel="noopener noreferrer">Helpling</a></b></td><td>Germany</td><td>A marketplace with an app and a price range up front</td><td>Show a price range before asking for details</td><td>A single trusted company instead of a marketplace</td><td>No app</td></tr>
    <tr><td><b><a href="https://www.handy.com/" target="_blank" rel="noopener noreferrer">Handy</a></b></td><td>USA</td><td>Instant booking, add-ons, a “happiness guarantee”</td><td>Extras as simple add-ons; a clear guarantee line</td><td>Local language and local contacts</td><td>No online payment or instant slot confirmation</td></tr>
    <tr><td><b><a href="https://housekeep.com/" target="_blank" rel="noopener noreferrer">Housekeep</a></b></td><td>London, UK</td><td>“Get a quote”, Trustpilot reviews, dark-mode support</td><td>A quote first, not a hard sale; dark mode done properly</td><td>A hand-drawn, warmer look</td><td>Third-party reviews</td></tr>
   </tbody>
  </table></div>
  <p class="src">Greeny (greeny.ge) was also on my list, but the site was “temporarily off” when I checked, so I left it out.</p>
  <div class="gap"></div>
  <h3>Personas <span class="tag tag--coral">Assumptions to validate</span></h3>
  <div class="cols--3 cols">
   <div class="card"><span class="tag">Assumption</span><h3>Nino, just renovated</h3><p>She owns a flat in Tbilisi, the builders have just left, and dust is everywhere. She needs post-renovation cleaning this week and wants to know a price before she calls.</p></div>
   <div class="card"><span class="tag">Assumption</span><h3>Irina, prefers Russian</h3><p>She reads Russian more easily than Georgian and books for her parents' house in Mtskheta. She wants the whole site in Russian and a WhatsApp chat instead of a form.</p></div>
   <div class="card"><span class="tag">Assumption</span><h3>Giorgi, office manager</h3><p>He runs a small office and needs regular commercial cleaning, often after hours. He wants a company that answers at night and gives a clear quote.</p></div>
  </div>
  <p class="src">These are working assumptions from the research above, not real interviews. They still need to be checked with real customers.</p>
 </div>
</section>

<section class="ch ch--alt" id="ch-define" data-no="04">
 <div class="wrap">
  <div class="ch__head"><div class="ch__no" aria-hidden="true">04</div><div><p class="eyebrow">Define</p><h2>The five problems the site had to solve</h2></div></div>
  <div class="cols--3 cols">
   <div class="card"><span class="tag">1 · Trust</span><h3>A new name nobody knows</h3><p>No reviews yet. Trust comes from craft, clear prices, payment after the work, a guarantee and real people to call.</p></div>
   <div class="card"><span class="tag">2 · Price</span><h3>“How much?” comes first</h3><p>The price shows up early, as “from” prices and a live estimate, with a clear note that the final price comes after we see the space.</p></div>
   <div class="card"><span class="tag">3 · Speed</span><h3>Booking in under a minute</h3><p>Five short steps on a phone, no account and no login, and a call, WhatsApp or Messenger button on every screen.</p></div>
   <div class="card"><span class="tag">4 · Language</span><h3>Georgian first, not only</h3><p>Full Georgian, English and Russian, with correct confirmation emails in each, and no browser translating the page by mistake.</p></div>
   <div class="card"><span class="tag">5 · Reach</span><h3>Findable and openable</h3><p>Showing up in Google, Bing and Yandex, and opening in Russia too, where Cloudflare can be slow.</p></div>
   <div class="card"><span class="tag tag--mist">Success measures</span><h3>What I will track</h3><ul class="ticks"><li>Booking requests per week (Sheet + CRM)</li><li>Call, WhatsApp and Messenger taps</li><li>How many people who start booking finish it</li><li>Search visibility for “დალაგება”, “დასუფთავება”, “уборка”, “cleaning Tbilisi”</li><li>Phone speed score ≥ 90 on every page</li></ul></div>
  </div>
 </div>
</section>

<section class="ch" id="ch-brand" data-no="05">
 <div class="wrap">
  <div class="ch__head"><div class="ch__no" aria-hidden="true">05</div><div><p class="eyebrow">Brand identity</p><h2>A logo, a palette and a voice, from zero</h2></div></div>
  <h3>Logo exploration</h3>
  <p>I made four logo ideas with Canva's AI logo maker as a starting point. Claude recommended the navy line version (#4). I chose <b>#3, KG with bubbles</b>: it felt friendlier and cleaner, and it says “clean” without a cliché spray bottle. Then I had it rebuilt as a precise vector mark.</p>
  <div class="gallery gallery--sm">
   <figure>{{img:img/brand/idea-1-leaf-K-badge-blue.webp|692|700|Logo idea 1: a leaf K badge in blue}}<figcaption>Idea 1 · leaf K badge</figcaption></figure>
   <figure>{{img:img/brand/idea-2-drop-leaf-sparkle-white.webp|667|662|Logo idea 2: a drop, a leaf and a sparkle}}<figcaption>Idea 2 · drop and leaf</figcaption></figure>
   <figure>{{img:img/brand/idea-3-KG-bubbles-blue.webp|655|646|Logo idea 3: KG with bubbles, the one I chose}}<figcaption><b>Idea 3 · KG + bubbles (chosen, 17 Dec)</b></figcaption></figure>
   <figure>{{img:img/brand/idea-4-KG-line-navy.webp|668|648|Logo idea 4: a KG line mark in navy}}<figcaption>Idea 4 · KG line (Claude's pick)</figcaption></figure>
  </div>
  <div class="gap"></div>
  <div class="cols">
   <div class="card">
    <span class="tag">Final mark</span><h3>K in royal blue, G in green, a sparkle and bubbles</h3>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:12px 0">
     <div style="background:#FAF8F4;border-radius:14px;padding:22px;border:1px solid var(--line)">{{img:img/brand/kriala-mark.svg|154|114|Kriala mark on light}}</div>
     <div style="background:#0B1F33;border-radius:14px;padding:22px">{{img:img/brand/kriala-mark-white.svg|154|114|Kriala mark on dark}}</div>
     <div style="background:#FAF8F4;border-radius:14px;padding:22px;border:1px solid var(--line)">{{img:img/brand/kriala-logo-blue.svg|300|120|Kriala Group logo, blue}}</div>
     <div style="background:#0B1F33;border-radius:14px;padding:22px">{{img:img/brand/kriala-logo-white.svg|300|120|Kriala Group logo, white}}</div>
    </div>
    <p class="small"><b>Do:</b> use it on linen, white or midnight; keep space around it at least the height of the sparkle; use the white version on dark.<br><b>Don't:</b> stretch it, recolour the K and G, put the blue K on dark navy, or add shadows.</p>
   </div>
   <div class="card">
    <span class="tag">App icon</span><h3>One square for every app</h3>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;align-items:center;margin:12px 0">{{img:img/brand/kriala-icon.svg|200|200|The Kriala app icon: white KG on royal blue}}{{img:img/brand/profile-dark.webp|1080|1080|The Facebook and Instagram profile picture, dark version}}</div>
    <p class="small">The same square shows up as the browser tab icon, the Google result icon, the Facebook and Instagram profile picture and the email sender picture. In dark Google results the white circle looked “chopped”, so the search icon became navy (chapter 09).</p>
   </div>
  </div>
  <div class="gap"></div>
  <h3>Colour palette, with real contrast checks</h3>
  <div class="swatches">
   <div class="sw"><i style="background:#0B1F33"></i><div><b>Midnight</b><br><code>#0B1F33</code><br>Text on linen 15.7 : 1 ✓</div></div>
   <div class="sw"><i style="background:#197A55"></i><div><b>Kriala green</b><br><code>#197A55</code><br>On linen 5.0 : 1 · white on it 5.3 : 1 ✓</div></div>
   <div class="sw"><i style="background:#FAF8F4;border-bottom:1px solid var(--line)"></i><div><b>Linen</b><br><code>#FAF8F4</code><br>Main light background</div></div>
   <div class="sw"><i style="background:#0E3B9C"></i><div><b>Logo royal</b><br><code>#0E3B9C</code><br>On white 9.9 : 1 ✓</div></div>
   <div class="sw"><i style="background:#1DB86A"></i><div><b>Logo green</b><br><code>#1DB86A</code><br>2.6 : 1 → logo only, never text</div></div>
   <div class="sw"><i style="background:#4F8EF7"></i><div><b>Sky mist</b><br><code>#4F8EF7</code><br>3.0 : 1 → drawings, focus rings</div></div>
   <div class="sw"><i style="background:#E36A52"></i><div><b>Coral</b><br><code>#E36A52</code><br>3.1 : 1 → decoration only</div></div>
   <div class="sw"><i style="background:#5B6B7F"></i><div><b>Muted</b><br><code>#5B6B7F</code><br>On linen 5.1 : 1 ✓ (was #66768A)</div></div>
  </div>
  <p class="small muted">Dark theme: text #E9EFEA on navy is 14.3 : 1, green #5DD4A0 is 9.1 : 1 and muted #98A89F is 6.7 : 1. All checked with the WCAG formula.</p>
  <div class="gap"></div>
  <div class="cols">
   <div>
    <h3>Typography in three scripts</h3>
    <div class="spec">
     <div><span class="s1">Fraunces / Noto Serif Georgian</span><small>Headings · a soft, editorial serif. Georgian uses Noto Serif Georgian.</small></div>
     <div><span class="s2">DM Sans / Noto Sans Georgian: clear body text, 16 px or more on phones</span><small>Body and buttons. Russian falls back to a matched system font.</small></div>
     <div><span class="s3">IBM Plex Mono · labels · 24/7</span><small>Small labels, prices and numbers. It has Latin and Cyrillic.</small></div>
    </div>
    <p class="small muted">All 51 font files are hosted on the site itself, not loaded from Google. They load right after the first paint, so text shows at once in a size-matched fallback and nothing jumps.</p>
   </div>
   <div>
    <h3>Tone of voice</h3>
    <div class="card"><p><b>Georgian:</b> warm, polite and direct, using “თქვენ” (formal you), with no slang and no exaggeration.<br><b>English:</b> short sentences, plain words, a friendly professional tone.<br><b>Russian:</b> polite “Вы”, natural phrasing written for Russian readers, not a word-for-word translation.</p><p class="small muted">A glossary (583 text keys, 8 service names) keeps every service name the same across all three languages.</p></div>
    <h3>Drawings, not stock photos</h3>
    <p>After one review I said the site “seems like an AI site”. From then on, every picture is a hand-drawn style illustration: the house, the rooms, the before/after scenes, the map and the booking art. There are no stock photos of smiling people in gloves.</p>
    <p class="small muted">Spacing and shapes: corner radii 6 / 10 / 14 / 20 / 26 px and one spacing rhythm across sections. A site-wide spacing pass on 30 Dec made it consistent.</p>
   </div>
  </div>
 </div>
</section>

<section class="ch ch--alt" id="ch-applications" data-no="06">
 <div class="wrap">
  <div class="ch__head"><div class="ch__no" aria-hidden="true">06</div><div><p class="eyebrow">Brand applications</p><h2>Everything I made for Kriala besides the website</h2></div></div>
  <p class="lead">Every file below is real and ready to print or post. <b>Nothing has been printed or sewn yet:</b> the cards, flyers and uniforms are print-ready designs and prototypes, labelled that way.</p>
  <h3>Business cards (ვიზიტკა) · Georgian, English, Russian <span class="tag tag--mist">Print-ready · not printed yet</span></h3>
  <div class="gallery gallery--wide">
   <figure>{{img:img/brand/card-ka.webp|1400|886|Georgian business card, front and back, with QR code}}<figcaption>Georgian · front and back, QR code to the site</figcaption></figure>
   <figure>{{img:img/brand/card-en.webp|1400|886|English business card}}<figcaption>English</figcaption></figure>
   <figure>{{img:img/brand/card-ru.webp|1400|886|Russian business card}}<figcaption>Russian</figcaption></figure>
  </div>
  <div class="gap"></div>
  <h3>Flyers for bus stops and entrances · three languages <span class="tag tag--mist">Print-ready · not printed yet</span></h3>
  <p>In Georgia, small flyers on bus stops and building entrances are a real way people find services. These are A5, with services, “from” prices, phone, WhatsApp and a QR code.</p>
  <div class="gallery">
   <figure>{{img:img/brand/flyer-ka.webp|1100|1542|Georgian flyer}}<figcaption>Georgian</figcaption></figure>
   <figure>{{img:img/brand/flyer-en.webp|1100|1542|English flyer}}<figcaption>English</figcaption></figure>
   <figure>{{img:img/brand/flyer-ru.webp|1100|1542|Russian flyer}}<figcaption>Russian</figcaption></figure>
   <figure>{{img:img/brand/qr-card.webp|1000|1414|A4 QR card that opens krialagroup.online}}<figcaption>A4 QR card · the code was tested and opens the site</figcaption></figure>
  </div>
  <div class="gap"></div>
  <h3>Uniforms: caps, vests, T-shirts <span class="tag tag--coral">Prototype · not produced yet</span></h3>
  <p>Simple enough that any print shop in Tbilisi can make them: one or two colours, the logo on the chest, “კრიალა ჯგუფი” and the phone number on the back. The plan is three of each for the first team.</p>
  <div class="gallery gallery--wide">
   <figure>{{img:img/brand/merch-OVERVIEW.webp|1400|924|Overview of the uniform prototypes}}<figcaption>Overview board</figcaption></figure>
   <figure>{{img:img/brand/merch-mockup-caps.webp|1400|554|Cap mockups}}<figcaption>Caps · mockup</figcaption></figure>
   <figure>{{img:img/brand/merch-mockup-vests.webp|1400|554|Vest mockups}}<figcaption>Vests (ჟილეტი) · mockup</figcaption></figure>
   <figure>{{img:img/brand/merch-ORDER-shirt.webp|1400|700|T-shirt order sheet for the print shop}}<figcaption>T-shirt order sheet for the print shop</figcaption></figure>
   <figure>{{img:img/brand/merch-ORDER-cap.webp|1400|700|Cap order sheet}}<figcaption>Cap order sheet</figcaption></figure>
   <figure>{{img:img/brand/merch-spec-sheet.webp|1400|784|Print specification sheet with colours and sizes}}<figcaption>Spec sheet: colours, placement, sizes</figcaption></figure>
  </div>
  <div class="gap"></div>
  <h3>Instagram and Facebook</h3>
  <p>Both pages are live: <a href="https://www.instagram.com/krialagroup" target="_blank" rel="noopener noreferrer">instagram.com/krialagroup</a> and <a href="https://www.facebook.com/krialagroup" target="_blank" rel="noopener noreferrer">facebook.com/krialagroup</a>. I got the clean username “krialagroup” on both, wrote the Georgian bios and designed the profile picture, cover, first posts, a story and the highlight covers.</p>
  <figure class="shot">{{img:img/brand/fb-cover.webp|1100|418|The Facebook cover}}</figure><figcaption>Facebook cover</figcaption>
  <div class="gap"></div>
  <div class="gallery">
   <figure>{{img:img/brand/ig-1-intro.webp|1080|1350|Instagram post 1: introduction}}<figcaption>Post 1 · who we are</figcaption></figure>
   <figure>{{img:img/brand/ig-2-prices.webp|1080|1350|Instagram post 2: prices}}<figcaption>Post 2 · “from” prices</figcaption></figure>
   <figure>{{img:img/brand/ig-3-steps.webp|1080|1350|Instagram post 3: how booking works}}<figcaption>Post 3 · how it works</figcaption></figure>
   <figure>{{img:img/brand/ig-4-guarantee.webp|1080|1350|Instagram post 4: guarantee}}<figcaption>Post 4 · guarantee</figcaption></figure>
  </div>
  <div class="gap"></div>
  <div class="gallery gallery--sm">
   <figure>{{img:img/brand/story-book.webp|1080|1920|Instagram story: book now}}<figcaption>Story · book now</figcaption></figure>
   <figure>{{img:img/brand/hl-services.webp|1080|1920|Highlight cover: services}}<figcaption>Highlight · services</figcaption></figure>
   <figure>{{img:img/brand/hl-prices.webp|1080|1920|Highlight cover: prices}}<figcaption>Highlight · prices</figcaption></figure>
   <figure>{{img:img/brand/hl-booking.webp|1080|1920|Highlight cover: booking}}<figcaption>Highlight · booking</figcaption></figure>
   <figure>{{img:img/brand/hl-guarantee.webp|1080|1920|Highlight cover: guarantee}}<figcaption>Highlight · guarantee</figcaption></figure>
  </div>
  <div class="gap"></div>
  <h3>WhatsApp Business catalogue: one card per service</h3>
  <div class="gallery gallery--sm">
   <figure>{{img:img/brand/wa-apartment.webp|1080|1080|WhatsApp catalogue: apartment cleaning}}<figcaption>Apartment</figcaption></figure>
   <figure>{{img:img/brand/wa-renovation.webp|1080|1080|WhatsApp catalogue: post-renovation}}<figcaption>Post-renovation</figcaption></figure>
   <figure>{{img:img/brand/wa-event.webp|1080|1080|WhatsApp catalogue: after events}}<figcaption>After events</figcaption></figure>
   <figure>{{img:img/brand/wa-windows.webp|1080|1080|WhatsApp catalogue: windows}}<figcaption>Windows</figcaption></figure>
   <figure>{{img:img/brand/wa-balcony.webp|1080|1080|WhatsApp catalogue: balcony}}<figcaption>Balcony</figcaption></figure>
   <figure>{{img:img/brand/wa-carpet.webp|1080|1080|WhatsApp catalogue: carpets}}<figcaption>Carpets</figcaption></figure>
   <figure>{{img:img/brand/wa-commercial.webp|1080|1080|WhatsApp catalogue: commercial}}<figcaption>Commercial</figcaption></figure>
   <figure>{{img:img/brand/wa-lawn.webp|1080|1080|WhatsApp catalogue: lawn mowing}}<figcaption>Lawn mowing</figcaption></figure>
  </div>
  <div class="gap"></div>
  <div class="cols">
   <div class="card"><span class="tag">Domain and email</span><h3>krialagroup.online and info@krialagroup.online</h3><p>I bought the domain on GoDaddy and moved its DNS to Cloudflare. The company address <b>info@krialagroup.online</b> forwards to my inbox (Cloudflare Email Routing). Booking confirmations are sent from the domain through Brevo.</p><p class="small">Checked on 31 Dec: SPF ✓, DKIM (two Brevo keys) ✓, DMARC (quarantine) ✓. HTTPS with and without “www”, and http, all go to one address: https://krialagroup.online/.</p></div>
   <div class="card"><span class="tag">Booking email</span><h3>A branded email in the customer's language</h3><p>Each booking sends the customer a warm email in the language they used on the site. It has the logo, a summary of their request, the estimate, and clickable call, WhatsApp, Messenger, Instagram and Facebook buttons. I get a branded copy with every detail, and the request also lands in the Sheet and the CRM.</p><p class="small muted">Icon corners were first white squares on dark mail apps. They were made transparent after I spotted it.</p></div>
  </div>
  <div class="gap"></div>
  <figure class="shot">{{img:img/brand/brandpack-overview.webp|1600|1056|Overview of the whole brand pack}}</figure><figcaption>The whole brand pack on one board</figcaption>
 </div>
</section>

<section class="ch" id="ch-website" data-no="07">
 <div class="wrap">
  <div class="ch__head"><div class="ch__no" aria-hidden="true">07</div><div><p class="eyebrow">The website</p><h2>Fourteen rounds, from first draft to live</h2></div></div>
  <div class="cols--wide cols">
   <ol class="tl">
    <li><time>16 Dec</time><h3>v1 · first draft from the brief</h3><p>A green eco palette straight from the brief, plus the main sections.</p></li>
    <li><time>16 Dec</time><h3>v2 · dark ink and brass</h3><p>“I don't like the colours and branding”: rejected. I wanted it to feel premium in a lighter way.</p></li>
    <li><time>16 Dec</time><h3>v3 · Hometress as the reference</h3><p>I found Hometress and said: like this. A drawn house where you add rooms, green and sky blue, no login, a “Book now” that goes straight to a call or WhatsApp.</p></li>
    <li><time>16 Dec</time><h3>v4 · the Kriala palette</h3><p>Midnight, Kriala green and linen, with Fraunces, DM Sans and IBM Plex Mono.</p></li>
    <li><time>16 Dec</time><h3>v5 · “it seems like an AI site”</h3><p>Only hand drawings everywhere: a more painted house and drawn before/after scenes.</p></li>
    <li><time>16 Dec</time><h3>v6 · everything on one screen</h3><p>The hero fits one screen, the arrow at the top right was fixed, and more rooms can be clicked.</p></li><li><time>17 Dec</time><h3>The logo</h3><p>Logo idea #3 chosen: “3 is better”.</p></li>
    <li><time>20 Dec</time><h3>v7 · 10 rooms, a 5-step booking</h3><p>Bathroom, living room, kitchen, bedrooms… Late time slots, filters, and animated steps that always start at the top.</p></li>
    <li><time>20 Dec</time><h3>v8 · leads Sheet and social kit</h3><p>Every booking lands in a Google Sheet. I wrote the bios and covers.</p></li>
    <li><time>20 Dec</time><h3>v9 · apartment, house, office</h3><p>A switch between three drawn buildings, lawn mowing as a service, a curtain with birds between pages, and cute error states.</p></li>
    <li><time>20 Dec</time><h3>v10 · no more “dark soviet style”</h3><p>The apartment and office were redrawn in the house's friendly style, with detailed rooms inside.</p></li>
    <li><time>21 Dec</time><h3>v11 · dark mode, /en and /ru, full QA</h3><p>A complete dark theme, separate language addresses, and the first full audit.</p></li>
    <li><time>21 Dec</time><h3>v12–v14 · sun/moon switch, language cloud, night lights</h3><p>A sun and moon toggle, a storybook curtain, a little cloud with a bird when you change language, and window lights that turn on at night with the same lamps by day.</p></li>
    <li><time>21 Dec</time><h3>Live on krialagroup.online</h3><p>Cloudflare, plus a copy on GitHub Pages for Russia. A friend in Russia opened it.</p></li>
    <li><time>22–31 Dec</time><h3>After launch</h3><p>Required email and real-number checks, branded emails, phone speed, contacts, 24/7, CRM, search engines, calculator v2, spacing pass, and a full speed and accessibility round.</p></li>
   </ol>
   <div>
    <div class="device" data-embed>
     <div class="device__screen"><div class="device__load"><div><b>Try it right here</b><p class="small">The real krialagroup.online, inside a phone.</p><button class="btn" type="button">Load the live site</button></div></div></div>
    </div>
    <p class="small muted" style="text-align:center;margin-top:10px">Tap rooms, switch the language or theme, start a booking. This is the live site, not a picture.</p>
   </div>
  </div>
  <div class="gap"></div>
  <h3>The home page: 21 Dec launch → today</h3>
  {{ba:img/evo/107a419-desk-home.webp|img/evo/today-desk-home.webp|1600|1000|21 Dec|Today|home page on desktop}}
  <div class="gap"></div>
  <div class="cols">
   <div><h3>Booking on a phone</h3>{{ba:img/evo/107a419-phone-booking.webp|img/evo/today-phone-booking.webp|585|1266|21 Dec|Today|booking step on a phone}}</div>
   <div><h3>The calculator: “feels so dead” → v2</h3>{{ba:img/evo/9d5295f-phone-pricing-calc.webp|img/evo/bcd9f76-phone-pricing-calc.webp|585|1266|v1 · 29 Dec|v2 · 30 Dec|price calculator on a phone}}</div>
  </div>
  <div class="gap"></div>
  <h3>Information architecture</h3>
  <div class="cols--3 cols">
   <div class="card"><span class="tag">7 pages × 3 languages</span><p>Home · Services · Prices · Booking · About · Contact · Legal, plus a 404 page and a private CRM at /crm.</p></div>
   <div class="card"><span class="tag">Home flow</span><p>The house (choose rooms) → live estimate → services → how it works → before/after → map → FAQ → book.</p></div>
   <div class="card"><span class="tag">Contact, everywhere</span><p>Call first, then WhatsApp, Messenger and Instagram, in this order because people asked for a call first. There is no login anywhere.</p></div>
  </div>
  <div class="gap"></div>
  <h3>Screens, in your language and theme</h3>
  <p class="small muted">These pictures follow the language and theme you picked at the top. Switch them and watch the screens change.</p>
  <div class="gallery gallery--wide">
   <figure class="shot">{{site:desk-rooms|The drawn house with clickable rooms}}<figcaption>The house: 10 clickable rooms; switch between apartment, house and office</figcaption></figure>
   <figure class="shot">{{site:desk-process|How it works, in four drawn steps}}<figcaption>How it works</figcaption></figure>
   <figure class="shot">{{site:desk-ba|Drawn before and after slider}}<figcaption>Before/after: hand-drawn, draggable</figcaption></figure>
   <figure class="shot">{{site:desk-area|Drawn map of Tbilisi and nearby areas}}<figcaption>The area map, with Tbilisi highlighted</figcaption></figure>
   <figure class="shot">{{site:desk-calc|The price calculator}}<figcaption>Calculator v2</figcaption></figure>
   <figure class="shot">{{site:desk-booking|The booking page}}<figcaption>Booking</figcaption></figure>
   <figure class="shot">{{site:desk-about|The about page}}<figcaption>About</figcaption></figure>
  </div>
  <div class="gap"></div>
  <div class="gallery gallery--sm">
   <figure class="phone-shot">{{site:phone-calc|Calculator on a phone}}</figure>
   <figure class="phone-shot">{{site:phone-booking|Booking on a phone}}</figure>
   <figure class="phone-shot">{{site:phone-faq|FAQ on a phone}}</figure>
   <figure class="phone-shot">{{site:phone-contact|Contact on a phone}}</figure>
   <figure class="phone-shot">{{site:phone-svcpage|A service page on a phone}}</figure>
  </div>
  <div class="gap"></div>
  <h3>Dark mode: designed, not inverted</h3>
  <div class="cols">
   <div>{{lightdark:desk-home|Light|Dark|home page}}</div>
   <div><p>Dark mode has its own colour set: deep navy, soft mint green and warm off-white text. The drawings change too. Windows light up, lamps that were already there by day turn on, and the moon replaces the sun. That was a tester note I took seriously: “the lamp was built right after it's night?”</p><p>The site always opens in light and only goes dark when you press the sun/moon switch. That was my own decision. The switch shows a little sun in dark mode, so it's obvious how to go back.</p></div>
  </div>
  <div class="gap"></div>
  <h3>Walkthrough video</h3>
  <video controls preload="none" poster="media/walkthrough-poster.jpg" width="1440" height="900"><source src="media/kriala-walkthrough-hd.mp4" type="video/mp4"></video>
  <p class="small muted">65 seconds: the room picker, before/after, the map, switching EN/RU/KA, dark mode and the booking steps. <a href="media/kriala-walkthrough-whatsapp.mp4" download>Download a small version for WhatsApp (5 MB)</a>.</p>
 </div>
</section>

<section class="ch ch--alt" id="ch-testing" data-no="08">
 <div class="wrap">
  <div class="ch__head"><div class="ch__no" aria-hidden="true">08</div><div><p class="eyebrow">Testing with people</p><h2>About ten people, real phones, many rounds</h2></div></div>
  <p class="lead">About 10 people tested Kriala: my friends and early users, on their own phones, iPads and computers, in Georgia and in Russia. Everyone liked it. Along the way they told me what was broken or confusing, and I changed it. This was informal testing, with no lab and no script, and I describe it here as exactly that.</p>
  <div class="tbl"><table>
   <thead><tr><th>When</th><th>Who</th><th>What happened</th><th>What I changed</th></tr></thead>
   <tbody>
    <tr><td>21 Dec</td><td>A friend in Russia</td><td>Couldn't open the site at all: Cloudflare is often slow or blocked there.</td><td>A second copy on GitHub Pages for Russia. <b>“It worked for her.”</b></td></tr>
    <tr><td>21 Dec</td><td>A friend</td><td>Sent a real booking from a phone. It arrived in the Sheet and my inbox.</td><td>Proof the lead pipeline works end to end. All test rows were deleted afterwards.</td></tr>
    <tr><td>21 Dec</td><td>Me, testing in Firefox</td><td>The email field didn't show up at the final step.</td><td>Email made required, with real-domain checks (gmail.com, mail.ru…) and valid Georgian mobile prefixes only.</td></tr>
    <tr><td>21 Dec</td><td>A friend</td><td>Didn't get the latest changes: the browser kept the old version.</td><td>No-cache headers plus an automatic version check, so every visitor gets updates right away.</td></tr>
    <tr><td>21 Dec</td><td>A friend on an iPad</td><td>The browser offered to translate the Georgian page, and the language button “ქარ” turned into the Russian word “женщина”.</td><td>Correct language tags on every page and translate="no" on brand text. No browser re-translates it now.</td></tr>
    <tr><td>21 Dec</td><td>Customers (confirmation email)</td><td>The confirmation email came in the wrong language, as bare text.</td><td>Emails now match the site language and are fully branded, with the logo.</td></tr>
    <tr><td>22 Dec</td><td>Friends checking on phones</td><td>“Half loading, not loading really well, some lags.”</td><td>A phone performance pass: lighter drawings and smooth scrolling.</td></tr>
    <tr><td>29 Dec</td><td>A friend in Russia</td><td>Searched “Kriala Group” on Yandex: nothing came up.</td><td>Verified the site with Yandex Webmaster and Bing, and added real text in the HTML for crawlers.</td></tr>
    <tr><td>29 Dec</td><td>My marketer brother</td><td>Asked for Google Analytics and Google Tag Manager.</td><td>Added GA4 and GTM, plus Cloudflare's privacy-friendly visitor stats.</td></tr>
    <tr><td>29 Dec</td><td>Family and friends</td><td>Filled in test bookings to try the CRM.</td><td>The CRM was cleared and one clearly-labelled demo client was kept.</td></tr>
    <tr><td>29 Dec</td><td>A friend, with me</td><td>“The ordering steps look very solid and cool, but the calculator… feels so dead.”</td><td>Calculator v2: drawn, alive, with a moving estimate (slider in chapter 07).</td></tr>
   </tbody>
  </table></div>
  <div class="gap"></div>
  <div class="cols">
   <div class="card"><span class="tag">Honest limits</span><h3>What this testing can't tell me</h3><ul class="ticks"><li>Friends are kind, so “everyone liked it” is a good sign, not proof.</li><li>Nobody did timed tasks, and I didn't record sessions.</li><li>Every tester knew me, so I haven't heard from a stranger yet.</li><li>I didn't write down every comment, so this table only lists what our chats recorded.</li></ul></div>
   <div class="card"><span class="tag tag--mist">Next</span><h3>A proper test would add</h3><ul class="ticks"><li>5–8 strangers per language with set tasks (“book post-renovation for 60 m² next Friday”).</li><li>Time on task and the number of finished bookings.</li><li>Recordings of phone sessions.</li><li>A short survey after the first real cleanings.</li></ul></div>
  </div>
 </div>
</section>

<section class="ch" id="ch-fixes" data-no="09">
 <div class="wrap">
  <div class="ch__head"><div class="ch__no" aria-hidden="true">09</div><div><p class="eyebrow">Problem → solution</p><h2>Every real problem, and what fixed it</h2></div></div>
  <div class="fixes">
   <article class="fix"><time>16 Dec</time><h3>The second look didn't feel like me</h3><dl><dt>Problem</dt><dd>Dark ink and brass felt heavy and not like a home service.</dd><dt>Fix</dt><dd>Hometress as the reference; midnight, green and linen.</dd><dt>Result</dt><dd>A calm, premium look that's still friendly.</dd></dl></article>
   <article class="fix"><time>16 Dec</time><h3>“It seems like an AI site”</h3><dl><dt>Cause</dt><dd>Generic shapes and stock-like visuals.</dd><dt>Fix</dt><dd>Hand-drawn illustrations everywhere, and more detail and colour.</dd><dt>Result</dt><dd>The site's own personality.</dd></dl></article>
   <article class="fix"><time>16 Dec</time><h3>Too much scrolling on the first screen</h3><dl><dt>Fix</dt><dd>The hero fits one screen; a broken arrow was fixed; more rooms to click.</dd><dt>Result</dt><dd>You see the price action without scrolling.</dd></dl></article>
   <article class="fix"><time>20 Dec</time><h3>“Next” left me at the bottom</h3><dl><dt>Problem</dt><dd>Each booking step opened scrolled down, with no animation.</dd><dt>Fix</dt><dd>Every step starts at the top with a soft slide.</dd><dt>Result</dt><dd>The action is always in view.</dd></dl></article>
   <article class="fix"><time>20 Dec</time><h3>Changing one answer meant redoing all steps</h3><dl><dt>Fix</dt><dd>“Change” on the summary jumps to that step, and after the edit it jumps straight back to the summary.</dd><dt>Result</dt><dd>No pressing “Next” five times.</dd></dl></article>
   <article class="fix"><time>20 Dec</time><h3>“Dark soviet style building”</h3><dl><dt>Fix</dt><dd>The apartment and office were redrawn in the house's style, with detailed rooms inside.</dd><dt>Result</dt><dd>Three buildings that belong together.</dd></dl></article>
   <article class="fix"><time>21 Dec</time><h3>A lamp appeared only at night</h3><dl><dt>Fix</dt><dd>The same lamps by day and night; at night they glow.</dd><dt>Result</dt><dd>Dark mode feels like the same house in the evening.</dd></dl></article>
   <article class="fix"><time>21 Dec</time><h3>The phone hero was “very bad”</h3><dl><dt>Fix</dt><dd>A new phone layout for the hero, plus space above the house hint.</dd><dt>Result</dt><dd>Clean from the iPhone SE to big Androids.</dd></dl></article>
   <article class="fix"><time>21 Dec</time><h3>No access from Russia</h3><dl><dt>Fix</dt><dd>A GitHub Pages copy for Russia.</dd><dt>Result</dt><dd>“It worked for her.”</dd></dl></article>
   <article class="fix"><time>21 Dec</time><h3>Fake emails and numbers</h3><dl><dt>Fix</dt><dd>Email required, with real-domain checks; Georgian mobile numbers only with valid prefixes (5XX).</dd><dt>Result</dt><dd>Cleaner leads.</dd></dl></article>
   <article class="fix"><time>21 Dec</time><h3>Updates didn't reach visitors</h3><dl><dt>Cause</dt><dd>Browser cache.</dd><dt>Fix</dt><dd>No-cache headers and an automatic version check.</dd><dt>Result</dt><dd>Every visitor gets the newest site.</dd></dl></article>
   <article class="fix"><time>21 Dec</time><h3>An iPad translated “ქარ” into “женщина”</h3><dl><dt>Fix</dt><dd>Correct lang tags; translate="no" on brand text.</dd><dt>Result</dt><dd>No unwanted translation.</dd></dl></article>
   <article class="fix"><time>22 Dec</time><h3>Phones: “half loading, lags”</h3><dl><dt>Fix</dt><dd>Lighter drawings and smooth scrolling; on 31 Dec, pre-painted scene images and deferred scripts.</dd><dt>Result</dt><dd>Phone score 48 → 94.</dd></dl></article>
   <article class="fix"><time>25 Dec</time><h3>The wrong order of contact options</h3><dl><dt>Fix</dt><dd>Call first, then WhatsApp, Messenger and Instagram, the same everywhere on the site.</dd><dt>Result</dt><dd>The quickest way to reach us comes first.</dd></dl>{{ba:img/chat/chat-30.webp|img/chat/chat-31.webp|362|332|Before|After|contact menu}}</article>
   <article class="fix"><time>25 Dec</time><h3>White squares around email icons</h3><dl><dt>Fix</dt><dd>Real transparent icons, and typography and spacing cleaned up in the email.</dd><dt>Result</dt><dd>It looks right in dark mail apps.</dd></dl></article>
   <article class="fix"><time>29 Dec</time><h3>Google showed “07:00–02:00”</h3><dl><dt>Fix</dt><dd>24/7 in the text, the structured data, the business profile and every language.</dd><dt>Result</dt><dd>One true answer everywhere.</dd></dl>{{img:img/chat/chat-34.webp|860|346|The Google result that still showed the old hours}}</article>
   <article class="fix"><time>29 Dec</time><h3>A white, chopped icon in dark Google</h3><dl><dt>Fix</dt><dd>A navy square search icon that reads well on light and dark results.</dd><dt>Result</dt><dd>A clean result icon.</dd></dl></article>
   <article class="fix"><time>29 Dec</time><h3>Search Console: pages not indexed</h3><dl><dt>Cause</dt><dd>Duplicate addresses, canonical and redirect problems.</dd><dt>Fix</dt><dd>One canonical address per page, 301 redirects, a clean sitemap with hreflang; indexing requested page by page.</dd><dt>Result</dt><dd>All pages are valid; Google is re-crawling.</dd></dl></article>
   <article class="fix"><time>29 Dec</time><h3>Nothing on Yandex</h3><dl><dt>Fix</dt><dd>Yandex and Bing verification, and real text in the HTML.</dd><dt>Result</dt><dd>Waiting for them to index it.</dd></dl></article>
   <article class="fix"><time>29–30 Dec</time><h3>A calculator that “feels so dead”</h3><dl><dt>Fix</dt><dd>Calculator v2: drawn rooms, steppers, a moving estimate; then the panel gap and art fit were fixed.</dd><dt>Result</dt><dd>Something you want to play with.</dd></dl>{{img:img/chat/chat-42.webp|1600|868|The calculator spacing problem I spotted}}</article>
   <article class="fix"><time>30 Dec</time><h3>Spacing issues across the site</h3><dl><dt>Fix</dt><dd>A site-wide spacing pass: section rhythm, centred slider, headings and booking gaps.</dd><dt>Result</dt><dd>Consistent spacing on every page.</dd></dl></article>
   <article class="fix"><time>31 Dec</time><h3>Slow first load on phones</h3><dl><dt>Cause</dt><dd>Big live-drawn scenes, blocking scripts, and fonts loading from Google.</dd><dt>Fix</dt><dd>Pre-painted WebP scenes, deferred scripts, self-hosted fonts loaded after the first paint.</dd><dt>Result</dt><dd>Phone LCP 5.9 s → 2.7 s; blocking 1454 → 94 ms.</dd></dl></article>
   <article class="fix"><time>31 Dec</time><h3>The booking form vanished (caught before launch)</h3><dl><dt>Cause</dt><dd>After making scripts deferred, the booking form missed its “build” signal.</dd><dt>Fix</dt><dd>Start-up waits for the page; a pixel-by-pixel comparison caught it.</dd><dt>Result</dt><dd>Fixed before any visitor saw it.</dd></dl></article>
   <article class="fix"><time>31 Dec</time><h3>The layout jumped while loading</h3><dl><dt>Cause</dt><dd>Sections painted before scripts filled them (layout shift 0.49).</dd><dt>Fix</dt><dd>Sections stay invisible until they're built, and fallback fonts are size-matched.</dd><dt>Result</dt><dd>Layout shift 0–0.02.</dd></dl></article>
   <article class="fix"><time>31 Dec</time><h3>Fast language taps got lost</h3><dl><dt>Fix</dt><dd>The last tap wins, and the phone menu waits for the cloud animation.</dd><dt>Result</dt><dd>The language spam test passes on every engine.</dd></dl></article>
   <article class="fix"><time>31 Dec</time><h3>Small contrast and tap problems</h3><dl><dt>Fix</dt><dd>Muted text darkened (5.1 : 1), bigger tap areas without changing the look, 16 px body text on phones, real footer headings.</dd><dt>Result</dt><dd>Accessibility 95 → 100 on the home page.</dd></dl></article>
   <article class="fix"><time>31 Dec</time><h3>Two header lines stuck together</h3><dl><dt>Cause</dt><dd>A missing line break in the header file joined the version file and sitemap rules.</dd><dt>Fix</dt><dd>Split them again.</dd><dt>Result</dt><dd>version.json is never cached, and the sitemap rule works.</dd></dl></article>
  </div>
 </div>
</section>

<section class="ch ch--alt" id="ch-build" data-no="10">
 <div class="wrap">
  <div class="ch__head"><div class="ch__no" aria-hidden="true">10</div><div><p class="eyebrow">Build and test</p><h2>How it's built and how I know it works</h2></div></div>
  <div class="cols--3 cols">
   <div class="card"><span class="tag">Stack</span><h3>Simple and fast</h3><p>Plain HTML, CSS and JavaScript with no framework. Hand-drawn SVG scenes are pre-painted to WebP. A small build script makes the /en and /ru pages. It all runs on a Cloudflare Worker on krialagroup.online, with a copy on GitHub Pages for Russia.</p></div>
   <div class="card"><span class="tag">Leads</span><h3>No lead is lost</h3><p>Booking → Google Apps Script → Google Sheet + email to me + confirmation email to the customer (Brevo). There's a honeypot against bots, server-side checks and safe text in the Sheet (formula injection blocked).</p></div>
   <div class="card"><span class="tag">Private CRM</span><h3>krialagroup.online/crm</h3><p>Only allowed emails can log in, with a one-time code. Three wrong tries lock you out. Sessions are saved until you log out, and there are roles: admin and team with limited rights. Clients, statuses, notes, requests, notifications and expenses, in Georgian, English and Russian.</p></div>
  </div>
  <div class="gap"></div>
  <div class="cols">
   <div class="card"><span class="tag">How I build with AI</span><h3>Prompt → review → test → repeat</h3><p>I describe what I want in plain words, often with a screenshot of the problem. Claude writes the code and tests it in real browsers. I check the result on my own phone and laptop. If I don't like it, I say so and it changes, or it goes back: on 22 Dec I tried another AI's big “audit” prompt on a branch, didn't like the result and threw it away. Nothing goes live without my yes.</p></div>
   <div class="card"><span class="tag">Security</span><h3>Private by default</h3><ul class="ticks"><li>HTTPS only (HSTS), a strict Content-Security-Policy, nosniff, a Permissions-Policy.</li><li>No keys or passwords in the code; secrets live in Cloudflare.</li><li>The GitHub source repo is private. Strangers get “not found”.</li><li>The CRM can't be put in a frame anywhere; the site can be framed only by this case study.</li></ul></div>
  </div>
  <div class="gap"></div>
  <h3>Speed: the 31 Dec round (Lighthouse, median of 5 runs on the live site)</h3>
  <div class="tbl tbl--narrow"><table>
   <thead><tr><th>Home page</th><th>Before</th><th>After</th></tr></thead>
   <tbody>
    <tr><td>Phone performance</td><td class="bad">48</td><td class="good">94</td></tr>
    <tr><td>Phone: biggest element shown (LCP)</td><td class="bad">5.9 s</td><td class="good">2.7 s</td></tr>
    <tr><td>Phone: blocking time (TBT)</td><td class="bad">1454 ms</td><td class="good">94 ms</td></tr>
    <tr><td>Phone: first text shown (FCP)</td><td>2.8 s</td><td class="good">1.7 s</td></tr>
    <tr><td>Desktop performance</td><td>90</td><td class="good">100</td></tr>
    <tr><td>Accessibility (phone)</td><td>95</td><td class="good">100</td></tr>
    <tr><td>Best practices · SEO</td><td>100 · 100</td><td class="good">100 · 100</td></tr>
   </tbody>
  </table></div>
  <p class="small muted">Every live page scores 94–97 on phones. Accessibility is 100 on most pages and 96–97 on a few. The one thing holding those back is the bright green “ჯგუფი” in the logo (2.6 : 1). Logos are allowed under WCAG, and I kept the brand colour.</p>
  <div class="gap"></div>
  <div class="cols">
   <div>{{ba:img/speed/phone-light-home-before.webp|img/speed/phone-light-home-after.webp|585|1266|Before|After|home page on a phone, same look, much faster}}</div>
   <div class="card"><span class="tag">Testing</span><h3>What gets checked, every time</h3><ul class="ticks"><li>11 screen sizes, from 320 px phones to 1920 px screens, plus landscape.</li><li>Chromium and Firefox engines.</li><li>3 languages × light and dark.</li><li>220 automated customer journeys: book, call, WhatsApp, change language, back button, refresh halfway, wrong inputs. 220/220 pass on the live site.</li><li>A pixel-by-pixel comparison against a frozen “before” copy, so only intended changes ship.</li><li>A language check that no text is left in the wrong language, and a spam test of fast language and theme taps.</li></ul></div>
  </div>
  <div class="gap"></div>
  <h3>Findable</h3>
  <p>Titles and descriptions in each language, Open Graph images, one canonical address per page, hreflang for ka/en/ru, a sitemap with 21 addresses, CleaningService structured data (24/7, area served, phone), Google Search Console, Bing and Yandex Webmaster, and a Google Business Profile (created, waiting for verification).</p>
 </div>
</section>

<section class="ch" id="ch-results" data-no="11">
 <div class="wrap">
  <div class="ch__head"><div class="ch__no" aria-hidden="true">11</div><div><p class="eyebrow">Results and next steps</p><h2>Where Kriala is today</h2></div></div>
  <div class="cols">
   <div>
    <h3>What's live</h3>
    <ul class="ticks"><li>krialagroup.online in three languages, light and dark, fast on phones.</li><li>Booking that reaches me three ways: the Sheet, email and the CRM.</li><li>Instagram, Facebook, WhatsApp-ready catalogue cards, and the company email.</li><li>Print-ready business cards, flyers, a QR card and uniform prototypes.</li><li>About 10 testers, and everyone liked it.</li></ul>
    <h3>Honest about results</h3>
    <p>Kriala doesn't have business results to show yet: no public reviews, no booking statistics and no revenue numbers. I won't make them up. Here's what I'll measure from the first month: booking requests per week, call and WhatsApp taps, booking completion, search positions, and the first real reviews.</p>
   </div>
   <div>
    <h3>What I learned</h3>
    <div class="card"><ul class="ticks"><li><b>As a founder:</b> the website is only one piece. Name, email, print, social and search all have to say the same thing.</li><li><b>As a designer:</b> my instinct to say “this feels like AI” or “this feels dead” was right every time. Saying it out loud made the work better.</li><li><b>Working with AI:</b> clear prompts, screenshots and fast feedback beat long specs. Testing on real devices catches what a mockup never shows.</li><li><b>On honesty:</b> a new business looks more trustworthy with “from” prices and real contacts than with fake reviews.</li></ul></div>
    <h3>Next</h3>
    <ul class="ticks"><li>Print the cards and flyers, and make the first uniforms.</li><li>Verify the Google Business Profile and collect the first real reviews.</li><li>Confirm final prices for six services, and the guarantee terms.</li><li>Real before/after photos from jobs, with clients' permission.</li><li>A proper test with strangers (chapter 08).</li></ul>
   </div>
  </div>
 </div>
</section>

<section class="ch ch--alt" id="ch-links" data-no="12">
 <div class="wrap">
  <div class="ch__head"><div class="ch__no" aria-hidden="true">12</div><div><p class="eyebrow">Links</p><h2>See it for yourself</h2></div></div>
  <div class="links">
   <a class="link" href="https://krialagroup.online/" target="_blank" rel="noopener noreferrer"><b>krialagroup.online ↗</b><span>The live company website</span></a>
   <a class="link" href="https://www.instagram.com/krialagroup" target="_blank" rel="noopener noreferrer"><b>Instagram ↗</b><span>@krialagroup</span></a>
   <a class="link" href="https://www.facebook.com/krialagroup" target="_blank" rel="noopener noreferrer"><b>Facebook ↗</b><span>facebook.com/krialagroup</span></a>
   <a class="link" href="brand-kit/kriala-brand-kit.zip" download><b>Brand kit ↓</b><span>Logos (SVG), colours and a short company profile</span></a>
   <a class="link" href="pdf/kriala-case-study-en.pdf" target="_blank" rel="noopener"><b>PDF version ↓</b><span>This case study as an A4 PDF</span></a>
  </div>
 </div>
</section>
<footer class="credits"><div class="wrap"><p><b>Credits.</b> Kriala Group was founded and built from zero by Saba: business, brand identity, logos, print, uniforms, social media, domain and email setup, product and UX/UI design, and front-end development, built with Claude as AI pair programmer.</p><p class="small muted">Everything here is real. Numbers come from Lighthouse, the project's git history and our working chats. Personas are assumptions. Tester names are left out on purpose. © 2026 Kriala Group.</p></div></footer>
`
};
