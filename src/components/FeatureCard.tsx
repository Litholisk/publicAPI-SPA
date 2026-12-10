import {Link} from 'react-router-dom'
import '../styles/FeatureCard.css'

interface FeatureCardProps {
    icon: string;
    title: string;
    description: string;
    buttonText: string;
    path: string;
}

function FeatureCard({icon, title, description, buttonText, path} : FeatureCardProps){

    return (
        <article className="feature-card">
            <div className="feature-icon">{icon}</div>
            <h3>{title}</h3>
            <p>{description}</p>
            <Link to={path} className="feature-button">{buttonText}</Link>
        </article>
    );

}
export default FeatureCard