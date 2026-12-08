export default function ContentCard({
    title,
    children,
    imageSrc,
    altText,
}) {

    return (
        <section className='content-card'>
            <div className='content-card__image-container'>
                <img className='content-card__image'
                    src={imageSrc}
                    alt={altText}
                />
            </div>
            <div className='content-card__text-container'>
                <h2 className='text-content__title'>
                    {title}
                </h2>
                {children}
            </div>
        </section>
    );
}
