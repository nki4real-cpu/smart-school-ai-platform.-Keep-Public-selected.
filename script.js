// SMART SCHOOL AI
// Main JavaScript File

// 1. Welcome Message
function welcomeUser() {
alert("Welcome to SMART SCHOOL AI! Your intelligent learning platform.");
}

// 2. AI Service Information
function showService(serviceName) {

alert(
    "You selected: " + serviceName +
    "\nThis service will be available in our school platform."
);

}

// 3. Display Current Year
const year = new Date().getFullYear();

console.log("SMART SCHOOL AI - " + year);

// 4. Website Loading Message
window.addEventListener("load", function() {

console.log("SMART SCHOOL AI website loaded successfully.");

});

// 5. Contact Information
function contactSchool() {

alert(
    "Welcome to Excel International Secondary School.\n" +
    "Thank you for visiting SMART SCHOOL AI."
);

}

// 6. Simple AI Tutor Demonstration
function askAITutor() {

let question = prompt(
    "Welcome to AI Student Tutor!\nWhat academic question would you like to ask?"
);

if (question === null || question.trim() === "") {

    alert("Please enter a question.");

} else {

    alert(
        "Your question has been received:\n\n" +
        question +
        "\n\nThis is a demonstration interface. " +
        "The real AI tutor will be connected to an AI service in a later development stage."
    );

}

}
function showDashboard(userType) {

    alert(
        "Welcome to the " + userType +
        " Dashboard!\n\n" +
        "Your dashboard is being prepared."
    );

}
function generateLesson() {

const subject = document.getElementById("subject").value.trim();

const schoolClass = document.getElementById("class").value;

const topic = document.getElementById("topic").value.trim();

const duration = document.getElementById("duration").value.trim();

const output = document.getElementById("lesson-output");

if (!subject || !schoolClass || !topic || !duration) {

    alert("Please complete all fields.");

    return;

}

output.innerHTML = `
    <h2>Lesson Preparation Request</h2>

    <p><strong>Subject:</strong> ${subject}</p>

    <p><strong>Class:</strong> ${schoolClass}</p>

    <p><strong>Topic:</strong> ${topic}</p>

    <p><strong>Duration:</strong> ${duration}</p>

    <hr>

    <h3>AI Lesson Generation</h3>

    <p>
    This is currently a demonstration of the lesson
    generation interface. The next integration stage
    will connect this form to a genuine AI service
    to generate the complete lesson note.
    </p>
`;

}
function downloadLesson() {
    const content = document.getElementById("lessonOutput");

    if (!content || !content.innerText.trim()) {
        alert("Please generate a lesson note first.");
        return;
    }

    const file = new Blob(
        [content.innerText],
        { type: "text/plain" }
    );

    const link = document.createElement("a");
    link.href = URL.createObjectURL(file);
    link.download = "Lesson-Note.txt";
    link.click();

    URL.revokeObjectURL(link.href);
}