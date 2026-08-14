import { useDispatch } from "react-redux"

const Button = ({ type }: { type: "INCREMENT" | "DECREMENT"}) => {

    const dispatch = useDispatch();

    if (type === "INCREMENT") {
        return (
            <div>
                <button type="button" onClick={() => {
                    dispatch(type)
                }}>
                    increment
                </button>
            </div>
        )
    }
    else {
        return (
            <div>
                <button type="button" onClick={() => {
                    dispatch(type)
                }}>
                    decrement
                </button>
            </div>
        )
    }
}

export default Button