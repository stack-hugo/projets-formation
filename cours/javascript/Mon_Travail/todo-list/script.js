// ============================================
// Étape 1 : Stockage des tâches
// ============================================

// Récupérer les tâches du localStorage ou créer un tableau vide
let todos = JSON.parse(localStorage.getItem("todos")) || [];

// Compteur d'ID unique
let nextId = JSON.parse(localStorage.getItem("nextId")) || 1;

// État du tri
let sortAlphaAsc = true;
let sortDateAsc = true;

// Mode édition : null = ajout, sinon = id de la tâche à modifier
let editingId = null;

// Récupération des éléments du DOM
const form = document.querySelector("#todo-form");
const inputId = document.querySelector("#todo-id");
const inputTitle = document.querySelector("#todo-title");
const inputDescription = document.querySelector("#todo-description");
const inputDate = document.querySelector("#todo-date");
const btnSubmit = document.querySelector("#btn-submit");
const btnCancel = document.querySelector("#btn-cancel");
const searchInput = document.querySelector("#search-input");
const btnSortAlpha = document.querySelector("#btn-sort-alpha");
const btnSortDate = document.querySelector("#btn-sort-date");
const todoList = document.querySelector("#todo-list");

// ============================================
// Étape 3 : Afficher les tâches
// ============================================

function renderTodos() {
    // Vider la liste
    todoList.innerHTML = "";

    // Filtrer par recherche (BONUS 1)
    let searchTerm = searchInput.value.toLowerCase();
    let filteredTodos = todos.filter(function (todo) {
        return todo.title.toLowerCase().includes(searchTerm);
    });

    // Si aucune tâche
    if (filteredTodos.length === 0) {
        let emptyMsg = document.createElement("li");
        emptyMsg.className = "empty-message";
        emptyMsg.textContent = "Aucune tâche trouvée.";
        todoList.appendChild(emptyMsg);
        return;
    }

    // Parcourir le tableau et créer les éléments
    for (let i = 0; i < filteredTodos.length; i++) {
        let todo = filteredTodos[i];

        // Créer le <li>
        let li = document.createElement("li");

        // Partie info
        let divInfo = document.createElement("div");
        divInfo.className = "todo-info";

        let h3 = document.createElement("h3");
        h3.textContent = todo.title;
        divInfo.appendChild(h3);

        if (todo.description) {
            let pDesc = document.createElement("p");
            pDesc.textContent = todo.description;
            divInfo.appendChild(pDesc);
        }

        if (todo.date) {
            let pDate = document.createElement("p");
            pDate.className = "todo-date";
            pDate.textContent = "📅 " + todo.date;
            divInfo.appendChild(pDate);
        }

        li.appendChild(divInfo);

        // Partie actions
        let divActions = document.createElement("div");
        divActions.className = "todo-actions";

        // Trouver l'index réel dans todos (pas dans filteredTodos)
        let realIndex = todos.indexOf(todo);

        // Bouton Monter (Étape 6)
        let btnUp = document.createElement("button");
        btnUp.textContent = "⬆️";
        btnUp.className = "btn-up";
        btnUp.disabled = realIndex === 0;
        btnUp.addEventListener("click", function () {
            moveUp(realIndex);
        });
        divActions.appendChild(btnUp);

        // Bouton Descendre (Étape 6)
        let btnDown = document.createElement("button");
        btnDown.textContent = "⬇️";
        btnDown.className = "btn-down";
        btnDown.disabled = realIndex === todos.length - 1;
        btnDown.addEventListener("click", function () {
            moveDown(realIndex);
        });
        divActions.appendChild(btnDown);

        // Bouton Modifier (Étape 4)
        let btnEdit = document.createElement("button");
        btnEdit.textContent = "✏️ Modifier";
        btnEdit.className = "btn-edit";
        btnEdit.addEventListener("click", function () {
            startEdit(todo.id);
        });
        divActions.appendChild(btnEdit);

        // Bouton Supprimer (Étape 5)
        let btnDelete = document.createElement("button");
        btnDelete.textContent = "❌ Supprimer";
        btnDelete.className = "btn-delete";
        btnDelete.addEventListener("click", function () {
            deleteTodo(todo.id);
        });
        divActions.appendChild(btnDelete);

        li.appendChild(divActions);
        todoList.appendChild(li);
    }
}

// ============================================
// Étape 2 : Ajouter une tâche
// ============================================

form.addEventListener("submit", function (event) {
    // Empêcher le rechargement
    event.preventDefault();

    // Récupérer les valeurs
    let title = inputTitle.value.trim();
    let description = inputDescription.value.trim();
    let date = inputDate.value;

    // Empêcher si titre vide
    if (title === "") {
        alert("Le titre est obligatoire !");
        return;
    }

    if (editingId === null) {
        // Mode ajout : créer un objet tâche
        let newTodo = {
            id: nextId,
            title: title,
            description: description,
            date: date,
        };

        // Incrémenter l'ID
        nextId++;
        localStorage.setItem("nextId", JSON.stringify(nextId));

        // Ajouter dans todos
        todos.push(newTodo);
    } else {
        // Mode modification (Étape 4) : mettre à jour la tâche
        for (let i = 0; i < todos.length; i++) {
            if (todos[i].id === editingId) {
                todos[i].title = title;
                todos[i].description = description;
                todos[i].date = date;
                break;
            }
        }

        // Sortir du mode édition
        editingId = null;
        btnSubmit.textContent = "Ajouter";
        btnCancel.classList.add("hidden");
    }

    // Sauvegarder et réafficher
    saveTodos();
    renderTodos();

    // Vider le formulaire
    form.reset();
});

// ============================================
// Étape 4 : Modifier une tâche
// ============================================

function startEdit(id) {
    // Trouver la tâche
    let todo = null;
    for (let i = 0; i < todos.length; i++) {
        if (todos[i].id === id) {
            todo = todos[i];
            break;
        }
    }

    if (todo === null) return;

    // Remplir le formulaire avec les données
    inputTitle.value = todo.title;
    inputDescription.value = todo.description;
    inputDate.value = todo.date;

    // Passer en mode édition
    editingId = id;
    btnSubmit.textContent = "Modifier";
    btnCancel.classList.remove("hidden");

    // Scroller vers le formulaire
    form.scrollIntoView({ behavior: "smooth" });
}

// Bouton Annuler
btnCancel.addEventListener("click", function () {
    editingId = null;
    btnSubmit.textContent = "Ajouter";
    btnCancel.classList.add("hidden");
    form.reset();
});

// ============================================
// Étape 5 : Supprimer une tâche
// ============================================

function deleteTodo(id) {
    let confirmation = window.confirm(
        "Es-tu sûr de vouloir supprimer cette tâche ?"
    );
    if (confirmation) {
        // Filtrer pour retirer la tâche
        let newTodos = [];
        for (let i = 0; i < todos.length; i++) {
            if (todos[i].id !== id) {
                newTodos.push(todos[i]);
            }
        }
        todos = newTodos;

        saveTodos();
        renderTodos();
    }
}

// ============================================
// Étape 6 : Réorganiser les tâches
// ============================================

function moveUp(index) {
    if (index <= 0) return;

    // Échanger les positions
    let temp = todos[index];
    todos[index] = todos[index - 1];
    todos[index - 1] = temp;

    saveTodos();
    renderTodos();
}

function moveDown(index) {
    if (index >= todos.length - 1) return;

    // Échanger les positions
    let temp = todos[index];
    todos[index] = todos[index + 1];
    todos[index + 1] = temp;

    saveTodos();
    renderTodos();
}

// ============================================
// BONUS 1 : Recherche
// ============================================

searchInput.addEventListener("input", function () {
    renderTodos();
});

// ============================================
// BONUS 2 : Tri alphabétique
// ============================================

btnSortAlpha.addEventListener("click", function () {
    if (sortAlphaAsc) {
        // Tri A → Z
        todos.sort(function (a, b) {
            return a.title.toLowerCase().localeCompare(b.title.toLowerCase());
        });
        btnSortAlpha.textContent = "🔤 Tri Z-A";
    } else {
        // Tri Z → A
        todos.sort(function (a, b) {
            return b.title.toLowerCase().localeCompare(a.title.toLowerCase());
        });
        btnSortAlpha.textContent = "🔤 Tri A-Z";
    }

    sortAlphaAsc = !sortAlphaAsc;
    saveTodos();
    renderTodos();
});

// ============================================
// BONUS 3 : Tri par date
// ============================================

btnSortDate.addEventListener("click", function () {
    if (sortDateAsc) {
        // Date croissante (plus ancienne en premier)
        todos.sort(function (a, b) {
            if (!a.date) return 1;
            if (!b.date) return -1;
            return a.date.localeCompare(b.date);
        });
        btnSortDate.textContent = "📅 Date décroissante";
    } else {
        // Date décroissante (plus récente en premier)
        todos.sort(function (a, b) {
            if (!a.date) return 1;
            if (!b.date) return -1;
            return b.date.localeCompare(a.date);
        });
        btnSortDate.textContent = "📅 Date croissante";
    }

    sortDateAsc = !sortDateAsc;
    saveTodos();
    renderTodos();
});

// ============================================
// BONUS 4 : Sauvegarde dans le localStorage
// ============================================

function saveTodos() {
    localStorage.setItem("todos", JSON.stringify(todos));
}

// ============================================
// Initialisation : afficher les tâches au chargement
// ============================================

renderTodos();
