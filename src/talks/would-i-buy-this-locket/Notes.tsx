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
      <p className="meta">Presenter notes and team guide · 10 minutes</p>
      <div className="setup">
        <p>
          <strong>The big idea.</strong> Follow one shopper from finding a locket to choosing a
          photo and placing an order. Then use the same steps to compare two button labels across
          many shoppers.
        </p>
        <p>
          <strong>Presenting.</strong> Open{' '}
          <Link to={paths.deck} data-local>
            the HTML deck
          </Link>{' '}
          in Chrome. Use the arrows to move and <kbd>F</kbd> for full screen. Play the tap clip on
          slide 5. Share tab audio for the screen reader on slide 6. The{' '}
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
            <strong>1 · Would I buy this locket?</strong>“Today I want to take you through a small
            shopping journey. I want a locket that holds two photos. I’m about to tap Add to bag,
            but just before I tap, a shipping banner appears. What do you think I actually pressed?”
            Smile and give people a few seconds to guess. “We’ll find out in a minute. But first, I
            need to find the right locket.”
          </div>
        </li>
        <li>
          <time>0:25</time>
          <div>
            <strong>2 · One shopper, six checks</strong>“We’ll follow the same shopper throughout
            this talk: how I find the product, what happens when I decline cookies, and whether I
            can easily buy it. Then what we can measure as developers, and how we use it to improve
            the shopping experience.”
          </div>
        </li>
        <li>
          <time>0:50</time>
          <div>
            <strong>3 · Search and AI</strong>Point left: “A friend sends me a product link. I give
            it to ChatGPT and ask, ‘Can this locket hold two photos?’” Point right: “Or I don’t have
            a link yet, so I ask, ‘Find me a heart locket that holds two photos.’” Explain crawler
            (a program that visits pages so search tools can find them) and AEO (answer engine
            optimization). “If the locket holds two photos, the product page should clearly say
            that. It helps both shoppers and search tools.”
          </div>
        </li>
        <li>
          <time>1:50</time>
          <div>
            <strong>4 · What happens when I decline cookies?</strong>“I decline optional cookies.
            Should I still be able to shop normally? Of course.” Point to the cart requests on both
            sides. “The cart works on both sides. In this demo, the extra tracking request only
            shows up when I accept. We can check this in Chrome’s Network tab.” Then: “For our
            analytics examples later, let’s imagine I accepted. Now, back to that tap.”
          </div>
        </li>
        <li>
          <time>2:40</time>
          <div>
            <strong>5 · Will the button stay where I tap?</strong>“Watch the blue dot. That’s where
            I’m trying to tap.” Play the clip and wait for the $129 demo order. “Well… at least
            shipping was free!” Pause, then point right: “We reserved space for the banner, so the
            button stays where I expect.” Three questions: does the page load quickly, does it
            respond quickly when I tap, do things stay where I expect? “Performance isn’t just a
            good score. It’s about the site feeling good to use.”
          </div>
        </li>
        <li>
          <time>3:40</time>
          <div>
            <strong>6 · What does the shopper hear?</strong>“Let’s shop with a keyboard and a screen
            reader. Listen to the difference.” Play the Orca clip. “First I just hear ‘push button.’
            I don’t know what it does or whether it worked. Second, I hear ‘Add to bag,’ and on the
            bag link I hear the locket was added.” Three checks: can I reach it, do I know what it
            does, do I know it worked? If the audio fails, explain the difference yourself.
          </div>
        </li>
        <li>
          <time>4:30</time>
          <div>
            <strong>7 · Can I finish checkout on my own?</strong>“What if I can’t even reach that
            point? Imagine our photo picker only works with a mouse.” In the survey, about four in
            ten website users said they’d go to another business if they had trouble using its
            website. “So try the whole journey: pick both photos, add to bag, finish a test checkout
            with a keyboard and screen reader.”
          </div>
        </li>
        <li>
          <time>5:10</time>
          <div>
            <strong>8 · What did analytics actually count?</strong>“I open the photo picker, then
            cancel. How many photos did I select?” Wait for an answer. “Zero! Only record a
            selection when the store accepts my photo, and don’t send the photo itself.” Then: “If I
            buy one locket and refresh the confirmation, it’s still one purchase. Count the right
            things before using the numbers.”
          </div>
        </li>
        <li>
          <time>6:10</time>
          <div>
            <strong>9 · B gets more people to pick a photo. Ship it?</strong>“CRO, conversion rate
            optimization, is helping a bigger share of visitors complete an action, like placing an
            order. A says ‘Customize,’ B says ‘Add your photo.’ Same picker, each shopper randomly
            sees one and stays on it.” Point to the numbers: 20 of 100 vs 24 of 100. “Would you ship
            B today?” Pause. “I’d wait. Let the test finish as planned and check whether more people
            completed their orders.”
          </div>
        </li>
        <li>
          <time>7:20</time>
          <div>
            <strong>10 · What changed for the client?</strong>“Last week, three of the five pages we
            tested had a button without an accessible name. This week, same five pages, only one.
            The client can see what improved and what still needs work. A few clear numbers and a
            simple explanation are often enough.”
          </div>
        </li>
        <li>
          <time>7:55</time>
          <div>
            <strong>11 · Six things to remember</strong>“Next time you test a store, think about the
            shopper. Can I find the product? Does the store respect my cookie choice? Can I tap the
            right button? Can I finish my purchase? Are we measuring the right things? Can we use
            those numbers to decide well?”
          </div>
        </li>
        <li>
          <time>8:20</time>
          <div>
            <strong>12 · Quick quiz</strong>“Your turn. You’re reviewing a store preview. Pick a
            case, drop the number in chat and the first thing you’d check. Just tell us where you’d
            start.” Give 45 to 50 seconds. Read out one or two answers.
          </div>
        </li>
        <li>
          <time>9:15</time>
          <div>
            <strong>13 · What evidence would you ask for?</strong>Start with a case someone
            answered. If nobody did, use case five: “If I open the picker and cancel, we record that
            I saw the button, but I selected zero photos. That’s easy to reproduce and verify.”
          </div>
        </li>
        <li>
          <time>9:40</time>
          <div>
            <strong>14 · Would I shop here again?</strong>“Back to our question: would I buy this
            locket? Yes! I found the right product, the store respected my choices, and I bought it
            when I meant to. That’s the experience we want to build. Thanks, everyone!” Smile, then
            move to the questions slide.
          </div>
        </li>
        <li>
          <time>10:00</time>
          <div>
            <strong>15 · Questions</strong>“Any questions? We can jump back to any example.” The
            backup slides 16 to 22 hold short answers and the cheat sheet.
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
          Add to bag while I tapped. Buy now moved under the tap and a $129 demo order appeared. I
          expected the locket in my bag. The recording shows the banner and both button positions.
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
              <a href="#g-speed">3. Speed</a>
            </li>
            <li>
              <a href="#g-a11y">4. Accessibility</a>
            </li>
            <li>
              <a href="#g-analytics">5. Analytics</a>
            </li>
            <li>
              <a href="#g-ab">6. A/B testing</a>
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
              tap recording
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
        <h3>Two ways a shopper can ask</h3>
        <ul>
          <li>
            <strong>They have a link.</strong> “Does this locket hold two photos?” They paste the
            product link. When ChatGPT can open it, it can use the product page to answer.
          </li>
          <li>
            <strong>They’re still looking.</strong> “Find a heart locket that holds two photos.”
            ChatGPT can search the web, share links and answer follow-up questions about the
            products it finds.
          </li>
        </ul>
        <p>
          <strong>What AEO means here.</strong> Answer engine optimization means making a fact like
          “Holds two photos” clear enough for an answer tool to find and use. A crawler is software
          that visits public pages to help search find them. OpenAI’s search crawler can help a page
          appear in ChatGPT Search. When you ask about a specific page, ChatGPT may visit it as part
          of your request. A clear public page gives either path something to work with.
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
          <a href="https://help.openai.com/en/articles/9237897-searching-the-web-with-chatgpt">
            How ChatGPT searches the web
          </a>{' '}
          ·{' '}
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
          <strong>Why it matters.</strong> When someone declines optional cookies used for analytics
          or ads, their choice should carry through to tracking. The cart still needs to work. Check
          both outcomes.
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
            Choose <strong>Decline optional cookies</strong> and click{' '}
            <strong>Add Heart Locket to bag</strong>. Find <code>cart.gif</code>. The local optional
            pixel stays silent.
          </li>
          <li>
            Clear the log, choose <strong>Accept optional cookies</strong> and perform the same
            action. Compare the two request lists. On a store, use isolated profiles or close all
            private windows before the second run. Use Preserve log if the action navigates.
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
            The local lab uses image requests to show the cart and the optional tracking actions. It
            sends no cookies.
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

      <section className="check" id="g-speed" aria-labelledby="g-speed-title">
        <h2 id="g-speed-title">3 · Speed and stability</h2>
        <p className="rule">
          <strong>Why it matters.</strong> Slow content delays the decision. A slow interaction can
          prompt a repeat tap. An unexpected shift can turn an Add to bag tap into a simulated $129
          purchase, as the demo shows.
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
            Run{' '}
            <a href={paths.file('demos/shift.html')} data-local>
              the two-panel tap demo
            </a>
            . Both markers aim for Add to bag. In one panel the shipping banner pushes Buy now into
            the tap. On a test storefront, reload the product page on a phone and watch the position
            of the cart button as late content arrives.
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
        <h2 id="g-a11y-title">4 · Accessibility</h2>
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
          heard and where the task stopped.
        </p>
        <p>
          <strong>What 44% means.</strong> Among website users in the American Foundation for the
          Blind survey, about 4 in 10 said they would go to another business if they ran into an
          accessibility problem on a website. The survey included people who are blind, have low
          vision, or are deafblind. It asked what they would do. The photo picker example shows what
          one such problem might look like.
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
        <h2 id="g-analytics-title">5 · Analytics</h2>
        <p className="rule">
          <strong>Why it matters.</strong> A duplicate purchase can inflate reported revenue or
          apparent ad performance. A missing purchase can make a good channel look weak. A known
          test order lets us follow the measurement from end to end.
        </p>
        <h3>Trace the same shopper before they buy</h3>
        <ol>
          <li>
            In the{' '}
            <a href={`${paths.file('demos/network.html')}?variant=B#photo-step`} data-local>
              local lab
            </a>
            , accept optional cookies and show the photo step. Network records{' '}
            <code>experiment_exposure</code> with the button version.
          </li>
          <li>
            Open the chooser and cancel. Confirm that zero <code>photo_selected</code> requests
            appeared. Reopen it and pick the sample. Check for one request with the same version.
            Selecting a replacement doesn’t count as another first photo.
          </li>
          <li>
            On a store, agree on the event names with the tracking owner. Send the version and
            action using consent-aware tracking. Keep photos and filenames out of measurement.
            Verify the chosen event in the reporting tool before using it for an experiment.
          </li>
        </ol>
        <h3>Trace the purchase</h3>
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
          <a href="https://developers.google.com/analytics/devguides/collection/ga4/events">
            GA4 event setup
          </a>{' '}
          ·{' '}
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

      <section className="check" id="g-ab" aria-labelledby="g-ab-title">
        <h2 id="g-ab-title">6 · A/B testing</h2>
        <p className="rule">
          <strong>Why it matters.</strong> A label may sound clearer in a meeting. A randomized test
          tells us whether it helps shoppers in the test take the action you’re measuring.
        </p>
        <p>
          <strong>How CRO, analytics and A/B testing fit together.</strong> Conversion rate
          optimization (CRO) means getting a bigger share of visitors to take a step that matters.
          If 5 of every 100 visitors place an order, the order rate is 5%. CRO is the work of
          raising that rate. Choosing a photo is an earlier step we can measure. Analytics records
          the label shown and the first valid photo selected. The A/B test decides who sees each
          label and compares the share who selected a photo. Use shoppers you can measure under the
          store’s consent rules. Apply the same rule to both groups.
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
              <td>
                “Add your photo” makes the next step clear and increases the share who choose a
                photo.
              </td>
            </tr>
            <tr>
              <th scope="row">Assignment</th>
              <td>
                Split the locket shoppers in the test at random. Keep each person on their assigned
                label when they return. Both labels open the same chooser.
              </td>
            </tr>
            <tr>
              <th scope="row">Primary metric</th>
              <td>
                Unique shoppers who choose a first valid photo divided by unique shoppers shown that
                label, using the same measurement rules for both.
              </td>
            </tr>
            <tr>
              <th scope="row">Guardrail</th>
              <td>
                Compare the share who place an order too. More photo selections only help if
                shoppers can still get through checkout.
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
          <strong>Where to see it in GA4.</strong> Register the version field so it’s available in
          reports. In Explore, create a closed Funnel exploration. Start with “label shown,” then
          “photo selected.” Compare A and B under the same dates and follow-up window. Check order
          rate separately against everyone shown each label.
        </p>
        <p>
          <strong>Worked example.</strong> 20 of 100 for A and 24 of 100 for B is a difference of
          four percentage points. A simple approximate 95% interval for the difference is about −7
          to +15 points. A fixed-horizon test designed around 20% vs 24% would need about 1,700 per
          group at 5% significance and 80% power.
        </p>
        <p>
          <strong>Record.</strong> How many shoppers saw each label, how many chose a photo, how
          many ordered and how certain the result is. Investigate an unexpected group split. If the
          experiment ends inconclusively, write that down.
        </p>
        <p className="references">
          <a href="https://www.microsoft.com/en-us/research/publication/online-experimentation-at-microsoft/">
            Microsoft Research on online experiments
          </a>{' '}
          · <a href="https://support.google.com/analytics/answer/9327974">GA4 Funnel exploration</a>{' '}
          ·{' '}
          <a href="https://support.google.com/analytics/answer/14239696">
            Report on the version field
          </a>
        </p>
      </section>
    </main>
  )
}
