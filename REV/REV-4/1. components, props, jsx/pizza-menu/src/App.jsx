function Header() {
    return (
        <header className="header">
            <h1>First React Pizza Co.</h1>;
        </header>
    );
}

function Pizza(props) {
    return (
        <div className="pizza">
            <img src={props.photoName} alt="" />
            <div>
                <h3>{props.name}</h3>
                <p>{props.ingredients}</p>
                <span>{props.price}</span>
            </div>
        </div>
    );
}

function Menu() {
    return (
        <main className="menu">
            <h2>Our Menu</h2>
            <div className="pizzas">
                <Pizza
                    photoName="pizzas/spinaci.jpg"
                    name="Pizza Spinaci"
                    ingredients="Tomato, mozarella, spinach, and ricotta cheese"
                    price={10}
                />
                <Pizza
                    photoName="pizzas/funghi.jpg"
                    name="Pizza Funghi"
                    ingredients="Mushrooms, tomato, spinach, and ricotta cheese"
                    price={12}
                />
            </div>
        </main>
    );
}

function Footer() {
    const hour = new Date().getHours();
    const openHour = 12;
    const closeHour = 22;

    const isOpen = hour >= openHour && hour <= closeHour;

    return (
        <footer className="footer">
            {new Date().toLocaleTimeString()}. We are currently open
        </footer>
    );
}

function App() {
    return (
        <div className="container">
            <Header />
            <Menu />
            <Footer />
        </div>
    );
}

export default App;
