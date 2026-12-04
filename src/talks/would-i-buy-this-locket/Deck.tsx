import '@fontsource/ubuntu/latin-400.css'
import '@fontsource/ubuntu/latin-700.css'
import { useRef, useState, type ReactNode } from 'react'
import { Link } from 'react-router'
import { Deck, Slide } from '../../shared/deck'
import { useTalkPaths } from '../../shared/paths'
import brailleDisplay from './assets/img/braille-display.jpg'
import demoShiftStart from './assets/img/demo-shift-start.png'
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

/** The speed clip has no controls, so one button plays, pauses and replays it. */
function TapClip({ demoHref }: { demoHref: string }) {
  const clip = useRef<HTMLVideoElement>(null)
  const demo = useRef<HTMLAnchorElement>(null)
  const [label, setLabel] = useState('Play the tap')
  const [canPlay, setCanPlay] = useState(true)

  const toggle = async () => {
    const video = clip.current
    if (!video) return
    if (!video.paused) {
      video.pause()
      return
    }
    try {
      await video.play()
    } catch {
      demo.current?.focus()
      setCanPlay(false)
    }
  }

  return (
    <figure>
      <div className="media-box">
        <video
          className="screen-only"
          id="tap-clip"
          ref={clip}
          src={shiftVideo}
          poster={demoShiftStart}
          muted
          playsInline
          preload="metadata"
          aria-label="Simulated tap: a late banner puts Buy now in 1 click under the first tap. Reserving space keeps the second tap on Add to bag."
          onPlay={() => setLabel('Pause the tap')}
          onPause={() => setLabel('Play the tap')}
          onEnded={() => setLabel('Replay the tap')}
        />
        <img
          className="print-only"
          src={demoShift}
          alt="Left: the late shipping banner puts Buy now in 1 click under the intended tap and places a $129 demo order. Right: reserved space keeps Add to bag under the tap."
        />
      </div>
      <figcaption className="small caption">
        {canPlay && (
          <button
            className="screen-only tap-play"
            type="button"
            aria-controls="tap-clip"
            onClick={toggle}
          >
            {label}
          </button>
        )}{' '}
        Simulated orders.{' '}
        <a className="screen-only" href={demoHref} ref={demo}>
          Try it live
        </a>
      </figcaption>
    </figure>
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
              I aim for <strong>Add to bag</strong>. A shipping banner pops in just before I tap.
              What did I actually press?
            </p>
            <p className="small">One locket, six checks · 10 minutes</p>
          </div>
          <img
            src={goodFocus}
            alt="Heart Locket product card with a blue outline around Add to bag"
          />
        </div>
      </Slide>

      <Slide topic="Six checks" labelledBy="map-title">
        <header className="slide-heading">
          <h2 id="map-title">Six things that can go wrong with one locket</h2>
          <p className="takeaway">
            From finding the locket to counting the order. Here’s what each check protects.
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
            <h3>What happens when I decline cookies?</h3>
            <p>The cart still needs to work, and optional tracking must follow my choice.</p>
          </li>
          <li className="tile">
            <p className="label">3 · A/B testing</p>
            <h3>Which button makes it easier for me?</h3>
            <p>An experiment shows whether a change actually helps people move forward.</p>
          </li>
          <li className="tile">
            <p className="label">4 · Speed</p>
            <h3>Will the button stay where I tap?</h3>
            <p>A jump can turn a tap on Add to bag into a different action.</p>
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
              <p className="label">Product copy</p>
              <h3>Made for memories</h3>
              <p>Lovely. How many photos fit?</p>
            </div>
          </div>
          <div className="example product-fact">
            <p className="label">Product copy with the answer</p>
            <h3>Holds two photos</h3>
            <p>One photo in each side of the locket.</p>
          </div>
        </div>
        <Value
          why="Shoppers can decide before they order. Search and answer tools have a clear fact to pull from the page."
          check="Find the fact on the page. On a public URL, use Search Console to check indexability."
          keep="The URL and the exact copy. Check that relevant product markup agrees with the page."
        />
      </Slide>

      <Slide topic="Privacy" labelledBy="privacy-title">
        <header className="slide-heading">
          <p className="label">2 of 6 · Privacy</p>
          <h2 id="privacy-title">What happens when I decline cookies?</h2>
          <p className="takeaway">
            <strong>I declined optional tracking cookies.</strong> Can I still shop, and what does
            the browser send?
          </p>
        </header>
        <div className="split network-pair">
          <figure className="media-box">
            <h3>Decline optional cookies → Add to bag</h3>
            <img
              src={networkDecline}
              alt="Chrome Network panel shows one cart.gif request after Decline. The optional-pixel.gif row is absent."
            />
            <p>Cart request only in this demo.</p>
          </figure>
          <figure className="media-box">
            <h3>Accept optional cookies → Add to bag</h3>
            <img
              src={networkAccept}
              alt="Chrome Network panel shows cart.gif and optional-pixel.gif after Accept."
            />
            <p>Cart request plus the optional tracking request.</p>
          </figure>
        </div>
        <p className="small">
          <strong>Chrome Network shows what the browser sends in this demo.</strong>{' '}
          <a className="screen-only" href={paths.file('demos/network.html')}>
            Try it
          </a>
          <span className="screen-only">
            {' '}
            · <a href={networkVideo}>Watch the walkthrough</a>
          </span>
        </p>
        <Value
          why="People who decline analytics or ad cookies should still be able to shop."
          check="Use fresh sessions. Record before choosing. Repeat the same cart action in both."
          keep="Region, choice, request details and whether the cart still worked."
        />
      </Slide>

      <Slide topic="A/B testing" labelledBy="tests-title">
        <header className="slide-heading">
          <p className="label">3 of 6 · A/B testing</p>
          <h2 id="tests-title">B is ahead. Would you ship it?</h2>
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
            Example data. B is 4 percentage points ahead. With 100 shoppers per group, keep
            following the test plan. Watch for a drop in orders.
          </figcaption>
        </figure>
        <Value
          why="A clearer button might help shoppers start. The experiment gives the client evidence for that decision."
          check="Set the metric, sample size and stopping rule up front. Keep every shopper in their assigned group."
          keep="Both rates, the uncertainty, the effect on orders and the decision."
        />
      </Slide>

      <Slide topic="Speed" labelledBy="speed-title">
        <header className="slide-heading">
          <p className="label">4 of 6 · Speed</p>
          <h2 id="speed-title">Will the button stay where I tap?</h2>
        </header>
        <div className="split evidence performance">
          <TapClip demoHref={paths.file('demos/shift.html')} />
          <div className="demo-copy">
            <h3>Leave room for the banner.</h3>
            <dl className="steps compact">
              <div>
                <dt>Show up · LCP</dt>
                <dd>How soon I see the main content.</dd>
              </div>
              <div>
                <dt>Respond · INP</dt>
                <dd>How quickly I see a response after I tap.</dd>
              </div>
              <div>
                <dt>Stay still · CLS</dt>
                <dd>How much the layout jumps unexpectedly.</dd>
              </div>
            </dl>
          </div>
        </div>
        <Value
          why="A late layout shift can turn a cart action into a purchase."
          check="Reload on a phone and watch Add to bag as late content arrives."
          keep="A before-and-after recording and the device or network used."
        />
      </Slide>

      <Slide topic="Accessibility" labelledBy="keyboard-title">
        <header className="slide-heading">
          <p className="label">5 of 6 · Accessibility</p>
          <h2 id="keyboard-title">How do I know it’s in my bag?</h2>
          <p className="takeaway">
            With a keyboard and <strong>screen reader</strong>, can I find the button and hear that
            it worked?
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
              <dd>Listen for what went into the bag.</dd>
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
                of surveyed blind, low-vision and deafblind web shoppers encountered accessibility
                problems at least sometimes.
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
            <p className="small">Reopen the receipt. How many new purchase events should appear?</p>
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
          <p className="takeaway">Pick one of these for your next storefront preview.</p>
        </header>
        <ol className="rules tiles">
          <li className="tile">
            <p className="label">1 · Search &amp; AI</p>
            <h3>Answer the buying question.</h3>
            <p>Find the key fact in visible copy.</p>
          </li>
          <li className="tile">
            <p className="label">2 · Privacy</p>
            <h3>Honor the cookie choice.</h3>
            <p>Check both the cart and optional tracking.</p>
          </li>
          <li className="tile">
            <p className="label">3 · A/B testing</p>
            <h3>Write the test plan first.</h3>
            <p>Choose the measure and stopping rule.</p>
          </li>
          <li className="tile">
            <p className="label">4 · Speed</p>
            <h3>Keep the tap on target.</h3>
            <p>Reload on a phone and watch for jumps.</p>
          </li>
          <li className="tile">
            <p className="label">5 · Accessibility</p>
            <h3>Name it. Reach it. Confirm it.</h3>
            <p>Try the whole task with assistive tech.</p>
          </li>
          <li className="tile">
            <p className="label">6 · Analytics</p>
            <h3>Trace one order.</h3>
            <p>Check the purchase event and reload.</p>
          </li>
        </ol>
      </Slide>

      <Slide topic="Quiz" labelledBy="quiz-title">
        <header className="slide-heading">
          <p className="label">Quick quiz · 60 seconds</p>
          <h2 id="quiz-title">You’re on preview duty. Pick a case.</h2>
        </header>
        <ol className="quiz quiz-six">
          <li>The locket capacity is only on an image. What would you change?</li>
          <li>
            After I decline optional cookies, the demo tracking request still fires. What would you
            check?
          </li>
          <li>B gets 24 photo starts and A gets 20, out of 100 each. Ship B?</li>
          <li>You aim for Add to bag. A banner moves Buy now under your thumb. What’s the fix?</li>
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
            <p>Two photos fit. My cookie choice stuck. And I bought the locket when I meant to.</p>
            <p className="next-preview">
              On your next preview, run one check. Share the steps and what happened in Slack.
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
              <h3>Why do I see a request after declining cookies?</h3>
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
              a: 'SEO helps a page be discovered in search. AEO focuses on answers. Both benefit from accessible pages and clear, accurate facts.',
            },
            {
              q: 'Do we need an llms.txt file?',
              a: 'Google’s AI search guidance calls for the usual search fundamentals. A separate AI file is unnecessary for Google’s AI search features.',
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
        <Remember>Honor the cookie choice.</Remember>
        <header className="slide-heading">
          <p className="label">Backup · 2 · Privacy</p>
          <h2 id="qa-privacy">Questions about privacy</h2>
        </header>
        <Questions
          items={[
            {
              q: 'I declined optional cookies. Why is there a Google request?',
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
              q: 'Can we check the results during the test?',
              a: 'Check that the experiment is healthy. For a fixed-horizon test, follow the stopping rule even if one version looks ahead early.',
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
              a: 'Shifts shortly after qualifying input can be excluded. Watch for late content that moves the target before the shopper acts.',
            },
            {
              q: 'How do we check this on an iPhone?',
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
          less). Assess each metric at the 75th percentile of real visits.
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
              a: 'Check whether someone can finish the actual task. Fix names, focus, errors and status messages where the problem occurs.',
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
                <kbd>Ctrl</kbd>+<kbd>F</kbd>, Search Console
              </td>
            </tr>
            <tr>
              <th scope="row">Privacy</th>
              <td>
                Accept and decline optional cookies in fresh sessions. Check the cart and configured
                tags.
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
          Page and device, your steps, what happened, what you expected. “On the demo product page,
          the shipping banner moved Buy now under my tap. I expected the locket in my bag.”
        </Word>
      </Slide>
    </Deck>
  )
}
