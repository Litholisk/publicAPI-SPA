interface MealCardProps {
    name: string;
    image: string;
}

function MealCard ({name, image}: MealCardProps) {
    <div className="mealCardContainer">
        <div className="mealCardTop">
            <img src={image}/>
            <img/> {/* 'add to favorites' icon - heart */}
        </div>
        <div className="mealCardBottom">
            <h5 className="mealCardName">{name}</h5>
        </div>
    </div>
}

export default MealCard;
