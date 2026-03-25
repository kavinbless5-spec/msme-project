const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });
const db = require('../config/db');

async function applySchema() {
    console.log('--- Starting Database Schema Update (v2) ---');
    
    try {
        const sqlPath = path.join(__dirname, '../../update_schema_v2.sql');
        const sqlContent = fs.readFileSync(sqlPath, 'utf8');

        // Split by semicolon, but handle potential issues with whitespace
        const rawStatements = sqlContent.split(';');
        const statements = [];

        for (let raw of rawStatements) {
            let clean = raw.trim();
            if (!clean) continue;
            
            // Remove comments (lines starting with --)
            clean = clean.split('\n')
                .filter(line => !line.trim().startsWith('--'))
                .join('\n')
                .trim();

            if (clean && !clean.toLowerCase().startsWith('use')) {
                statements.push(clean);
            }
        }

        console.log(`Found ${statements.length} SQL statements to execute.`);
        
        for (let i = 0; i < statements.length; i++) {
            const statement = statements[i];
            try {
                process.stdout.write(`Executing statement ${i + 1}/${statements.length}... `);
                await db.query(statement);
                console.log('✅ Success');
            } catch (error) {
                // Ignore "Duplicate column name" or "Duplicate foreign key constraint" errors
                if (error.code === 'ER_DUP_FIELDNAME' || error.code === 'ER_FK_DUP_NAME' || error.code === 'ER_CANT_DROP_FIELD_OR_KEY' || error.code === 'ER_DUP_KEY' || error.code === 'ER_DUP_KEYNAME') {
                    console.log('⚠️  Skipped (Already exists)');
                } else {
                    console.log('❌ Failed');
                    console.error(`Error in statement: ${statement}`);
                    console.error(`Error details: ${error.message}`);
                    // Continue to next statement instead of crashing
                }
            }
        }

        console.log('\n--- Schema Update Completed Successfully ---');
    } catch (error) {
        console.error('CRITICAL: Failed to read or process SQL file:', error.message);
    } finally {
        process.exit();
    }
}

applySchema();
