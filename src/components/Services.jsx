import './Services.css';

const services = [
    {
        category: 'Office of multiple interest content',
        title: 'Collaborative & partnership',
    },
    {
        category: 'The hanger US Air force digital experimental',
        title: 'We talk about our weight',
    },
    {
        category: 'Delta faucet content, social, digital',
        title: 'Piloting digital confidence',
    },
];

export default function Services() {
    return (
        <section className="services">

            <div className="services__header">
                <h2 className="services__title">
                    What we <span className="hl hl--green">can</span><br />
                    offer you!
                </h2>
            </div>

            <div className="services__list">
                <img src="src/assets/Rectangle 661.png" alt="" className="services__rect" aria-hidden="true" />
                {services.map((s, i) => (
                    <div key={i} className="services__item">
                        <p className="services__category">{s.category}</p>
                        <h3 className="services__name">{s.title}</h3>
                        <button className="services__arrow" aria-label={`View ${s.title}`}>→</button>
                    </div>
                ))}
            </div>

        </section>
    );
}