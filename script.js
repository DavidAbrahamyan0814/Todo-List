const ITEMS_CONTAINER = document.getElementById("items");
const ITEM_TEMPLATE = document.getElementById("itemTemplate");
const ADD_BUT = document.getElementById("add");
let items = getItems();

function getItems(){
    const value = localStorage.getItem("todo-test") || "[]";

    return JSON.parse(value);
}

function setItems(items) {
    const itemsJson = JSON.stringify(items);

    localStorage.setItem("todo-test",itemsJson);
}

function addItem(){
    items.unshift({
        description: "",
        completed:false
    });

    setItems(items);
    refreshlist();
}

function updateItem(item,key,value){
    item[key] = value;
    setItems(items);
    refreshlist();
}

function refreshlist() {

    ITEMS_CONTAINER.innerHTML = "";

    items.forEach((item, index) => {
        const itemElement = ITEM_TEMPLATE.content.cloneNode(true);
        const descriptionInput = itemElement.querySelector(".item-description");
        const completedInput = itemElement.querySelector(".item-completed");
        const deleteBtn = itemElement.querySelector(".delete-btn"); // Находим кнопку

        descriptionInput.value = item.description;
        completedInput.checked = item.completed;

        descriptionInput.addEventListener("change", () => {
            updateItem(item, "description", descriptionInput.value);
        });

        completedInput.addEventListener("change", () => {
            updateItem(item, "completed", completedInput.checked);
        });

        deleteBtn.addEventListener("click", () => {
            items.splice(index, 1); 
            setItems(items);        
            refreshlist();          
        });

        ITEMS_CONTAINER.append(itemElement);
    });
}

ADD_BUT.addEventListener("click",() =>{
    addItem();
})

refreshlist();

console.log(items);
