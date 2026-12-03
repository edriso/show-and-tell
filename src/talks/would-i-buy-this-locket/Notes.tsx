import '@fontsource/ubuntu/latin-400.css'
import '@fontsource/ubuntu/latin-700.css'
import { Link } from 'react-router'
import { useTalkPaths } from '../../shared/paths'
import './notes.css'

export default function LocketNotes() {
  const paths = useTalkPaths()

  return (
    <main className="locket-notes">
      <p className="label">NoTambourine · Learn Friday · 4 December 2026</p>
      <h1>Would I buy this locket?</h1>
      <p className="meta">Presenter notes · Mohamed Idris · 10 minutes including the quiz</p>
      <div className="setup">
        <p>
          Open{' '}
          <Link className="screen-only" to={paths.deck}>
            the HTML deck
          </Link>
          <span className="print-only">the deck</span> in Chrome and share the tab with audio. Use
          the arrows to move and press <kbd>F</kbd> for full screen.
        </p>
        <p>
          Play the silent clip on slide 6 and the screen reader on slide 7. Both have stills in the{' '}
          <a className="screen-only" href={paths.file('deck.pdf')}>
            backup PDF
          </a>
          <span className="print-only">backup PDF (deck.pdf)</span>.
        </p>
      </div>
      <ol className="timeline">
        <li>
          <time>0:00</time>
          <div>
            <strong>1 · Would I buy this locket?</strong>
            “I tap Add to bag just as a banner appears. What do you think goes in?” Take a guess.
            “I’ll show you in a minute. We’ll use this one trip to see what we can catch before
            release and what the client gets out of it.”
          </div>
        </li>
        <li>
          <time>0:25</time>
          <div>
            <strong>2 · What do I need along the way?</strong>
            “I want to find it, buy it and trust the store. These six questions give us six things
            we can check.” Read the first card aloud. “Each check slide ends with the same three
            lines: what a dev checks, what we reuse at NoTambourine and what the client gets. The
            pill in the corner is the one rule to remember.”
          </div>
        </li>
        <li>
          <time>0:55</time>
          <div>
            <strong>3 · Will it hold two photos?</strong>
            “SEO helps me find the page. AEO helps an AI tool answer my question. We can put ‘Holds
            two photos’ right on the page and use the same check on other stores. Say it in words.”
          </div>
        </li>
        <li>
          <time>1:35</time>
          <div>
            <strong>4 · I said no. Did the store listen?</strong>
            “I say no. I should still be able to shop. We can try both choices in fresh visits and
            compare what gets sent. If it changes after a release, we can catch it and tell the
            client what we saw. Decline means decline.”
          </div>
        </li>
        <li>
          <time>2:15</time>
          <div>
            <strong>5 · Which button makes it easier for me?</strong>
            “‘Add your photo’ tells me what’s next. We give people a version at random and see who
            finishes.” Point out that four extra starts could be luck, so we decide what to count
            before the test.
          </div>
        </li>
        <li>
          <time>2:55</time>
          <div>
            <strong>6 · Will the button stay where I tap?</strong>
            “Remember that tap from the start? Watch what goes into each bag.” Play the silent clip.
            “Gift wrap on the left. On the right, we left room for the banner, so the same tap adds
            the locket. That’s a quick check we can run on every store.”
          </div>
        </li>
        <li>
          <time>3:55</time>
          <div>
            <strong>7 · How do I know it’s in my bag?</strong>
            Play Orca with sound. “First I just hear ‘button.’ On the second card I know what I’m
            pressing and can get to the bag.” In the clip, the next Tab reads the confirmation.
            “Name it, reach it, confirm it.”
          </div>
        </li>
        <li>
          <time>5:15</time>
          <div>
            <strong>8 · Can I finish checkout on my own?</strong>
            Point to the braille display. “86% of these shoppers hit problems, and 44% said they’d
            switch to another business. A scan catches some issues. Try the whole task so we know
            whether a shopper can finish on their own.”
          </div>
        </li>
        <li>
          <time>6:10</time>
          <div>
            <strong>9 · I placed one order. Did it count once?</strong>
            “I see order #1042. We can place a test order, reload the confirmation and see if we
            send it twice. We need those checks so the client can trust the reports we send.”
          </div>
        </li>
        <li>
          <time>6:55</time>
          <div>
            <strong>10 · Is it getting easier to shop here?</strong>
            “Same five pages, same scan. Three pages with unnamed buttons became one. Repeating the
            check helps us spot changes early, and the client can decide with us what to fix next.”
          </div>
        </li>
        <li>
          <time>7:40</time>
          <div>
            <strong>11 · Six things to remember</strong>
            Read the six rules out loud, one breath each. “Find it. Buy it. Trust it.”
          </div>
        </li>
        <li>
          <time>8:10</time>
          <div>
            <strong>12 · What would make this easier for me?</strong>
            Give people one minute to answer in chat or to themselves.
          </div>
        </li>
        <li>
          <time>9:10</time>
          <div>
            <strong>13 · Quiz answers</strong>
            Read each question with its answer. For the last one, ask what might happen when the
            confirmation page reloads.
          </div>
        </li>
        <li>
          <time>9:40</time>
          <div>
            <strong>14 · Would I shop here again?</strong>
            “I’d shop here again if I could find it, buy it and trust the store. On your next store
            preview, pick one of the six checks. Try it, then post what happened in Slack. Thanks.”
            Finish at 10:00.
          </div>
        </li>
      </ol>

      <section id="learn" aria-labelledby="learn-title">
        <h2 id="learn-title">One thing to try on your next preview</h2>
        <ul>
          <li>
            <strong>PMs.</strong> Pick a shopping task with the client and write what success looks
            like. Try it on a phone and share what happened.
          </li>
          <li>
            <strong>Developers.</strong> Try <kbd>Tab</kbd> and <kbd>Enter</kbd> on a product page.
            Can you reach the button, see where you are and tell it worked? If you find a repeat
            bug, turn it into a check the team can run again.
          </li>
        </ul>
        <p>
          For a bug, share the page and device, your steps, what happened and what you expected. “On
          the mobile product page, I tapped Add to bag as the banner loaded. Gift wrap went in. I
          expected the locket.”
        </p>
        <h2 id="listen">What the screen reader says</h2>
        <p>
          In the demo, Orca says “push button” on the first card. After Enter, the page shows a
          confirmation but Orca stays quiet. On the second card, it says “Add to bag, push button.”
          After Enter, the next Tab moves to the bag link. Orca says “Heart Locket added to bag.
          View bag. Link.” The focus outline helps anyone navigating with a keyboard who can see the
          screen.
        </p>
        <p>
          For a simple update on a real store, keep focus on the button and announce what changed.
          Put <code>role="status"</code> on a message area already on the page, then update its text
          and test it with a screen reader.{' '}
          <a href="https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html">
            W3C status messages
          </a>
        </p>
        <p className="screen-only">
          <a href={paths.file('demos/screen-reader.html')}>
            Try the same two cards with your own screen reader
          </a>
          .
        </p>
        <h2>Go one step further</h2>
        <ul>
          <li>
            <strong>1 · Search &amp; AI.</strong> Answer a shopper’s question in visible text. For
            AEO (answer engine optimization), we plan to show 30 days of visits GA4 can tie to AI
            tools, with ChatGPT on its own and the others grouped. Some AI visits arrive without a
            source and show up as Direct.{' '}
            <a href="https://developers.google.com/search/docs/fundamentals/ai-optimization-guide">
              Google’s guide to AI in Search
            </a>{' '}
            ·{' '}
            <a href="https://support.google.com/analytics/answer/15258820">What GA4 calls Direct</a>
          </li>
          <li>
            <strong>2 · Privacy.</strong> In separate fresh sessions, compare what gets sent after
            Accept and Decline. Record the request and when you saw it. Check if it supports the
            shopping task or is optional tracking.{' '}
            <a href="https://developer.chrome.com/docs/devtools/network/">Chrome’s Network guide</a>
          </li>
          <li>
            <strong>3 · A/B testing.</strong> This is one way we do conversion rate optimization
            (CRO). Write down the change, the main measure and the sample size or stopping rule
            before you start. Make sure each shopper keeps the same version.{' '}
            <a href="https://www.microsoft.com/en-us/research/publication/online-experimentation-at-microsoft/">
              Microsoft Research on online experiments
            </a>
          </li>
          <li>
            <strong>4 · Performance.</strong> Run a mobile report for one public product page. Check
            how quickly the main content loads (LCP), how soon the page responds (INP) and how much
            it shifts (CLS). Look at real visitor data when available.{' '}
            <a href="https://pagespeed.web.dev/">PageSpeed Insights</a> ·{' '}
            <a href="https://web.dev/articles/vitals">Core Web Vitals</a>
          </li>
          <li>
            <strong>5 · Accessibility.</strong> Try keyboard focus, zoom and contrast. Ask someone
            who uses assistive technology to try the full shopping task. WebAIM’s 2026 scan found an
            accessibility error on 95.9% of the million homepages it tested.{' '}
            <a href="https://webaim.org/projects/million/">WebAIM report</a> ·{' '}
            <a href="https://www.w3.org/WAI/test-evaluate/preliminary/">W3C Easy Checks</a> ·{' '}
            <a href="https://www.w3.org/WAI/test-evaluate/involving-users/">Testing with users</a>
          </li>
          <li>
            <strong>6 · Analytics.</strong> In GA4 DebugView, match the purchase event’s{' '}
            <code>transaction_id</code>, value and currency to the test order and tracking plan. If
            it fires twice, check for multiple senders or a repeat on reload.{' '}
            <a href="https://support.google.com/analytics/answer/7201382">DebugView</a> ·{' '}
            <a href="https://support.google.com/analytics/answer/12313109">Transaction IDs</a>
          </li>
        </ul>
        <h2>Where this fits in Internal Tools</h2>
        <p>
          Start with one client priority. The weekly snapshot keeps the numbers in the same format
          each time. Use the monthly client note to explain what changed and suggest the next step.
          Start in <a href="https://github.com/notambourine/automations">automations</a> for
          scheduled reports, or <a href="https://github.com/notambourine/metronome">metronome</a>{' '}
          for Shopify monitoring. Share questions in #internal-tools.
        </p>
      </section>
    </main>
  )
}
