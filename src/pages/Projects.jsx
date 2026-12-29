import { Routes, Route } from "react-router-dom";
import Project from "../components/Project";

function Projects() {
    return (
        <Project 
        name={ "Glenmalter Whisky" } 
        introduction={ "A full-stack e-commerce application featuring dynamic product listings, persistent shopping cart functionality, database integration and Stripe payment processing."}
        stack={ ["HTML5", "CSS3", "JavaScript", "Node.js", "Supabase", "Stripe", "GitHub Pages", "Render" ]}
        images={ ["src/assets/glenmalter-av.png","src/assets/glenmalter-home.png","src/assets/glenmalter-shop.png","src/assets/glenmalter-checkout.png","src/assets/glenmalter-stripe.png",] }
        features={ [
            {"Proudct catalogue":"Browse a collection of whisky products with individual descriptions and pricing."},
            {"Shopping cart":"Add, remove and update product quantities."},
            {"Persistent storage":"Retain shopping cart contents across browser sessions using localStorage."},
            {"Dynamic pricing":"Automatically calculate shopping cart totals based on selected products."},
            {"Database integration":"Manage product information and pricing through Supabase."},
            {"Server-side validation":"Retrieve trusted product prices from the database rather than relying on client-side prices."},
            {"Stripe integration":"Generate Stripe Checkout sessions dynamically from shopping cart contents."},
            {"Guest checkout":"Allow customers to proceed to checkout without creating an account."}
        ]}
        process={["Development began with designing the storefront and implementing the core shopping cart functionality using JavaScript. Browser localStorage was used to maintain cart contents between sessions.", "The next stage involved developing an Express backend and integrating Supabase to manage product information and pricing.", "Stripe Checkout was then integrated to create payment sessions dynamically based on the customer's shopping cart. The frontend and backend were separated to allow independent deployment through GitHub Pages and Render."]}
        architecture={ "" }
        challenges={[{"Cross-origin resource sharing (CORS)":"During deployment, communication between the frontend and backend was blocked by cross-origin restrictions. I resolved this by configuring the Express server's CORS middleware to allow requests from the frontend's correct origin."},
                    {"Shopping cart data management":"I needed a reliable way to maintain shopping cart contents across page refreshes. I implemented localStorage and structured cart data around unique product IDs and their corresponding quantities."},
                    {"Secure product pricing":"To prevent customers from manipulating product prices through the browser, I implemented server-side pricing retrieval. The backend retrieves trusted product prices from Supabase before generating a Stripe Checkout session."}
        ]}
        link={ "" }
        ></Project>
    )
}

export default Projects;