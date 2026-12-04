import '@fontsource/ubuntu/latin-400.css'
import '@fontsource/ubuntu/latin-700.css'
import { useRef, useState, type ReactNode } from 'react'
import { Link } from 'react-router'
import { Deck, Slide } from '../../shared/deck'
import { useTalkPaths } from '../../shared/paths'
import brailleDisplay from './assets/img/braille-display.jpg'
import demoShiftStart from './assets/img/demo-shift-start.png'
import demoShift from './assets/img/demo-shift.png'
import goodFocus from './assets/img/good-focus.png'
import networkAccept from './assets/img/network-accept.png'
import networkDecline from './assets/img/network-decline.png'
import networkPhotoSelected from './assets/img/network-photo-selected.png'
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

/** The strip at the bottom of each check slide: three labelled points. */
function Value({ items }: { items: [ReactNode, ReactNode][] }) {
  return (
    <dl className="value">
      {items.map(([term, detail], index) => (
        <div key={index}>
          <dt>{term}</dt>
          <dd>{detail}</dd>
        </div>
      ))}
    </dl>
  )
}

const evidence = (why: ReactNode, check: ReactNode, keep: ReactNode): [ReactNode, ReactNode][] => [
  ['Why it matters', why],
  ['Check it', check],
  ['Keep as evidence', keep],
]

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
              I find the right locket. One simple tap on <strong>Add to bag</strong> should add it
              to my bag. What could possibly go wrong?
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
            Follow one shopper from finding the locket to placing an order.
          </p>
        </header>
        <ol className="map tiles" role="list">
          <li className="tile">
            <p className="label">1 · Search &amp; AI</p>
            <h3>Can I find a locket for two photos?</h3>
            <p>A clear answer helps people find the right product.</p>
          </li>
          <li className="tile">
            <p className="label">2 · Privacy</p>
            <h3>What happens when I decline cookies?</h3>
            <p>The cart should still work after I turn off optional tracking.</p>
          </li>
          <li className="tile">
            <p className="label">3 · Speed</p>
            <h3>Will the button stay where I tap?</h3>
            <p>A jump can turn a tap on Add to bag into a different action.</p>
          </li>
          <li className="tile">
            <p className="label">4 · Accessibility</p>
            <h3>Can I buy it without seeing the screen?</h3>
            <p>I should be able to pick my photos and finish checkout on my own.</p>
          </li>
          <li className="tile">
            <p className="label">5 · Analytics</p>
            <h3>Did I pick a photo? Did I buy?</h3>
            <p>Reliable counts show where shoppers continue or stop.</p>
          </li>
          <li className="tile">
            <p className="label">6 · A/B testing</p>
            <h3>Do more people pick a photo with B?</h3>
            <p>A fair comparison helps us decide which label to keep.</p>
          </li>
        </ol>
      </Slide>

      <Slide topic="Search & AI" labelledBy="search-title">
        <header className="slide-heading">
          <p className="label">1 of 6 · Search &amp; AI</p>
          <h2 id="search-title">How could ChatGPT find this locket?</h2>
          <p className="takeaway">Some shoppers bring a link. Others ask ChatGPT to find one.</p>
        </header>
        <div className="split prompt-pair">
          <div className="example cream">
            <p className="label">I paste a product link</p>
            <h3>“Does this locket hold two photos?”</h3>
            <p>When ChatGPT can open the link, it can use the product page to answer.</p>
          </div>
          <div className="example">
            <p className="label">I’m still looking</p>
            <h3>“Find a heart locket that holds two photos.”</h3>
            <p>
              With web search, ChatGPT can find product pages and share links. I can ask about one
              it finds.
            </p>
          </div>
        </div>
        <p className="search-fact">
          <strong>Put “Holds two photos” in the page text.</strong> People can confirm it and search
          tools can use it.
        </p>
        <Value
          items={[
            [
              'How search finds it',
              'A crawler visits public web pages to help search tools find them.',
            ],
            [
              'What AEO means here',
              'Answer engine optimization means making facts easy to find and use in answers.',
            ],
            ['Check it', 'Open the product page. Find the same fact a shopper would ask about.'],
          ]}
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
          items={evidence(
            'People who decline analytics or ad cookies should still be able to shop.',
            'Close all private windows between tests. Try adding to bag with each cookie choice.',
            'Where you tested, which option you picked and what Chrome sent.',
          )}
        />
      </Slide>

      <Slide topic="Speed" labelledBy="speed-title">
        <header className="slide-heading">
          <p className="label">3 of 6 · Speed</p>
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
          items={evidence(
            'If the page jumps, I could buy the locket when I only meant to add it to my bag.',
            'Reload on a phone and watch Add to bag as late content arrives.',
            'A recording of the tap before and after the fix. Note the device.',
          )}
        />
      </Slide>

      <Slide topic="Accessibility" labelledBy="keyboard-title">
        <header className="slide-heading">
          <p className="label">4 of 6 · Accessibility</p>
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
          items={evidence(
            'A shopper needs to know what went into the bag before continuing.',
            'Pick a photo by keyboard. Add to bag and listen for the update.',
            'Which keys you pressed, what was selected and what you heard.',
          )}
        />
      </Slide>

      <Slide topic="Accessible checkout" labelledBy="impact-title">
        <header className="slide-heading">
          <p className="label">4 of 6 · Accessibility</p>
          <h2 id="impact-title">Can I finish checkout on my own?</h2>
          <p className="takeaway">
            Choose both photos, add the locket and finish test checkout with a keyboard and screen
            reader.
          </p>
        </header>
        <div className="split evidence">
          <div className="checkout-facts">
            <p>
              <strong>Imagine the photo picker only works with a mouse.</strong> If I shop using a
              keyboard, I’m stuck before I can add the locket.
            </p>
            <div>
              <strong className="metric">44%</strong>
              <p>said they’d go to another business if they had trouble using its website.</p>
            </div>
            <p className="small">
              Among people surveyed who use websites and are blind, have low vision, or are
              deafblind.{' '}
              <a href="https://afb.org/research-and-initiatives/bdis-series/barriers-digital-inclusion-survey/executive-summary">
                American Foundation for the Blind, 2023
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
          <p className="label">5 of 6 · Analytics</p>
          <h2 id="numbers">How do we know I chose a photo?</h2>
          <p className="takeaway">
            <strong>Analytics records what happened.</strong> Follow three moments from the same
            locket visit.
          </p>
        </header>
        <div className="split evidence network-single">
          <dl className="event-list">
            <div>
              <dt>I see “Add your photo”</dt>
              <dd>Record which label I saw.</dd>
            </div>
            <div>
              <dt>The store accepts my first photo</dt>
              <dd>Record “photo selected” with the same label.</dd>
            </div>
            <div>
              <dt>I finish checkout</dt>
              <dd>Record one purchase with the order ID.</dd>
            </div>
          </dl>
          <figure className="media-box">
            <img
              src={networkPhotoSelected}
              alt="Chrome Network shows two demo requests. The selected request contains photo_selected and variant B."
            />
            <figcaption className="small caption">
              The demo sends “photo selected” and the label shown. It keeps the photo private.{' '}
              <a
                className="screen-only"
                href={`${paths.file('demos/network.html')}?variant=B#photo-step`}
              >
                Try it
              </a>
            </figcaption>
          </figure>
        </div>
        <Value
          items={evidence(
            'Reliable counts tell us where shoppers stop.',
            'Open and cancel the chooser. That should count as zero photos selected.',
            'Check which label was recorded. Reopen the receipt and look for a second purchase.',
          )}
        />
      </Slide>

      <Slide topic="A/B testing" labelledBy="tests-title">
        <header className="slide-heading">
          <p className="label">6 of 6 · A/B testing for CRO</p>
          <h2 id="tests-title">B gets more people to pick a photo. Ship it?</h2>
          <p className="takeaway">
            <strong>Same locket. Same photo chooser.</strong> Randomly show each shopper one button
            label.
          </p>
        </header>
        <figure className="evidence">
          <div className="split examples">
            <div className="example cream">
              <p className="label">Version A</p>
              <h3 className="demo-button">Customize</h3>
              <p>
                <strong>20 of 100</strong> chose a photo
              </p>
              <div className="bars" aria-hidden="true">
                <span style={{ width: '20%' }} />
              </div>
            </div>
            <div className="example">
              <p className="label">Version B</p>
              <h3 className="demo-button">Add your photo</h3>
              <p>
                <strong>24 of 100</strong> chose a photo
              </p>
              <div className="bars" aria-hidden="true">
                <span style={{ width: '24%' }} />
              </div>
            </div>
          </div>
          <figcaption className="small caption">
            Example data. Of the shoppers who saw each label, 20% chose a photo with A and 24% with
            B. Count each person once.
          </figcaption>
        </figure>
        <Value
          items={[
            [
              'What CRO means',
              'Conversion rate optimization means getting a bigger share of visitors to take a step, like placing an order.',
            ],
            [
              'Check it',
              'Before starting, decide how many shoppers you need and when to stop. Count orders too.',
            ],
            ['Keep as evidence', 'Save how many saw each label, chose a photo and ordered.'],
          ]}
        />
      </Slide>

      <Slide topic="Weekly snapshot" labelledBy="snapshot-title">
        <header className="slide-heading">
          <p className="label">How we use this at NoTambourine</p>
          <h2 id="snapshot-title">Is it getting easier to shop here?</h2>
          <p className="takeaway">
            A <strong>client snapshot</strong> is a short update. Run the same check on the same
            pages each time.
          </p>
        </header>
        <div className="split evidence snapshot">
          <figure className="example cream">
            <p className="label">Example · Weekly accessibility snapshot</p>
            <p className="metric">3 → 1</p>
            <h3>Product pages with unnamed buttons</h3>
            <figcaption className="small">
              Last week, 3 of 5 pages had unnamed buttons. This week, 1 of the same 5 did.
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
            <p className="label">3 · Speed</p>
            <h3>Keep the tap on target.</h3>
            <p>Reload on a phone and watch for jumps.</p>
          </li>
          <li className="tile">
            <p className="label">4 · Accessibility</p>
            <h3>Name it. Reach it. Confirm it.</h3>
            <p>Try the whole task with a keyboard and screen reader.</p>
          </li>
          <li className="tile">
            <p className="label">5 · Analytics</p>
            <h3>Count the actual action.</h3>
            <p>Check a photo selection and a test order.</p>
          </li>
          <li className="tile">
            <p className="label">6 · A/B testing</p>
            <h3>Compare the two labels.</h3>
            <p>Use the same measure in each group.</p>
          </li>
        </ol>
      </Slide>

      <Slide topic="Quiz" labelledBy="quiz-title">
        <header className="slide-heading">
          <p className="label">Quick quiz · 60 seconds</p>
          <h2 id="quiz-title">You’re on preview duty. Pick a case.</h2>
        </header>
        <ol className="quiz quiz-six">
          <li>
            I ask ChatGPT to find a two-photo locket. What fact should be in our product copy?
          </li>
          <li>
            After I decline optional cookies, the demo tracking request still fires. What would you
            check?
          </li>
          <li>You aim for Add to bag. A banner moves Buy now under your thumb. What’s the fix?</li>
          <li>Add to bag works with Enter, but the screen reader stays quiet. What’s missing?</li>
          <li>I open the photo chooser and cancel. What should analytics count?</li>
          <li>B gets 24 photo selections and A gets 20, out of 100 each. Ship B?</li>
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
            <p className="answer">
              Put “Holds two photos” in visible copy on the public product page.
            </p>
          </li>
          <li>
            <strong>Privacy</strong>
            <p className="answer">
              In Chrome Network, find what sent the tracking request after you declined cookies.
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
            <p className="answer">The label was shown. Zero photos were selected.</p>
          </li>
          <li>
            <strong>A/B testing</strong>
            <p className="answer">
              Keep the test running as planned. With 100 per group, the lead could change.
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
              <span className="label">Search &amp; AI</span>
              <h3>What does AEO mean?</h3>
              <p>Links, web search and crawlers</p>
            </a>
          </li>
          <li className="tile">
            <a href="#17">
              <span className="label">Privacy</span>
              <h3>Why is there a request after I decline?</h3>
              <p>Requests without cookies and how to retest</p>
            </a>
          </li>
          <li className="tile">
            <a href="#18">
              <span className="label">Speed</span>
              <h3>Lighthouse says 60. Bad?</h3>
              <p>What to measure and where to look</p>
            </a>
          </li>
          <li className="tile">
            <a href="#19">
              <span className="label">Accessibility</span>
              <h3>Can’t we install a widget?</h3>
              <p>What to check with a keyboard and screen reader</p>
            </a>
          </li>
          <li className="tile">
            <a href="#20">
              <span className="label">Analytics</span>
              <h3>What counts as a photo selection?</h3>
              <p>Photo events, receipts and order IDs</p>
            </a>
          </li>
          <li className="tile">
            <a href="#21">
              <span className="label">A/B testing</span>
              <h3>So did B win?</h3>
              <p>The two rates and when to decide</p>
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
              q: 'What does AEO mean?',
              a: 'Answer engine optimization. Here it means making “Holds two photos” easy to find, verify and use in an answer.',
            },
            {
              q: 'Can I paste a link into ChatGPT?',
              a: 'Yes. Ask a question about the product and include its link. ChatGPT can use the page when it can open it. Check the source for the actual fact.',
            },
            {
              q: 'Does structured data (JSON-LD) help?',
              a: 'It helps search engines read price, stock and reviews. Make sure those details match what shoppers see on the page.',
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
          A crawler visits public pages. <code>OAI-SearchBot</code> is for search.{' '}
          <code>ChatGPT-User</code> may visit a page for a user’s request. <code>GPTBot</code> is
          for training.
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
              a: 'Confirm who owns tracking, which purpose the tag serves and when it may load. Use a setup that honors cookie choices. Test Accept and Decline.',
            },
          ]}
        />
        <Word label="Why it matters">
          Chrome shows what the browser sends. Ask whoever manages tracking to check what apps and
          servers send.
        </Word>
      </Slide>

      <Slide topic="Backup · Speed" className="backup" backup labelledBy="qa-speed">
        <Remember>Show up. Respond. Stay still.</Remember>
        <header className="slide-heading">
          <p className="label">Backup · 3 · Speed</p>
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
              a: 'Some movement right after a tap may be expected, such as a menu opening. Watch for a banner that moves the button before the tap.',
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
          <p className="label">Backup · 4 · Accessibility</p>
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
          Check the accessibility standard agreed for the project. Also record where the shopper can
          finish or gets stuck.
        </Word>
      </Slide>

      <Slide topic="Backup · Analytics" className="backup" backup labelledBy="qa-analytics">
        <Remember>One order, one purchase event.</Remember>
        <header className="slide-heading">
          <p className="label">Backup · 5 · Analytics</p>
          <h2 id="qa-analytics">Questions about analytics</h2>
        </header>
        <Questions
          items={[
            {
              q: 'Doesn’t GA4 remove duplicates itself?',
              a: 'For web purchases, Google uses matching transaction IDs to deduplicate. IDs should be stable per order, unique across orders and nonempty. Inspect every sender.',
            },
            {
              q: 'Why are the order counts different?',
              a: 'Compare the same dates, time zone and types of orders. Shopify records the orders. GA4 counts the purchase events it receives.',
            },
            {
              q: 'What exactly is a photo selection?',
              a: 'Count the first photo the store accepts. Opening or closing the chooser without a photo counts as zero.',
            },
            {
              q: 'What do I check after a test order?',
              a: 'In GA4 DebugView, look for one purchase with the correct order ID, value and currency. Refresh the receipt and check for an extra send.',
            },
          ]}
        />
        <Word label="Trap">
          Never send <code>transaction_id=""</code>. GA4 treats every purchase with an empty ID as
          the same one, so real orders disappear.
        </Word>
      </Slide>

      <Slide topic="Backup · A/B testing" className="backup" backup labelledBy="qa-ab">
        <Remember>Set the rules first.</Remember>
        <header className="slide-heading">
          <p className="label">Backup · 6 · A/B testing</p>
          <h2 id="qa-ab">Questions about A/B tests</h2>
        </header>
        <Questions
          items={[
            {
              q: 'So did “Add your photo” win, 24 vs 20?',
              a: 'With 100 per group, the difference is uncertain. A fixed-horizon test targeting 20% to 24% needs about 1,700 eligible shoppers per group at 5% significance and 80% power.',
            },
            {
              q: 'How do we count the rate?',
              a: 'For each label, divide the number who choose a first valid photo by the number shown that label. Use unique measured shoppers in both counts.',
            },
            {
              q: 'Can we check the results during the test?',
              a: 'Check that the experiment is healthy. For a fixed-horizon test, follow the stopping rule even if one version looks ahead early.',
            },
            {
              q: 'What if it’s a tie?',
              a: 'Sometimes the test doesn’t give a clear answer. Record that and decide if another test is worth the time.',
            },
          ]}
        />
        <Word label="Our line">
          We test clearer labels and layouts. We never test tricks like fake countdowns or fake
          “only 2 left,” whatever the numbers say.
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
              <th scope="row">Speed</th>
              <td>Open the page on a phone and watch whether Add to bag moves as it loads.</td>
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
                Cancel once, choose a photo, then place an approved test order. Inspect what each
                action sends.
              </td>
              <td>GA4 DebugView</td>
            </tr>
            <tr>
              <th scope="row">A/B testing</th>
              <td>
                Define who sees each label, what counts as a photo selection and when the test ends.
              </td>
              <td>The ticket</td>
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
