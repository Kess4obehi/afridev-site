import { clientLogos } from '../data/clientLogos';
import './LogoStrip.css'

function LogoStrip() {
    return (
        <section className="logo-strip">
            <div className="logo-strip-row">
                { clientLogos.map((logo) => (
                    <img
                        key={logo.id}
                        src={logo.src}
                        alt={logo.name}
                        style={{ height: logo.height }}
                    />
                ))}
            </div>
        </section>
    )
}

export default LogoStrip;