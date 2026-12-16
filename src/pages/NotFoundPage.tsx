import { Link } from 'react-router-dom'
import '../styles/PageNotFound.css';

function NotFoundPage() {
    return(
        <main className="PageNotFound">
            <section className="smartsec">
                <div className="smartdiv">
                    <h1>404 Page Not Found</h1>
                    <p>Sorry, the page you're looking for cannot be located</p>
                </div>
            </section>
        </main>
    )
}
export default NotFoundPage;