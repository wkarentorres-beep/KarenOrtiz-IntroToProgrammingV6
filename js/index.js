const today = new Date();
const thisYear = today.getFullYear();
const footer = document.querySelector("footer");
const copyright = document.createElement("p");
copyright.innerHTML = `&copy; ${thisYear} Karen Ortiz`;
footer.appendChild(copyright);

const skills = ["HTML", "CSS", "JavaScript", "Git","GitHub"];
const skillsSection = document.getElementById("Skills");
const skillsList = skillsSection.querySelector("ul");

for (let i = 0; i < skills.length; i++) {
  const skill = document.createElement("li");
  skill.innerText = skills[i];
  skillsList.appendChild(skill);
}
const messageForm = document.querySelector('form[name="leave_message"]');
messageForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const usersName = event.target.usersName.value;
  const usersEmail = event.target.usersEmail.value;
  const usersMessage = event.target.usersMessage.value;
  console.log(usersName, usersEmail, usersMessage);
  
  const messageSection= document.getElementById("messages");
  const messageList = messageSection.querySelector("ul");
  const newMessage = document.createElement("li");
  newMessage.innerHTML = `<a href="mailto:${usersEmail}">${usersName}</a> <span> wrote: ${usersMessage}</span>`;
  
  const removeButton = document.createElement("button");
  removeButton.innerText = "Remove";
  removeButton.type = "button";
  removeButton.addEventListener("click", function () {
    const entry = removeButton.parentNode;
    entry.remove();
  });
  newMessage.appendChild(removeButton);
  messageList.appendChild(newMessage);
  event.target.reset();

});

fetch("https://api.github.com/users/wkarentorres-beep/repos")
  .then(response => response.json())
  .then((data) => {
  const repositories = data;
  console.log(repositories);
  }); 
fetch("https://api.github.com/users/wkarentorres-beep/repos")
  .then(response => {
    if (!response.ok) {
      throw new Error("Request failed:" + response.status);
    }
    return response.json();
  })
  .then(data => {
    const repositories = data;
    console.log(repositories);
    const projectList =document.querySelector("#Projects ul");
    for (let i = 0; i < repositories.length; i++) {
      const project = document.createElement("li");
      project.innerText = repositories[i].name;
      projectList.appendChild(project);
    }
  })
  .catch(error => {
    console.error("Something went wrong:", error);
  });
