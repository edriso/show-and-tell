import '@fontsource/ubuntu/latin-400.css'
import '@fontsource/ubuntu/latin-700.css'
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { Deck, Slide } from '../../shared/deck'
import { useTalkPaths } from '../../shared/paths'
import brailleDisplay from './assets/img/braille-display.jpg'
import demoShift from './assets/img/demo-shift.png'
import goodFocus from './assets/img/good-focus.png'
import screenReaderStill from './assets/img/screen-reader.png'
import screenReaderVideo from './assets/media/screen-reader.mp4'
import shiftVideo from './assets/media/shift.mp4'
import './deck.css'

/** The six checks, in the order a shopper meets them, with one rule each to remember. */
const checks = [
  { topic: 'Search & AI', question: 'Will it hold two photos?', rule: 'Say it in words.' },
  {
    topic: 'Privacy',
    question: 'I said no. Did the store listen?',
    rule: 'Decline means decline.',
  },
  {
    topic: 'A/B testing',
    question: 'Which button makes it easier for me?',
    rule: 'Set the rules first.',
  },
  {
    topic: 'Performance',
    question: 'Will the button stay where I tap?',
    rule: 'Show up. Respond. Stay still.',
  },
  {
    topic: 'Accessibility',
    question: 'How do I know it’s in my bag?',
    rule: 'Name it. Reach it. Confirm it.',
  },
  {
    topic: 'Analytics',
    question: 'I placed one order. Did it count once?',
    rule: 'One order, one count.',
  },
]

function Remember({ children }: { children: ReactNode }) {
  return (
    <p className="remember">
      <span>Remember</span>
      {children}
    </p>
  )
}

function Value({ dev, reuse, client }: { dev: ReactNode; reuse: ReactNode; client: ReactNode }) {
  return (
    <dl className="value">
      <div>
        <dt>Dev check</dt>
        <dd>{dev}</dd>
      </div>
      <div>
        <dt>Reuse at NoTambourine</dt>
        <dd>{reuse}</dd>
      </div>
      <div>
        <dt>What the client gets</dt>
        <dd>{client}</dd>
      </div>
    </dl>
  )
}

export default function LocketDeck() {
  const paths = useTalkPaths()

  return (
    <Deck className="locket-deck" notesHref={paths.notes}>
      <Slide topic="Opening" className="dark" labelledBy="title">
        <div className="cover">
          <div className="cover-copy">
            <p className="label">NoTambourine · Learn Friday · 4 December 2026</p>
            <h1 id="title">Would I buy this locket?</h1>
            <p>
              I tap <strong>Add to bag</strong> just as a banner appears. What ends up in my bag?
            </p>
            <p>Six checks to catch problems early and show clients what improved.</p>
            <p className="small">10 minutes</p>
          </div>
          <img
            src={goodFocus}
            alt="Heart Locket product card with a blue outline around Add to bag"
          />
        </div>
      </Slide>

      <Slide topic="Shopping trip" labelledBy="map-title">
        <header className="slide-heading">
          <h2 id="map-title">What do I need along the way?</h2>
          <p className="takeaway">
            I want to <strong>find the right locket</strong>, <strong>buy it easily</strong> and{' '}
            <strong>trust the store</strong> with my choices.
          </p>
        </header>
        <ul className="map tiles" role="list">
          <li className="tile">
            <p className="label">Search &amp; AI · SEO and AEO</p>
            <h3>Will it hold two photos?</h3>
            <p>Put “Holds two photos” in the page text so it’s easy to find.</p>
          </li>
          <li className="tile">
            <p className="label">Privacy</p>
            <h3>I said no. Did the store listen?</h3>
            <p>Skip optional tracking and let shoppers keep going.</p>
          </li>
          <li className="tile">
            <p className="label">A/B testing</p>
            <h3>Which button makes it easier for me?</h3>
            <p>Test which label helps more shoppers finish.</p>
          </li>
          <li className="tile">
            <p className="label">Performance</p>
            <h3>Will the button stay where I tap?</h3>
            <p>Leave room for the banner so the tap lands on the right button.</p>
          </li>
          <li className="tile">
            <p className="label">Accessibility</p>
            <h3>Can I buy it without seeing the screen?</h3>
            <p>Make the whole trip work with a screen reader so shoppers can buy on their own.</p>
          </li>
          <li className="tile">
            <p className="label">Analytics</p>
            <h3>I placed one order. Did it count once?</h3>
            <p>Check that each order counts once so the report is right.</p>
          </li>
        </ul>
      </Slide>

      <Slide topic="Search & AI" labelledBy="search-title">
        <Remember>Say it in words.</Remember>
        <header className="slide-heading">
          <p className="label">1 of 6 · Search &amp; AI</p>
          <h2 id="search-title">Will it hold two photos?</h2>
          <p className="takeaway">
            Put the answer in <strong>text on the product page</strong>.
          </p>
        </header>
        <div className="split evidence">
          <div className="example cream product-fact">
            <p className="label">Heart Locket · Product page</p>
            <h3>Holds two photos.</h3>
            <p>$129</p>
          </div>
          <dl className="steps">
            <div>
              <dt>SEO · Search engine optimization</dt>
              <dd>Helps people find the page in search.</dd>
            </div>
            <div>
              <dt>AEO · Answer engine optimization</dt>
              <dd>Helps AI tools use the page to answer.</dd>
            </div>
          </dl>
        </div>
        <Value
          dev="Press Ctrl+F and search for “Holds two photos.” Text in a picture won’t show up."
          reuse="Check key facts on each product page we build."
          client="Shoppers can tell if it’s the right product before they buy."
        />
      </Slide>

      <Slide topic="Privacy" labelledBy="privacy-title">
        <Remember>Decline means decline.</Remember>
        <header className="slide-heading">
          <p className="label">2 of 6 · Privacy</p>
          <h2 id="privacy-title">I said no. Did the store listen?</h2>
          <p className="takeaway">
            <strong>Yes.</strong> I can still shop after I decline optional tracking, like ad
            cookies.
          </p>
        </header>
        <div className="split examples">
          <div className="example cream">
            <p className="label">First visit</p>
            <h3>I decline</h3>
            <p>The bag works. Optional tracking stays off.</p>
          </div>
          <div className="example">
            <p className="label">Fresh visit</p>
            <h3>I accept</h3>
            <p>The bag works. Allowed tracking can run.</p>
          </div>
        </div>
        <Value
          dev="In the browser’s Network tab, compare what the page sends after Accept and after Decline."
          reuse="Keep a list of the tracking tools each store loads, so we notice when a new one shows up."
          client="Shoppers can say no to tracking and still buy."
        />
      </Slide>

      <Slide topic="A/B testing" labelledBy="tests-title">
        <Remember>Set the rules first.</Remember>
        <header className="slide-heading">
          <p className="label">3 of 6 · A/B testing</p>
          <h2 id="tests-title">Which button makes it easier for me?</h2>
          <p className="takeaway">
            <strong>Show half the shoppers each label.</strong> See which one helps more of them
            finish.
          </p>
        </header>
        <figure className="evidence">
          <div className="split examples">
            <div className="example cream">
              <p className="label">Version A</p>
              <h3 className="demo-button">Customize</h3>
              <p>
                <strong>20 of 100</strong> shoppers start adding a photo.
              </p>
            </div>
            <div className="example">
              <p className="label">Version B</p>
              <h3 className="demo-button">Add your photo</h3>
              <p>
                <strong>24 of 100</strong> shoppers start adding a photo.
              </p>
            </div>
          </div>
          <figcaption className="small caption">
            Example numbers. Four extra starts could be luck. Check finished orders too.
          </figcaption>
        </figure>
        <Value
          dev="Choose what to count before the test. Here, it’s orders."
          reuse="Write down what we tested and what won, so we don’t test it twice."
          client="A clear reason to ship the change or hold it."
        />
      </Slide>

      <Slide topic="Performance" labelledBy="speed-title">
        <Remember>Show up. Respond. Stay still.</Remember>
        <header className="slide-heading">
          <p className="label">4 of 6 · Performance</p>
          <h2 id="speed-title">Will the button stay where I tap?</h2>
        </header>
        <div className="split evidence performance">
          <figure>
            <div className="media-box">
              <video
                className="screen-only"
                src={shiftVideo}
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
              Same tap. Watch what goes into each bag.
            </figcaption>
          </figure>
          <div className="demo-copy">
            <h3>Leave room for the banner.</h3>
            <p>It can load without pushing the button away from my finger.</p>
            <p className="small">A good page loads quickly, responds and stays still.</p>
          </div>
        </div>
        <Value
          dev="Tap Add to bag while the page loads on a phone."
          reuse="Run the same phone check on every store."
          client="Shoppers add what they meant to."
        />
      </Slide>

      <Slide topic="Accessibility" labelledBy="keyboard-title">
        <Remember>Name it. Reach it. Confirm it.</Remember>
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
              <dd>The page reads out what went into the bag.</dd>
            </div>
          </dl>
        </div>
        <Value
          dev="Turn on a screen reader. Use Tab and Enter, and listen for what went in."
          reuse="Share fixes for buttons and forms across stores."
          client="More shoppers can buy without asking for help."
        />
      </Slide>

      <Slide topic="Accessible checkout" labelledBy="impact-title">
        <Remember>Test the whole task.</Remember>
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
              <p>said they’d switch to another store after hitting a problem.</p>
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
        <Remember>One order, one count.</Remember>
        <header className="slide-heading">
          <p className="label">6 of 6 · Analytics</p>
          <h2 id="numbers">I placed one order. Did it count once?</h2>
          <p className="takeaway">
            <strong>One order, one count.</strong> The same order ID should show up once.
          </p>
        </header>
        <div className="split examples">
          <div className="example cream">
            <p className="label">What I see</p>
            <h3>Order #1042 confirmed</h3>
            <p>1 × Heart Locket</p>
          </div>
          <div className="example">
            <p className="label">What the team should see</p>
            <h3>One purchase in Google Analytics</h3>
            <p>Same order ID · #1042</p>
          </div>
        </div>
        <Value
          dev="Reload the order confirmation page. Check that #1042 still counts once."
          reuse="Run the same test order after any tracking change."
          client="Sales numbers they can trust when deciding where to spend on ads."
        />
      </Slide>

      <Slide topic="Weekly snapshot" labelledBy="snapshot-title">
        <header className="slide-heading">
          <p className="label">How we use this at NoTambourine</p>
          <h2 id="snapshot-title">Is it getting easier to shop here?</h2>
          <p className="takeaway">
            One check before we ship can become a <strong>weekly snapshot</strong>: a short report
            the client can use.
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
              <dd>Use the result to pick the next fix together.</dd>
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
          {checks.map((check, index) => (
            <li key={check.topic} className="tile">
              <p className="label">
                {index + 1} · {check.topic}
              </p>
              <h3>{check.rule}</h3>
              <p>“{check.question}”</p>
            </li>
          ))}
        </ol>
      </Slide>

      <Slide topic="Quiz" labelledBy="quiz-title">
        <header className="slide-heading">
          <p className="label">Quick quiz · 60 seconds</p>
          <h2 id="quiz-title">What would make this easier for me?</h2>
        </header>
        <ol className="quiz">
          <li>“My screen reader just says ‘button.’ How do I know what it does?”</li>
          <li>“The banner moved the button as I tapped. How can you keep it still?”</li>
          <li>“I placed one order. What if your report counts it twice?”</li>
        </ol>
      </Slide>

      <Slide topic="Answers" labelledBy="answers-title">
        <header className="slide-heading">
          <p className="label">Quick quiz · Answers</p>
          <h2 id="answers-title">What would make this easier for me?</h2>
        </header>
        <ol className="quiz">
          <li>
            “My screen reader just says ‘button.’ How do I know what it does?”
            <p className="answer">
              <strong>Answer.</strong> Give the button a clear name, like “Add to bag.”
            </p>
          </li>
          <li>
            “The banner moved the button as I tapped. How can you keep it still?”
            <p className="answer">
              <strong>Answer.</strong> Leave room for the banner before it loads.
            </p>
          </li>
          <li>
            “I placed one order. What if your report counts it twice?”
            <p className="answer">
              <strong>Answer.</strong> Check the order ID. Did two tracking scripts send it, or did
              a page reload send it again?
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
              <Link className="screen-only" to={`${paths.notes}#learn`}>
                Take the checks with you in the session notes
              </Link>
              <span className="print-only">See the session notes for the checks.</span>
            </p>
          </div>
          <img src={goodFocus} alt="The Heart Locket and its Add to bag button" />
        </div>
      </Slide>
    </Deck>
  )
}
