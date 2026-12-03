import './Hero.css'
import heroPhoto1 from '../assets/hero-1.jpg'
import heroPhoto2 from '../assets/hero-2.jpg'

const photos = [
    {
        id: 1,
        src: heroPhoto1,
        top: 91,
        left: 0,
        width: 158,
        height: 212
    },
    {
        id: 2,
        src: heroPhoto2,
        top: 0,
        left: 182,
        width: 158,
        height: 212
    },

]

function Hero() {
    return (
        <section className="hero">
            <div className="hero-content">
                <div className="hero-text">
                    <h1>We Help Build Great Software</h1>
                    <p>We're dedicated to delivering excellence, raising the bar for your business. Our pre-vetted professionals bring a proven track record, ensuring top-quality results for every project.</p>
                </div>
                <a className="btn" href="#contact">
                    Contact Us
                </a>
            </div>
            <div className="hero-images">
                {photos.map((photo) => (
                    <img 
                        key={photo.id}
                        src={photo.src}
                        alt=""
                        className="hero-photo"
                        style={{
                            top: photo.top,
                            left: photo.left,
                            width: photo.width,
                            height: photo.height
                        }}
                    />
                ))}
            </div>
        </section>
    );
}

export default Hero;