import './Testimonial.css';

const leftAvatars = [
    { src: 'src/assets/Ellipse 263.png', cls: 'av-l1' },
    { src: 'src/assets/Ellipse 266.png', cls: 'av-l2' },
    { src: 'src/assets/Ellipse 267.png', cls: 'av-l3' },
    { src: 'src/assets/Ellipse 268.png', cls: 'av-l4' },
];

const rightAvatars = [
    { src: 'src/assets/Ellipse 264.png', cls: 'av-r1' },
    { src: 'src/assets/Ellipse 265.png', cls: 'av-r2' },
    { src: 'src/assets/Ellipse 269.png', cls: 'av-r3' },
    { src: 'src/assets/Ellipse 270.png', cls: 'av-r4' },
];

export default function Testimonial() {
    return (
        <section className="testimonial">

            {/* Left avatars */}
            <div className="testimonial__left">
                {leftAvatars.map(({ src, cls }, i) => (
                    <div key={i} className={`testimonial__avatar ${cls}`}>
                        <img src={src} alt={`Customer ${i + 1}`} />
                    </div>
                ))}
            </div>

            {/* Center content */}
            <div className="testimonial__center">
                <h2 className="testimonial__heading">
                    What our customer<br />
                    says <span className="testimonial__underline">About Us</span>
                </h2>

                <div className="testimonial__quote-box">
                    <span className="testimonial__open-quote">"</span>
                    <p className="testimonial__quote">
                        Elementum delivered the site with inthe timeline
                        as they requested. Inthe end, the client found a 50%
                        increase in traffic with in days since its launch. They
                        also had an impressive ability to use technologies that
                        the company hasn't used, which have also proved to
                        be easy to use and reliable
                    </p>
                    <span className="testimonial__close-quote">"</span>
                </div>
            </div>

            {/* Right avatars */}
            <div className="testimonial__right">
                {rightAvatars.map(({ src, cls }, i) => (
                    <div key={i} className={`testimonial__avatar ${cls}`}>
                        <img src={src} alt={`Customer ${i + 1}`} />
                    </div>
                ))}
            </div>

        </section>
    );
}