# Project Initialization History

## 1. Initialize the Next.js project

To initialize the Next.js project in the current directory with detailed npm logs, run:

```powershell
npm_config_loglevel=verbose npx create-next-app@latest . --typescript --tailwind --eslint --app --use-npm --import-alias "@/*"
```

This command creates a Next.js application using:

- TypeScript
- Tailwind CSS
- ESLint
- the App Router
- npm
- the `@/*` import alias

Running npm with `verbose` log level helps reveal progress during dependency installation. In PowerShell, the `npm_config_loglevel=verbose` syntax is not a native PowerShell environment-variable assignment. Use the following PowerShell-compatible command instead:

```powershell
$env:npm_config_loglevel = "verbose"
npx create-next-app@latest . --typescript --tailwind --eslint --app --use-npm --import-alias "@/*"
```

To restore the default npm log level after initialization:

```powershell
Remove-Item Env:npm_config_loglevel
```
