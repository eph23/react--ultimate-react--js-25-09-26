import { useState } from "react";
import faqs from "./assets/data";

function AccordionItem({ index, title, text }) {
    const [isOpen, setIsOpen] = useState(false);

    function handleToggle() {
        setIsOpen((current) => !current);
    }

    return (
        <div className={`item ${isOpen ? "open" : ""}`} onClick={handleToggle}>
            <p className="number">{index < 9 ? `0${index + 1}` : index}</p>
            <p className="title">{title}</p>
            <p className="icon">{isOpen ? "-" : "+"}</p>
            {isOpen && <div className="content-box">{text}</div>}
        </div>
    );
}

function Accordion() {
    return (
        <div className="accordion">
            {faqs.map((faq, index) => (
                <AccordionItem key={faq.title} {...faq} index={index} />
            ))}
        </div>
    );
}

function App() {
    return <Accordion />;
}

export default App;
