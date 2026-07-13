import { useDispatch, useSelector } from "react-redux";
import { toggletheme } from "../features/themeSlice";

const ThemeToggle = () => {
    const dispatch = useDispatch();
    return (
        <div className="cart-icon-wrapper">
            <span onClick={() => dispatch(toggletheme())}>
                🔆
            </span>
        </div>
    )
}
export default ThemeToggle;