// src/App.js
import React, { Component } from "react";

class App extends Component {
  constructor(props) {
    super(props);

    this.state = {
      person: {
        fullName: "Ada Lovelace",
        bio: "Mathematician and writer, recognized as the first computer programmer.",
        imgSrc: "https://upload.wikimedia.org/wikipedia/commons/a/a4/Ada_Lovelace_portrait.jpg",
        profession: "Mathematician & Computer Scientist"
      },
      shows: false,
      timeSinceMount: 0
    };
  }

  // Toggle profile show/hide
  toggleShow = () => {
    this.setState({ shows: !this.state.shows });
  };

  // Lifecycle method — runs when component mounts
  componentDidMount() {
    this.interval = setInterval(() => {
      this.setState((prevState) => ({
        timeSinceMount: prevState.timeSinceMount + 1
      }));
    }, 1000);
  }

  // Cleanup
  componentWillUnmount() {
    clearInterval(this.interval);
  }

  render() {
    const { person, shows, timeSinceMount } = this.state;

    return (
      <div className="App" style={styles.app}>
        <h1 style={{ color: "#333" }}>React Class Component Example</h1>

        {/* Toggle Button */}
        <button onClick={this.toggleShow} style={styles.button}>
          {shows ? "Hide Profile" : "Show Profile"}
        </button>

        {/* Conditional Rendering */}
        {shows && (
          <div style={styles.card}>
            <img
              src={person.imgSrc}
              alt={person.fullName}
              style={styles.image}
            />
            <h2>{person.fullName}</h2>
            <h4>{person.profession}</h4>
            <p>{person.bio}</p>
          </div>
        )}

        {/* Time since mount */}
        <h3>Time since component mounted: {timeSinceMount} seconds</h3>
      </div>
    );
  }
}

// Some inline styling
const styles = {
  app: {
    textAlign: "center",
    padding: "40px",
    fontFamily: "'Poppins', sans-serif",
    backgroundColor: "#f9f9f9",
    minHeight: "100vh"
  },
  button: {
    padding: "10px 20px",
    fontSize: "16px",
    backgroundColor: "#007bff",
    color: "white",
    border: "none",
    borderRadius: "5px",
    margin: "20px 0",
    cursor: "pointer"
  },
  card: {
    backgroundColor: "white",
    borderRadius: "10px",
    padding: "20px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    width: "300px",
    margin: "20px auto"
  },
  image: {
    width: "100%",
    borderRadius: "10px"
  }
};

export default App;

