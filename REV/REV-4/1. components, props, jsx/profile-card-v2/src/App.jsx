import { skills } from "../public/data";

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

function Skill({ skill, level, bgc }) {
    return (
        <div className="skill" style={{ backgroundColor: bgc }}>
            <span>{skill}</span>
            <span>
                {level === "advanced" && "💪"}
                {level === "intermediate" && "👍"}
                {level === "beginner" && "👶"}
            </span>
        </div>
    );
}

function Skills() {
    return (
        <div className="skill-list">
            {skills.map((skill) => (
                <Skill
                    key={skill.skill}
                    skill={skill.skill}
                    bgc={skill.color}
                    level={skill.level}
                />
            ))}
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
                repudiandae dicta minima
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
