import './Progress.css';

export default function Progress() {
    return (
        <section className="progress">

            <div className="progress__left">
                <img src="src/assets/Polygon 1.png" alt="" className="progress__tri-top" aria-hidden="true" />
                <div className="progress__img-wrap">
                    <img src="src/assets/image 348 (1).png" alt="Team working" />
                </div>
                <img src="src/assets/Polygon 2.png" alt="" className="progress__tri-bottom" aria-hidden="true" />
            </div>

            <div className="progress__right">
                <h2 className="progress__title">
                    <span className="hl hl--green">See</span> how we can<br />
                    help you <span className="progress__underline">progress</span>
                </h2>
                <p className="progress__body">
                    We add a layer of fearless insights and action that allows change
                    makers to accelerate their progress in areas such as brand, design
                    digital, comms and social research.
                </p>
                <a href="#" className="progress__link">
                    Read more <span />  →
                </a>
            </div>

        </section>
    );
}