import './Hero.css'
import heroPhoto1 from '../assets/hero-1.jpg'
import heroPhoto2 from '../assets/hero-2.jpg'
import heroPhoto3 from '../assets/hero-3.jpg'
import heroPhoto4 from '../assets/hero-4.jpg'
import heroPhoto5 from '../assets/hero-5.jpg'
import heroPhoto6 from '../assets/hero-6.jpg'
import heroPhoto7 from '../assets/hero-7.jpg'
import heroPhoto8 from '../assets/hero-8.jpg'
import heroPhoto9 from '../assets/hero-9.jpg'
import heroPhoto10 from '../assets/hero-10.jpg'
import heroPhoto11 from '../assets/hero-11.jpg'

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
    {
        id: 3,
        src: heroPhoto3,
        top: 79,
        left: 364,
        width: 158,
        height: 212
    },
    {
        id: 4,
        src: heroPhoto4,
        top: 212,
        left: 546,
        width: 158,
        height: 212
    },
    {
        id: 5,
        src: heroPhoto5,
        top: 449,
        left: 546,
        width: 158,
        height: 212
    },
    {
        id: 6,
        src: heroPhoto6,
        top: 315,
        left: 364,
        width: 158,
        height: 212
    },
    {
        id: 7,
        src: heroPhoto7,
        top: 551,
        left: 364,
        width: 158,
        height: 212
    },
    {
        id: 8,
        src: heroPhoto8,
        top: 472,
        left: 182,
        width: 158,
        height: 212
    },
    {
        id: 9,
        src: heroPhoto9,
        top: 236,
        left: 182,
        width: 158,
        height: 212
    },
    {
        id: 10,
        src: heroPhoto10,
        top: 327,
        left: 0,
        width: 158,
        height: 212
    },
    {
        id: 11,
        src: heroPhoto11,
        top: 563,
        left: 0,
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