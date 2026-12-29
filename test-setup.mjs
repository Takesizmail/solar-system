// Loaded before app.js by mocha (see .mocharc.json) and by `npm run dev`.
// If MONGO_URI is set (e.g. in CI), that database is used as is.
// Otherwise an in-memory MongoDB is started and seeded with the Sun and planets.
if (!process.env.MONGO_URI) {
    const { MongoMemoryServer } = await import('mongodb-memory-server');
    const { default: mongoose } = await import('mongoose');

    const mongod = await MongoMemoryServer.create();
    const uri = mongod.getUri('solar-system');

    // The array index is the planet id.
    const planets = [
        ['Sun', 'The star at the center of the Solar System. It holds about 99.8% of the total mass of the system.'],
        ['Mercury', 'The smallest planet and the closest one to the Sun. It completes an orbit in about 88 Earth days.'],
        ['Venus', 'The second planet from the Sun and the hottest one, because of its dense carbon dioxide atmosphere.'],
        ['Earth', 'The third planet from the Sun and the only place known to harbor life.'],
        ['Mars', 'The fourth planet from the Sun, called the Red Planet because of the iron oxide on its surface.'],
        ['Jupiter', 'The fifth planet from the Sun and the largest one, a gas giant known for its Great Red Spot.'],
        ['Saturn', 'The sixth planet from the Sun, a gas giant known for its bright ring system.'],
        ['Uranus', 'The seventh planet from the Sun, an ice giant that rotates on its side.'],
        ['Neptune', 'The eighth and most distant planet from the Sun, an ice giant with very strong winds.']
    ];
    const connection = await mongoose.createConnection(uri, {
        useNewUrlParser: true,
        useUnifiedTopology: true
    });
    await connection.collection('planets').insertMany(
        planets.map(([name, description], id) => ({
            id,
            name,
            description,
            image: `images/${name.toLowerCase()}.png`
        }))
    );
    await connection.close();

    process.env.MONGO_URI = uri;
    // The in-memory server has no authentication.
    delete process.env.MONGO_USERNAME;
    delete process.env.MONGO_PASSWORD;
}
