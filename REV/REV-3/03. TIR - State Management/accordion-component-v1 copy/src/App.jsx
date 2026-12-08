import { useState } from "react";
import data from "./assets/data.js";

function AccordionItem({ index, title, currentlyOpen, onOpen, children }) {
    const isOpen = index === currentlyOpen;

    function handleToggle() {
        onOpen(isOpen ? null : index);
    }

    return (
        <div className={`item ${isOpen ? "open" : ""}`} onClick={handleToggle}>
            <p className="number">{index < 9 ? `0${index + 1}` : index + 1}</p>
            <p className="title">{title}</p>
            <p className="icon">{isOpen ? "-" : "+"}</p>
            {isOpen && <div className="content-box">{children}</div>}
        </div>
    );
}
function Accordion() {
    const [currentlyOpen, setCurrentlyOpen] = useState(null);

    return (
        <div className="accordion">
            {data.map((item, index) => (
                <AccordionItem
                    key={index}
                    {...item}
                    index={index}
                    currentlyOpen={currentlyOpen}
                    onOpen={setCurrentlyOpen}
                >
                    {item.text}
                </AccordionItem>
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
