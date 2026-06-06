import './Hero.css';

const avatars = [
    { src: 'src/assets/Ellipse 262.png', cls: 'av-1' },
    { src: 'src/assets/Ellipse 261.png', cls: 'av-2' },
    { src: 'src/assets/Ellipse 255.png', cls: 'av-3' },
    { src: 'src/assets/Ellipse 256.png', cls: 'av-4' },
    { src: 'src/assets/Ellipse 257.png', cls: 'av-5' },
    { src: 'src/assets/Ellipse 265.png', cls: 'av-6' },
    { src: 'src/assets/Ellipse 259.png', cls: 'av-7' },
    { src: 'src/assets/Ellipse 264.png', cls: 'av-8' },
];

export default function Hero() {
    return (
        <section className="hero">

            {/* <img src="src/assets/Ellipse 739.png" alt="" className="hero__deco-purple" aria-hidden="true" /> */}
            <div className="hero__deco-squiggle" />

            <div className="hero__content">
                <h1 className="hero__title">
                    The <span className="hl hl--underline">thinkers</span> and<br />
                    doers were <span className="hl hl--pink">changing</span>
                    <img src="src/assets/Ellipse 739.png" alt="" className="hero__deco-purple" aria-hidden="true" />
                    <br />
                    the <span className="hl hl--green">status</span> Quo with
                </h1>
                <p className="hero__subtitle">
                    We are a team of strategists, designers communicators, researchers. Togsether,<br />
                    we belive that progress only hghappens when you refuse to play things safe.
                </p>
            </div>

            <div className="hero__avatars">
                {avatars.map(({ src, cls }, i) => (
                    <div key={i} className={`avatar ${cls}`}>
                        <img src={src} alt={`Team member ${i + 1}`} />
                    </div>
                ))}
            </div>

        </section>
    );
}