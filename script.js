function showCourse(course) {

    let title = "";
    let description = "";

    if (course === "math") {
        title = "Mathematics";
        description = "Learn algebra, geometry, calculus and other important mathematical concepts.";
    }

    else if (course === "science") {
        title = "Science";
        description = "Learn physics, chemistry and biology with expert guidance.";
    }

    else if (course === "computer") {
        title = "Computer Science";
        description = "Learn computer fundamentals, HTML, CSS and programming.";
    }

    document.getElementById("course-title").innerText = title;

    document.getElementById("course-description").innerText = description;

    document.getElementById("course-details").style.display = "block";
}

function closeCourse() {
    document.getElementById("course-details").style.display = "none";
}
