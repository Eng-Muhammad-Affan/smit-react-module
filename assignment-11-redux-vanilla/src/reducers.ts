const countInitialState = {
    value: 1
}

type Arg = {
    type:string;
    value:number;
}

const countReducer = (state = countInitialState, { type, value }:Arg) => {
    console.log("===running")

    switch (type) {
        case "INCREMENT":
            return { ...state, value: state.value + 1 };

        case "DECREMENT":
            return { ...state, value: state.value - 1 };

        case "MANUAL":
            return { ...state, value: state.value + value }

        default:
            return state

    }
}


export default countReducer