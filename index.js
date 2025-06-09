const express = require( 'express' );
const { MongoClient, ServerApiVersion } = require( 'mongodb' );
const app = express();
const cors = require( 'cors' );
const port = process.env.PORT || 3000;


// middleware
app.use( cors() );
app.use( express.json() );


// user: plantCareTrackerDBUser
// pass: uUaaSZJ9sxBDyY0m

const uri = "mongodb+srv://plantCareTrackerDBUser:uUaaSZJ9sxBDyY0m@cluster0.9mjpgcl.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient( uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    }
} );

async function run() {
    try {
        await client.connect();
        console.log( "Pinged your deployment. You successfully connected to MongoDB!" );
    } finally {
        
        
    }
}
run().catch( console.dir );



// create API
app.get( '/', ( req, res ) => {
    res.send( 'plant care tracker server is running' );
} )


const users = [
    { id: 1, name: 'Sabana', email: 'sabana@gmail.com' },
    { id: 2, name: 'Sabnoor', email: 'sabnoor@gmail.com' },
    { id: 3, name: 'Sabila', email: 'sabila@gmail.com' },
]

app.get( '/users', ( req, res ) => {
    res.send( users )
} );

app.post( '/users', ( req, res ) => {
    console.log( 'users post method' );
    console.log( req.body );
    const newUser = req.body;
    newUser.id = users.length + 1;


    // add data to the database
    users.push( newUser );

    res.send( newUser );
} )


app.listen( port, () => {
    console.log( `Plant Care Tracker Server running on port ${ port }` );
} )