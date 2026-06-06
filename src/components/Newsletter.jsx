import './Newsletter.css';

export default function Newsletter() {
    return (
        <section className="newsletter">

            <div className="newsletter__squiggle">
                <svg viewBox="0 0 120 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M20 60 Q50 10 80 40 Q110 70 140 30" stroke="#e85c4a" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                </svg>
            </div>

            <img src="src/assets/Ellipse 739.png" alt="" className="newsletter__purple" aria-hidden="true" />

            <div className="newsletter__content">
                <h2 className="newsletter__title">
                    Subscribe to<br />our newsletter
                </h2>
                <p className="newsletter__subtitle">
                    To make your stay special and even more memorable
                </p>
                <button className="newsletter__btn">Subscribe Now</button>
            </div>

        </section>
    );
}