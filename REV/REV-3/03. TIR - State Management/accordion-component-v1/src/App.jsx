import { useState } from "react";
import data from "./assets/data.js";

function AccordionItem({ index, title, text }) {
    const [isOpen, setIsOpen] = useState(false);

    function handleToggle() {
        setIsOpen((currentOpen) => !currentOpen);
    }

    return (
        <div className={`item ${isOpen ? "open" : ""}`} onClick={handleToggle}>
            <p className="number">{index < 9 ? `0${index + 1}` : index + 1}</p>
            <p className="title">{title}</p>
            <p className="icon">{isOpen ? "-" : "+"}</p>
            {isOpen && <div className="content-box">{text}</div>}
        </div>
    );
}
function Accordion() {
    return (
        <div className="accordion">
            {data.map((item, index) => (
                <AccordionItem key={index} {...item} index={index} />
            ))}
        </div>
    );
}
function App() {
    return (
        <div>
            <Accordion />;
        </div>
    );
}

export default App;
