import { useState } from "react";

const messages = [
    "Learn React ⚛️",
    "Apply for jobs 💼",
    "Invest your new income 🤑",
];

function Button({ textColor, bgColor, clickHandler, children }) {
    return (
        <button
            onClick={clickHandler}
            style={{
                backgroundColor: bgColor,
                color: textColor,
            }}
        >
            {children}
        </button>
    );
}

function StepMessage({ step, children }) {
    return (
        <div className="message">
            <h3>Step {step}</h3>
            {children}
        </div>
    );
}

function App() {
    const [isOpen, setIsOpen] = useState(true);
    const [step, setStep] = useState(1);

    function handleToggle() {
        setIsOpen((isCurrentlyOpen) => !isCurrentlyOpen);
    }

    function handlePrevious() {
        if (step > 1) setStep((currentStep) => currentStep - 1);
    }

    function handleNext() {
        if (step < messages.length) setStep((currentStep) => currentStep + 1);
    }

    return (
        <>
            <button className="close" onClick={handleToggle}>
                &times;
            </button>
            {isOpen && (
                <div className="steps">
                    <div className="numbers">
                        <div className={step >= 1 ? "active" : ""}>1</div>
                        <div className={step >= 2 ? "active" : ""}>2</div>
                        <div className={step >= 3 ? "active" : ""}>3</div>
                    </div>

                    <StepMessage step={step}>{messages[step - 1]}</StepMessage>

                    <div className="buttons">
                        <Button
                            clickHandler={handlePrevious}
                            bgColor="#7950f2"
                            textColor="#fff"
                        >
                            <span>⏮️</span> Previous
                        </Button>
                        <Button
                            clickHandler={handleNext}
                            bgColor="#7950f2"
                            textColor="#fff"
                        >
                            Previous <span>⏭️</span>
                        </Button>
                    </div>
                </div>
            )}
        </>
    );
}

export default App;
