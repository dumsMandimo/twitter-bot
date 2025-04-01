const { TwitterApi } = require('twitter-api-v2');


const client = new TwitterApi({
    appKey: 'MQ2UNaZFIKteHbnUibOHBLgtl',
    appSecret: 'X5xZalJEmOKjrMa2CiwvunzbFK5zjRx92rMOY3cxQX2ZRVBbof',
    accessToken: '1472249120681250817-X3sJaulZCfxMf9CFgDEjsDglLRRvtz',
    accessSecret: 'xblB0SkGV42YgKt8TeZHlefNS0L3pHDzQtn6dbIS4c77w'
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
