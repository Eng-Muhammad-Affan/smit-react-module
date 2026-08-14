import { createStore } from "redux";
import countReducer from "./reducers";
import storageModule from "redux-persist/lib/storage";
import { persistReducer, persistStore } from "redux-persist";

const storage = storageModule;

console.log("storage:", storage);

const config = { storage, key: "counter-data" }

const persistedReducer = persistReducer(config, countReducer)

const store = createStore(persistedReducer)
const persistedStore = persistStore(store)
export { store, persistedStore }