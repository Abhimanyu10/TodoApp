const { MongoClient } = require('mongodb');

(async () => {
    const client = new MongoClient('mongodb://localhost:27017/TodoApp');
    try {
        await client.connect();
        console.log('Connected to MongoDB server');
        const db = client.db('TodoApp');

        //deleteMany
        // console.log(await db.collection('Todos').deleteMany({ text: "eat lunch" }));

        //deleteOne
        // console.log(await db.collection('Todos').deleteOne({ text: "eat lunch" }));

        //findOneAndDelete
        console.log(await db.collection('Todos').findOneAndDelete({ text: 'eat lunch' }));
    } catch (err) {
        console.log(err);
        console.log('unable to connect to mongodb');
    } finally {
        await client.close();
    }
})();
