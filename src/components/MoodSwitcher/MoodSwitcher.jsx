import React, { useState } from 'react';
import './MoodSwitcher.css';

const moods = [
  { name: "Happy", emoji: "😄", color: "#e6ffe6" },
  { name: "Angry", emoji: "😡", color: "#ffe6e6" },
  { name: "Sleepy", emoji: "😴", color: "#e6e6ff" },
  { name: "Excited", emoji: "🤩", color: "#fff0b3" },
  { name: "Focused", emoji: "🧘", color: "#d9f2e6" }
];

const getRandomMood = () => moods[Math.floor(Math.random() * moods.length)];

const MoodSwitcher = ({ name }) => {
  const [mood, setMood] = useState(getRandomMood());

  const changeMood = () => {
    let newMood;
    do {
      newMood = getRandomMood();
    } while (newMood.name === mood.name);
    setMood(newMood);
  };

  const resetMood = () => setMood(getRandomMood());

  return (
    <div className="mood-card" style={{ backgroundColor: mood.color }}>
      <h2>{name} is currently {mood.emoji} {mood.name}</h2>
      <button onClick={changeMood}>Change Mood</button>
      <button onClick={resetMood}>Reset Mood</button>
    </div>
  );
};

export default MoodSwitcher;
