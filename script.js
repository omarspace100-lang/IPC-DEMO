
// ==============================
// NAVIGATION
// ==============================

function showSection(sectionId) {

    let sections = document.querySelectorAll(".section");

    sections.forEach(section => {
        section.classList.add("hidden");
    });

    document.getElementById(sectionId)
        .classList.remove("hidden");
}


// ==============================
// PROCESS CREATION
// ==============================

let nextPID = 1001;
let processes = [];

function createProcess() {

    let process = {
        pid: nextPID++,
        name: "Child Process",
        state: "Ready"
    };

    processes.push(process);

    updateProcessList();

    addLog(
        "processLog",
        "Created Child Process PID: " + process.pid
    );
}


function updateProcessList() {

    let list = document.getElementById("processList");

    list.innerHTML = `
        <div class="process">
            <strong>Parent Process</strong>
            PID: 1000
            <br>
            State: Running
        </div>
    `;

    processes.forEach(process => {

        list.innerHTML += `
            <div class="process">
                <strong>${process.name}</strong>
                PID: ${process.pid}
                <br>
                State: ${process.state}
            </div>
        `;
    });
}


function runProcesses() {

    if (processes.length === 0) {
        addLog("processLog", "No child processes available.");
        return;
    }

    processes.forEach(process => {

        process.state = "Running";
        updateProcessList();

        addLog(
            "processLog",
            "Process " + process.pid + " is Running"
        );

        process.state = "Terminated";
        updateProcessList();

        addLog(
            "processLog",
            "Process " + process.pid + " Finished"
        );
    });
}


function resetProcesses() {

    processes = [];
    nextPID = 1001;

    updateProcessList();

    document.getElementById("processLog").innerHTML =
        "Parent Process Started (PID: 1000)";
}


// ==============================
// SHARED MEMORY
// ==============================

// Simulated shared memory variable

let sharedMemory = 0;


// Process A writes to shared memory

function writeMemory() {

    sharedMemory++;

    document.getElementById("sharedValue").innerText =
        sharedMemory;

    addLog(
        "sharedLog",
        "Process A wrote value: " + sharedMemory
    );
}


// Process B reads from shared memory

function readMemory() {

    addLog(
        "sharedLog",
        "Process B read value: " + sharedMemory
    );
}


// Reset shared memory

function resetMemory() {

    sharedMemory = 0;

    document.getElementById("sharedValue").innerText = 0;

    addLog(
        "sharedLog",
        "Shared memory reset to 0"
    );
}


// ==============================
// MESSAGE PASSING
// ==============================

// Message queue

let messageQueue = [];


// Process A sends message

function sendMessage() {

    let input = document.getElementById("messageInput");

    let message = input.value.trim();

    if (message === "") {
        addLog("messageLog", "Please enter a message.");
        return;
    }

    messageQueue.push(message);

    input.value = "";

    updateMessageQueue();

    addLog(
        "messageLog",
        "Process A sent: " + message
    );
}


// Process B receives message

function receiveMessage() {

    if (messageQueue.length === 0) {

        addLog(
            "messageLog",
            "No messages available."
        );

        return;
    }

    let message = messageQueue.shift();

    updateMessageQueue();

    addLog(
        "messageLog",
        "Process B received: " + message
    );
}


// Display messages

function updateMessageQueue() {

    let queue = document.getElementById("messageQueue");

    queue.innerHTML = "";

    if (messageQueue.length === 0) {

        queue.innerHTML = "<p>No messages waiting.</p>";

        return;
    }

    messageQueue.forEach((message, index) => {

        let div = document.createElement("div");

        div.className = "message";

        div.textContent = (index + 1) + ". " + message;

        queue.appendChild(div);
    });
}


// ==============================
// ACTIVITY LOG
// ==============================

function addLog(elementId, message) {

    let log = document.getElementById(elementId);

    log.innerHTML += "<br>" + message;

    log.scrollTop = log.scrollHeight;
}


// INITIALIZATION

updateProcessList();
updateMessageQueue();
