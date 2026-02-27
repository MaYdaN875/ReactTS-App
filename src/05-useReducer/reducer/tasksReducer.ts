import * as z from 'zod';
import type { TaskState, Todo } from "../interfaces";

export type TaskAction = {
    type: 'ADD_TODO';
    payload: { text: string };
} | {
    type: 'TOGGLE_TODO';
    payload: number;
} | {
    type: 'DELETE_TODO';
    payload: number;
};

const todoSchema = z.object({
    id: z.number(),
    text: z.string(),
    completed: z.boolean(),
});

const taskStateSchema = z.object({
    todos: z.array(todoSchema),
    length: z.number(),
    completed: z.number(),
});

export const getTaskInitialState = (): TaskState =>{
    const taskState = localStorage.getItem('task-state');
    if (!taskState) return {
        todos: [],
        length: 0,
        completed: 0,
    }

    const result = taskStateSchema.safeParse(JSON.parse(taskState));
    if (!result.success) return {
        todos: [],
        length: 0,
        completed: 0,
    }

    if (result.error) return {
        todos: [],
        length: 0,
        completed: 0,
    }
    return result.data;

}

export const taskReducer = (state: TaskState, action: TaskAction):TaskState=>{

    

    switch (action.type) {
        case 'ADD_TODO':
            const newTodo: Todo ={
                id: Date.now(),
                text: action.payload.text.trim(),
                completed: false,
        
            }
            return {
                ...state,
                todos: [...state.todos, newTodo],
                length: state.length + 1,
                
            
            };
        case 'TOGGLE_TODO':
            console.log('TOGGLE_TODO', state.todos);
            return {
                ...state,
                todos: state.todos.map((todo) => todo.id === action.payload ? { ...todo, completed: !todo.completed } : todo),
                length: state.length,
                completed: state.completed + (state.todos.find((todo) => todo.id === action.payload)?.completed ? -1 : 1),
                
            };
        case 'DELETE_TODO':
            const currentTodo = state.todos.filter((todo) => todo.id !== action.payload);
            return {
                ...state,
                todos: currentTodo,
                length: currentTodo.length,
                completed: currentTodo.filter((todo) => todo.completed).length,
                
            };
        default:
            return state;
    }   
    
}