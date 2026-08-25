const dns = require("node:dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);


const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());
const dotenv = require('dotenv');
dotenv.config()
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const { createRemoteJWKSet, jwtVerify } = require("jose-cjs");
const uri = process.env.MONGODB_URI;

const PORT = process.env.PORT;




// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

const verifyToken = async (req, res, next) => {
  const authHeader = req?.headers?.authorization;
  if (!authHeader) {
    return res.status(401).json({ error: 'Authorization header is missing' });
  }
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) {
    return res.status(401).json({ error: 'Token is missing' });
  }
  // Add token verification logic here
  const jwks = createRemoteJWKSet(
    new URL(`${process.env.CLIENT_URI}/api/auth/jwks`)
  )

  try {
    const { payload } = await jwtVerify(token, jwks)
    console.log('Token payload:', payload);
    next();
  } catch (error) {
    return res.status(401).json({ error: 'Invalid token' });
  }

};

async function run() {
  try {
    await client.connect();
    const db = client.db("wanderlust");
    const destinationCollection = db.collection('destinations');
    const bookingCollection = db.collection('bookings')

    //Create a new destination and save it to the database
    app.post('/destinations', verifyToken, async (req, res) => {
      const destination = req.body;
      const result = await destinationCollection.insertOne(destination);
      res.json(result);
    });

    //Get all entries from the database
    app.get('/destinations', async (req, res) => {
      const result = destinationCollection.find();
      const destinations = await result.toArray();
      res.json(destinations);
    })

    //Get a single entry from the database by id
    app.get('/destinations/:id', async (req, res) => {
      const { id } = req.params;
      const query = { _id: new ObjectId(id) };
      const result = await destinationCollection.findOne(query);
      res.json(result);
    })

    //Update a single entry in the database by id
    app.patch('/destinations/:id', verifyToken, async (req, res) => {
      const { id } = req.params;
      const updatedData = req.body;

      const result = await destinationCollection.updateOne(
        { _id: new ObjectId(id) },
        { $set: updatedData }
      );
      res.json(result);
    });

    //Delete a single entry from the database by id
    app.delete('/destinations/:id', verifyToken, async (req, res) => {
      const { id } = req.params;
      const result = await destinationCollection.deleteOne(
        { _id: new ObjectId(id) }
      );
      res.json(result);
    });

    //Create a new booking and save it to the database
    app.post('/bookings', verifyToken,   async (req, res) => {
      const bookingData = req.body;
      const result = await bookingCollection.insertOne(bookingData)
      res.json(result);
    })

    //Get all bookings for a user from the database
    app.get('/bookings/:userId', verifyToken, async (req, res) => {
      const { userId } = req.params;
      const result = await bookingCollection.find({ userID: userId });
      const bookings = await result.toArray();
      res.json(bookings);
    });

    //Delete a single booking from the database by id
    app.delete('/bookings/:bookingId', verifyToken, async (req, res) => {
      const { bookingId } = req.params;
      const result = await bookingCollection.deleteOne({ _id: new ObjectId(bookingId) });
      res.json(result);
    });

    app.get('/featured', async (req, res) => {
      const result = await destinationCollection.find().limit(4).toArray();
      res.json(result);
    });

    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);


app.get('/', (req, res) => {
  res.send("server is running fine")
})


app.listen(PORT, () => {
  console.log(`server running on port ${PORT}`)
})