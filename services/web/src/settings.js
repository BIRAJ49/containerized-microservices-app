const settings = {
  port: process.env.WEB_PORT || 3000,
  apiBaseUrl: process.env.API_BASE_URL || "http://api:4000",
};

export default settings;
