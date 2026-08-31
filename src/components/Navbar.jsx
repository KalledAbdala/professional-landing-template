function Navbar({name, buttonText, links}){
    return(
        <header>
            <h2>{name}</h2>

            <nav>
                {links.map((link) =>(
                    <a href={link.href} key={link.id}> 
                    {link.label} 
                    </a>
                ))}
            </nav>

            <button>{buttonText}</button>
        </header>
    );
}

export default Navbar;