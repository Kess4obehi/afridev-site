import { services } from "../data/services";
import ServiceCard from "./ServiceCard";
import "./Services.css";

function Services() {
    return (
        <section>
            <h2>We offer a wide range of software solutions</h2>
            <ul className="service-list">
                {services.map((service) => (
                    <li key={service.id}>
                        <ServiceCard
                            src={service.src}
                            title={service.title}
                            description={service.description}
                        />
                    </li>
                ))}
            </ul>
        </section>
    );
}

export default Services;