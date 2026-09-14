import "./Hero.css";

function Hero({name, profession, headline, description, heroButtonText, heroImage}){
    return(
        <section>
            <div className="hero-content">
                <p>{profession}</p>
                <h1>{headline}</h1>
                <p>{description}</p>
                <button>{heroButtonText}</button>
                <p>{name}</p>
            </div>

            <div className="hero-image">
                <img src={heroImage} alt={name} />
            </div>
        </section>
    );
};

export default Hero;