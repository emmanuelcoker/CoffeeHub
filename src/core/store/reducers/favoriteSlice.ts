import { Coffee } from "@/src/models/Coffee";
import { createSlice } from "@reduxjs/toolkit";

interface FavoriteState {
    favorites: Coffee[]
}


const initialState: FavoriteState = {
    favorites: []
}


const favoriteSlice = createSlice({
    name: 'favorite',
    initialState: initialState,
    reducers: {
        toggleFavorite: (state, action) => {
            const coffee = action.payload as Coffee 
            //toggle favorite
            if (!state.favorites.find(item => item.id === coffee.id)) {
                state.favorites.push(coffee)
            } else {
                state.favorites = state.favorites.filter(item => item.id !== coffee.id)
            }
        }
    }
})

export const { toggleFavorite } = favoriteSlice.actions

export default favoriteSlice.reducer