import React, { useState } from 'react'

const MoodTracker = () => {

    const [mood, setMood] = useState('🙂')

    const happy = () => {
        setMood('😊 ')
    }

    const sad = () => {
        setMood('😢')
    }

    const angry = () => {
        setMood('😡 ')
    }

    const reset = () => {
        setMood('🙂')
    }

    return (
        <div>
            <h1>Mood: {mood}</h1>
            <button onClick={happy}>Happy</button>
            <button onClick={sad}>Sad</button>
            <button onClick={angry}>Angry</button>
            <button onClick={reset}>Reset</button>
        </div>
    )
}

export default MoodTracker
