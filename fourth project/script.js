let input = document.querySelector("#taskInput");
let addbtn = document.querySelector("#addBtn");
let feedback = document.querySelector("#feedback");
let tasklist = document.querySelector("#taskList");


addbtn.addEventListener("click", () => {
    let val = input.value;
    if (val === "") {
        feedback.textContent = "enter a task";
    }
    else {
        // creation of tag
        let li = document.createElement('li');
        li.textContent = val;

        // create delete button
        let delBtn = document.createElement('button');
        delBtn.textContent = "Delete";
        delBtn.addEventListener("click", () => {
            li.remove(); // remove this li from the DOM
        });

        // append button inside li
        li.appendChild(delBtn);

        // append li to ul
        tasklist.appendChild(li);
        input.value="";

    }
})



