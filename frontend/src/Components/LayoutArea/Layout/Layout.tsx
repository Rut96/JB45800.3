import { Footer } from "../Footer/Footer";
import { Navbar } from "../Navbar/Navbar";
import { Routing } from "../Routing/Routing";
import "./Layout.css";

export function Layout() {
    return (
        <div className="Layout">

			<nav>
                <Navbar />
            </nav>

            <main>
                <Routing />
            </main>

            <footer>
                <Footer />
            </footer>

        </div>
    );
}
