import './Tomorrow.css';

export default function Tomorrow() {
    return (
        <section className="tomorrow">

            <div className="tomorrow__left">
                <h2 className="tomorrow__title">
                    <span className="tomorrow__underline">Tomorrow</span> should<br />
                    be better than today
                </h2>
                <p className="tomorrow__body">
                    We are a team of strategists, designers communicators, researchers.
                    Togsether, we belive that progress only happens when you refuse
                    to play things safe.
                </p>
                <a href="#" className="tomorrow__link">
                    Read more <span className="tomorrow__arrow">→</span>
                </a>
            </div>

            <div className="tomorrow__right">
                <div className="tomorrow__glow" />
                <img src="src/assets/Polygon 3.png" alt="" className="tomorrow__triangle" aria-hidden="true" />
                <div className="tomorrow__img-wrap">
                    <img src="src/assets/image 348.png" alt="Team meeting" />
                </div>
            </div>

        </section>
    );
}