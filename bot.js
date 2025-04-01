const { TwitterApi } = require('twitter-api-v2');


const client = new TwitterApi({
    appKey: 'process.env.APP_KEY',
    appSecret: 'process.env.APP_SECRET',
    accessToken: 'process.env.ACCESS_TOKEN',
    accessSecret: 'process.env.ACCESS_SECRET'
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
