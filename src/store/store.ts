import { combineReducers, legacy_createStore } from 'redux';

// --- 1. Product Reducer ---
const initialProducts = { items: ['Laptop', 'Phone'] };
const productReducer = (state = initialProducts, action: any) => {
    switch (action.type) {
        case 'ADD_PRODUCT':
            // අලුත් භාණ්ඩය ලැයිස්තුවට එකතු කර අලුත් state එකක් ලබා දෙයි
            return { ...state, items: [...state.items, action.payload] };
        default:
            return state;
    }
};

// --- 2. Cart Reducer ---
const initialCart = { count: 0 };
const cartReducer = (state = initialCart, action: any) => {
    switch (action.type) {
        case 'ADD_TO_CART':
            // කරත්තයේ අගය 1කින් වැඩි කරයි
            return { ...state, count: state.count + 1 };
        default:
            return state;
    }
};

// --- 3. Combine Reducers ---
const rootReducer = combineReducers({
    products: productReducer, // productSection ලෙස හඳුන්වමු
    cart: cartReducer          // cartSection ලෙස හඳුන්වමු
});

// --- 4. Create Store ---
const store = legacy_createStore(rootReducer);

export type RootState = ReturnType<typeof rootReducer>; // Store එකේ state type එක ලබා ගැනීම
export default store;