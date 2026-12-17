import { CiHeart } from "react-icons/ci";
import { saveMealToFavs } from "../services/favoriteMealService";
import {RiDeleteBinLine} from "react-icons/ri";

export interface MealCardProps {
    name: string;
    image: string;
    onRemove?: () => void;
}

function MealCard ({name, image, onRemove}: MealCardProps) {
    const handleSave = async () => {
        try {
            await saveMealToFavs(name);
            alert("Meal saved to favorites");
        } catch (error) {
            alert(error instanceof Error ? error.message : "Could not save meal");
        }
    };
    return (
    <div className="mealCardContainer">
        <div className="mealCardTop">
            <img src={image}/>
            {onRemove ? (
                <button type="button" onClick={onRemove} aria-label="Remove from favorites"><RiDeleteBinLine/></button>
            ) : (
            <button type="button"onClick={handleSave}aria-label="Add to favorites"><CiHeart /></button>
            )}
        </div>
        <div className="mealCardBottom">
            <h5 className="mealCardName">{name}</h5>
        </div>
    </div>
    );
}

export default MealCard;
