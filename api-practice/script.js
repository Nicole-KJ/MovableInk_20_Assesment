// Practice 1: Display Users
async function loadUsers() { // Creatues function to fetch

    const response =
        await fetch( // fetch: Makes an HTTP request.
            "https://jsonplaceholder.typicode.com/users"
        );

    const users =
        await response.json(); // await: Waits for a Promise to finish.
        // Converts JSON into a JavaScript object.

    const list =
        document.getElementById("users");

    users.forEach(user => {

        const li =
            document.createElement("li");

        li.textContent =
            user.name;

        list.appendChild(li); // a core JavaScript DOM manipulation function used to add a node as the last child of a specified parent element

    });
}
loadUsers(); // Function is called

// Practice 2: Cards
async function loadUsers() { // Creatues function to fetch

    const response =
        await fetch( // fetch: Makes an HTTP request.
            "https://jsonplaceholder.typicode.com/users"
        );

    const users =
        await response.json(); // await: Waits for a Promise to finish.
        // Converts JSON into a JavaScript object.

    const container =
        document.getElementById("users");

    users.forEach(user => { // for each user in the json response

        const card =
            document.createElement("div"); // a div is created

        card.innerHTML = ` 
            <h3>${user.name}</h3>
            <p>${user.email}</p>
        `; // the inner elements of the card and values are applied

        container.appendChild(card); // a core JavaScript DOM manipulation function used to add a node as the last child of a specified parent element

    });

}
loadUsers(); // function is called

// Practice 3: Search filter
let allUsers = [];

function renderUsers(users) {

    const container =
        document.getElementById("users");

    container.innerHTML = "";

    users.forEach(user => {

        const div =
            document.createElement("div");

        div.textContent =
            user.name;

        container.appendChild(div);

    });

}

async function loadUsers() {

    const response =
        await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

    allUsers =
        await response.json();

    renderUsers(allUsers);

}

document
    .getElementById("search")
    .addEventListener("input", (event) => {

        const filtered =
            allUsers.filter(user =>
                user.name
                    .toLowerCase()
                    .includes(
                        event.target.value.toLowerCase()
                    )
            );

        renderUsers(filtered);

    });
loadUsers();
