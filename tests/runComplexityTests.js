const { complexityTests } = require('./complexityTests.js');

async function runTests() {
    console.log('--- Complexity Analyzer Test Results ---\\n');

    let passed = 0;
    let failed = 0;

    for (const test of complexityTests) {
        console.log(`Test: ${test.name} (${test.language})`);
        try {
            // Hit the local API route
            const response = await fetch('http://localhost:3000/api/analyze', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    code: test.code,
                    language: test.language
                })
            });

            if (!response.ok) {
                throw new Error(`API returned status ${response.status}`);
            }

            const data = await response.json();
            const predicted = data.bigO?.complexity || 'Unknown';

            console.log(`  Expected: ${test.expectedComplexity}`);
            console.log(`  Predicted: ${predicted}`);

            if (predicted === test.expectedComplexity) {
                console.log('  Status: \x1b[32mPASS\x1b[0m\n');
                passed++;
            } else {
                console.log('  Status: \x1b[31mFAIL\x1b[0m\n');
                failed++;
            }

        } catch (err) {
            console.log(`  Error: ${err.message}`);
            console.log('  Status: \x1b[31mFAIL (Error Execution)\x1b[0m\n');
            failed++;
        }
    }

    const total = passed + failed;
    const accuracy = Math.round((passed / total) * 100);

    console.log('--- SUMMARY REPORT ---');
    console.log(`Total Tests: ${total}`);
    console.log(`Passed: ${passed}`);
    console.log(`Failed: ${failed}`);
    console.log(`\nAccuracy: ${accuracy}%\n`);
}

runTests();
