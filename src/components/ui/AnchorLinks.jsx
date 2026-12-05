import "./AnchorLinks.css";

export default function AnchorLinks({title, links}) {
    return (
        <nav className="c-anchor-links">
            <p className="c-anchor-links__title">{title}</p>

            <ul className="c-anchor-links__list">
                {links.map((link)=> (
                    <li key={link.id}>
                        <a className="c-anchor-links__link" href={"#" + link.id}>{link.label}</a>
                    </li>
                ))}
            </ul>
        </nav>
    );
}