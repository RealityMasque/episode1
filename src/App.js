import './App.css';

/*
function App() {
  return (
    <div className="App">
      <div>
        <User name="Orion" age={54} email="orion@orion.com" />
        <User name="Susan" age={63} email="susan@susan.com" />
        <User />
      </div>
    </div>
  );
}

const User = (props) => {
  return (
    <div>
        <h1>{props.name}</h1>
        <h2>{props.age}</h2>
        <h3>{props.email}</h3>
      </div>
  );
};
*/

/*
function App() {
  return (
    <div className="App">
      <div>
        <Job salary={90000} position="Senior SDE" company="Amazon" />
        <Job salary={12000} position="Junior SDE" company="Google" />
        <Job salary={10000} position="Project Manager" company="Netflix" />
      </div>
    </div>
  );
}

const Job = (props) => {
  return (
    <div>
      <h1>{props.salary}</h1>
      <h1>{props.position}</h1>
      <h1>{props.company}</h1>
    </div>
  );
};
*/

/*
import styles from "./App.module.css"

function App() {
  return (
    <div className={styles.App}>
      <h1 className={styles.name}>Orion</h1>
    </div>
  );
}
*/

/*
function App() {
  const age = 18;

  if(age < 18)
  {
    return (
      <div className="App">
        <h1 className="name">UNDER AGE</h1>
      </div>
    );
  }

  return (
    <div className="App">
      <h1 className="name">OVER AGE</h1>
    </div>
  );
}
*/

/*
function App() {
  const age = 17;
  const isGreen = false;

  return (
    <div className="App">
      {
        age < 18 
          ? <h1>UNDER AGE</h1>
          : <h2>OVER AGE</h2>
      }
      <h1 style={{color: isGreen ? "green" : "red"}}>THIS HAS COLOR</h1>
      {isGreen && <button>THIS IS A BUTTON</button>}
    </div>
  );
}
*/

/*
function App() {
  const names = ["Pedro", "Jake", "Jessica", "Mike", "Dustin", "Orion"];

  return (
    <div className="App">
      {names.map((name, key) => {
        return <h1 key={key}>{name}</h1>;
      })}
    </div>
  );
};
*/

/*
import {User} from "./User";

function App() {
  const users = [
    {name: "Pedro", age: 21}, 
    {name: "Jake", age: 25}, 
    {name: "Jessica", age: 45}
  ];

  return (
    <div className="App">
      {users.map((user, key) => {
        return <User name={user.name} age={user.age} />;
      })}
    </div>
  );
};
*/

/*
function App() {
  const planets = [
    {name: "Mars", isGasPlanet: false},
    {name: "Earth", isGasPlanet: false},
    {name: "Jupiter", isGasPlanet: true},
    {name: "Venus", isGasPlanet: false},
    {name: "Neptune", isGasPlanet: true},
    {name: "Uranus", isGasPlanet: true}
  ];

  return (
    <div className="App">
      {planets.map((planet, key) => (
        !planet.isGasPlanet && <h1>{planet.name}</h1>
      ))}
    </div>
  );
};
*/

/*
import {useState} from "react"

function App() {
  const [age, setAge] = useState(0);

  const increaseAge = () => {
    setAge(age + 1);
  };

  return (
    <div className="App">
      {age}
      <button onClick={increaseAge}>Increase Age</button>
    </div>
  );
};
*/

/*
import {useState} from "react"

function App() {
  const [inputValue, setInputValue] = useState("");

  const handleInputChange = (event) => {
    setInputValue(event.target.value);
  };

  return (
    <div className="App">
      <input type="text" onChange={handleInputChange} />
      <br/>
      {inputValue}
    </div>
  );
};
*/

/*
import {useState} from "react"

function App() {
  const [showText, setShowText] = useState(true);

  return (
    <div className="App">
      <button onClick={() => { setShowText(!showText); }}>Show/Hide</button>
      {showText && <h1>Hi, my name is Orion</h1>}
    </div>
  );
};
*/

/*
import {useState} from "react"

function App() {
  const [textColor, setTextColor] = useState("black");

  return (
    <div className="App">
      <button onClick={() => { setTextColor(textColor === "red" ? "black" : "red"); }}>Change Color</button>
      <h1 style={{color: textColor}}>Hi, my name is Orion</h1>
    </div>
  );
};
*/

/*
import {useState} from "react"

function App() {
  const [count, setCount] = useState(0);

  const increaseCount = () => {
    setCount(count + 1);
  };

  const decreaseCount = () => {
    setCount(count - 1);
  };

  const setCountToZero = () => {
    setCount(0);
  };

  return (
    <div className="App">
      <button onClick={increaseCount}>Increase</button>
      <button onClick={decreaseCount}>Decrease</button>
      <button onClick={setCountToZero}>Set To Zero</button>
      <br/>
      {count}
    </div>
  );
};
*/

/*
import {useState} from "react"
import {Task} from "./Task"

function App() {
  const [todoList, setTodoList] = useState([]);
  const [newTask, setNewTask] = useState("");

  const handleChange = (event) => {
    setNewTask(event.target.value);
  };

  const addTask = () => {
    const task = {
      id: todoList.length === 0 ? 1 : todoList[todoList.length - 1].id + 1, 
      taskName: newTask,
      completed: false
    };
    const newTodoList = [...todoList, task]; //concat new element to existing list
    setTodoList(newTodoList);
  };

  const deleteTask = (id) => {
    setTodoList(todoList.filter((task) => task.id !== id));
  };

  const completeTask = (id) => {
    setTodoList(todoList.map((task) => {
      if(task.id === id) {
        return {...task, completed: true};
      }

      return task;
    }));
  };

  return (
    <div className="App">
      <div className="addTask">
        <input type="text" onChange={handleChange} />
        <button onClick={addTask}>Add Task</button>
      </div>
      <div className="list">
        {todoList.map((task) => {
          return (
            <Task 
              taskName={task.taskName} 
              id={task.id} 
              completed={task.completed} 
              deleteTask={deleteTask} 
              completeTask={completeTask} />
          );
        })}
      </div>
    </div>
  );
};
*/

/*
import {useState} from "react"
import {Text} from "./Text"

function App() {
  const [showText, setShowText] = useState(false);

  return (
    <div className="App">
      <button onClick={() => { setShowText(!showText); }}>Show Text</button>
      <br/>
      {showText && <Text />}
    </div>
  );
};
*/

/*
import {useEffect, useState} from "react"
import Axios from "axios";

function App() {
  //the following is replaced with the Axios.get() call
  //fetch("https://catfact.ninja/fact")
  //  .then((response) => response.json())
  //  .then((data) => { console.log(data); });

  const [catFact, setCatFact] = useState("");

  useEffect(() => {
    fetchCatFact();
  }, []);

  const fetchCatFact = () => {
    Axios.get("https://catfact.ninja/fact").then((response) => {
      setCatFact(response.data.fact);
    });
  };

  return (
    <div className="App">
      <button onClick={fetchCatFact}>Generate Cat Fact</button>
      <p>{catFact}</p>
    </div>
  );
};
*/

/*
import {useEffect, useState} from "react"
import Axios from "axios";

function App() {
  const [name, setName] = useState("");
  const [predictedAge, setPredictedAge] = useState(null);

  const fetchData = () => {
    Axios.get(`https://api.agify.io/?name=${name}`).then((response) => {
      setPredictedAge(response.data);
    });
  };

  return (
    <div className="App">
      <input type="text" placeholder="E.g., Pedro..." onChange={(event) => { setName(event.target.value); }} />
      <button onClick={fetchData}>Predict Age</button>
      <h1>Name: {predictedAge?.name}</h1>
      <h1>Predicted Age: {predictedAge?.age}</h1>
      <h1>Count: {predictedAge?.count}</h1>
    </div>
  );
};
*/

/*
import {useState} from "react"
import Axios from "axios";

function App() {
  const [excuse, setExcuse] = useState("");

  const fetchExcuse = (category) => {
    Axios.get(`https://excuser-three.vercel.app/v1/excuse/${category}`).then((response) => {
      setExcuse(response.data[0].excuse);
    });
  };

  return (
    <div className="App">
      <h1>Generate An Excuse</h1>
      <button onClick={() => { fetchExcuse("party"); }}>Party</button>
      <br/>
      <button onClick={() => { fetchExcuse("family"); }}>Family</button>
      <br/>
      <button onClick={() => { fetchExcuse("office"); }}>Office</button>
      <p>{excuse}</p>
    </div>
  );
};
*/

/*
import {BrowserRouter as Router, Routes, Route} from "react-router-dom";
import {Navbar} from "./Navbar"
import {Home} from "./pages/Home"
import {Menu} from "./pages/Menu"
import {Contact} from "./pages/Contact"

function App() {
  return (
    <div className="App">
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<h1>PAGE NOT FOUND</h1>} />
        </Routes>
      </Router>
    </div>
  );
};
*/

/*
import {BrowserRouter as Router, Routes, Route} from "react-router-dom";
import {Navbar0} from "./Navbar0"
import {Home0} from "./pages/Home0"
import {About} from "./pages/About"
import {Projects} from "./pages/Projects"
import {PageNotFound} from "./pages/PageNotFound"

function App() {
  return (
    <div className="App">
      <Router>
        <Navbar0 />
        <Routes>
          <Route path="/:name" element={<Home0 />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<PageNotFound />} />
        </Routes>
      </Router>
    </div>
  );
};
*/

/*
import {BrowserRouter as Router, Routes, Route} from "react-router-dom";
import {Navbar1} from "./Navbar1"
import {Home1} from "./pages/Home1"
import {Profile} from "./pages/Profile"
import {Contact} from "./pages/Contact"
import {useState} from "react";

function App() {
  const [username, setUsername] = useState("Orion");

  return (
    <div className="App">
      <Router>
        <Navbar1 />
        <Routes>
          <Route path="/" element={<Home1 username={username}/>} />
          <Route path="/profile" element={<Profile username={username} setUsername={setUsername} />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<h1>PAGE NOT FOUND</h1>} />
        </Routes>
      </Router>
    </div>
  );
};
*/

/*
import {BrowserRouter as Router, Routes, Route} from "react-router-dom";
import {Navbar1} from "./Navbar1"
import {Home2} from "./pages/Home2"
import {Profile0} from "./pages/Profile0"
import {Contact} from "./pages/Contact"
import {useState, createContext} from "react";

export const AppContext = createContext();

function App() {
  const [username, setUsername] = useState("Orion");

  return (
    <div className="App">
      <AppContext.Provider value={{username, setUsername}}>
        <Router>
          <Navbar1 />
          <Routes>
            <Route path="/" element={<Home2 />} />
            <Route path="/profile" element={<Profile0 />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<h1>PAGE NOT FOUND</h1>} />
          </Routes>
        </Router>
      </AppContext.Provider>
    </div>
  );
};
*/

/*
import {BrowserRouter as Router, Routes, Route} from "react-router-dom";
import {Navbar2} from "./Navbar2"
import {Home3} from "./pages/Home3"
import {Profile1} from "./pages/Profile1"
import {Contact0} from "./pages/Contact0"
import {QueryClient, QueryClientProvider} from "@tanstack/react-query"

function App() {
  const client = new QueryClient({defaultOptions: {
    queries: {refetchOnWindowFocus: false}
  }});

  return (
    <div className="App">
      <QueryClientProvider client={client}>
        <Router>
          <Navbar2 />
          <Routes>
            <Route path="/" element={<Home3 />} />
            <Route path="/profile" element={<Profile1 />} />
            <Route path="/contact" element={<Contact0 />} />
            <Route path="*" element={<h1>PAGE NOT FOUND</h1>} />
          </Routes>
        </Router>
      </QueryClientProvider>
    </div>
  );
};
*/

/*
//CONFIRM PASSWORD VALIDATION USING YUP NOT WORKING AS IN PEDROTECH VIDEO
import {Form} from "./components/Form";

function App() {
  return (
    <div className="App">
      <Form />
    </div>
  );
};
*/

/*
import {useToggle} from "./useToggle";

function App() {
  const [isVisible, toggle] = useToggle();
  const [isVisible0, toggle0] = useToggle();

  return (
    <div className="App">
      <button onClick={toggle}>
        {isVisible ? "Hide" : "Show"}
      </button>
      {isVisible && <h1>Hidden text</h1>}

      <br/><br/>

      <button onClick={toggle0}>
        {isVisible0 ? "Hide" : "Show"}
      </button>
      {isVisible0 && <h1>Hidden text</h1>}
    </div>
  );
};
*/

/*
import {Cat} from "./components/Cat";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";

function App() {
  const client = new QueryClient({
    defaultOptions: {
      queries: {
        refetchOnWindowFocus: true
      }
    }
  });

  return (
    <div className="App">
      <QueryClientProvider client={client}>
        <Cat />
      </QueryClientProvider>
    </div>
  );
};
*/

/*
import {Counter} from "./components/Counter";

function App() {
  return (
    <div className="App">
      <Counter />
    </div>
  );
};
*/

import {Person} from "./components/Person";

function App() {
  return (
    <div className="App">
      <Person
        name="Orion"
        email="orion@orion.com"
        age={21}
        isMarriend={true}
        friends={["Susan", "Martin", "Chris"]} />
    </div>
  );
};

export default App;

