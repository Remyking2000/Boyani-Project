export default function Privacy() {
  return (
    <main id="main" className="wrap privacy-main" tabIndex={-1}>
      <header className="privacy-head reveal">
        <p className="eyebrow section-label">Boyani Ridge</p>
        <h1>Privacy policy</h1>
        <p>
          Here’s how we handle your information when you visit our website or
          call us about a stay or an event.
        </p>
      </header>
      <div className="privacy-body">
        <section className="reveal">
          <h2>When you visit the site</h2>
          <p>
            We don’t use cookies, analytics or advertising trackers. Our web
            server may use your IP address and other network details to load
            the pages you visit and keep the site secure.
          </p>
        </section>
        <section className="reveal">
          <h2>When you preview an enquiry</h2>
          <p>
            You can use the form on our <a href="contact.html">contact page</a>{" "}
            to prepare for a call. Your draft stays in your browser, including
            any phone number, dates and guest details you enter. The website
            doesn’t save the draft or send it to us.
          </p>
        </section>
        <section className="reveal">
          <h2>When you call</h2>
          <p>
            We may see your phone number when you call. We use your number,
            name and any details you share to answer your questions and help
            with your booking.
          </p>
          <p>
            You choose what to share. For example, we’ll need your dates to
            check availability and a phone number if you’d like a call back.
          </p>
        </section>
        <section className="reveal">
          <h2>Maps and links</h2>
          <p>
            The map on this site doesn’t ask for your location. Copying the
            house coordinates puts them on your device’s clipboard. Opening
            directions shares the house coordinates with Google Maps. Google
            and the other sites we link to have their own privacy policies.
          </p>
        </section>
        <section className="reveal">
          <h2>How we handle records</h2>
          <p>
            Your phone provider connects your call. You can ask us who can see
            our records of your enquiry, how we protect them, how long we keep
            them and whether we transfer any information outside Kenya.
          </p>
        </section>
        <section className="reveal">
          <h2>Your rights</h2>
          <p>
            You can ask us how we use your information, request a copy or ask us
            to correct it. Where applicable, you can also object to how we use
            it or ask us to delete it.
          </p>
          <p>
            To make a request or ask a privacy question, call the operator of
            Boyani Ridge in Rabai, Kilifi County, Kenya, on{" "}
            <a href="tel:+254722832123">0722 832123</a>. You can also file a
            complaint with Kenya’s{" "}
            <a href="https://www.odpc.go.ke/file-a-complaint/">
              Office of the Data Protection Commissioner
            </a>
            .
          </p>
        </section>
      </div>
    </main>
  );
}
