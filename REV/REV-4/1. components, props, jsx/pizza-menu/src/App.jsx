import { pizzaData } from "./data";

function Header() {
    return (
        <header className="header">
            <h1>First React Pizza Co.</h1>;
        </header>
    );
}

function Pizza({ pizzaObj }) {
    // if (pizzaObj.soldOut) return;

    return (
        <li className={`pizza ${pizzaObj.soldOut ? "sold-out" : ""}`}>
            <img src={pizzaObj.photoName} alt="" />
            <div>
                <h3>{pizzaObj.name}</h3>
                <p>{pizzaObj.ingredients}</p>
                <span>{pizzaObj.soldOut ? "SOLD OUT" : pizzaObj.price}</span>
            </div>
        </li>
    );
}

function Menu() {
    const pizzas = pizzaData;
    // const pizzas = [];
    const numPizzas = pizzas.length;

    return (
        <main className="menu">
            <h2>Our Menu</h2>
            {numPizzas > 0 ? (
                <>
                    <p>
                        Authentic Italian cuisine. 6 creative dishes to choose
                        from. All from our stone oven, all organic, all
                        delicious
                    </p>
                    <ul className="pizzas">
                        {pizzaData.map((pizza) => (
                            <Pizza key={pizza.name} pizzaObj={pizza} />
                        ))}
                    </ul>
                </>
            ) : (
                <p>We are still working on our menu. Please comeback later</p>
            )}
        </main>
    );
}

function OpenNotice({ closeHour }) {
    return (
        <div className="order">
            <p>
                We are open until {closeHour}:00. Come visit us or order online
            </p>
            <button className="btn">Order</button>
        </div>
    );
}

function CloseNotice({ openHour, closeHour }) {
    return (
        <div className="order">
            <p>
                We are closed. We are happy to welcome you between {openHour}:00
                and {closeHour}:00
            </p>
        </div>
    );
}

function Footer() {
    const hour = new Date().getHours();
    const openHour = 12;
    const closeHour = 22;

    const isOpen = hour >= openHour && hour <= closeHour;

    return (
        <footer className="footer">
            {isOpen ? (
                <OpenNotice closeHour={closeHour} />
            ) : (
                <CloseNotice openHour={openHour} closeHour={closeHour} />
            )}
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
