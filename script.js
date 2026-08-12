const students = [
    { name: "Ananya Shetty", roll: "CSE001", status: "present" },
    { name: "Rahul Kumar", roll: "CSE002", status: "present" },
    { name: "Sneha Rao", roll: "CSE003", status: "absent" },
    { name: "Aditya Bhat", roll: "CSE004", status: "present" },
    { name: "Meera Pai", roll: "CSE005", status: "absent" },
    { name: "Rohan Nair", roll: "CSE006", status: "present" }
];

const list = document.getElementById("students");

function displayStudents(data = students) {

    list.innerHTML = "";

    data.forEach((student, index) => {

        list.innerHTML += `
            <div class="student">

                <div class="info">

                    <div class="avatar">
                        ${student.name[0]}
                    </div>

                    <div>
                        <b>${student.name}</b>
                        <p>${student.roll}</p>
                    </div>

                </div>

                <div class="buttons">

                    <button
                        class="present ${student.status == "present" ? "active" : ""}"
                        onclick="changeStatus(${index}, 'present')">
                        ✓
                    </button>

                    <button
                        class="absent ${student.status == "absent" ? "active" : ""}"
                        onclick="changeStatus(${index}, 'absent')">
                        ✕
                    </button>

                </div>

            </div>
        `;
    });

    updateStats();
}


function changeStatus(index, status) {

    students[index].status = status;

    displayStudents();

    showToast();
}


function updateStats() {

    let present =
        students.filter(s => s.status == "present").length;

    let absent =
        students.length - present;

    let percentage =
        Math.round((present / students.length) * 100);

    document.getElementById("total").textContent =
        students.length;

    document.getElementById("present").textContent =
        present;

    document.getElementById("absent").textContent =
        absent;

    document.getElementById("percentage").textContent =
        percentage + "%";
}


document.getElementById("search").addEventListener(
    "input",
    function () {

        let value = this.value.toLowerCase();

        let filtered = students.filter(student =>
            student.name.toLowerCase().includes(value) ||
            student.roll.toLowerCase().includes(value)
        );

        displayStudents(filtered);
    }
);


function showToast() {

    let toast = document.getElementById("toast");

    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 1500);
}


document.getElementById("theme").onclick = function () {

    document.body.classList.toggle("dark");

    this.textContent =
        document.body.classList.contains("dark")
            ? "☀️"
            : "🌙";
};


document.getElementById("date").value =
    new Date().toISOString().split("T")[0];


displayStudents();