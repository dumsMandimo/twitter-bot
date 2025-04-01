# Twitter Bot

## Overview

This is a simple Twitter bot built using the **Twitter API v2** and Node.js. The bot can post automated tweets, making it useful for social engagement.

## Features

- Automatically posts tweets.
- Uses **Twitter API v2** for seamless integration.
- API credentials are managed securely using environment variables.

## Setup Instructions

### 1. Clone the Repository

```sh
git clone https://bitbucket.org/duma-workspace/twitter-bot.git
cd twitter-bot
```

### 2. Install Dependencies

Ensure you have **Node.js** installed, then run:

```sh
npm install
```

### 3. Configure API Keys

1. Create a `.env` file in the project root.
2. Add your **Twitter API credentials**:

```ini
APP_KEY=your_app_key
APP_SECRET=your_app_secret
ACCESS_TOKEN=your_access_token
ACCESS_SECRET=your_access_secret
```

3. Save the file.

### 4. Run the Bot

Start the bot with:

```sh
node bot.js
```

If configured correctly, the bot will post a tweet!

## Technologies Used

- Node.js
- Twitter API v2
- dotenv (for environment variable management)

## Notes

- Keep your API keys **secure** by ensuring `.env` is added to `.gitignore`.
- The bot can be extended with additional functionality, such as replying to tweets or analyzing trends.

## Author

[Duma Mandimo](https://bitbucket.org/YOUR_BITBUCKET_USERNAME)

---

This project is part of my portfolio and demonstrates my ability to work with APIs and backend development.
