import { CiHeart } from "react-icons/ci";
import { saveMealToFavs } from "../services/favoriteMealService";
export interface MealCardProps {
    name: string;
    image: string;
}

function MealCard ({name, image}: MealCardProps) {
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
            <button onClick={handleSave}>
                <CiHeart />
            </button>
        </div>
        <div className="mealCardBottom">
            <h5 className="mealCardName">{name}</h5>
        </div>
    </div>
    );
}

export default MealCard;
