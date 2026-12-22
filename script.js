
// Reveal hidden emotions

document.querySelectorAll(".reveal").forEach(button => {

    button.addEventListener("click", function() {

        const feeling = document.getElementById(
            button.getAttribute("aria-controls")
        );

        const expanded =
            button.getAttribute("aria-expanded") === "true";

        button.setAttribute("aria-expanded", !expanded);

        feeling.hidden = expanded;

        button.querySelector(".chevron").textContent =
            expanded ? "+" : "−";

    });

});


// Clear the private reflection notebook

document.getElementById("clear").addEventListener("click", function() {

    document.getElementById("journal").value = "";

    document.getElementById("journal-status").textContent =
        "Your note has been cleared.";

});

document.getElementById("journal").addEventListener("input", function() {

    document.getElementById("journal-status").textContent = "";

});


// Interactive lamp

const lightButton = document.getElementById("light-control");

lightButton.addEventListener("click", function() {

    const panel = document.getElementById("lamp-panel");

    const message = document.getElementById("light-message");

    const lightIsOn = panel.classList.toggle("lit");

    lightButton.setAttribute("aria-pressed", lightIsOn);

    if (lightIsOn) {

        message.textContent =
            "You are seen. You are valued. You are worthy of love, even on the days you feel alone.";

        lightButton.textContent = "Turn off the Light";

    } else {

        message.textContent =
            "Let a small light remind you that the quiet need not last forever.";

        lightButton.textContent = "Turn on the Light";

    }

});
