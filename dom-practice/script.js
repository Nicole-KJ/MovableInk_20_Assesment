// Practice 1: event listener and content cahnge
const button =
    document.getElementById("changeBtn");
    // creates variable for button based on the element id

const message =
    document.getElementById("message");
    // creates the mesasge variable based on the element id

button.addEventListener("click", () => {
    message.textContent =
        "Text Changed!";
});
// listener is added to button element and when clicked changed the message content

// Practice 2: Toggle class
const toggleBtn =
    document.getElementById("toggleBtn");

const box =
    document.getElementById("box");

toggleBtn.addEventListener("click", () => {
    box.classList.toggle("active"); // Adds a class if it doesn't exist and removes it if it does.
});

// Practice 3: Simple Form
const form =
    document.getElementById("userForm");

const input =
    document.getElementById("nameInput");

const output =
    document.getElementById("output");

form.addEventListener("submit", (event) => {

    event.preventDefault(); //Prevents the page from refreshing when the form submits.

    output.textContent =
        `Hello ${input.value}`;
});

// Practice 4: Dynamic List
const taskInput =
    document.getElementById("taskInput");

const addBtn =
    document.getElementById("addBtn");

const taskList =
    document.getElementById("taskList");

addBtn.addEventListener("click", () => {

    const li =
        document.createElement("li"); // Creates a new HTML element. 

    li.textContent =
        taskInput.value; // uses the avlue enterd in task input

    taskList.appendChild(li); // Adds an element to the page.

    taskInput.value = ""; // resets the input value to empty

});
