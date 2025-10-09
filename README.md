# Nuxt x AWS Amplify

```yml
version: 1
frontend:
  phases:
    preBuild:
      commands:
        - corepack enable
        - npx --yes nypm i
    build:
      commands:
        - env | grep -e NUXT_SOME_ENV >> .env
        - pnpm run build
  artifacts:
    baseDirectory: .output
    files:
      - "**/*"
```
