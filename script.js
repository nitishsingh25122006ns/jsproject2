// =====================================
// PRAGYAN-D ROVER CONTROL
// =====================================

// ESP32 IP address
const ESP32_IP = "192.168.4.1";

// Rover state
let roverState = "STOP";
let drillRunning = false;
let steeringAngle = 90;

// =====================================
// DOM ELEMENTS
// =====================================

const joystick = document.querySelector(".joystick");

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
// SEND COMMAND TO ESP32
// =====================================

function sendCommand(command) {

    console.log("PRAGYAN-D COMMAND:", command);

    fetch(
        `http://${ESP32_IP}/command?cmd=${command}`
    )
    .then(response => response.text())
    .then(data => {

        console.log("ESP32:", data);

    })
    .catch(error => {

        console.log(
            "ESP32 connection error:",
            error
        );

    });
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

    if (angleDisplay) {

        angleDisplay.textContent =
            steeringAngle + "° (Left)";

    }

    sendCommand("LEFT");

    console.log("Rover turning left");
}


// =====================================
// RIGHT
// =====================================

function turnRight() {

    roverState = "RIGHT";

    steeringAngle = 135;

    if (angleDisplay) {

        angleDisplay.textContent =
            steeringAngle + "° (Right)";

    }

    sendCommand("RIGHT");

    console.log("Rover turning right");
}


// =====================================
// STOP
// =====================================

function stopRover() {

    roverState = "STOP";

    steeringAngle = 90;

    if (angleDisplay) {

        angleDisplay.textContent =
            "90° (Center)";

    }

    sendCommand("STOP");

    console.log("ROVER STOPPED");
}


// =====================================
// REAL DRAGGABLE JOYSTICK
// =====================================

let isDragging = false;


// Joystick pressed
joystickButton.addEventListener(
    "pointerdown",
    function (event) {

        isDragging = true;

        joystickButton.setPointerCapture(
            event.pointerId
        );

        handleJoystick(event);

    }
);


// Joystick moving
joystickButton.addEventListener(
    "pointermove",
    function (event) {

        if (!isDragging) return;

        handleJoystick(event);

    }
);


// Joystick released
joystickButton.addEventListener(
    "pointerup",
    function () {

        isDragging = false;

        resetJoystick();

        stopRover();

    }
);


// Safety if pointer is cancelled
joystickButton.addEventListener(
    "pointercancel",
    function () {

        isDragging = false;

        resetJoystick();

        stopRover();

    }
);


// =====================================
// JOYSTICK CALCULATION
// =====================================

function handleJoystick(event) {

    const rect =
        joystick.getBoundingClientRect();

    const centerX =
        rect.left + rect.width / 2;

    const centerY =
        rect.top + rect.height / 2;


    // Mouse/touch position
    const x =
        event.clientX - centerX;

    const y =
        event.clientY - centerY;


    // Distance from center
    const distance =
        Math.sqrt(
            x * x + y * y
        );


    // Maximum joystick movement
    const maxDistance =
        (rect.width -
            joystickButton.offsetWidth) / 2;


    // Prevent button from leaving circle
    const limitedDistance =
        Math.min(
            distance,
            maxDistance
        );


    // Calculate angle
    const angle =
        Math.atan2(y, x);


    // New joystick position
    const newX =
        Math.cos(angle) *
        limitedDistance;

    const newY =
        Math.sin(angle) *
        limitedDistance;


    // Move joystick button
    joystickButton.style.transform =
        `translate(${newX}px, ${newY}px)`;


    // =================================
    // DETERMINE DIRECTION
    // =================================

    const threshold = 30;


    // Horizontal movement
    if (
        Math.abs(x) >
        Math.abs(y)
    ) {

        // RIGHT
        if (x > threshold) {

            turnRight();

        }

        // LEFT
        else if (x < -threshold) {

            turnLeft();

        }

    }


    // Vertical movement
    else {

        // BACKWARD
        if (y > threshold) {

            moveBackward();

        }

        // FORWARD
        else if (y < -threshold) {

            moveForward();

        }

    }

}


// =====================================
// RESET JOYSTICK
// =====================================

function resetJoystick() {

    joystickButton.style.transform =
        "translate(0px, 0px)";

}


// =====================================
// KEYBOARD CONTROL
// =====================================

document.addEventListener(
    "keydown",
    function (event) {

        if (event.repeat) return;


        switch (
            event.key.toLowerCase()
        ) {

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
// KEYBOARD RELEASE
// =====================================

document.addEventListener(
    "keyup",
    function (event) {

        if (

            event.key.toLowerCase() === "w" ||

            event.key.toLowerCase() === "s" ||

            event.key === "ArrowUp" ||

            event.key === "ArrowDown"

        ) {

            stopRover();

        }

    }
);


// =====================================
// DRILL CONTROL
// =====================================

drillButton.addEventListener(
    "click",
    function () {


        // START DRILL
        if (!drillRunning) {

            drillRunning = true;

            drillStatus.textContent =
                "RUNNING";

            drillButton.textContent =
                "⚙️ STOP DRILL";

            sendCommand(
                "DRILL_START"
            );

            console.log(
                "DRILL STARTED"
            );

        }


        // STOP DRILL
        else {

            drillRunning = false;

            drillStatus.textContent =
                "IDLE";

            drillButton.textContent =
                "⚙️ RUN DRILL";

            sendCommand(
                "DRILL_STOP"
            );

            console.log(
                "DRILL STOPPED"
            );

        }

    }
);


// =====================================
// STOP ALL
// =====================================

stopButton.addEventListener(
    "click",
    function () {

        // Stop rover
        stopRover();


        // Stop drill
        drillRunning = false;


        drillStatus.textContent =
            "IDLE";


        drillButton.textContent =
            "⚙️ RUN DRILL";


        // Emergency command
        sendCommand(
            "STOP_ALL"
        );


        console.log(
            "!!! STOP ALL !!!"
        );

    }
);
