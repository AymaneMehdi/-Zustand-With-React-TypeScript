import { create } from "zustand";

// Types
export interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

export interface Post {
  id: number;
  userId: number;
  title: string;
  body: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  website: string;
}

// Counter Store
export interface CounterStore {
  count: number;
  increment: () => void;
  decrement: () => void;
  reset: () => void;
}

export const useCounterStore = create<CounterStore>((set) => ({
  count: 0,
  increment: () => set((state) => ({ count: state.count + 1 })),
  decrement: () => set((state) => ({ count: state.count - 1 })),
  reset: () => set({ count: 0 }),
}));

// Todo Store
export interface TodoStore {
  todos: Todo[];
  addTodo: (todo: string) => void;
  removeTodo: (id: number) => void;
  toggleTodo: (id: number) => void;
  updateTodo: (id: number, newText: string) => void;
  clearTodos: () => void;
}

export const useTodoStore = create<TodoStore>((set) => ({
  todos: [],
  addTodo: (todo) =>
    set((state) => ({
      todos: [...state.todos, { id: Date.now(), text: todo, completed: false }],
    })),
  removeTodo: (id) =>
    set((state) => ({ todos: state.todos.filter((t) => t.id !== id) })),
  toggleTodo: (id) =>
    set((state) => ({
      todos: state.todos.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t,
      ),
    })),
  updateTodo: (id, newText) =>
    set((state) => ({
      todos: state.todos.map((t) =>
        t.id === id ? { ...t, text: newText } : t,
      ),
    })),
  clearTodos: () => set({ todos: [] }),
}));

// API Store
export interface ApiStore {
  posts: Post[];
  users: User[];
  loading: boolean;
  error: string | null;
  fetchPosts: () => Promise<void>;
  fetchUsers: () => Promise<void>;
  fetchPostById: (id: number) => Promise<void>;
  clearData: () => void;
}

export const useApiStore = create<ApiStore>((set) => ({
  posts: [],
  users: [],
  loading: false,
  error: null,

  fetchPosts: async () => {
    set({ loading: true, error: null });
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts",
      );
      if (!response.ok) throw new Error("Failed to fetch posts");
      const data: Post[] = await response.json();
      set({ posts: data.slice(0, 10), loading: false });
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : "Unknown error",
        loading: false,
      });
    }
  },

  fetchUsers: async () => {
    set({ loading: true, error: null });
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users",
      );
      if (!response.ok) throw new Error("Failed to fetch users");
      const data: User[] = await response.json();
      set({ users: data, loading: false });
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : "Unknown error",
        loading: false,
      });
    }
  },

  fetchPostById: async (id) => {
    set({ loading: true, error: null });
    try {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${id}`,
      );
      if (!response.ok) throw new Error("Failed to fetch post");
      const data: Post = await response.json();
      set((state) => ({
        posts: [data, ...state.posts.filter((p) => p.id !== id)],
        loading: false,
      }));
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : "Unknown error",
        loading: false,
      });
    }
  },

  clearData: () => set({ posts: [], users: [], error: null, loading: false }),
}));
