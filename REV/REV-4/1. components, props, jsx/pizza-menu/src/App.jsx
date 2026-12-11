function Header() {
    return (
        <header className="header">
            <h1>First React Pizza Co.</h1>;
        </header>
    );
}

function Pizza() {
    return (
        <div className="pizza">
            <img src="pizzas/spinaci.jpg" alt="" />
            <div>
                <h3>Pizza Spinaci</h3>
                <p>Tomato, mozarella, spinach, and ricotta cheese</p>
            </div>
        </div>
    );
}

function Menu() {
    return (
        <main className="menu">
            <h2>Our Menu</h2>
            <div className="pizzas">
                <Pizza />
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
