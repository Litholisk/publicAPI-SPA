import { CiHeart } from "react-icons/ci";
import { saveMealToFavs } from "../services/favoriteMealService";
import {RiDeleteBinLine} from "react-icons/ri";
import "../styles/MealActions.css";
import toast from "react-hot-toast";

export interface MealCardProps {
    name: string;
    image: string;
    onRemove?: () => void;
}

function MealCard ({name, image, onRemove}: MealCardProps) {
    const handleSave = async () => {
        try {
            await saveMealToFavs(name);
            toast.success("Recipe saved to favorites!");
        } catch (error) {
            toast.error(error instanceof Error ? error.message : "Could not save meal");
        }
    };
    return (
    <div className="mealCardContainer">
        <div className="mealCardTop">
            <img src={image}/>
            {onRemove ? (
                <button type="button" className="meal-action-button meal-delete-button"onClick={onRemove} aria-label="Remove from favorites" title="Remove from favorites"><RiDeleteBinLine/></button>
            ) : (
            <button type="button" className="meal-action-button" onClick={handleSave}aria-label="Add to favorites" title="Add to favorites"><CiHeart /></button>
            )}
        </div>
        <div className="mealCardBottom">
            <h5 className="mealCardName">{name}</h5>
        </div>
    </div>
    );
}

export default MealCard;
