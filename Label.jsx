// React 16.x code below
import React, { useRef } from 'react';

// Modified Label React component
function Label({ value, color }) {
    return (
        <div style={{ color: color }}>
            {value}
        </div>
    );
}

// InputWithFocusButton component
function InputWithFocusButton() {
    const inputRef = useRef(null);

    const handleButtonClick = () => {
        if (inputRef.current) {
            inputRef.current.focus();
        }
    };

    return (
        <div>
            <input 
                ref={inputRef} 
                type="text" 
                placeholder="Click the button to focus me!"
                style={{ marginRight: '10px', padding: '5px' }}
            />
            <button onClick={handleButtonClick}>
                Focus Input
            </button>
        </div>
    );
}

// Clock component with render prop pattern
function Clock({ render }) {
    const [currentTime, setCurrentTime] = React.useState(new Date());

    React.useEffect(() => {
        const interval = setInterval(() => {
            setCurrentTime(new Date());
        }, 1000);

        // Cleanup interval on component unmount
        return () => clearInterval(interval);
    }, []);

    // Call the render prop function with current time
    return render(currentTime);
}

// Preview function that demonstrates the Clock component with render prop
export function Preview() {
    return (
        <div>
            <h3>Input with Focus Button:</h3>
            <InputWithFocusButton />
            
            <h3>Clock with Render Prop:</h3>
            <Clock 
                render={(time) => (
                    <div style={{ 
                        fontSize: '24px', 
                        fontWeight: 'bold', 
                        color: 'blue',
                        padding: '10px',
                        border: '2px solid #ccc',
                        borderRadius: '5px',
                        display: 'inline-block'
                    }}>
                        {time.toLocaleTimeString()}
                    </div>
                )}
            />
            
            <h3>Clock with Different Render Function:</h3>
            <Clock 
                render={(time) => (
                    <div style={{ 
                        fontSize: '16px', 
                        color: 'green',
                        backgroundColor: '#f0f0f0',
                        padding: '5px',
                        margin: '5px 0'
                    }}>
                        Current time: {time.toLocaleString()}
                    </div>
                )}
            />
        </div>
    );
}

// Do not change
export default Label;