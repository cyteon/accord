module.exports = {
  apps: [
    {
      name: "accord-site",
      cwd: "./site",
      script: ".output/server/index.mjs",
      interpreter: "bun",
      env: {
        NODE_ENV: "production",
        PORT: 8013,
      },
    },
    {
      name: "accord-gateway",
      cwd: "./gateway",
      script: "bun",
      args: "src/index.ts",
      interpreter: "none",
      env: {
        NODE_ENV: "production",
        PORT: 8014,
      },
    },
  ],
};
