import { useState } from "react";

const messages = [
    "Learn React ⚛️",
    "Apply for jobs 💼",
    "Invest your new income 🤑",
];

function Button({ textColor, bgColor, onClick, children }) {
    return (
        <button
            style={{ color: textColor, backgroundColor: bgColor }}
            onClick={onClick}
        >
            {children}
        </button>
    );
}

function StepMessage({ step, children }) {
    return (
        <div className="message">
            <h3>Step {step}</h3>
            <p>{children}</p>
        </div>
    );
}

function App() {
    const [step, setStep] = useState(1);
    const [isOpen, setIsOpen] = useState(true);

    function handleNext() {
        if (step <= messages.length - 1) {
            setStep((currentStep) => currentStep + 1);
        }
    }

    function handlePrevious() {
        if (step > 1) {
            setStep((currentStep) => currentStep - 1);
        }
    }

    function handleToggle() {
        setIsOpen((open) => !open);
    }

    return (
        <div>
            <button className="close" onClick={handleToggle}>
                &times;
            </button>
            {isOpen && (
                <div className="steps">
                    <div className="numbers">
                        <div className={`${step >= 1 ? "active" : ""}`}>1</div>
                        <div className={`${step >= 2 ? "active" : ""}`}>2</div>
                        <div className={`${step >= 3 ? "active" : ""}`}>3</div>
                    </div>

                    <StepMessage step={step}>{messages[step - 1]}</StepMessage>

                    <div className="buttons">
                        <Button
                            bgColor="#7950f2"
                            textColor="#fff"
                            onClick={handlePrevious}
                        >
                            <span>⏮️</span> Prev
                        </Button>
                        <Button
                            bgColor="#7950f2"
                            textColor="#fff"
                            onClick={handleNext}
                        >
                            Next <span>⏭️</span>
                        </Button>
                    </div>
                </div>
            )}
        </div>
    );
}

export default App;
