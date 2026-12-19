function ServiceCard({ src, title, description }) {
    return (
        <div className="service-card">
            <img src={src} alt=""/>
            <h3>{title}</h3>
            <p>{description}</p>
        </div>
    );
}

export default ServiceCard;