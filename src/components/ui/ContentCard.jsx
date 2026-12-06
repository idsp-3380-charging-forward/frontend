export default function ContentCard({ title, children }) {
    return (
        <section className='content-card'>
                <h2 className='text-content__title'>
                    {title}
                </h2>
                {children}
        </section>
    );
}
