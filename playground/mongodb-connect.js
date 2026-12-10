const { MongoClient } = require('mongodb');

(async () => {
	const client = new MongoClient('mongodb://localhost:27017/TodoApp');
	try {
		await client.connect();
		console.log('Connected to MongoDB server');
		const db = client.db('TodoApp');

		//db.collection('Todos').insertOne({ text: 'Something To do', completed: false });

		const res = await db.collection('Users').insertOne({
			_id: 123,
			name: 'Andrew',
			age: 24,
			location: 'philadelphia'
		});
		console.log(JSON.stringify(res, undefined, 2));
	} catch (err) {
		console.log(err, 'Unable to insert in users collection');
	} finally {
		await client.close();
	}
})();
