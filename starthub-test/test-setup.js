// test-setup.js
// Quick script to verify your Google setup works

const { google } = require('googleapis');
const fs = require('fs');

// Load your service account key
const auth = new google.auth.GoogleAuth({
  keyFile: './service-account-key.json', // Your JSON file
  scopes: [
    'https://www.googleapis.com/auth/documents',
    'https://www.googleapis.com/auth/drive',
    'https://www.googleapis.com/auth/spreadsheets'
  ],
});

async function testSetup() {
  console.log('🔍 Testing your StartHub Media AI setup...\n');

  try {
    // Get auth client
    const authClient = await auth.getClient();
    google.options({ auth: authClient });

    // Test 1: Create a test document
    console.log('📄 Creating test document...');
    const docs = google.docs('v1');
    const doc = await docs.documents.create({
      requestBody: {
        title: 'StartHub Test Report - ' + new Date().toLocaleString()
      }
    });
    console.log('✅ Document created:', doc.data.documentId);

    // Test 2: Write to the document
    console.log('\n📝 Writing to document...');
    await docs.documents.batchUpdate({
      documentId: doc.data.documentId,
      requestBody: {
        requests: [{
          insertText: {
            location: { index: 1 },
            text: 'StartHub Media AI - Test Report\n\nIf you can see this, your setup works!'
          }
        }]
      }
    });
    console.log('✅ Content written successfully');

    // Test 3: Create a sheet entry
    console.log('\n📊 Testing Google Sheets...');
    const sheets = google.sheets('v4');
    
    // Create a test sheet
    const sheet = await sheets.spreadsheets.create({
      requestBody: {
        properties: {
          title: 'StartHub Test Tracker - ' + new Date().toLocaleString()
        },
        sheets: [{
          properties: {
            title: 'Clients'
          }
        }]
      }
    });
    console.log('✅ Sheet created:', sheet.data.spreadsheetId);

    // Add test data
    await sheets.spreadsheets.values.append({
      spreadsheetId: sheet.data.spreadsheetId,
      range: 'Clients!A1',
      valueInputOption: 'RAW',
      requestBody: {
        values: [
          ['Date', 'Company', 'Founder', 'Status'],
          [new Date().toLocaleDateString(), 'Test Company', 'Test Founder', 'Working!']
        ]
      }
    });
    console.log('✅ Data added to sheet');

    console.log('\n🎉 SUCCESS! Your Google integration is working perfectly!');
    console.log('\n📋 Next steps:');
    console.log('1. Save these IDs in your .env file:');
    console.log(`   REPORT_TEMPLATE_ID=${doc.data.documentId}`);
    console.log(`   TRACKER_SHEET_ID=${sheet.data.spreadsheetId}`);
    console.log('2. Start building your interview flow');
    console.log('3. Connect Claude API for analysis\n');

  } catch (error) {
    console.error('❌ Error:', error.message);
    console.log('\n🔧 Troubleshooting:');
    console.log('1. Make sure all APIs are enabled');
    console.log('2. Check your service-account-key.json is in the right place');
    console.log('3. Verify the JSON file is valid');
  }
}

// Run the test
testSetup();