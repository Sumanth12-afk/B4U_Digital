import ScrollReveal from '../ui/ScrollReveal';

const SERVICES = [
    {
        title: 'Performance Marketing',
        desc: 'Paid search, social ads, and conversion-driven campaigns that scale.',
        icon: '01',
    },
    {
        title: 'SEO & Content Strategy',
        desc: 'Technical SEO, editorial content, and organic growth frameworks.',
        icon: '02',
    },
    {
        title: 'Brand Strategy',
        desc: 'Positioning, identity systems, and go-to-market for new and evolving brands.',
        icon: '03',
    },
    {
        title: 'Web Development',
        desc: 'High-performance websites engineered for speed, clarity, and conversion.',
        icon: '04',
    },
    {
        title: 'Analytics & Attribution',
        desc: 'Measurement infrastructure, dashboards, and data-informed decisions.',
        icon: '05',
    },
    {
        title: 'Social & Community',
        desc: 'Content calendars, community engagement, and audience growth.',
        icon: '06',
    },
];

export function Services() {
    return (
        <section className="section section--dark" id="services">
            <div className="container">
                <p className="overline" style={{ color: 'var(--color-accent)' }}>What we do</p>
                <ScrollReveal
                    baseOpacity={0.1}
                    enableBlur
                    baseRotation={3}
                    blurStrength={4}
                    containerClassName="services__reveal"
                >
                    Full-spectrum digital capability for brands that demand results.
                </ScrollReveal>
                <div className="services__grid">
                    {SERVICES.map((s, i) => (
                        <div key={i} className="services__item">
                            <span className="services__index">{s.icon}</span>
                            <h3 className="services__title">{s.title}</h3>
                            <p className="services__desc">{s.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
