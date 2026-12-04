import '@fontsource/ubuntu/latin-400.css'
import '@fontsource/ubuntu/latin-700.css'
import { useEffect, useRef, type RefObject } from 'react'
import { Link } from 'react-router'
import { useTalkPaths } from '../../shared/paths'
import networkAccept from './assets/img/network-accept.png'
import networkPurchase from './assets/img/network-purchase.png'
import networkVideo from './assets/media/network.mp4'
import screenReaderVideo from './assets/media/screen-reader.mp4'
import shiftVideo from './assets/media/shift.mp4'
import './notes.css'

/** Links to the deck, demos and videos print as plain text, since a reader can't follow them. */
function usePlainLinksInPrint(root: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const links = [...(root.current?.querySelectorAll<HTMLAnchorElement>('a[data-local]') ?? [])]
    const before = () => {
      for (const link of links) {
        link.dataset.printFile = link.getAttribute('href') ?? ''
        link.removeAttribute('href')
      }
    }
    const after = () => {
      for (const link of links) {
        if (link.dataset.printFile) link.setAttribute('href', link.dataset.printFile)
        delete link.dataset.printFile
      }
    }
    addEventListener('beforeprint', before)
    addEventListener('afterprint', after)
    return () => {
      removeEventListener('beforeprint', before)
      removeEventListener('afterprint', after)
    }
  }, [root])
}

export default function LocketNotes() {
  const paths = useTalkPaths()
  const main = useRef<HTMLElement>(null)
  usePlainLinksInPrint(main)

  return (
    <main className="locket-notes" ref={main}>
      <p className="label">NoTambourine · Learn Friday · 4 December 2026</p>
      <h1>Would I buy this locket?</h1>
      <p className="meta">Presenter notes and team guide · Mohamed Idris · 10 minutes</p>
      <div className="setup">
        <p>
          <strong>The big idea.</strong> Follow one purchase and check whether the shopper can find
          the right product, complete the task, trust the store with their choices and leave behind
          reliable measurement.
        </p>
        <p>
          <strong>Presenting.</strong> Open{' '}
          <Link to={paths.deck} data-local>
            the HTML deck
          </Link>{' '}
          in Chrome. Use the arrows to move and <kbd>F</kbd> for full screen. Share tab audio for
          slide 7. The{' '}
          <a href={paths.file('deck.pdf')} data-local>
            deck PDF
          </a>{' '}
          includes stills. Use slide 15 for questions and slide 22 for the one-page checklist.
        </p>
      </div>

      <ol className="timeline" aria-label="Presenter timing">
        <li>
          <time>0:00</time>
          <div>
            <strong>1 to 2 · The trip</strong>“I tap Add to bag just as a banner appears. What ends
            up in my bag?” Take a guess. “We’ll come back to that. First, how do I even find the
            right locket?”
          </div>
        </li>
        <li>
          <time>0:45</time>
          <div>
            <strong>3 · Search and AI</strong>“Made for memories sounds nice. I still need to know
            if both photos fit.” Point to the visible answer. Search and AI tools can use clear
            facts, and shoppers can verify them.
          </div>
        </li>
        <li>
          <time>1:35</time>
          <div>
            <strong>4 · Privacy</strong>“Same Add to bag action, two choices.” Read the request
            names aloud. Both runs show the cart request. The optional pixel appears only after
            Accept in this demo. If someone asks about Google pings, use slide 17.
          </div>
        </li>
        <li>
          <time>2:40</time>
          <div>
            <strong>5 · A/B testing</strong>“Would you ship B on this evidence?” Explain the
            difference between the four extra photo starts and what we can conclude. Name the order
            guardrail.
          </div>
        </li>
        <li>
          <time>3:35</time>
          <div>
            <strong>6 · Speed</strong>Play the silent clip. “The same tap adds gift wrap on the left
            and the locket on the right. We kept the button in place by giving the banner room.”
            Connect the demo to loading, responsiveness and stability.
          </div>
        </li>
        <li>
          <time>4:40</time>
          <div>
            <strong>7 to 8 · Accessibility</strong>Play the 14-second Orca clip with audio. Point
            out the button name and what Orca hears after the next Tab. Then ask, “Can we make it
            through photo upload, the cart and checkout with the same setup?”
          </div>
        </li>
        <li>
          <time>6:05</time>
          <div>
            <strong>9 · Analytics</strong>Point to the event, test order ID, value and currency. “If
            I reopen the receipt, how many new purchase events should go out?” Pause for “zero.”
          </div>
        </li>
        <li>
          <time>7:05</time>
          <div>
            <strong>10 to 11 · Take it back to work</strong>Same five pages, same scan. Report the
            change and its scope. Ask everyone to pick one check for their next preview.
          </div>
        </li>
        <li>
          <time>8:10</time>
          <div>
            <strong>12 to 13 · Quick quiz</strong>Have people pick one scenario and answer in chat.
            After a minute, show the six answers.
          </div>
        </li>
        <li>
          <time>9:35</time>
          <div>
            <strong>14 · Close</strong>“Pick one action on your next storefront preview. Capture
            what happened and what you expected. If it failed, another person should be able to
            reproduce it.”
          </div>
        </li>
      </ol>

      <section id="learn" aria-labelledby="learn-title">
        <h2 id="learn-title">Take one check into your next preview</h2>
        <p>
          Pick a product and one shopper task. Agree on what success looks like, then try it on the
          device and with the setup the shopper would use. Save the page, setup, steps, expected
          result and actual result.
        </p>
        <p className="rule">
          <strong>Example bug report.</strong> On the mobile demo product page, a late banner moved
          Add to bag while I tapped. Gift wrap went in. I expected the Heart Locket. The recording
          shows the banner and the two button positions.
        </p>
        <nav id="guide" aria-label="Six checks">
          <ul className="toc">
            <li>
              <a href="#g-search">1. Search &amp; AI</a>
            </li>
            <li>
              <a href="#g-privacy">2. Privacy</a>
            </li>
            <li>
              <a href="#g-ab">3. A/B testing</a>
            </li>
            <li>
              <a href="#g-speed">4. Speed</a>
            </li>
            <li>
              <a href="#g-a11y">5. Accessibility</a>
            </li>
            <li>
              <a href="#g-analytics">6. Analytics</a>
            </li>
          </ul>
        </nav>
        <h2>How NoTambourine uses the evidence</h2>
        <p>
          Pick one service area per client snapshot. Keep the same URLs, method, date range and
          format so changes are easy to see. Record what changed and the scope of the check. Discuss
          what to fix in the client review.
        </p>
        <p>
          For a shared Shopify theme, repeat a change on representative stores when catalog data or
          app settings can differ. For a personalized product, a useful task runs from product
          details through photo upload, cart confirmation and checkout.
        </p>
        <p>
          Use <a href="https://github.com/notambourine/automations">automations</a> for scheduled
          reports and <a href="https://github.com/notambourine/metronome">metronome</a> for
          Shopify-side monitoring. Raise scope and tooling questions in #internal-tools.
        </p>
        <h2>Practice materials</h2>
        <ul>
          <li>
            <a href={paths.file('demos/network.html')} data-local>
              Network lab
            </a>{' '}
            and{' '}
            <a href={networkVideo} data-local>
              short visual walkthrough
            </a>
          </li>
          <li>
            <a href={paths.file('demos/shift.html')} data-local>
              Layout shift demo
            </a>{' '}
            and{' '}
            <a href={shiftVideo} data-local>
              six-second recording
            </a>
            . For loading cost, see the{' '}
            <a href={paths.file('demos/popup.html')} data-local>
              popup image comparison
            </a>
            .
          </li>
          <li>
            <a href={paths.file('demos/screen-reader.html')} data-local>
              Screen reader demo
            </a>
            ,{' '}
            <a href={screenReaderVideo} data-local>
              captioned Orca recording
            </a>{' '}
            and <a href="#listen">transcript</a>
          </li>
        </ul>
      </section>

      <section className="check" id="g-search" aria-labelledby="g-search-title">
        <h2 id="g-search-title">1 · Search &amp; AI</h2>
        <p className="rule">
          <strong>Why it matters.</strong> A shopper deciding whether two photos fit needs a usable
          answer before buying. Clear product copy gives search and answer systems a fact they can
          retrieve, and gives shoppers a way to verify it.
        </p>
        <h3>Check it on your next product page</h3>
        <ol>
          <li>
            Pick a fact that changes a buying decision, such as photo capacity or fit. Ask the
            person who owns the catalog to confirm it.
          </li>
          <li>
            Find the answer in visible page text. Use <kbd>Ctrl</kbd>+<kbd>F</kbd> or <kbd>Cmd</kbd>
            +<kbd>F</kbd> to check quickly. Ask whether shoppers can find it during a normal read.
          </li>
          <li>
            On a public URL, use Search Console URL Inspection when you have access. Verify that
            important content appears in the rendered page and review index status separately.
          </li>
          <li>
            Check that any product structured data agrees with the visible title, price and
            availability.
          </li>
        </ol>
        <p>
          <strong>Record.</strong> Save the URL, the question, the exact answer and where it
          appears. Keep the index status if you checked it.
        </p>
        <p>
          <strong>Team example.</strong> For an AI referral snapshot, plot identified referrals over
          the same date window. Treat sessions with an identifiable referrer or campaign tag as the
          measured set. Visits can lose their source information along the way.
        </p>
        <p>
          <strong>Question to take away.</strong> Can someone confirm the locket fits their photos
          before they open the customizer?
        </p>
        <p className="references">
          <a href="https://developers.google.com/search/docs/fundamentals/ai-optimization-guide">
            Google Search and generative AI
          </a>{' '}
          ·{' '}
          <a href="https://developers.google.com/search/docs/appearance/structured-data/product">
            Google product structured data
          </a>{' '}
          · <a href="https://developers.openai.com/api/docs/bots">OpenAI crawler roles</a>
        </p>
      </section>

      <section className="check" id="g-privacy" aria-labelledby="g-privacy-title">
        <h2 id="g-privacy-title">2 · Privacy</h2>
        <p className="rule">
          <strong>Why it matters.</strong> Shoppers trust the store to honor the choice it offered.
          They still need the cart to work. A banner shows the choice, and a request trace shows
          what the browser did.
        </p>
        <h3 id="network-lab">Try it in the Network tab</h3>
        <ol>
          <li>
            Open{' '}
            <a href={paths.file('demos/network.html')} data-local>
              the local lab
            </a>
            . Open DevTools → Network, choose <strong>All</strong>, and clear the log. Start
            recording before the choice when testing a store.
          </li>
          <li>
            Choose <strong>Decline</strong> and click <strong>Add Heart Locket to bag</strong>. Find{' '}
            <code>cart.gif</code>. The local optional pixel stays silent.
          </li>
          <li>
            Clear the log, choose <strong>Accept</strong> and perform the same action. Compare the
            two request lists. On a store, use isolated profiles or close all private windows before
            the second run. Use Preserve log if the action navigates.
          </li>
          <li>
            On a store, compare each configured tag against the expected behavior for that region
            and choice. Check the request details and Initiator. Verify that changing the preference
            later also takes effect.
          </li>
        </ol>
        <figure>
          <img
            src={networkAccept}
            alt="Chrome Network panel shows a cart request and an optional pixel after the demo accepts consent."
          />
          <figcaption>
            The local demo sends harmless image requests to make both kinds visible.
          </figcaption>
        </figure>
        <p>
          <strong>Interpret carefully.</strong> Google’s advanced Consent Mode can send cookieless
          pings under denied consent. Basic mode blocks Google tags before consent. Check the
          expected setup with the tracking owner. A browser capture covers what the browser sends.
          App and server-side destinations may need a separate check.
        </p>
        <p>
          <strong>Record.</strong> Region, before-choice and after-choice behavior, the request
          details and the result of adding to bag. Share evidence with the tracking owner.
        </p>
        <p className="references">
          <a href="https://developer.chrome.com/docs/devtools/network/">Chrome Network panel</a> ·{' '}
          <a href="https://developers.google.com/tag-platform/security/concepts/consent-mode">
            Google Consent Mode
          </a>{' '}
          · <a href="https://shopify.dev/docs/api/customer-privacy">Shopify Customer Privacy</a>
        </p>
      </section>

      <section className="check" id="g-ab" aria-labelledby="g-ab-title">
        <h2 id="g-ab-title">3 · A/B testing</h2>
        <p className="rule">
          <strong>Why it matters.</strong> A label may sound clearer in a meeting. A randomized test
          tells us whether it helps eligible shoppers take the intended action.
        </p>
        <h3>Write the plan before launch</h3>
        <table>
          <thead>
            <tr>
              <th scope="col">Decision</th>
              <th scope="col">Locket example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Hypothesis</th>
              <td>“Add your photo” makes the next step clear and increases photo starts.</td>
            </tr>
            <tr>
              <th scope="row">Assignment</th>
              <td>
                Random 50/50 split of eligible locket shoppers. Keep each shopper’s assigned label
                on return.
              </td>
            </tr>
            <tr>
              <th scope="row">Primary metric</th>
              <td>
                Share of eligible assigned shoppers who start adding a photo, measured once per
                shopper.
              </td>
            </tr>
            <tr>
              <th scope="row">Guardrail</th>
              <td>
                Watch order conversion for evidence that extra starts come at the expense of orders.
              </td>
            </tr>
            <tr>
              <th scope="row">Stopping rule</th>
              <td>
                Agree on the sample size and schedule based on traffic, normal shopping cycles and
                the minimum lift worth detecting.
              </td>
            </tr>
          </tbody>
        </table>
        <p>
          <strong>Worked example.</strong> 20 of 100 for A and 24 of 100 for B is a difference of
          four percentage points. A simple approximate 95% interval for the difference is about −7
          to +15 points. A fixed-horizon test designed around 20% vs 24% would need about 1,700 per
          group at 5% significance and 80% power.
        </p>
        <p>
          <strong>Record.</strong> Group sizes, conversion rates, uncertainty, guardrail results and
          the decision. Investigate an unexpected group split. If the experiment ends
          inconclusively, write that down.
        </p>
        <p className="references">
          <a href="https://www.microsoft.com/en-us/research/publication/online-experimentation-at-microsoft/">
            Microsoft Research on online experiments
          </a>{' '}
          ·{' '}
          <a href="https://www.microsoft.com/en-us/research/articles/diagnosing-sample-ratio-mismatch-in-a-b-testing/">
            Diagnosing sample ratio mismatch
          </a>
        </p>
      </section>

      <section className="check" id="g-speed" aria-labelledby="g-speed-title">
        <h2 id="g-speed-title">4 · Speed and stability</h2>
        <p className="rule">
          <strong>Why it matters.</strong> Slow content delays the decision. A slow interaction can
          prompt a repeat tap. An unexpected shift can make a correct tap add the wrong thing.
        </p>
        <table>
          <thead>
            <tr>
              <th scope="col">Metric</th>
              <th scope="col">Shopper experience</th>
              <th scope="col">Good at the 75th percentile</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">LCP</th>
              <td>How soon the largest visible image or text block appears.</td>
              <td>≤ 2.5 s</td>
            </tr>
            <tr>
              <th scope="row">INP</th>
              <td>How promptly the page paints feedback after interactions.</td>
              <td>≤ 200 ms</td>
            </tr>
            <tr>
              <th scope="row">CLS</th>
              <td>How much the layout shifts unexpectedly.</td>
              <td>≤ 0.1</td>
            </tr>
          </tbody>
        </table>
        <h3>Reproduce the tap</h3>
        <ol>
          <li>
            Try{' '}
            <a href={paths.file('demos/shift.html')} data-local>
              the two demo pages
            </a>
            . On a store, cold-load the product page on a phone and try to tap the button as late
            content arrives.
          </li>
          <li>
            Use the Performance panel to find what moved. Reserve space for late banners and give
            images dimensions or an aspect ratio when that addresses the cause.
          </li>
          <li>
            Repeat the same run after the fix. Use{' '}
            <a href="https://pagespeed.web.dev/">PageSpeed Insights</a> field data to see what real
            Chrome visitors experienced when that data is available. Use a lab trace to reproduce
            and debug.
          </li>
        </ol>
        <p>
          <strong>Record.</strong> Device, network conditions and before/after behavior. When citing
          field data, state whether it covers the URL or the whole origin.
        </p>
        <p className="references">
          <a href="https://web.dev/articles/vitals">Web Vitals</a> ·{' '}
          <a href="https://web.dev/articles/optimize-cls">Diagnosing and fixing layout shift</a>
        </p>
      </section>

      <section className="check" id="g-a11y" aria-labelledby="g-a11y-title">
        <h2 id="g-a11y-title">5 · Accessibility</h2>
        <p className="rule">
          <strong>Why it matters.</strong> A shopper needs to choose, customize and buy
          independently. An unnamed button or silent update can block that task even when a mouse
          user can finish.
        </p>
        <h3>Run the shopping task</h3>
        <ol>
          <li>
            Set the mouse aside. Use Tab, Shift+Tab and Enter or Space to choose a product option,
            add a photo and add the item to the bag. Check that focus stays visible and follows a
            sensible order.
          </li>
          <li>
            Repeat with a screen reader. Listen for button names, selected options, upload errors
            and the confirmation of what went into the cart.
          </li>
          <li>
            Continue through checkout in an approved test environment. Use an automated scan to
            catch repeatable issues, and record where the manual task succeeds or stops.
          </li>
        </ol>
        <h3 id="listen">Orca demo transcript</h3>
        <p>
          On the first card, Orca says “push button.” Enter adds the item visually and Orca stays
          quiet. On the second card, Orca says “Add to bag, push button.” After Enter, the next Tab
          moves to the bag link and Orca says “Heart Locket added to bag. View bag. Link.”
        </p>
        <p>
          For a simple cart update, keep focus on the control and update a status region already in
          the page, such as one with <code>role="status"</code>. Test the announcement with a screen
          reader. For a cart dialog, test focus entering and returning from the dialog too.
        </p>
        <p>
          <strong>Record.</strong> Browser and assistive technology, exact keystrokes, what you
          heard and where the task stopped. In the AFB survey on slide 8, the percentages describe
          survey respondents.
        </p>
        <p className="references">
          <a href="https://www.w3.org/WAI/test-evaluate/preliminary/">W3C Easy Checks</a> ·{' '}
          <a href="https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html">
            W3C status messages
          </a>{' '}
          ·{' '}
          <a href="https://afb.org/research-and-initiatives/bdis-series/barriers-digital-inclusion-survey/executive-summary">
            AFB survey
          </a>
        </p>
      </section>

      <section className="check" id="g-analytics" aria-labelledby="g-analytics-title">
        <h2 id="g-analytics-title">6 · Analytics</h2>
        <p className="rule">
          <strong>Why it matters.</strong> A duplicate purchase can inflate reported revenue or
          apparent ad performance. A missing purchase can make a good channel look weak. A known
          test order lets us follow the measurement from end to end.
        </p>
        <h3>Trace one purchase end to end</h3>
        <ol>
          <li>
            Use an approved test store and payment method, with the consent state appropriate for
            the tracking test. Record the order’s ID, expected merchandise value and currency.
          </li>
          <li>
            In DevTools, keep the log across navigation. Identify the purchase destination and
            sender. Compare <code>transaction_id</code>, <code>value</code> and{' '}
            <code>currency</code> to the order and the measurement spec. For GA4, compare tax and
            shipping separately from item value.
          </li>
          <li>
            Check the purchase in the intended GA4 property’s DebugView with debug mode enabled.
            Revisit the confirmation and check for another send. Check server-side senders with
            their owner when applicable.
          </li>
        </ol>
        <figure>
          <img
            src={networkPurchase}
            alt="Chrome shows demo purchase fields for transaction DEMO-1042, value 129 and currency USD."
          />
          <figcaption>
            The local practice request uses readable query parameters. Real tags may use a different
            payload format.
          </figcaption>
        </figure>
        <p>
          <strong>Record.</strong> Order ID, sender, destination, expected fields, observed send
          count and arrival in DebugView. A web transaction ID should be stable for one order,
          unique across orders and nonempty.
        </p>
        <p>
          <strong>Reconciling reports.</strong> Use Shopify for recorded orders. Use GA4 to
          understand measured traffic and conversions. Align the date window, time zone, currency
          and order definition before investigating a gap.
        </p>
        <p className="references">
          <a href="https://developers.google.com/analytics/devguides/collection/ga4/ecommerce">
            GA4 ecommerce events and value
          </a>{' '}
          · <a href="https://support.google.com/analytics/answer/12313109">GA4 transaction IDs</a> ·{' '}
          <a href="https://support.google.com/analytics/answer/7201382">DebugView</a> ·{' '}
          <a href="https://shopify.dev/docs/api/web-pixels-api/standard-events/checkout_completed">
            Shopify checkout_completed
          </a>
        </p>
      </section>
    </main>
  )
}
