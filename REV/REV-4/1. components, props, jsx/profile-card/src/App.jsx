function Header() {
    return (
        <header className="header">
            <h1>Developer Profile Card</h1>
        </header>
    );
}

function Avatar() {
    return <img className="avatar" src="PP.jpg" alt="" />;
}

function Skill(props) {
    return (
        <div className="skill" style={{ backgroundColor: props.bgc }}>
            <span>{props.skill}</span>
            <span>{props.emoji}</span>
        </div>
    );
}

function Skills() {
    return (
        <div className="skill-list">
            <Skill skill="React" emoji="🌐" bgc="#2662EA" />
            <Skill skill="JavaScript" emoji="💪" bgc="#EFD81D" />
            <Skill skill="CSS" emoji="✅" bgc="#FF3B00" />
            <Skill skill="HTML" emoji="🎯" bgc="#60DAFB" />
        </div>
    );
}

function Data() {
    return (
        <div className="data">
            <h2>Ephraim S.</h2>
            <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Voluptatum nisi minima, dolore enim molestiae quae quasi,
                ratione doloribus dicta animi veniam nostrum qui itaque.
                Officiis odit, ipsum optio quod exercitationem earum animi
                repudiandae dicta minima?{" "}
            </p>
            <Skills />
        </div>
    );
}

function Card() {
    return (
        <div className="card">
            <Avatar />
            <Data />
        </div>
    );
}

function App() {
    return (
        <div className="container">
            <Header />
            <Card />
        </div>
    );
}

export default App;
