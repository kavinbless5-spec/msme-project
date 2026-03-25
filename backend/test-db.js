const db = require('./config/db');

async function testConnection() {
    try {
        console.log('Attempting to connect to the database...');
        const result = await db.query('SELECT 1 + 1 AS result');
        if (result && result[0].result === 2) {
            console.log('✅ Database connection successful!');
            
            const tables = await db.query('SHOW TABLES');
            console.log('Available tables in msme_control:');
            tables.forEach(row => {
                console.log(` - ${Object.values(row)[0]}`);
            });
        }
    } catch (error) {
        console.error('❌ Database connection failed:');
        console.error(error.message);
        console.log('\nPlease ensure MySQL is running and the database exists.');
    } finally {
        process.exit();
    }
}

testConnection();
