document.getElementById("studentForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let name = document.getElementById("name").value;
    let roll = document.getElementById("roll").value;

    alert("Registration successful! Welcome " + name);
});