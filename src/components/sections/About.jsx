import ScrollReveal from '../ui/ScrollReveal';

export function About() {
    return (
        <section className="section section--light about" id="about">
            {/* Full-bleed background photo */}
            <div className="about__bg">
                <img src="/images/about-bg.png" alt="" className="about__bg-img" />
                <div className="about__bg-overlay" />
            </div>
            <div className="container about__content-wrap">
                <p className="overline" style={{ color: 'var(--color-accent)' }}>About B4U</p>
                <ScrollReveal
                    baseOpacity={0.1}
                    enableBlur
                    baseRotation={2}
                    blurStrength={3}
                    containerClassName="about__reveal"
                    textClassName="about__reveal-text"
                >
                    A performance-first digital partner built for companies that measure what matters.
                </ScrollReveal>
                <div className="about__grid">
                    <div className="about__body">
                        <p>
                            B4U Digital operates across the US and India, combining strategic thinking
                            with technical execution to deliver measurable growth. We are not a full-service
                            agency that does everything adequately — we are a focused team that does
                            performance marketing, brand strategy, SEO, and web development with precision.
                        </p>
                    </div>
                    <div className="about__stats">
                        <div className="about__stat">
                            <span className="about__stat-number">50+</span>
                            <span className="about__stat-label">Clients served</span>
                        </div>
                        <div className="about__stat">
                            <span className="about__stat-number">8</span>
                            <span className="about__stat-label">Years operating</span>
                        </div>
                        <div className="about__stat">
                            <span className="about__stat-number">2</span>
                            <span className="about__stat-label">Markets</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
