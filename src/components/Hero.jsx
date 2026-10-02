import "./Hero.css";

function Hero({name, profession, headline, description, heroButtonText, heroImage}){
    return(
        <section className="hero">
            <div className="hero-content">
                <p className="hero-profession">{profession}</p>
                <h1>{headline}</h1>
                <p className="hero-description">{description}</p>
                <button className="hero-button">{heroButtonText}</button>
            </div>

            <div className="hero-image">
                <img src={heroImage} alt={name} />
            </div>
        </section>
    );
};

export default Hero;