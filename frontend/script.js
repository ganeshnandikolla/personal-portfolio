async function loadProjects(){

    const response =
    await fetch("https://your-backend-url.onrender.com/projects");

    const projects =
    await response.json();

    const container =
    document.getElementById("projectContainer");

    projects.forEach(project => {

        container.innerHTML += `
            <div class="card">
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <p>
                    <b>Technology:</b>
                    ${project.technology}
                </p>
            </div>
        `;
    });
}

loadProjects();