import { pizzaData } from "./data";

function Header() {
    return (
        <header className="header">
            <h1>First React Pizza Co.</h1>;
        </header>
    );
}

function Pizza(props) {
    if (props.pizzaObj.soldOut) return;

    return (
        <li className="pizza">
            <img src={props.pizzaObj.photoName} alt="" />
            <div>
                <h3>{props.pizzaObj.name}</h3>
                <p>{props.pizzaObj.ingredients}</p>
                <span>{props.pizzaObj.price}</span>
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
                <ul className="pizzas">
                    {pizzaData.map((pizza) => (
                        <Pizza key={pizza.name} pizzaObj={pizza} />
                    ))}
                </ul>
            ) : (
                <p>We are still working on our menu. Please comeback later</p>
            )}
        </main>
    );
}

function OpenNotice(props) {
    return (
        <div className="order">
            <p>
                We are open until {props.closeHour}:00. Come visit us or order
                online
            </p>
            <button className="btn">Order</button>
        </div>
    );
}

function CloseNotice(props) {
    return (
        <div className="order">
            <p>
                We are closed. We are happy to welcome you between{" "}
                {props.openHour}:00 and {props.closeHour}:00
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
                <OpenNotice openHour={openHour} closeHour={closeHour} />
            ) : (
                <CloseNotice closeHour={closeHour} openHour={openHour} />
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
