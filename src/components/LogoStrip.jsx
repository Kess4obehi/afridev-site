import { clientPhotos } from '../data/clientLogos';
import './LogoStrip.css'

function LogoStrip() {
    return (
        <section className="hero-logo">
            <div className="logo-photo">
                { clientPhotos.map((photo) => (
                    <img
                        key={photo.id}
                        src={photo.src}
                        alt={photo.name}
                    />
                ))}
            </div>
        </section>
    )
}

export default LogoStrip;