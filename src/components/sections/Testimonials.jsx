import ScrollReveal from '../ui/ScrollReveal';

const TESTIMONIALS = [
    {
        quote: 'B4U transformed our acquisition funnel. We went from guessing to growing with certainty.',
        name: 'Arjun Mehta',
        role: 'CEO, Verto Labs',
    },
    {
        quote: 'Their approach to SEO is surgical, not speculative. Real compounding results.',
        name: 'Sarah Chen',
        role: 'VP Marketing, Axion Health',
    },
    {
        quote: 'Working with B4U felt like adding a senior growth team overnight.',
        name: 'David Park',
        role: 'Founder, Nomad Studio',
    },
];

export function Testimonials() {
    return (
        <section className="section section--light" id="testimonials">
            <div className="container">
                <p className="overline" style={{ color: 'var(--color-accent)' }}>What clients say</p>
                <ScrollReveal
                    baseOpacity={0.1}
                    enableBlur
                    baseRotation={2}
                    blurStrength={3}
                    containerClassName="testimonials__reveal"
                    textClassName="testimonials__reveal-text"
                >
                    Trust built through measurable outcomes.
                </ScrollReveal>
                <div className="testimonials__list">
                    {TESTIMONIALS.map((t, i) => (
                        <blockquote key={i} className="testimonials__item">
                            <p className="testimonials__quote">&ldquo;{t.quote}&rdquo;</p>
                            <footer className="testimonials__attribution">
                                <cite className="testimonials__name">{t.name}</cite>
                                <span className="testimonials__role">{t.role}</span>
                            </footer>
                        </blockquote>
                    ))}
                </div>
            </div>
        </section>
    );
}
