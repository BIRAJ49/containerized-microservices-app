const config = {
  port: process.env.API_PORT || 4000,
  mongoUri: process.env.MONGO_URI || "mongodb://mongo:27017",
  mongoDbName: process.env.MONGO_DB || "tasks",
};

export default config;
