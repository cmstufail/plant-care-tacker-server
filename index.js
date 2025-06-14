const express = require( 'express' );
const cors = require( 'cors' );
require('dotenv').config();

const { MongoClient, ServerApiVersion, ObjectId } = require( 'mongodb' );

const app = express();
const port = process.env.PORT || 3000;

app.use( cors() );
app.use( express.json() );

console.log(process.env.DB_USER)
console.log(process.env.DB_PASS)


// MongoDB URI
const uri = "mongodb+srv://plantCareTrackerDBUser:uUaaSZJ9sxBDyY0m@cluster0.9mjpgcl.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

// MongoDB client
const client = new MongoClient( uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    },
} );

async function run() {
    try {
        await client.connect();
        const db = client.db( "plantCareDB" );
        const plantCollection = db.collection( "plants" );

        //  GET all plants
        app.get( "/plants", async ( req, res ) => {
            const email = req.query.email;
            const query = email ? { userEmail: email } : {};
            const plants = await plantCollection.find( query ).toArray();
            res.send( plants );
        } );

        //  GET single plant by ID
        app.get( "/plants/:id", async ( req, res ) => {
            const id = req.params.id;
            const plant = await plantCollection.findOne( { _id: new ObjectId( id ) } );
            if ( !plant ) {
                return res.status( 404 ).send( { error: 'Plant not found' } )
            }
            res.send( plant );
        } );

        //  POST new plant
        app.post( "/plants", async ( req, res ) => {
            const newPlant = req.body;
            newPlant.createdAt = new Date().toISOString();
            const result = await plantCollection.insertOne( newPlant );
            res.send( result );
        } );

        //  DELETE plant
        app.delete( "/plants/:id", async ( req, res ) => {
            const id = req.params.id;
            const result = await plantCollection.deleteOne( { _id: new ObjectId( id ) } );
            res.send( result );
        } );

        //  Update plant
        app.put( "/plants/:id", async ( req, res ) => {
            const id = req.params.id;
            const updatedPlant = req.body;
            const result = await plantCollection.updateOne(
                { _id: new ObjectId( id ) },
                {
                    $set:
                        updatedPlant
                }
            );
            res.send( result );
        } );

        console.log( " MongoDB Connected and API routes running." );
    } catch ( error ) {
        console.error( " MongoDB error:", error );
    }
}

run();

app.get( "/", ( req, res ) => {
    res.send( " Plant Care Tracker Server is running..." );
} );

app.listen( port, () => {
    console.log( ` Server is listening on port ${ port }` );
} );
