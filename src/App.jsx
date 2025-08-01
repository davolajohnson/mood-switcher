import React from 'react';
import MoodSwitcher from './components/MoodSwitcher/MoodSwitcher';

const characters = ["Naruto", "Goku", "Luffy", "Sailor Moon", "Tanjiro"];

function App() {
  return (
    <div>
      <h1>Anime Mood Switcher</h1>
      {characters.map((name, index) => (
        <MoodSwitcher key={index} name={name} />
      ))}
    </div>
  );
}

export default App;

