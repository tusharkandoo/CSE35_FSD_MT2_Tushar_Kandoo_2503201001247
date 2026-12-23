# SimpleCart

Needs Node.js 20 or newer and an internet connection.

## Run (two terminals, both starting in shopping-cart/)

Terminal 1:

    cd backend
    npm install
    npm start          # http://localhost:5000

Terminal 2:

    cd frontend
    npm install
    npm run dev        # open the URL shown, usually http://localhost:5173

## How it communicates
React (fetch) -> Express on port 5000 (axios) -> dummyjson.com

React never calls the DummyJSON API directly (product image files load from
DummyJSON's image host). Cart routes keep an array in server memory.
