// Lead generation: calls, emails, social media, and how they work together.
import { S, brand, esc, post } from './pieces.js';
// Our own calling record
export const RECORD = { calls: '19,387', people: '2,051', when: 'September 14 to December 13, 2026', all: null };
export const low = s => /^[A-Z]{2}/.test(s) ? s : s[0].toLowerCase() + s.slice(1);
const pain = () => brand().pain, me = () => esc(brand().name), town = () => esc(S.town || 'Edison');
const I = { list: '<path d="M5 6h14M5 12h14M5 18h8"/>', call: '<path d="M6 3h4l2 5-3 2a12 12 0 0 0 5 5l2-3 5 2v4a3 3 0 0 1-3 3A16 16 0 0 1 3 6a3 3 0 0 1 3-3z"/>', mail: '<path d="M3 6h18v13H3zM3 7l9 7 9-7"/>', social: '<path d="M4 4h16v12h-8l-5 4v-4H4z"/>', ad: '<path d="M4 10v5h4l9 5V5l-9 5zM20 10v5"/>', all: '<path d="M4 17a4 4 0 1 0 0-.1M10 8l4 3M15 6a3 3 0 1 0 0-.1M18 17a3 3 0 1 0 0-.1M8 15l9 2"/>', meet: '<path d="M4 5h16v15H4zM4 10h16M9 3v4M15 3v4M9 15l2 2 4-4"/>' };
const ic = k => `<svg viewBox="0 0 24 24" aria-hidden="true">${I[k]}</svg>`;

/* The call. Each step: who speaks, what they say, three answers [words, patience cost, what we'd tell a new caller] */
const CALL = () => [
  ['Kim, front desk', 'Good morning, how can I help?', [
    ['Morning, Kim. Is Dana in?', 0, 'Short, calm, and you knew the name. That’s what the list was for.'],
    ['Hi! I’d love to tell you about a special offer.', 2, 'Kim doesn’t decide. Now she has to protect Dana from you.'],
    ['It’s a personal call.', 2, 'It might work once. Then Dana finds out in four seconds.']]],
  ['Dana, office manager', 'This is Dana.', [
    ['Dana, do you have fifteen minutes?', 1, 'Nobody has fifteen minutes. Ask for thirty seconds and people say go on.'],
    [`Hi Dana, it’s Sam with ${me()}. This is a sales call. Can I have thirty seconds?`, 0, 'She smiled. Saying it first takes the suspicion out of the call.'],
    [`${me()} is a leading provider of quality solutions.`, 2, 'She’s answering an email now. You’re talking to the ceiling.']]],
  ['Dana', 'Thirty seconds. Go on.', [
    ['Are you happy with who you use now?', 2, 'She says yes. Everyone says yes. It’s the fastest way off the phone.'],
    ['We do everything, and our prices are great.', 1, 'Everything isn’t a reason. She can’t picture any of it.'],
    [`A few people in your job have told me about ${pain()}. Do you get that?`, 0, 'One real problem, then a question. Now she’s talking and you’re not.']]],
  ['Dana', 'A bit. But we already have someone.', [
    ['Makes sense, most places do. What’s the one thing you’d change about them?', 0, 'You didn’t argue. “We have someone” usually means “give me a reason”.'],
    ['We’re cheaper.', 1, 'You just told her price is the best thing about you.'],
    ['OK. Sorry to bother you.', 2, 'Polite, and gone. That was a question, not a no.']]],
  ['Dana', 'Honestly? They never call back.', [
    ['I’ll email you our brochure.', 1, 'Brochures get filed. Ask for something small, with a time on it.'],
    ['We’d call back the same day. Can I show you, Tuesday at ten or Thursday at two?', 0, 'It answers what she said, and it’s easy to say yes to.'],
    ['Great! When can we start?', 1, 'Too fast. She’s known you for two minutes.']]]];
const SAY = [
  ['“Send me an email.”', 'Happy to. What should I put in it, so it’s worth opening?', 'If they answer, it’s real interest. If they don’t, it was a polite no, and we note it.'],
  ['“Not interested.”', 'Fair enough. Is that because it’s sorted, or because it’s a bad time?', 'One question, once. If it’s still no, we thank them and go.'],
  ['“How did you get my number?”', 'It’s on your website, on the contact page. I read it before I called.', 'The true answer is the best one. That’s another reason we check every name.'],
  ['“How much is it?”', 'It depends on two things. Can I ask you both?', 'A price with no context always sounds high. Two questions, then a real answer.'],
  ['“Take me off your list.”', 'Done. Sorry to have bothered you.', 'We mean it. The name goes on a never-call list, and we check every new list against it.']];
const HRS = [[10, 'Offices', '10 am', 'The morning rush is over and lunch hasn’t started.'], [13, 'Daycares', '1 pm', 'Nap time. Never call at drop-off.'], [15, 'Restaurants', '3 pm', 'Lunch is done and dinner isn’t moving yet.'], [8, 'Contractors', '8 am', 'Before the ladder goes up and the phone goes in the truck.']];
const clock = h => `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46"/>${[...Array(12)].map((_, i) => `<path class="tk1" d="M50 9v${i % 3 ? 5 : 10}" transform="rotate(${i * 30} 50 50)"/>`).join('')}<path class="hh" d="M50 50V27" transform="rotate(${h % 12 * 30} 50 50)"/><path class="mm" d="M50 50V15"/></svg>`;

/* Social: five comments, three are customers */
const COM = () => [
  ['Renee T.', `Do you do this in ${town()}?`, 1, `Hi Renee, yes, most weeks. What do you need, and roughly when?`, 'She told you where she lives. That’s a customer, not a comment.'],
  ['gio.makes', 'Love this 😍', 0, 'Thank you, Gio!', 'Be kind and move on. A pitch here would be strange.'],
  ['Marcus P.', '@Jess this is who we need', 1, 'Thanks, Marcus. Jess, what’s going on over there? Happy to help.', 'Two people, and one of them already sold you to the other.'],
  ['Northside Co.', 'Great work, we do the same in Ohio', 0, 'Nice to meet you. Your last post was great.', 'Same trade, different state. A friend, not a customer.'],
  ['Alicia W.', 'What would something like this run me?', 1, 'Good question, Alicia. I’ll message you two quick questions and give you a real number.', 'Answer where everyone can see, then move the details to a private message.']];

/* Three weeks with one person */
const DAYS = () => [
  [1, 'mail', 'We write to her', `Four lines about ${pain()}.`, '“Never heard of them.”'],
  [3, 'call', 'We call, and get voicemail', 'Fifteen seconds. Our name, one sentence, our number twice.', '“Same name as that email.”'],
  [5, 'ad', 'She sees an ad', 'On Facebook, at lunch. It runs only where your customers are.', '“Them again.”'],
  [8, 'mail', 'We send one picture', 'The last job you finished. Nothing to read.', '“OK, that looks good.”'],
  [10, 'call', 'Kim says try Thursday', 'So we write “Thursday, after ten” on Dana’s card.', '“Kim says they were polite.”'],
  [14, 'social', 'She looks you up', 'Your last post is from yesterday. You answered every comment.', '“They’re real.”'],
  [16, 'call', 'Dana picks up', 'Four minutes. She talks for three of them.', '“They actually listened.”'],
  [21, 'meet', 'You meet her', 'Ten minutes, Tuesday at ten. You already know what bothers her.', '“So, tell me how it works.”']];

export const leadsTop = `<nav class="kn" aria-label="On this page"><ul>${[['list', 'list', 'The list'], ['kc', 'call', 'Cold calling'], ['em', 'mail', 'Cold email'], ['ks', 'social', 'Social media'], ['km', 'ad', 'Ads and old quotes'], ['kt', 'all', 'All together']].map(q => `<li><button type="button" data-go="${q[0]}">${ic(q[1])}<b>${q[2]}</b></button></li>`).join('')}</ul></nav>`;

export const leadsCalls = `<section class="kc" data-life="ring" data-k="kc"><div class="kc-t"><h2>Cold calling. You try it.</h2><p>You’re Sam. You’re calling for <span data-name=""></span>. Pick what to say, and keep Dana on the line.</p><div class="kc-w" aria-live="polite"></div></div><div class="kc-p"><div class="kc-h"><i class="wv" aria-hidden="true">${'<u></u>'.repeat(18)}</i><span><b class="kc-n"></b><small class="kc-m"></small></span><em class="pt" role="img"></em></div><div class="kc-b"></div></div></section>
<section class="ko" data-life="ring"><div><h2>Five things people say to end a call</h2><p>Every caller hears these before lunch. Pick one, and hear what we say back.</p><div class="ko-b">${SAY.map((q, i) => `<button type="button" data-o="${i}">${q[0]}</button>`).join('')}</div></div><div class="ko-a" aria-live="polite"></div></section>
<section class="kh"><h2>The right hour is half the call</h2><ul>${HRS.map(q => `<li>${clock(q[0])}<div><b>${q[1]}, ${q[2]}</b><p>${q[3]}</p></div></li>`).join('')}</ul><p>These are where we start. After the first fifty calls, your own numbers decide. And a person always makes the call. In the U.S., sales calls with an AI voice generally need written permission first.</p></section>
<section class="kr"><img src="img/phone-call.jpg" alt="An icL team member taking a call at her desk" width="1800" height="1490" loading="lazy" decoding="async"><div>${RECORD.all ? `<h2>${RECORD.all.calls} cold calls. ${RECORD.all.leads} leads.</h2><p>For our clients, ${RECORD.all.from}.</p>` : `<h2><b>${RECORD.calls}</b> cold calls in three months</h2><p>Our team made them for our own businesses, ${RECORD.when}. We dial every working day, so we know what a slow Tuesday feels like.</p>`}<div class="kr-n" aria-hidden="true">${[...Array(9)].map((_, i) => `<i class="${i === 5 ? 'y' : ''}">${ic('call')}</i>`).join('')}</div><p><b>${RECORD.people} of those calls reached the person who decides.</b> That’s about one in nine. So we clean the list first, and we don’t waste the ninth call.</p></div></section>`;

export const leadsSocial = `<section class="ks" data-life="bub" data-k="ks"><div class="ks-p"><div class="ks-i"></div></div><div class="ks-t"><h2>Social media. Three of these are customers.</h2><p>Five people commented on your post. Tap the ones you’d message.</p><ol class="ks-c"></ol><p class="ks-s" aria-live="polite"></p></div></section>
<section class="kf" data-life="bub"><h2>How a post turns into a phone call</h2><ol>${[['A post with a reason to answer', '“Which one would you pick?” gets more replies than “Check out our work.”'], ['A reply while they’re still there', 'We answer comments and messages for you, in your voice.'], ['Two questions, in private', 'What do you need, and when? It takes a minute, and it sorts lookers from buyers.'], ['A time, not “let us know”', '“Is Thursday any good?” ends in a yes or a no. Both are useful.']].map(q => `<li><b>${q[0]}</b><p>${q[1]}</p></li>`).join('')}</ol><a class="lnk" href="#social">See how we run your page</a></section>`;

export const leadsMore = `<section class="km" data-k="km"><h2>Three more places we look</h2><div class="km-g"><article><div class="km-v"><div class="lf"><b>Get a price</b><u>Name</u><u>Phone</u><p>When do you need it?</p><div class="lf-o"><button type="button" data-lf="0">This week</button><button type="button" data-lf="1">This month</button><button type="button" data-lf="2">Just looking</button></div><small aria-live="polite">Pick one. It decides what happens next.</small></div></div><h3>Facebook and Instagram ads with a form</h3><p>The form opens inside the app, so it’s easy to fill in. Too easy. So we add one question that makes people think.</p></article>
<article><div class="km-v"><div class="oq">${[['March', 'Asked for a price', 'Too busy'], ['June', 'Asked again', 'No reply'], ['Today', 'We call', '“Oh, good timing.”']].map(q => `<p><small>${q[0]}</small><b>${q[1]}</b><span>${q[2]}</span></p>`).join('')}</div></div><h3>Your old quotes</h3><p>People who asked for a price and went quiet. They already know your name, so we call them before we call any stranger.</p></article>
<article><div class="km-v"><div class="ph2"><i></i><b>New request</b><span>from your website</span><em>just now</em></div></div><h3>Your own website</h3><p>Someone fills in your form at 2:14. They’re probably filling in two others. We call while your page is still open.</p></article></div></section>`;

export const leadsAll = `<section class="kt" data-k="kt"><h2>Three weeks with Dana</h2><p>One email won’t do it. One call won’t either. This is what they do together.</p><div class="kt-m" aria-live="polite"></div><div class="kt-l"><div class="kt-r" role="group" aria-label="Days">${DAYS().map((d, i) => `<button type="button" data-d="${i}" style="--x:${((d[0] - 1) / 20 * 100).toFixed(2)}%"><i>${ic(d[1])}</i><span>Day ${d[0]}</span></button>`).join('')}</div></div><button type="button" class="btn kt-g">Play the three weeks</button></section>`;

export const leadsGet = get => `<section class="ki"><div><h2>What lands in your calendar</h2><p>Not just a name and a number. You get what she said, so you never start cold.</p>${get}</div><div class="bk"><p><small>Tuesday, 10:00 am</small><b>Dana Reyes, <span class="bk-c"></span></b></p><dl><div><dt>What bothers her</dt><dd class="bk-p"></dd></div><div><dt>Who she uses now</dt><dd>A company that never calls back</dd></div><div><dt>Who else decides</dt><dd>Her boss, over a certain amount</dd></div><div><dt>Don’t open with</dt><dd>Price. She’s heard it.</dd></div></dl><small>A made-up example of the note we send you.</small></div></section>`;

/* The four emails, read by the email section in demos.js */
export const emails = (b, who) => [
  ['Day 1', [[`Subject: ${b.id === 'cleaning' ? 'Monday mornings at' : 'a question about'} ${who}`, 'Their name, not ours. It has to look like it was written to one person.'], ['Hi Dana,', 'We found out who decides before we wrote. “To whom it may concern” gets deleted.'], [`I work with ${b.name}${S.town ? ' in ' + S.town : ''}. The ${low(b.who[0])} we talk to often mention ${b.pain}.`, 'It opens with their problem. They already know they have it.'], ['Is that something you’re dealing with, or is it sorted?', 'One easy question. “It’s sorted” is a fine answer, and it still starts a conversation.'], ['If it’s useful, I can show you how we’d handle it in ten minutes.', 'One small next step. No attachment, no brochure.']]],
  ['Day 4', [['Hi Dana,', 'It’s a reply to the first email, so she can see what it’s about.'], ['Here’s the last one we finished.', 'Nothing about “just checking in”. Every follow-up brings something new.'], ['PIC', 'A picture says you’re real faster than a paragraph does.'], ['Want one like it?', 'Four words. She can answer from the elevator.']]],
  ['Day 9', [['Hi Dana,', 'Still short. It should fit on a phone without scrolling.'], ['Am I asking the right person about this?', 'People like to pass things on. It’s easier than saying no.'], [`If somebody else looks after it at ${who}, just send me a name.`, 'A name from inside beats any list. The next email starts with “Dana said to ask you”.']]],
  ['Day 16', [['Hi Dana,', 'The last one. We stop at four.'], ['I’ll leave it there, so your inbox gets some peace.', 'We say we’re stopping, and then we stop.'], [`If ${b.pain} ${/^(staff|complaints|guests|shirts|tenants|new hires|clients)/.test(b.pain) ? 'come' : 'comes'} up again, just reply and I’ll pick it up.`, 'It leaves the door open and asks for nothing. That’s often when people answer.'], ['Sam', 'A real name. Replies go to a person who reads them.']]]];

export function mountLeads(x, names) {
  const { $, $$, calm, onLeave } = x, off = []; const later = (f, t) => { const id = setTimeout(f, calm ? 0 : t); off.push(() => clearTimeout(id)); return id; }; onLeave(() => off.forEach(f => f()));
  $('.kn').onclick = e => { const b = e.target.closest('[data-go]'); if (!b) return; const k = b.dataset.go, t = k === 'list' ? $('.ld-l') : $(k === 'em' ? '.em' : `[data-k="${k}"]`); scrollTo({ top: t.getBoundingClientRect().top + scrollY - $('#top').offsetHeight - (k === 'list' ? 20 : 0), behavior: calm ? 'instant' : 'smooth' }); };
  // the call
  let st = 0, left = 5, dead = false, won = false, sent = []; const box = $('.kc-b'), why = $('.kc-w'), P = $('.kc-p'), pt = $('.pt');
  const heart = () => { pt.innerHTML = '<u></u>'.repeat(5); [...pt.children].forEach((u, i) => u.classList.toggle('on', i < left)); pt.setAttribute('aria-label', `Patience left: ${left} of 5`); };
  const ask = () => { const [n, l, a] = CALL()[st]; $('.kc-n').textContent = n; $('.kc-m').textContent = names()[0]; box.innerHTML = `<p class="th">${l}</p><div class="op">${a.map((q, i) => `<button type="button" data-a="${i}"${sent.includes(i) ? ' disabled' : ''}>${q[0]}</button>`).join('')}</div>`; heart(); P.classList.remove('off', 'won'); };
  const restart = () => { st = 0; left = 5; dead = won = false; sent = []; why.innerHTML = ''; ask(); };
  box.onclick = e => { if (e.target.closest('.again')) { restart(); box.querySelector('button').focus({ preventScroll: true }); return; } const b = e.target.closest('[data-a]'); if (!b || dead || won) return; const i = +b.dataset.a, [w, c, t] = CALL()[st][2][i]; why.className = 'kc-w ' + (c ? 'no' : 'ye'); why.innerHTML = `<b>${c ? 'Not that one.' : 'That works.'}</b><p>${t}</p>`;
    if (c) { left -= c; sent.push(i); if (left <= 0) { left = 0; dead = true; P.classList.add('off'); heart(); box.innerHTML = '<p class="th">Click.</p><p class="en">She hung up. It happens to us too. We write down why, and call back another day.</p><button type="button" class="btn again">Call again</button>'; } else ask(); }
    else { st++; sent = []; if (st === 5) { won = true; P.classList.add('won'); $('.kc-n').textContent = 'Call ended'; box.innerHTML = `<p class="th me">Tuesday at ten works.</p><p class="en">${left === 5 ? 'You booked Dana without a single wrong turn.' : 'You booked Dana.'} Now do it again tomorrow, with someone who isn’t in the mood.</p><button type="button" class="btn again">Call again</button>`; } else ask(); }
    box.querySelector('button:not([disabled])')?.focus({ preventScroll: true }); };
  ask();
  // what people say
  const oa = $('.ko-a'), so = i => { $$('.ko-b button').forEach((b, j) => b.toggleAttribute('aria-pressed', j === i) && b.setAttribute('aria-pressed', 'true')); oa.innerHTML = `<p class="big">${SAY[i][1]}</p><p>${SAY[i][2]}</p>`; }; $('.ko-b').onclick = e => { const b = e.target.closest('[data-o]'); if (b) so(+b.dataset.o); }; so(0);
  // comments
  const cs = $('.ks-c'), ss = $('.ks-s'), hit = new Set(); const drawC = () => { cs.innerHTML = COM().map((q, i) => `<li class="${hit.has(i) ? q[2] ? 'y' : 'n' : ''}"><button type="button" data-i="${i}" aria-expanded="${hit.has(i)}"><i aria-hidden="true">${q[0][0].toUpperCase()}</i><span><b>${q[0]}</b> ${q[1]}</span></button>${hit.has(i) ? `<div><p class="rp"><b>${me()}</b> ${q[3]}</p><p>${q[4]}</p></div>` : ''}</li>`).join(''); const k = [...hit].filter(i => COM()[i][2]).length; ss.textContent = k === 3 ? 'That’s all three. Each of them wrote first, so it’s not even a cold call.' : `${k} of 3 found`; };
  cs.onclick = e => { const b = e.target.closest('[data-i]'); if (!b) return; const i = +b.dataset.i; hit.has(i) ? hit.delete(i) : hit.add(i); drawC(); $(`[data-i="${i}"]`, cs).focus({ preventScroll: true }); };
  // the lead form
  const LF = ['Your phone rings. We call them today.', 'We call this week and find a time.', 'No call. They see your posts, and we ask again in a month.'], lf = $('.lf'); lf.onclick = e => { const b = e.target.closest('[data-lf]'); if (!b) return; $$('.lf-o button').forEach(q => q === b ? q.setAttribute('aria-pressed', 'true') : q.removeAttribute('aria-pressed')); $('small', lf).textContent = LF[+b.dataset.lf]; };
  // three weeks
  const m = $('.kt-m'), bs = $$('.kt-r button'), L = $('.kt-l'); let at = 0, play = 0; const day = i => { at = i; const d = DAYS()[i]; bs.forEach((b, j) => { b.classList.toggle('dn', j <= i); j === i ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'); }); $('.kt').style.setProperty('--p', (d[0] - 1) / 20); m.innerHTML = `<div class="kt-d"><i>${ic(d[1])}</i><h3>${d[2]}</h3><p>${d[3]}</p></div><blockquote><small>What Dana thinks</small>${d[4]}</blockquote>`; const b = bs[i]; if (L.scrollWidth > L.clientWidth) L.scrollTo({ left: b.offsetLeft - L.clientWidth / 2 + 30, behavior: calm ? 'instant' : 'smooth' }); };
  const g = $('.kt-g'), halt = () => { clearTimeout(play); play = 0; g.textContent = at === 7 ? 'Play it again' : 'Play the three weeks'; }, go = () => { if (at >= 7) return halt(); day(at + 1); play = setTimeout(go, 2100); }; off.push(() => clearTimeout(play));
  g.onclick = () => { if (play) return halt(); day(0); g.textContent = 'Pause'; play = setTimeout(go, 1600); }; $('.kt-r').onclick = e => { const b = e.target.closest('[data-d]'); if (b) { halt(); day(+b.dataset.d); halt(); } }; day(0);
  const all = () => { restart(); drawC(); day(at); const b = brand(); $('.ks-i').innerHTML = post(b, 1); $('.bk-c').textContent = names()[0]; $('.bk-p').textContent = b.pain[0].toUpperCase() + b.pain.slice(1); }; all(); document.addEventListener('brand', all); off.push(() => document.removeEventListener('brand', all));
}
