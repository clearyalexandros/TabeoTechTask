import React, { useState, useEffect } from "react";

function Clock({ render }) {
    // Refactored Clock to use render prop pattern
    
    const [time, setTime] = useState(Date.now())
    const tick = () => setTime(Date.now())

    useEffect(() => { 
        const timer = setInterval(tick, 1000)
        return () => clearInterval(timer)
    }, [])

    // Use render prop to delegate rendering, fallback to default if no render prop provided
    if (render) {
        return render(time);
    }

    // Default rendering if no render prop is provided
    return (
        <div id='clock'>
            Current time is {new Date(time).toLocaleTimeString()} 
        </div>
    )
}

// Modify this function if you want to change the preview
// It will not be evaluated as part of the assessment
export function Preview() {
    return (
        <div>
            <h3>Clock with Render Prop:</h3>
            <Clock render={time =>
                <div id='rendered'>
                    Rendered time : {new Date(time).toLocaleTimeString()}
                </div>
            } />
            
            <h3>Clock without Render Prop (Default):</h3>
            <Clock />
            
            <h3>Clock with Custom Styling:</h3>
            <Clock render={time =>
                <div style={{
                    backgroundColor: '#e6f3ff',
                    padding: '15px',
                    borderRadius: '10px',
                    border: '2px solid #007acc',
                    fontSize: '18px',
                    fontWeight: 'bold',
                    color: '#004d80',
                    textAlign: 'center',
                    margin: '10px 0'
                }}>
                    🕐 {new Date(time).toLocaleTimeString()} 🕐
                </div>
            } />
        </div>
    );
}

// Do not change
export {
    Clock
}