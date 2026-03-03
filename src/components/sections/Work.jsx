import ScrollReveal from '../ui/ScrollReveal';

const PROJECTS = [
    {
        client: 'Axion Health',
        category: 'Performance Marketing',
        result: '340% ROAS increase in 6 months',
    },
    {
        client: 'Verto Labs',
        category: 'Brand Strategy + Web',
        result: 'Complete rebrand and platform launch',
    },
    {
        client: 'Priya Finance',
        category: 'SEO & Content',
        result: '12x organic traffic growth, 18 months',
    },
    {
        client: 'Nomad Studio',
        category: 'Social + Analytics',
        result: '2.4M impressions, 8.2% engagement rate',
    },
];

export function Work() {
    return (
        <section className="section section--dark work" id="work">
            {/* Full-bleed atmospheric background */}
            <div className="work__bg">
                <img src="/images/work-bg.png" alt="" className="work__bg-img" />
                <div className="work__bg-overlay" />
            </div>
            <div className="container work__content">
                <p className="overline" style={{ color: 'var(--color-accent)' }}>Selected work</p>
                <ScrollReveal
                    baseOpacity={0.1}
                    enableBlur
                    baseRotation={3}
                    blurStrength={4}
                    containerClassName="work__reveal"
                >
                    Results, not case studies. Outcomes, not outputs.
                </ScrollReveal>
                <div className="work__list">
                    {PROJECTS.map((p, i) => (
                        <a key={i} href="/work" className="work__item">
                            <div className="work__item-left">
                                <span className="work__client">{p.client}</span>
                                <span className="work__category">{p.category}</span>
                            </div>
                            <div className="work__item-right">
                                <span className="work__result">{p.result}</span>
                                <span className="work__arrow">→</span>
                            </div>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
}
