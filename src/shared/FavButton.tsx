import { useDispatch, useSelector } from "react-redux";
import { addToFavourites, removeFromFavourites } from "../features/favouriteSlice";
import toast from "react-hot-toast";

const FavButton = ({product, className= "fav-btn"}) => {
    const dispatch = useDispatch();
    const { favItems } = useSelector((state) => state.favourite);
    const isFavourite = favItems.some((item) => item.id === product.id)

    return (
        <span className={className}
        onClick={(e) => {
        e.stopPropagation();
        if (isFavourite) {
            dispatch(removeFromFavourites(product.id))
            toast.error("Removed from Favourites!")
        } else {
            dispatch(addToFavourites(product))
            toast.success("Added to Favourites! ❤️");
            }
        }}
        title="Favourites">
        {isFavourite ? "❤️" : "🩶"}
        </span>
    )
}
export default FavButton;