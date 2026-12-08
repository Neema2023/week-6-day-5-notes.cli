# Classwork answers

## 1. package.json anatomy (Week 5 Vite project)
- name: the project's name.
- private: stops it being published to npm by accident.
- type: "module" lets .js files use import and export.
- scripts.dev: starts the Vite development server.
- scripts.build: creates the production files.
- vite (devDependency): development server and build tool.
- tailwindcss (devDependency): generates the CSS from utility classes.
- @tailwindcss/vite (devDependency): connects Tailwind to Vite.

All three are devDependencies because they are tools for developing and building.
That project has no runtime dependencies.

## 2. Semver
| Range | 1.2.3 | 1.2.9 | 1.3.0 | 1.9.9 | 2.0.0 |
|---|---|---|---|---|---|
| ^1.2.3 | yes | yes | yes | yes | no |
| ~1.2.3 | yes | yes | no | no | no |
| 1.2.3 | yes | no | no | no | no |
| >=1.3.0 | no | no | yes | yes | yes |

## 3. Date packages
- moment: older, large, and in maintenance mode. I would not use it in a new app.
- dayjs: very small, with an API similar to moment.
- date-fns: separate functions, so a build can include only the ones used.

My choice for a small app: dayjs, because it is small and simple.
Intl.DateTimeFormat can replace them for formatting dates, but it does not
parse custom formats or do date arithmetic.

## 5. Audit (paste your results)
npm outdated:

npm audit:

## Self-check
1. dependencies run the app; devDependencies build or check it. Vite is a devDependency.
2. node_modules can be recreated; the lock file records the exact versions.
3. For a clean, exact install, for example in CI.
4. A major release with breaking changes.
5. 2.9.0 yes, 3.0.0 no. ~2.1.0 does not allow 2.2.0.
6. Downloads, last publish, size, license.
7. Add a shebang, add "bin" to package.json, run npm link.
