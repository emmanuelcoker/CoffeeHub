
import { useDispatch, useSelector } from "react-redux"
import { RootState } from "../core/store/store"
import { toggleFavorite } from "../core/store/reducers/favoriteSlice"
import { Coffee } from "../models/Coffee"


export const useFavorite = () => {
    const dispatch = useDispatch()
    const { favorites } = useSelector((state: RootState) => state.favoriteSlice)

    return {
        favorites,
        toggleFavorite: (coffee: Coffee) => dispatch(toggleFavorite(coffee)),
        isFavorite: (coffee: Coffee) => !!favorites.find(item => item.id === coffee.id)
    }
}