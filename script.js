let taskCounter = 0;

const addTaskBtn = document.getElementById("addTaskBtn");
const taskForm = document.getElementById("taskForm");
const saveTaskBtn = document.getElementById("saveTask");
const cancelTaskBtn = document.getElementById("cancelTask");
const taskList = document.getElementById("taskList");

addTaskBtn.addEventListener("click", () => {
  taskForm.classList.remove("hidden");
});

cancelTaskBtn.addEventListener("click", () => {
  taskForm.classList.add("hidden");
  clearForm();
});

saveTaskBtn.addEventListener("click", () => {
  const heading = document.getElementById("taskHeading").value.trim();
  const details = document.getElementById("taskDetails").value.trim();

  if (heading === "" || details === "") {
    alert("Please fill in both heading and details.");
    return;
  }

  taskCounter++;
  const li = document.createElement("li");

  const headingDiv = document.createElement("div");
  headingDiv.className = "task-heading";
  headingDiv.textContent = `${taskCounter}. ${heading}`;

  const detailsDiv = document.createElement("div");
  detailsDiv.className = "task-details";
  detailsDiv.textContent = details;

  // Action buttons
  const actionsDiv = document.createElement("div");
  actionsDiv.className = "task-actions";

  const completeBtn = document.createElement("button");
  completeBtn.className = "complete-btn";
  completeBtn.textContent = "Complete";

  const deleteBtn = document.createElement("button");
  deleteBtn.className = "delete-btn";
  deleteBtn.textContent = "Delete";

  actionsDiv.appendChild(completeBtn);
  actionsDiv.appendChild(deleteBtn);

  li.appendChild(headingDiv);
  li.appendChild(detailsDiv);
  li.appendChild(actionsDiv);
  taskList.appendChild(li);

  // Complete button logic
  completeBtn.addEventListener("click", () => {
    li.classList.add("completed-task");
    headingDiv.innerHTML = `✅ ${headingDiv.textContent}`;
    actionsDiv.remove(); // remove buttons
  });

  // Delete button logic
  deleteBtn.addEventListener("click", () => {
    li.classList.add("deleted-task");
    headingDiv.innerHTML = `❌ ${headingDiv.textContent}`;
    actionsDiv.remove(); // remove buttons
  });

  taskForm.classList.add("hidden");
  clearForm();
});

function clearForm() {
  document.getElementById("taskHeading").value = "";
  document.getElementById("taskDetails").value = "";
}
// Inside saveTaskBtn.addEventListener after creating li, headingDiv, detailsDiv:
