const readline = require('readline');

class TodoList {
    constructor() {
        this.todos = [];
        this.nextId = 1;
    }

    addTodo(description) {
        const todo = {
            id: this.nextId++,
            description: description,
            completed: false,
            createdAt: new Date().toISOString()
        };
        this.todos.push(todo);
        console.log(`✓ Todo added: "${description}" (ID: ${todo.id})`);
    }

    listTodos() {
        if (this.todos.length === 0) {
            console.log('No todos found.');
            return;
        }

        console.log('\n--- Todo List ---');
        this.todos.forEach(todo => {
            const status = todo.completed ? '✓' : '○';
            console.log(`${status} [${todo.id}] ${todo.description}`);
        });
        console.log('');
    }

    completeTodo(id) {
        const todo = this.todos.find(t => t.id === parseInt(id));
        if (!todo) {
            console.log('Todo not found.');
            return;
        }
        
        todo.completed = true;
        console.log(`✓ Todo completed: "${todo.description}"`);
    }

    deleteTodo(id) {
        const index = this.todos.findIndex(t => t.id === parseInt(id));
        if (index === -1) {
            console.log('Todo not found.');
            return;
        }

        const deletedTodo = this.todos.splice(index, 1)[0];
        console.log(`✓ Todo deleted: "${deletedTodo.description}"`);
    }
}

class TodoApp {
    constructor() {
        this.todoList = new TodoList();
        this.rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout
        });
    }

    showMenu() {
        console.log('\n--- Todo List App ---');
        console.log('1. Add todo');
        console.log('2. List todos');
        console.log('3. Complete todo');
        console.log('4. Delete todo');
        console.log('5. Exit');
        console.log('');
    }

    async getUserInput(prompt) {
        return new Promise((resolve) => {
            this.rl.question(prompt, (answer) => {
                resolve(answer.trim());
            });
        });
    }

    async run() {
        console.log('Welcome to Todo List App!');
        
        while (true) {
            this.showMenu();
            const choice = await this.getUserInput('Choose an option (1-5): ');

            switch (choice) {
                case '1':
                    const description = await this.getUserInput('Enter todo description: ');
                    if (description) {
                        this.todoList.addTodo(description);
                    } else {
                        console.log('Description cannot be empty.');
                    }
                    break;

                case '2':
                    this.todoList.listTodos();
                    break;

                case '3':
                    this.todoList.listTodos();
                    const completeId = await this.getUserInput('Enter todo ID to complete: ');
                    this.todoList.completeTodo(completeId);
                    break;

                case '4':
                    this.todoList.listTodos();
                    const deleteId = await this.getUserInput('Enter todo ID to delete: ');
                    this.todoList.deleteTodo(deleteId);
                    break;

                case '5':
                    console.log('Goodbye!');
                    this.rl.close();
                    return;

                default:
                    console.log('Invalid option. Please choose 1-5.');
            }
        }
    }
}

if (require.main === module) {
    const app = new TodoApp();
    app.run().catch(console.error);
}

module.exports = { TodoList, TodoApp };