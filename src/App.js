import React, { Component } from 'react';
import './App.css';

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      person: {
        fullName: "Jean Dupont",
        bio: "Développeur React passionné avec 5 ans d'expérience dans le développement web moderne.",
        imgSrc: "https://via.placeholder.com/150/007bff/ffffff?text=JD",
        profession: "Développeur Frontend"
      },
      shows: false,
      timeInterval: 0
    };
  }

  componentDidMount() {
    this.interval = setInterval(() => {
      this.setState(prevState => ({
        timeInterval: prevState.timeInterval + 1
      }));
    }, 1000);
  }

  componentWillUnmount() {
    if (this.interval) {
      clearInterval(this.interval);
    }
  }

  toggleShow = () => {
    this.setState(prevState => ({
      shows: !prevState.shows
    }));
  }

  render() {
    const { person, shows, timeInterval } = this.state;

    return (
      <div className="App">
        <header className="App-header">
          <h1>Profil Personne</h1>
          
          <div className="time-display">
            <p>Temps écoulé depuis le montage: {timeInterval} secondes</p>
          </div>

          <button 
            onClick={this.toggleShow}
            className="toggle-button"
          >
            {shows ? 'Masquer le profil' : 'Afficher le profil'}
          </button>

          {shows && (
            <div className="profile-card">
              <img 
                src={person.imgSrc} 
                alt={person.fullName}
                className="profile-image"
              />
              <h2>{person.fullName}</h2>
              <p className="profession">{person.profession}</p>
              <p className="bio">{person.bio}</p>
            </div>
          )}
        </header>
      </div>
    );
  }
}

export default App;
