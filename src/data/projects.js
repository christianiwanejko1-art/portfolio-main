const projects = [
    {
        id: "glenmalter",
        name:"Glenmalter Whisky",
        introduction:"A full-stack e-commerce application featuring dynamic product listings, persistent shopping cart functionality, database integration and Stripe payment processing.",
        stack:["HTML5", "CSS3", "JavaScript", "Node.js", "Supabase", "Stripe", "GitHub Pages", "Render"],
        images:["/images/glenmalter-av.png","/images/glenmalter-home.png","/images/glenmalter-shop.png","/images/glenmalter-checkout.png","/images/glenmalter-stripe.png"],
        features:[
            {"Proudct catalogue":"Browse a collection of whisky products with individual descriptions and pricing."},
            {"Shopping cart":"Add, remove and update product quantities."},
            {"Persistent storage":"Retain shopping cart contents across browser sessions using localStorage."},
            {"Dynamic pricing":"Automatically calculate shopping cart totals based on selected products."},
            {"Database integration":"Manage product information and pricing through Supabase."},
            {"Server-side validation":"Retrieve trusted product prices from the database rather than relying on client-side prices."},
            {"Stripe integration":"Generate Stripe Checkout sessions dynamically from shopping cart contents."},
            {"Guest checkout":"Allow customers to proceed to checkout without creating an account."}
        ],
        process:["Development began with designing the storefront and implementing the core shopping cart functionality using JavaScript. Browser localStorage was used to maintain cart contents between sessions.", "The next stage involved developing an Express backend and integrating Supabase to manage product information and pricing.", "Stripe Checkout was then integrated to create payment sessions dynamically based on the customer's shopping cart. The frontend and backend were separated to allow independent deployment through GitHub Pages and Render."],
        architecture:"/images/glenmalter-arc.svg",
        challenges:[{"Cross-origin resource sharing (CORS)":"During deployment, communication between the frontend and backend was blocked by cross-origin restrictions. I resolved this by configuring the Express server's CORS middleware to allow requests from the frontend's correct origin."},
                    {"Shopping cart data management":"I needed a reliable way to maintain shopping cart contents across page refreshes. I implemented localStorage and structured cart data around unique product IDs and their corresponding quantities."},
                    {"Secure product pricing":"To prevent customers from manipulating product prices through the browser, I implemented server-side pricing retrieval. The backend retrieves trusted product prices from Supabase before generating a Stripe Checkout session."}
        ],
        link:"https://christianiwanejko1-art.github.io/glenmalter/"
    },
    {
        id: "ravegg",
        name:"Rave.gg App",
        introduction:"A full-stack data analytics platform featuring automated data collection, statistical analysis, REST API integration and dynamic data visualisation through an interactive React interface.",
        stack:["React", "JavaScript", "Styled Components", "Supabase", "React Router", "Express.js", "Node.js", "PostgreSQL", "Google Cloud", "Linux", "GitHub"],
        images:["/images/ravegg-home.png","/images/ravegg-b.png"],
        features:[
            {"Automated data collection":"Retrieves battle records at 60-second intervals."},
            {"REST API":"Provides access to collected battle data through backend endpoints."},
            {"Statistical analysis":"Identifies rare item openings with probabilities of 0.5% or lower."},
            {"Data filtering":"Processes completed battles and extracts relevant information."},
            {"Database maintenance":"Scheduled cleanup processes designed to limit database growth."},
            {"Protected endpoints":"Uses secret-based authentication for data import requests."},
            {"Cloud infrastructure":"Hosts backend services on a Google Cloud virtual machine."},
        ],
        process:["Development began with investigating the structure of external API responses and identifying the relevant data required for statistical analysis.", "An automated data collection script was developed to retrieve completed battle records at regular intervals. A Node.js and Express backend was then implemented to receive, process and store collected information in Supabase.", "Database constraints and maintenance scripts were introduced to prevent duplicate records and control storage usage.","The frontend was developed using React and Styled Components, focusing on reusable components, dynamic rendering and interactive presentation of complex datasets.","Finally, the backend infrastructure was deployed to a Google Cloud virtual machine, enabling data collection and API services to operate independently of the frontend."],
        architecture:"/images/ravegg-arc.svg",
        challenges:[{"Automated data collection":"Collecting continuously generated battle data required handling asynchronous requests, pagination and incomplete battle records. I implemented a collection process that periodically retrieves records and filters them according to their completion status."},
                    {"Database optimisation":"Continuous data collection introduced the potential for duplicate records and excessive database growth. I implemented unique constraints, upsert operations and database cleanup scripts to improve storage management."},
                    {"Asynchronous React data handling":"Retrieving external data introduced challenges involving asynchronous operations and component rendering. I implemented React hooks, including useState and useEffect, to manage retrieved data and dynamically render application components."}
        ],
        link:""
    }
]

export default projects;