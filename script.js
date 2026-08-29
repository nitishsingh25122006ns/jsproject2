// =====================================
// PRAGYAN-D ROVER CONTROL
// =====================================


// Rover state

let roverState = "STOP";

let drillRunning = false;

let steeringAngle = 90;


// =====================================
// DOM Elements
// =====================================

const joystickButton =
    document.getElementById("joystickButton");

const drillButton =
    document.getElementById("drillButton");

const stopButton =
    document.getElementById("stopButton");

const angleDisplay =
    document.getElementById("angle");

const drillStatus =
    document.getElementById("drillStatus");


// =====================================
// Send Command
// =====================================

function sendCommand(command) {

    console.log("PRAGYAN-D COMMAND:", command);

    /*
       Later this function will send
       the command to ESP32.

       Example:

       fetch("http://192.168.4.1/command?cmd=" + command);
    */
}


// =====================================
// FORWARD
// =====================================

function moveForward() {

    roverState = "FORWARD";

    sendCommand("FORWARD");

    console.log("Rover moving forward");
}


// =====================================
// BACKWARD
// =====================================

function moveBackward() {

    roverState = "BACKWARD";

    sendCommand("BACKWARD");

    console.log("Rover moving backward");
}


// =====================================
// LEFT
// =====================================

function turnLeft() {

    roverState = "LEFT";

    steeringAngle = 45;

    angleDisplay.textContent =
        steeringAngle + "° (Left)";

    sendCommand("LEFT");

    console.log("Rover turning left");
}


// =====================================
// RIGHT
// =====================================

function turnRight() {

    roverState = "RIGHT";

    steeringAngle = 135;

    angleDisplay.textContent =
        steeringAngle + "° (Right)";

    sendCommand("RIGHT");

    console.log("Rover turning right");
}


// =====================================
// STOP
// =====================================

function stopRover() {

    roverState = "STOP";

    steeringAngle = 90;

    angleDisplay.textContent =
        "90° (Center)";

    sendCommand("STOP");

    console.log("ROVER STOPPED");
}


// =====================================
// Center Button
// =====================================

joystickButton.addEventListener(
    "mousedown",
    function () {

        moveForward();

    }
);


joystickButton.addEventListener(
    "mouseup",
    function () {

        stopRover();

    }
);


// =====================================
// Keyboard Control
// =====================================

document.addEventListener(
    "keydown",
    function (event) {

        if (event.repeat) return;

        switch (event.key.toLowerCase()) {

            case "w":
            case "arrowup":
                moveForward();
                break;

            case "s":
            case "arrowdown":
                moveBackward();
                break;

            case "a":
            case "arrowleft":
                turnLeft();
                break;

            case "d":
            case "arrowright":
                turnRight();
                break;

            case " ":
                stopRover();
                break;
        }

    }
);


// =====================================
// Stop when keyboard released
// =====================================

document.addEventListener(
    "keyup",
    function (event) {

        if (
            event.key === "w" ||
            event.key === "s" ||
            event.key === "ArrowUp" ||
            event.key === "ArrowDown"
        ) {

            stopRover();

        }

    }
);


// =====================================
// DRILL
// =====================================

drillButton.addEventListener(
    "click",
    function () {

        if (!drillRunning) {

            drillRunning = true;

            drillStatus.textContent =
                "RUNNING";

            drillButton.textContent =
                "⚙️ STOP DRILL";

            sendCommand("DRILL_START");

            console.log("DRILL STARTED");

        }

        else {

            drillRunning = false;

            drillStatus.textContent =
                "IDLE";

            drillButton.textContent =
                "⚙️ RUN DRILL";

            sendCommand("DRILL_STOP");

            console.log("DRILL STOPPED");

        }

    }
);


// =====================================
// STOP ALL
// =====================================

stopButton.addEventListener(
    "click",
    function () {

        stopRover();

        drillRunning = false;

        drillStatus.textContent =
            "IDLE";

        drillButton.textContent =
            "⚙️ RUN DRILL";

        sendCommand("STOP_ALL");

        console.log("!!! STOP ALL !!!");

    }
);