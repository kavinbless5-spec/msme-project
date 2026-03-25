const cron = require('node-cron');
const balancingEngine = require('../engine/balancingEngine');

exports.initScheduler = () => {
    console.log('--- Initializing Automated Balancing Scheduler ---');
    
    // Run every hour: '0 * * * *'
    // For demonstration/testing, running every 30 minutes: '*/30 * * * *'
    cron.schedule('*/30 * * * *', async () => {
        console.log(`[${new Date().toISOString()}] Starting automated balancing run...`);
        try {
            const result = await balancingEngine.runBalancing();
            console.log(`[${new Date().toISOString()}] Automated run completed: ${result.alertsGenerated} alerts generated.`);
        } catch (error) {
            console.error(`[${new Date().toISOString()}] Automated run failed:`, error);
        }
    });

    console.log('--- Scheduler Active: Running every 30 minutes ---');
};
