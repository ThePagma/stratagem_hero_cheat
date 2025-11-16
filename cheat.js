setInterval(run, 100); // runs every 0.1s

function run() {
    const divs = document.getElementsByClassName("stratagem_sequence_list_item");

    if (divs && divs.length) {
        const parent = document.querySelector('.stratagem_sequence_list_item');

        parent.querySelectorAll('*').forEach(child => {
            if (child.classList.contains('arrow_U')) {
                Up();
            } else if (child.classList.contains('arrow_D')) {
                Down();
            } else if (child.classList.contains('arrow_L')) {
                Left();
            } else if (child.classList.contains('arrow_R')) {
                Right();
            }
        });

        console.log("Stratagem Completed");
    } else {
        console.log("Can't find stratagem");
    }
}

function Up() {
    document.dispatchEvent(new KeyboardEvent("keydown", {
        key: "w",
        code: "KeyW",
        keyCode: 87,
        bubbles: true
    }));
}

function Down() {
    document.dispatchEvent(new KeyboardEvent("keydown", {
        key: "s",
        code: "KeyS",
        keyCode: 83,
        bubbles: true
    }));
}

function Left() {
    document.dispatchEvent(new KeyboardEvent("keydown", {
        key: "a",
        code: "KeyA",
        keyCode: 65,
        bubbles: true
    }));
}

function Right() {
    document.dispatchEvent(new KeyboardEvent("keydown", {
        key: "d",
        code: "KeyD",
        keyCode: 68,
        bubbles: true
    }));
}
