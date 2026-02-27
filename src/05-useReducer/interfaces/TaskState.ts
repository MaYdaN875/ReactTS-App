import type { Todo } from "./Todos";

export interface TaskState{
    todos: Todo[];
    length: number;
    completed: number;
    
}