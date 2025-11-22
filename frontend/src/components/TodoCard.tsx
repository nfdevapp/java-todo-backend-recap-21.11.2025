
import type {Todo} from "../models/Todo.tsx";

type Props = {
    todo: Todo,
}

export default function TodoCard(props: Props) {
    return (
        <div className="todo-card">
            {props.todo.description}

        </div>
    );
}