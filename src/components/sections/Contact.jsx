export function Contact() {
    return (
        <section className="section section--dark" id="contact">
            <div className="container">
                <div className="contact__content">
                    <p className="overline">Get in touch</p>
                    <h2 className="contact__headline">
                        Ready to grow?<br />
                        Let&rsquo;s talk.
                    </h2>
                    <p className="contact__sub">
                        Tell us about your business and goals. We will respond within 24 hours.
                    </p>
                    <form className="contact__form" onSubmit={(e) => e.preventDefault()}>
                        <div className="contact__field">
                            <label htmlFor="contact-name" className="contact__label">Name</label>
                            <input type="text" id="contact-name" className="contact__input" placeholder="Your name" />
                        </div>
                        <div className="contact__field">
                            <label htmlFor="contact-email" className="contact__label">Email</label>
                            <input type="email" id="contact-email" className="contact__input" placeholder="you@company.com" />
                        </div>
                        <div className="contact__field">
                            <label htmlFor="contact-message" className="contact__label">Message</label>
                            <textarea id="contact-message" className="contact__input contact__textarea" rows="4" placeholder="Tell us about your project" />
                        </div>
                        <button type="submit" className="btn btn--primary">Send message</button>
                    </form>
                </div>
            </div>
        </section>
    );
}
