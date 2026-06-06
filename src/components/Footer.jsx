import './Footer.css';

const columns = [
    {
        heading: 'Company',
        links: ['Home', 'Studio', 'Service', 'Blog'],
    },
    {
        heading: 'Terms & Policies',
        links: ['Privacy Policy', 'Terms & Conditions', 'Explore', 'Accessibility'],
    },
    {
        heading: 'Follow Us',
        links: ['Instagram', 'LinkedIn', 'Youtube', 'Twitter'],
    },
    {
        heading: 'Terms & Policies',
        links: ['1498w Fluton ste, STE 2D Chicago, IL 63867.', '(123) 456789000', 'info@elementum.com'],
        isContact: true,
    },
];

export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer__divider" />
            <div className="footer__grid">
                {columns.map((col, i) => (
                    <div key={i} className="footer__col">
                        <h4 className="footer__heading">{col.heading}</h4>
                        <ul className="footer__list">
                            {col.links.map((link, j) => (
                                <li key={j}>
                                    <a href="#" className={`footer__link ${col.isContact ? 'footer__link--plain' : ''}`}>
                                        {link}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
            <div className="footer__bottom">
                <p>©2023 Elementum. All rights reserved</p>
            </div>
        </footer>
    );
}