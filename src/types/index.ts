export type TodoStatus = 'active' | 'completed';

export type TodoFilter = 'all' | 'active' | 'completed';

export type Todo = {
  id: string;
  text: string;
  completed: boolean;
  createdAt: number;
};
