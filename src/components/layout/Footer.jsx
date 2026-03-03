import './Footer.css';

export function Footer() {
    return (
        <footer className="footer" role="contentinfo">
            <div className="footer__inner container">
                <div className="footer__grid">
                    <div className="footer__col">
                        <p className="footer__brand">B4U Digital</p>
                        <p className="footer__tagline">Performance-driven digital marketing.</p>
                    </div>

                    <div className="footer__col">
                        <p className="overline">Navigation</p>
                        <ul className="footer__links">
                            <li><a href="/services">Services</a></li>
                            <li><a href="/work">Work</a></li>
                            <li><a href="/about">About</a></li>
                            <li><a href="/contact">Contact</a></li>
                        </ul>
                    </div>

                    <div className="footer__col">
                        <p className="overline">Connect</p>
                        <ul className="footer__links">
                            <li><a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
                            <li><a href="https://twitter.com" target="_blank" rel="noopener noreferrer">Twitter</a></li>
                            <li><a href="https://instagram.com" target="_blank" rel="noopener noreferrer">Instagram</a></li>
                        </ul>
                    </div>

                    <div className="footer__col">
                        <p className="overline">Get in touch</p>
                        <a href="mailto:hello@b4udigital.com" className="footer__email">hello@b4udigital.com</a>
                    </div>
                </div>

                <div className="footer__bottom">
                    <p>&copy; {new Date().getFullYear()} B4U Digital. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
