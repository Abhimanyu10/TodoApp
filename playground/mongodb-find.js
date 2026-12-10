const { MongoClient, ObjectId } = require('mongodb');

(async () => {
    const client = new MongoClient('mongodb://localhost:27017/TodoApp');
    try {
        await client.connect();
        console.log('Connected to MongoDB server');
        const db = client.db('TodoApp');

        //find returns mongodb cursor
        const all = await db.collection('Todos').find().toArray();
        console.log('Todos');
        console.log(JSON.stringify(all, undefined, 2));

        const pending = await db.collection('Todos').find({ completed: false }).toArray();
        console.log('Todos');
        console.log(JSON.stringify(pending, undefined, 2));

        const byId = await db.collection('Todos').find({
            _id: new ObjectId("5e4fb98b1407172e5064ba8f")
        }).toArray();
        console.log(JSON.stringify(byId, undefined, 2));
    } catch (err) {
        console.log('Unable to fetch todos', err);
    } finally {
        await client.close();
    }
})();
