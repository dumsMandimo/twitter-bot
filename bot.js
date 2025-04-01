const { TwitterApi } = require('twitter-api-v2');


const client = new TwitterApi({
    appKey: 'SOf1MFIjHM0mNA1TlXY9PDu7u',
    appSecret: 'brGH4azbf9eYWFZz2FnIXJO0rz7PwqWuEUW78x7vAbMLw14H8l',
    accessToken: '1472249120681250817-7JBgEzHD1ni7U7q7LWm4bhIAjdfSpo',
    accessSecret: 'xLmygC1do11cf2AQME7f8V0PqzUiVUnULBk3UuQv0ySne'
});

async function tweet() {
    try {
        await client.v2.tweet('Hello, Twitter! #MyFirstBot');
        console.log('Tweet sent successfully!');
    } catch (error) {
        console.error('Error posting tweet:', error);
    }
}

tweet();
