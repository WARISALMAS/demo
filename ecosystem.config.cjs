module.exports = {
  apps: [
    {
      name: "it-demo-app",
      script: "npm",
      args: "start",
      env: {
        PORT: 3008,
        NODE_ENV: "production"
      }
    }
  ]
};
