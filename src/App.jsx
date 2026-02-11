import { useState } from "react";

const storeMap = {
  Milk: { x: 2, y: 1 },
  Bread: { x: 5, y: 3 },
  Eggs: { x: 1, y: 4 },
  Rice: { x: 6, y: 2 },
  Sugar: { x: 3, y: 5 },
};

function calculateDistance(a, b) {
  return Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
}

function App() {
  const [input, setInput] = useState("");
  const [path, setPath] = useState([]);

  const findShortestPath = () => {
    const items = input.split(",").map(item => item.trim());
    let currentLocation = { x: 0, y: 0 }; // Entrance
    let remaining = [...items];
    let resultPath = [];

    while (remaining.length > 0) {
      let nearest = remaining[0];
      let minDistance = calculateDistance(
        currentLocation,
        storeMap[nearest]
      );

      remaining.forEach(item => {
        const distance = calculateDistance(
          currentLocation,
          storeMap[item]
        );
        if (distance < minDistance) {
          minDistance = distance;
          nearest = item;
        }
      });

      resultPath.push(nearest);
      currentLocation = storeMap[nearest];
      remaining = remaining.filter(item => item !== nearest);
    }

    setPath(resultPath);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>Supermarket Shortest Path Finder</h1>

      <p>Enter items separated by comma (Milk, Bread, Eggs)</p>

      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        style={{ padding: "8px", width: "300px" }}
      />

      <br /><br />

      <button onClick={findShortestPath}>
        Find Shortest Path
      </button>

      <h2>Optimized Order:</h2>
      <ul>
        {path.map((item, index) => (
          <li key={index}>
            {index + 1}. {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;