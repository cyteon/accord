module.exports = {
  apps: [
    {
      name: "accord-site",
      cwd: "./site",
      script: ".output/server/index.mjs",
      interpreter: "node",
      node_args: "--env-file=.env",
      env: {
        NODE_ENV: "production",
        PORT: 8013,
      },
    },
    {
      name: "accord-gateway",
      cwd: "./gateway",
      script: "src/index.ts",
      interpreter: "bun",
      env: {
        NODE_ENV: "production",
        PORT: 4001,
      },
    },
  ],
};
