import '@fontsource/ubuntu/latin-400.css'
import '@fontsource/ubuntu/latin-700.css'
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { Deck, Slide } from '../../shared/deck'
import { useTalkPaths } from '../../shared/paths'
import brailleDisplay from './assets/img/braille-display.jpg'
import demoShift from './assets/img/demo-shift.png'
import goodCard from './assets/img/good-card.png'
import goodFocus from './assets/img/good-focus.png'
import networkAccept from './assets/img/network-accept.png'
import networkDecline from './assets/img/network-decline.png'
import networkPurchase from './assets/img/network-purchase.png'
import screenReaderStill from './assets/img/screen-reader.png'
import networkVideo from './assets/media/network.mp4'
import screenReaderVideo from './assets/media/screen-reader.mp4'
import shiftVideo from './assets/media/shift.mp4'
import './deck.css'

function Remember({ children }: { children: ReactNode }) {
  return (
    <p className="remember">
      <span>Remember</span>
      {children}
    </p>
  )
}

/** The strip at the bottom of each check slide. */
function Value({ why, check, keep }: { why: ReactNode; check: ReactNode; keep: ReactNode }) {
  return (
    <dl className="value">
      <div>
        <dt>Why it matters</dt>
        <dd>{why}</dd>
      </div>
      <div>
        <dt>Check it</dt>
        <dd>{check}</dd>
      </div>
      <div>
        <dt>Keep as evidence</dt>
        <dd>{keep}</dd>
      </div>
    </dl>
  )
}

type QA = { q: ReactNode; a: ReactNode }

function Questions({ items }: { items: QA[] }) {
  return (
    <dl className="qa">
      {items.map((item, index) => (
        <div key={index}>
          <dt>{item.q}</dt>
          <dd>{item.a}</dd>
        </div>
      ))}
    </dl>
  )
}

function Word({ label, children }: { label: string; children: ReactNode }) {
  return (
    <p className="word">
      <b>{label}</b>
      {children}
    </p>
  )
}

export default function LocketDeck() {
  const paths = useTalkPaths()

  return (
    <Deck className="locket-deck" notesHref={paths.notes}>
      {/* The talk: slides 1 to 14, about 10 minutes. */}

      <Slide topic="Opening" className="dark" labelledBy="title">
        <div className="cover">
          <div className="cover-copy">
            <p className="label">NoTambourine · Learn Friday · 4 December 2026</p>
            <h1 id="title">Would I buy this locket?</h1>
            <p>
              I tap <strong>Add to bag</strong> just as a banner appears. What ends up in my bag?
            </p>
            <p>Six checks to catch problems early and show clients what improved.</p>
            <p className="small">10 minutes · six storefront checks</p>
          </div>
          <img
            src={goodFocus}
            alt="Heart Locket product card with a blue outline around Add to bag"
          />
        </div>
      </Slide>

      <Slide topic="Six checks" labelledBy="map-title">
        <header className="slide-heading">
          <h2 id="map-title">Six checks, and why they matter</h2>
          <p className="takeaway">
            <strong>Follow one purchase.</strong> At each step, ask what could go wrong and what
            evidence would catch it.
          </p>
        </header>
        <ol className="map tiles" role="list">
          <li className="tile">
            <p className="label">1 · Search &amp; AI</p>
            <h3>Will it hold two photos?</h3>
            <p>Clear facts help shoppers find the right product and decide if it fits.</p>
          </li>
          <li className="tile">
            <p className="label">2 · Privacy</p>
            <h3>I said no. Did the store listen?</h3>
            <p>Respecting a choice protects shopper trust and keeps shopping available.</p>
          </li>
          <li className="tile">
            <p className="label">3 · A/B testing</p>
            <h3>Which button makes it easier for me?</h3>
            <p>An experiment shows whether a change actually helps people move forward.</p>
          </li>
          <li className="tile">
            <p className="label">4 · Speed</p>
            <h3>Will the button stay where I tap?</h3>
            <p>If the page jumps while I tap, I put the wrong thing in my bag.</p>
          </li>
          <li className="tile">
            <p className="label">5 · Accessibility</p>
            <h3>Can I buy it without seeing the screen?</h3>
            <p>People need to be able to complete the purchase independently.</p>
          </li>
          <li className="tile">
            <p className="label">6 · Analytics</p>
            <h3>I placed one order. Did it count once?</h3>
            <p>Reliable purchase events give clients better evidence for marketing decisions.</p>
          </li>
        </ol>
      </Slide>

      <Slide topic="Search & AI" labelledBy="search-title">
        <header className="slide-heading">
          <p className="label">1 of 6 · Search &amp; AI</p>
          <h2 id="search-title">Will it hold two photos?</h2>
          <p className="takeaway">
            <strong>Put the answer in visible product copy.</strong> Give shoppers a fact they can
            find and use.
          </p>
        </header>
        <div className="split evidence fact-compare">
          <div className="example cream">
            <span className="locket-detail">
              <img src={goodCard} alt="Heart-shaped locket illustration" />
            </span>
            <div>
              <p className="label">Product page A</p>
              <h3>Made for memories</h3>
              <p>How many photos fit?</p>
            </div>
          </div>
          <div className="example product-fact">
            <p className="label">Product page B</p>
            <h3>Holds two photos</h3>
            <p>One photo in each side of the locket.</p>
          </div>
        </div>
        <Value
          why="People can rule a product in or out before they order. Search systems have a clear fact to retrieve."
          check="Find the fact on the page. On a public URL, use Search Console to check indexability."
          keep="The URL and the exact copy. Check that relevant product markup agrees with the page."
        />
      </Slide>

      <Slide topic="Privacy" labelledBy="privacy-title">
        <header className="slide-heading">
          <p className="label">2 of 6 · Privacy</p>
          <h2 id="privacy-title">I said no. Did the store listen?</h2>
          <p className="takeaway">
            <strong>Shopping works either way.</strong> Verify what changes behind the banner.
          </p>
        </header>
        <div className="split network-pair">
          <figure className="media-box">
            <h3>Decline → Add to bag</h3>
            <img
              src={networkDecline}
              alt="Chrome Network panel shows one cart.gif request after Decline. The optional-pixel.gif row is absent."
            />
            <p>The cart request appears.</p>
          </figure>
          <figure className="media-box">
            <h3>Accept → Add to bag</h3>
            <img
              src={networkAccept}
              alt="Chrome Network panel shows cart.gif and optional-pixel.gif after Accept."
            />
            <p>The cart and optional pixel appear.</p>
          </figure>
        </div>
        <p className="small">
          <strong>Chrome DevTools capture from a local demo.</strong>{' '}
          <a className="screen-only" href={paths.file('demos/network.html')}>
            Try it
          </a>
          <span className="screen-only">
            {' '}
            · <a href={networkVideo}>Watch the walkthrough</a>
          </span>
        </p>
        <Value
          why="A choice only builds trust when the store respects it."
          check="Use fresh sessions. Record before choosing. Repeat the same cart action in both."
          keep="Region, choice, request details and whether the cart still worked."
        />
      </Slide>

      <Slide topic="A/B testing" labelledBy="tests-title">
        <header className="slide-heading">
          <p className="label">3 of 6 · A/B testing</p>
          <h2 id="tests-title">Which button makes it easier for me?</h2>
          <p className="takeaway">
            <strong>Randomly give each shopper one label.</strong> Measure whether more start adding
            a photo.
          </p>
        </header>
        <figure className="evidence">
          <div className="split examples">
            <div className="example cream">
              <p className="label">Version A</p>
              <h3 className="demo-button">Customize</h3>
              <p>
                <strong>20 / 100</strong> photo starts
              </p>
              <div className="bars" aria-hidden="true">
                <span style={{ width: '20%' }} />
              </div>
            </div>
            <div className="example">
              <p className="label">Version B</p>
              <h3 className="demo-button">Add your photo</h3>
              <p>
                <strong>24 / 100</strong> photo starts
              </p>
              <div className="bars" aria-hidden="true">
                <span style={{ width: '24%' }} />
              </div>
            </div>
          </div>
          <figcaption className="small caption">
            Example on a 0 to 100% scale. The observed lift is 4 percentage points. Keep the result
            open at this sample size and watch for a drop in orders.
          </figcaption>
        </figure>
        <Value
          why="A clearer button might help shoppers start. The experiment gives the client evidence for that decision."
          check="Set the metric, sample size and stopping rule up front. Keep every shopper in their assigned group."
          keep="Both rates, the uncertainty, the order guardrail and the decision."
        />
      </Slide>

      <Slide topic="Speed" labelledBy="speed-title">
        <header className="slide-heading">
          <p className="label">4 of 6 · Speed</p>
          <h2 id="speed-title">Will the button stay where I tap?</h2>
        </header>
        <div className="split evidence performance">
          <figure>
            <div className="media-box">
              <video
                className="screen-only"
                src={shiftVideo}
                poster={demoShift}
                controls
                muted
                playsInline
                preload="auto"
                aria-label="Six-second demo showing a late banner move the Add to bag button"
              />
              <img
                className="print-only"
                src={demoShift}
                alt="A late banner makes the tap hit Add gift wrap on the left. On the right, reserved space keeps Add to bag under the tap."
              />
            </div>
            <figcaption className="small caption">
              Same tap, two outcomes.{' '}
              <a className="screen-only" href={paths.file('demos/shift.html')}>
                Try the demo
              </a>
            </figcaption>
          </figure>
          <div className="demo-copy">
            <h3>Leave room for the banner.</h3>
            <p>Then it can load without pushing the button away from my finger.</p>
            <dl className="steps compact">
              <div>
                <dt>Show up</dt>
                <dd>I see the locket fast.</dd>
              </div>
              <div>
                <dt>Respond</dt>
                <dd>The page reacts as soon as I tap.</dd>
              </div>
              <div>
                <dt>Stay still</dt>
                <dd>Nothing moves under my finger.</dd>
              </div>
            </dl>
          </div>
        </div>
        <Value
          why="A late layout shift can make a correct tap add the wrong item."
          check="Load a fresh product page on a phone. Watch the button as late content arrives."
          keep="A before-and-after recording and the device or network used."
        />
      </Slide>

      <Slide topic="Accessibility" labelledBy="keyboard-title">
        <header className="slide-heading">
          <p className="label">5 of 6 · Accessibility</p>
          <h2 id="keyboard-title">How do I know it’s in my bag?</h2>
          <p className="takeaway">
            A <strong>screen reader</strong> reads the page out loud for shoppers who can’t see the
            screen.
          </p>
        </header>
        <div className="split evidence screen-reader">
          <figure>
            <div className="media-box">
              <video
                className="screen-only"
                src={screenReaderVideo}
                poster={screenReaderStill}
                controls
                playsInline
                preload="metadata"
                aria-label="Orca screen reader demo on two versions of Add to bag"
              />
              <img
                className="print-only"
                src={screenReaderStill}
                alt="Both cards show a message. In the second card, Orca reads the confirmation when focus reaches the View bag link."
              />
            </div>
            <figcaption className="small caption">
              Orca screen reader on a demo store.{' '}
              <span className="screen-only">
                Play with sound. <Link to={`${paths.notes}#listen`}>Transcript</Link>
              </span>
              <span className="print-only">See the session notes for the transcript.</span>
            </figcaption>
          </figure>
          <dl className="steps">
            <div>
              <dt>Name it</dt>
              <dd>The button says “Add to bag.”</dd>
            </div>
            <div>
              <dt>Reach it</dt>
              <dd>
                <kbd>Tab</kbd> to it and press <kbd>Enter</kbd>.
              </dd>
            </div>
            <div>
              <dt>Confirm it</dt>
              <dd>Orca reads what went into the bag.</dd>
            </div>
          </dl>
        </div>
        <Value
          why="A shopper needs to know what went into the bag before continuing."
          check="Use a keyboard and a screen reader. Listen for the cart update."
          keep="The keys you pressed, where focus went and what was announced."
        />
      </Slide>

      <Slide topic="Accessible checkout" labelledBy="impact-title">
        <header className="slide-heading">
          <p className="label">5 of 6 · Accessibility</p>
          <h2 id="impact-title">Can I finish checkout on my own?</h2>
          <p className="takeaway">
            Try the <strong>whole task</strong> with a keyboard and a screen reader.
          </p>
        </header>
        <div className="split evidence">
          <div className="checkout-facts">
            <div>
              <strong className="metric">86%</strong>
              <p>
                of surveyed blind, low-vision and deafblind web shoppers reported problems at least
                sometimes.
              </p>
            </div>
            <div>
              <strong className="metric">44%</strong>
              <p>
                of surveyed website users said they’d switch businesses after encountering an access
                barrier.
              </p>
            </div>
            <p className="small">
              <a href="https://afb.org/research-and-initiatives/bdis-series/barriers-digital-inclusion-survey/executive-summary">
                American Foundation for the Blind survey, 2023
              </a>
            </p>
          </div>
          <figure className="braille">
            <img
              src={brailleDisplay}
              alt="Close-up of the raised pins on a refreshable braille display"
            />
            <figcaption className="small">
              A braille display lets someone read by touch.{' '}
              <a href="https://commons.wikimedia.org/wiki/File:Refreshable_Braille_display.jpg">
                Ralf Roletschek
              </a>{' '}
              · <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>
            </figcaption>
          </figure>
        </div>
      </Slide>

      <Slide topic="Analytics" labelledBy="numbers">
        <header className="slide-heading">
          <p className="label">6 of 6 · Analytics</p>
          <h2 id="numbers">I placed one order. Did it count once?</h2>
          <p className="takeaway">
            <strong>Trace a test order</strong> from the store to the purchase event.
          </p>
        </header>
        <div className="split evidence network-single">
          <div className="example cream">
            <p className="label">Demo order confirmed</p>
            <h3>DEMO-1042</h3>
            <p>Heart Locket · USD 129 merchandise value</p>
            <p className="small">
              Revisiting the confirmation should send zero new purchase events.
            </p>
          </div>
          <figure className="media-box">
            <img
              src={networkPurchase}
              alt="Chrome Network Payload from the local demo. Event purchase, transaction ID DEMO-1042, value 129 and currency USD."
            />
            <figcaption className="small caption">
              Local example request. On a store, also check GA4 DebugView.
            </figcaption>
          </figure>
        </div>
        <Value
          why="A duplicate can inflate reported sales and skew where clients spend."
          check="Inspect the purchase, its destination and its fields. Reopen the confirmation."
          keep="Order ID, event fields, send count and DebugView result."
        />
      </Slide>

      <Slide topic="Weekly snapshot" labelledBy="snapshot-title">
        <header className="slide-heading">
          <p className="label">How we use this at NoTambourine</p>
          <h2 id="snapshot-title">Is it getting easier to shop here?</h2>
          <p className="takeaway">
            A repeatable check can become a <strong>client snapshot</strong>. Pick one service area
            and measure it consistently.
          </p>
        </header>
        <div className="split evidence snapshot">
          <figure className="example cream">
            <p className="label">Example · Weekly accessibility snapshot</p>
            <p className="metric">3 → 1</p>
            <h3>Product pages with unnamed buttons</h3>
            <figcaption className="small">
              Example numbers from last week to this week. Same five pages, same scan.
            </figcaption>
          </figure>
          <dl className="steps">
            <div>
              <dt>Check it before release</dt>
              <dd>Can I add the locket and hear what went in?</dd>
            </div>
            <div>
              <dt>Run it again next week</dt>
              <dd>Scan the same pages so a change stands out.</dd>
            </div>
            <div>
              <dt>Show the client what changed</dt>
              <dd>
                Record what changed and what you measured. Discuss the next fix in the review.
              </dd>
            </div>
          </dl>
        </div>
      </Slide>

      <Slide topic="Recap" labelledBy="recap-title">
        <header className="slide-heading">
          <p className="label">Recap</p>
          <h2 id="recap-title">Six things to remember</h2>
          <p className="takeaway">
            <strong>Find it. Buy it. Trust it.</strong> One short rule for each question.
          </p>
        </header>
        <ol className="rules tiles">
          <li className="tile">
            <p className="label">1 · Search &amp; AI</p>
            <h3>Say it in words.</h3>
            <p>“Will it hold two photos?”</p>
          </li>
          <li className="tile">
            <p className="label">2 · Privacy</p>
            <h3>Decline means decline.</h3>
            <p>“I said no. Did the store listen?”</p>
          </li>
          <li className="tile">
            <p className="label">3 · A/B testing</p>
            <h3>Set the rules first.</h3>
            <p>“Which button makes it easier for me?”</p>
          </li>
          <li className="tile">
            <p className="label">4 · Speed</p>
            <h3>Show up. Respond. Stay still.</h3>
            <p>“Will the button stay where I tap?”</p>
          </li>
          <li className="tile">
            <p className="label">5 · Accessibility</p>
            <h3>Name it. Reach it. Confirm it.</h3>
            <p>“How do I know it’s in my bag?”</p>
          </li>
          <li className="tile">
            <p className="label">6 · Analytics</p>
            <h3>One order, one purchase event.</h3>
            <p>“I placed one order. Did it count once?”</p>
          </li>
        </ol>
      </Slide>

      <Slide topic="Quiz" labelledBy="quiz-title">
        <header className="slide-heading">
          <p className="label">Quick quiz · 60 seconds</p>
          <h2 id="quiz-title">What would make this easier for me?</h2>
        </header>
        <ol className="quiz quiz-six">
          <li>The locket capacity is only on an image. What would you change?</li>
          <li>The cart works after Decline, but an optional pixel fires. What would you check?</li>
          <li>B gets 24 photo starts and A gets 20, out of 100 each. Ship B?</li>
          <li>A late banner moves Add to bag under your thumb. What would you change?</li>
          <li>Add to bag works with Enter, but the screen reader stays quiet. What’s missing?</li>
          <li>One order produced two purchase requests. Where would you look?</li>
        </ol>
      </Slide>

      <Slide topic="Answers" labelledBy="answers-title">
        <header className="slide-heading">
          <p className="label">Quick quiz · Answers</p>
          <h2 id="answers-title">What evidence would you ask for?</h2>
        </header>
        <ol className="quiz quiz-six">
          <li>
            <strong>Search &amp; AI</strong>
            <p className="answer">Show the capacity in the product copy.</p>
          </li>
          <li>
            <strong>Privacy</strong>
            <p className="answer">
              Capture the request, consent state and initiator. Compare to the agreed setup.
            </p>
          </li>
          <li>
            <strong>A/B testing</strong>
            <p className="answer">
              Follow the stopping rule. The rates alone leave too much uncertainty.
            </p>
          </li>
          <li>
            <strong>Speed</strong>
            <p className="answer">Reserve the banner’s space before it loads.</p>
          </li>
          <li>
            <strong>Accessibility</strong>
            <p className="answer">Announce the cart update and test that it’s heard.</p>
          </li>
          <li>
            <strong>Analytics</strong>
            <p className="answer">
              Check the order ID, each sender and whether revisiting resends purchase.
            </p>
          </li>
        </ol>
      </Slide>

      <Slide topic="Thank you" className="dark close" labelledBy="thanks-title">
        <div className="cover">
          <div className="cover-copy">
            <p className="label">Thank you</p>
            <h2 id="thanks-title">Would I shop here again?</h2>
            <p>
              Yes, if I can <strong>find it, buy it and trust the store</strong> to respect my
              choices.
            </p>
            <p className="next-preview">
              Which check will you try on your next store preview? Try it, then post what happened
              in Slack.
            </p>
            <p className="small">
              <Link className="screen-only" to={`${paths.notes}#guide`}>
                Take the checks with you in the team guide
              </Link>
              <span className="print-only">
                Questions and a one-page cheat sheet follow on slides 15 to 22.
              </span>
            </p>
          </div>
          <img src={goodFocus} alt="The Heart Locket and its Add to bag button" />
        </div>
      </Slide>

      {/* Backup: slides 15 to 22, for questions after the talk. */}

      <Slide topic="If someone asks" backup labelledBy="backup-title">
        <header className="slide-heading">
          <p className="label">Backup · Questions</p>
          <h2 id="backup-title">If someone asks</h2>
          <p className="takeaway">
            Short answers to the questions people usually ask.{' '}
            <strong>Pick a check to jump to it.</strong>
          </p>
        </header>
        <ul className="index tiles" role="list">
          <li className="tile">
            <a href="#16">
              <span className="label">Slide 16 · Search &amp; AI</span>
              <h3>Do we need llms.txt?</h3>
              <p>SEO vs AEO, structured data, AI visits in GA4</p>
            </a>
          </li>
          <li className="tile">
            <a href="#17">
              <span className="label">Slide 17 · Privacy</span>
              <h3>Decline, but Google still loads?</h3>
              <p>Cookieless pings, fresh windows, adding a pixel</p>
            </a>
          </li>
          <li className="tile">
            <a href="#18">
              <span className="label">Slide 18 · A/B testing</span>
              <h3>So did B win?</h3>
              <p>Sample size, peeking, ties, what we never test</p>
            </a>
          </li>
          <li className="tile">
            <a href="#19">
              <span className="label">Slide 19 · Speed</span>
              <h3>Lighthouse says 60. Bad?</h3>
              <p>Google’s three numbers, the 500 ms rule, Safari</p>
            </a>
          </li>
          <li className="tile">
            <a href="#20">
              <span className="label">Slide 20 · Accessibility</span>
              <h3>Can’t we install a widget?</h3>
              <p>Scans vs real tests, screen readers, live updates</p>
            </a>
          </li>
          <li className="tile">
            <a href="#21">
              <span className="label">Slide 21 · Analytics</span>
              <h3>Doesn’t GA4 dedupe?</h3>
              <p>Order IDs, double senders, GA4 vs Shopify</p>
            </a>
          </li>
        </ul>
        <p className="small">
          Slide 22 is a one-page cheat sheet: the six checks, the tool for each, and how to report a
          bug.
        </p>
      </Slide>

      <Slide topic="Backup · Search & AI" className="backup" backup labelledBy="qa-search">
        <Remember>Say it in words.</Remember>
        <header className="slide-heading">
          <p className="label">Backup · 1 · Search &amp; AI</p>
          <h2 id="qa-search">Questions about search and AI</h2>
        </header>
        <Questions
          items={[
            {
              q: 'What’s the real difference between SEO and AEO?',
              a: 'SEO gets the page into the list of results. AEO gets its facts into the AI’s answer. The work is mostly the same: clear, true text on a page that loads well.',
            },
            {
              q: 'Do we need an llms.txt file?',
              a: 'No. Google’s guide to AI search (May 2026) says no special AI files, markup or Markdown copies are needed. Normal good pages are what it uses.',
            },
            {
              q: 'Does structured data (JSON-LD) help?',
              a: 'It helps search engines read price, stock and reviews. A good extra, never a replacement for visible text. Never put a claim in it that the page doesn’t make.',
            },
            {
              q: 'How do we know a visit came from ChatGPT?',
              a: (
                <>
                  Look for a <code>utm_source=chatgpt.com</code> tag or a chatgpt.com referrer.
                  Visits without identifiable source data can appear as Direct.
                </>
              ),
            },
          ]}
        />
        <Word label="Word to know">
          Crawlers are bots that read pages. OpenAI’s <code>OAI-SearchBot</code> feeds ChatGPT
          search and <code>GPTBot</code> collects training data. A store can allow one and block the
          other.
        </Word>
      </Slide>

      <Slide topic="Backup · Privacy" className="backup" backup labelledBy="qa-privacy">
        <Remember>Decline means decline.</Remember>
        <header className="slide-heading">
          <p className="label">Backup · 2 · Privacy</p>
          <h2 id="qa-privacy">Questions about privacy</h2>
        </header>
        <Questions
          items={[
            {
              q: 'After Decline, I still see a request to Google. Wrong?',
              a: 'Basic Consent Mode blocks Google tags before consent. Advanced mode can send cookieless pings when denied. Check the tag configuration and which consent category applies.',
            },
            {
              q: 'Why test in a fresh window each time?',
              a: 'The first answer is saved. Close all private windows between runs or use isolated profiles. Private windows in one session can share storage.',
            },
            {
              q: 'The banner doesn’t show for me. Is it broken?',
              a: 'Shopify shows it based on where the visitor is. Check the store’s privacy settings, or test from a region the client sells to.',
            },
            {
              q: 'How should a new tracking tool be added?',
              a: 'Confirm who owns tracking, which purpose the tag serves and when it may load. Use a consent-aware integration and verify its behavior.',
            },
          ]}
        />
        <Word label="Why it matters">
          Browser requests show client-side activity. Review app or server-side destinations with
          the tracking owner for a fuller picture.
        </Word>
      </Slide>

      <Slide topic="Backup · A/B testing" className="backup" backup labelledBy="qa-ab">
        <Remember>Set the rules first.</Remember>
        <header className="slide-heading">
          <p className="label">Backup · 3 · A/B testing</p>
          <h2 id="qa-ab">Questions about A/B tests</h2>
        </header>
        <Questions
          items={[
            {
              q: 'So did “Add your photo” win, 24 vs 20?',
              a: 'With 100 per group, the difference is uncertain. A fixed-horizon test targeting 20% to 24% needs about 1,700 eligible shoppers per group at 5% significance and 80% power.',
            },
            {
              q: 'How long should a test run?',
              a: 'Set the sample and schedule before launch. Cover normal shopping cycles and account for promotions in the plan.',
            },
            {
              q: 'Why not check the results every day?',
              a: 'Checking daily and stopping on a good day (“peeking”) makes false wins far more likely. Decide when to stop before you start.',
            },
            {
              q: 'What if it’s a tie?',
              a: 'If the estimate is too imprecise, record an inconclusive result. Decide what to keep using the evidence and the cost of changing.',
            },
          ]}
        />
        <Word label="Our line">
          We test clearer labels and layouts. We never test tricks like fake countdowns or fake
          “only 2 left,” whatever the numbers say.
        </Word>
      </Slide>

      <Slide topic="Backup · Speed" className="backup" backup labelledBy="qa-speed">
        <Remember>Show up. Respond. Stay still.</Remember>
        <header className="slide-heading">
          <p className="label">Backup · 4 · Speed</p>
          <h2 id="qa-speed">Questions about speed</h2>
        </header>
        <Questions
          items={[
            {
              q: 'Lighthouse gives us 60. Is that bad?',
              a: 'It’s one lab run, and it moves between runs. Look at LCP, INP and CLS, and at real-visitor data in PageSpeed Insights, before the score.',
            },
            {
              q: 'Doesn’t Google ignore shifts after a tap?',
              a: 'Only for 500 ms after the shopper’s own tap or key press, like opening a menu. The banner in the demo moved by itself, so it counts.',
            },
            {
              q: 'Does Safari measure CLS?',
              a: 'Use Chromium tools to trace shifts. Reproduce the physical tap on an actual iPhone when that device matters to your shoppers.',
            },
            {
              q: 'How do we keep things still?',
              a: (
                <>
                  Give images <code>width</code> and <code>height</code> or{' '}
                  <code>aspect-ratio</code>. Give late content a <code>min-height</code>. Or show it
                  on top of the page instead of pushing it down.
                </>
              ),
            },
          ]}
        />
        <Word label="Google’s names">
          Show up is LCP (2.5 s or less). Respond is INP (200 ms or less). Stay still is CLS (0.1 or
          less). Good means 3 in 4 real visits hit them.
        </Word>
      </Slide>

      <Slide topic="Backup · Accessibility" className="backup" backup labelledBy="qa-a11y">
        <Remember>Name it. Reach it. Confirm it.</Remember>
        <header className="slide-heading">
          <p className="label">Backup · 5 · Accessibility</p>
          <h2 id="qa-a11y">Questions about accessibility</h2>
        </header>
        <Questions
          items={[
            {
              q: 'Lighthouse gives 100. Are we done?',
              a: 'No. Scans catch missing names and low contrast. They can’t tell if you can finish checkout. Try the whole task by keyboard and screen reader.',
            },
            {
              q: 'Can’t we install an accessibility widget?',
              a: 'No. Overlays don’t fix the code, and users often find them in the way. The US FTC fined accessiBe $1M in 2025 for claiming its widget made sites compliant.',
            },
            {
              q: 'Which screen reader should I try?',
              a: (
                <>
                  VoiceOver on Mac (<kbd>Cmd</kbd>+<kbd>F5</kbd>) and iPhone, NVDA on Windows
                  (free), TalkBack on Android. Orca on Linux, as in the demo.
                </>
              ),
            },
            {
              q: 'How do we announce “Added to bag”?',
              a: (
                <>
                  Keep focus on the button. Update the text of a <code>role="status"</code> area
                  that’s already on the page, then listen with a screen reader.
                </>
              ),
            },
          ]}
        />
        <Word label="Why it matters">
          WCAG 2.2 AA is the target. Record the actual task outcome alongside any automated
          findings.
        </Word>
      </Slide>

      <Slide topic="Backup · Analytics" className="backup" backup labelledBy="qa-analytics">
        <Remember>One order, one purchase event.</Remember>
        <header className="slide-heading">
          <p className="label">Backup · 6 · Analytics</p>
          <h2 id="qa-analytics">Questions about analytics</h2>
        </header>
        <Questions
          items={[
            {
              q: 'Doesn’t GA4 remove duplicates itself?',
              a: 'For web purchases, Google uses matching transaction IDs to deduplicate. IDs should be stable per order, unique across orders and nonempty. Inspect every sender.',
            },
            {
              q: 'Why don’t GA4 sales match Shopify?',
              a: 'Compare matching dates, time zones, order definitions and currency. Shopify records orders. GA4 measures observable events. Duplication is one possible cause of a gap.',
            },
            {
              q: 'What usually causes a double count?',
              a: 'Two senders, like a Shopify app and a tag manager both sending purchase. Or the thank-you page sending it again on reload.',
            },
            {
              q: 'What do I check after a test order?',
              a: 'In GA4 DebugView: one purchase, the same order ID, and the right value and currency. Do the same after any tracking change.',
            },
          ]}
        />
        <Word label="Trap">
          Never send <code>transaction_id=""</code>. GA4 treats every purchase with an empty ID as
          the same one, so real orders disappear.
        </Word>
      </Slide>

      <Slide topic="Backup · Cheat sheet" className="backup" backup labelledBy="cheat-title">
        <header className="slide-heading">
          <p className="label">Backup · Cheat sheet</p>
          <h2 id="cheat-title">Six checks for your next preview</h2>
        </header>
        <table className="cheat">
          <thead>
            <tr>
              <th scope="col">Check</th>
              <th scope="col">Five-minute test</th>
              <th scope="col">Tool</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Search &amp; AI</th>
              <td>
                Find the key product fact in visible copy. On a public page, check index status.
              </td>
              <td>
                <kbd>Ctrl</kbd>+<kbd>F</kbd>, view source
              </td>
            </tr>
            <tr>
              <th scope="row">Privacy</th>
              <td>
                Compare fresh Accept and Decline sessions. Verify cart actions and each configured
                tag’s behavior.
              </td>
              <td>DevTools Network tab</td>
            </tr>
            <tr>
              <th scope="row">A/B testing</th>
              <td>
                Before the test, write the change, the one number that decides, and when you’ll
                stop.
              </td>
              <td>The ticket</td>
            </tr>
            <tr>
              <th scope="row">Speed</th>
              <td>Cold-load on a phone and check whether Add to bag moves.</td>
              <td>Phone, PageSpeed Insights</td>
            </tr>
            <tr>
              <th scope="row">Accessibility</th>
              <td>
                Check keyboard focus and the spoken cart update. Continue through test checkout.
              </td>
              <td>VoiceOver, NVDA, axe</td>
            </tr>
            <tr>
              <th scope="row">Analytics</th>
              <td>
                Place an approved test order. Inspect the event fields and check for a second send
                after a revisit.
              </td>
              <td>GA4 DebugView</td>
            </tr>
          </tbody>
        </table>
        <Word label="Report a bug">
          Page and device, your steps, what happened, what you expected. “On the mobile product
          page, I tapped Add to bag as the banner loaded. Gift wrap went in. I expected the locket.”
        </Word>
      </Slide>
    </Deck>
  )
}
