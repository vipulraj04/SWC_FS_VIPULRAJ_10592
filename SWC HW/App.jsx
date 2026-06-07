import React, { useEffect, useState } from "react";//Importing the Hooks From the React

function App() {// Creating a Function

  // ---------------- Todo App ----------------

  const [task, setTask] = useState("");//React hook which store data in react component
  const [list, setList] = useState([]);//Array Destructing which store multiple data in array


  function addTask() {//Function to add task in the to do list
    if (task.trim() === "") return;// If the task is empty return

    setList([...list, task]);//Spread operator which add new data into the list
    setTask("");//Clear the Input line after entering the value
  }

  function deleteTask(indexToDelete) {//Function to delete an task
    const updatedList = list.filter(
      (_, index) => index !== indexToDelete
    );//Filter method in array which create new array if condition is true keep else remove

    setList(updatedList);//Update the new list
  }

  // ---------------- Character Counter ----------------

  const [text, setText] = useState("");//React hook which store the value

  const maxChars = 200;//Setting the maximum character into the box
  const remainingChars = maxChars - text.length;//Calculating remaining characters

  function handleText(e) {//Function to handle the input from the users
    const inputText = e.target.value;

    if (inputText.length <= maxChars) {//condition to check if the length is valid or not
      setText(inputText);
    }
  }

  function submitText() {//Function Which will submit the text and make it field clear after submitting
    if (text.trim() === "") return;

    alert("Submitted Successfully!");

    setText("");
  }

  // ---------------- Image Carousel ----------------

  const images = [
    "https://picsum.photos/id/1015/600/300",
    "https://picsum.photos/id/1/200/300",
    "https://picsum.photos/id/1018/600/300",
    "https://picsum.photos/id/1020/600/300",
  ];//Array for the images

  const [currentIndex, setCurrentIndex] = useState(0);//It acts like index which handle which is currently visible
  const [isHovering, setIsHovering] = useState(false);//State which check whether the mouse is over the image or not

  function nextSlide() {//Function if the User click next button
    setCurrentIndex((prevIndex) =>//Function to move the IMage index forward
      prevIndex === images.length - 1//Trenary Operator if we are on last image return 0
        ? 0
        : prevIndex + 1// Else move the index
    );
  }

  function prevSlide() {//Function if the user click Previous Button
    setCurrentIndex((prevIndex) =>
      prevIndex === 0
        ? images.length - 1
        : prevIndex - 1
    );
  }

  // Auto Slide
  useEffect(() => {//Runs Side effect(Extra Function) in our project

    if (isHovering) return;//If user is hovering over the image then stop dont move

    const interval = setInterval(() => {//This create an interval after which it moves
      setCurrentIndex((prevIndex) =>
        prevIndex === images.length - 1
          ? 0
          : prevIndex + 1
      );
    }, 2000);

    return () => clearInterval(interval);

  }, [isHovering, images.length]);//Control When it will run again

  // ---------------- UI ----------------

  return (
    <div>

      {/* Todo App */}

      <h1>Todo App</h1>

      <input
        type="text"
        placeholder="Enter Task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <button onClick={addTask}>
        Add
      </button>

      <ul>
        {list.map((item, index) => (
          <li key={index}>
            {item}

            <button onClick={() => deleteTask(index)}>
              Delete
            </button>
          </li>
        ))}
      </ul>

      <hr />

      {/* Character Counter */}

      <h1>Post / Review Box</h1>

      <textarea
        rows="5"
        cols="40"
        placeholder="Write something..."
        value={text}
        onChange={handleText}
      />

      <p
        style={{
          color:
            text.length >= 180
              ? "red"
              : text.length >= 160
              ? "orange"
              : "black",
        }}
      >
        Remaining Characters: {remainingChars}
      </p>

      <button onClick={submitText}>
        Submit
      </button>

      <hr />

      {/* Image Carousel */}

      <h1>Image Carousel</h1>

      <div
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
      >

        <img
          src={images[currentIndex]}
          alt="slider"
          width="600"
          height="300"
        />

        <div>

          <button onClick={prevSlide}>
            Previous
          </button>

          <button onClick={nextSlide}>
            Next
          </button>

        </div>

      </div>

    </div>
  );
}

export default App;