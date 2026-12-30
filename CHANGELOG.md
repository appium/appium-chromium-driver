## [5.1.10](https://github.com/appium/appium-chromium-driver/compare/v5.1.9...v5.1.10) (2026-12-30)

### Bug Fixes

* use an Edge driver that matches the browser version ([#500](https://github.com/appium/appium-chromium-driver/issues/500)) ([21f0f25](https://github.com/appium/appium-chromium-driver/commit/21f0f25df359ff583d69b530f50d2e3290d9d045))

## [5.1.9](https://github.com/appium/appium-chromium-driver/compare/v5.1.8...v5.1.9) (2026-12-30)

### Bug Fixes

* wait for timed-out browser version probes to exit on Unix ([#505](https://github.com/appium/appium-chromium-driver/issues/505)) ([bd2fe0c](https://github.com/appium/appium-chromium-driver/commit/bd2fe0cddf7174805074ceeb57c1ee0169859fce))

## [5.1.8](https://github.com/appium/appium-chromium-driver/compare/v5.1.7...v5.1.8) (2026-12-30)

### Bug Fixes

* select Edge in E2E tests without a custom binary ([#506](https://github.com/appium/appium-chromium-driver/issues/506)) ([b3df2c6](https://github.com/appium/appium-chromium-driver/commit/b3df2c64d6febe59c3892a2f034c83e0ddfbbcd5))

## [5.1.7](https://github.com/appium/appium-chromium-driver/compare/v5.1.6...v5.1.7) (2026-12-30)

### Bug Fixes

* do not hang on session start when the browser binary ignores --version ([#504](https://github.com/appium/appium-chromium-driver/issues/504)) ([57f2592](https://github.com/appium/appium-chromium-driver/commit/57f259267a44e6223bbe78bda10989594ef3fcfe))

## [5.1.6](https://github.com/appium/appium-chromium-driver/compare/v5.1.5...v5.1.6) (2026-12-29)

### Bug Fixes

* send platformName to the browser driver in lower case ([#503](https://github.com/appium/appium-chromium-driver/issues/503)) ([d90f63b](https://github.com/appium/appium-chromium-driver/commit/d90f63b2224d4f0c183e04ce226784492c79b182))

## [5.1.5](https://github.com/appium/appium-chromium-driver/compare/v5.1.4...v5.1.5) (2026-12-29)

### Miscellaneous Chores

* remove unused @appium/support dependency ([#501](https://github.com/appium/appium-chromium-driver/issues/501)) ([6db000f](https://github.com/appium/appium-chromium-driver/commit/6db000f40c818eb660c46564f5e92426b7d2bc28))

## [5.1.4](https://github.com/appium/appium-chromium-driver/compare/v5.1.3...v5.1.4) (2026-12-29)

### Bug Fixes

* clean up session when Chromedriver startup fails in createSession ([#498](https://github.com/appium/appium-chromium-driver/issues/498)) ([b890e43](https://github.com/appium/appium-chromium-driver/commit/b890e43e81d319eadaa20681a88fda0584e407bf))

## [5.1.3](https://github.com/appium/appium-chromium-driver/compare/v5.1.2...v5.1.3) (2026-12-11)

### Miscellaneous Chores

* add an architecture model and baseline checked by archward ([#497](https://github.com/appium/appium-chromium-driver/issues/497)) ([127bb6b](https://github.com/appium/appium-chromium-driver/commit/127bb6b1dad08aae2957743d799bfb109123e4b7))

## [5.1.2](https://github.com/appium/appium-chromium-driver/compare/v5.1.1...v5.1.2) (2026-12-09)

### Bug Fixes

* handle Windows browser paths literally during version discovery ([#496](https://github.com/appium/appium-chromium-driver/issues/496)) ([694a48d](https://github.com/appium/appium-chromium-driver/commit/694a48d0fe403571e8b5ce3d06082ae935048a06))

### Code Refactoring

* install Edge WebDriver via installDriverFromCdn ([#495](https://github.com/appium/appium-chromium-driver/issues/495)) ([bb1dd57](https://github.com/appium/appium-chromium-driver/commit/bb1dd5744cba9389caa5d1d3e188e1b5048cecb1))

## [5.1.1](https://github.com/appium/appium-chromium-driver/compare/v5.1.0...v5.1.1) (2026-11-27)

### Miscellaneous Chores

* bump @appium/types to v3 ([#494](https://github.com/appium/appium-chromium-driver/issues/494)) ([749268b](https://github.com/appium/appium-chromium-driver/commit/749268b392e9941d452f89376f8888c105d5385a))

## [5.1.0](https://github.com/appium/appium-chromium-driver/compare/v5.0.0...v5.1.0) (2026-11-26)

### Features

* register official Edge WebDriver downloads via the archive installer ([#492](https://github.com/appium/appium-chromium-driver/issues/492)) ([b10a8f3](https://github.com/appium/appium-chromium-driver/commit/b10a8f30abc1dc8b6ac98d1ae355a43b3095cd39))

## [5.0.0](https://github.com/appium/appium-chromium-driver/compare/v4.0.2...v5.0.0) (2026-11-22)

### ⚠ BREAKING CHANGES

* chromedriver and msedgedriver executables are verified against a SHA-256 allowlist
before they are run. Custom or unlisted executables are rejected unless the
chromedriver_allow_any_executable server feature is enabled.

### Features

* verify chromedriver/msedgedriver executables against a SHA-256 allowlist ([#490](https://github.com/appium/appium-chromium-driver/issues/490)) ([940aa1a](https://github.com/appium/appium-chromium-driver/commit/940aa1aba359d258a8ee2f293bc9b2157579b41f))

## [4.0.2](https://github.com/appium/appium-chromium-driver/compare/v4.0.1...v4.0.2) (2026-11-13)

### Miscellaneous Chores

* **deps:** bump appium to 4.0.0-beta.8 ([#484](https://github.com/appium/appium-chromium-driver/issues/484)) ([5099ede](https://github.com/appium/appium-chromium-driver/commit/5099ede71059cc430312d213c4f563d32e35cb15))

## [4.0.1](https://github.com/appium/appium-chromium-driver/compare/v4.0.0...v4.0.1) (2026-11-12)

### Miscellaneous Chores

* **deps:** bump appium-chromedriver to 10.0.1 ([#483](https://github.com/appium/appium-chromium-driver/issues/483)) ([6d1cc41](https://github.com/appium/appium-chromium-driver/commit/6d1cc41b2bb58061495b5f33019a6ada0da5756e))

## [4.0.0](https://github.com/appium/appium-chromium-driver/compare/v3.2.0...v4.0.0) (2026-11-10)

### ⚠ BREAKING CHANGES

* Requires Appium ^4.0.0-beta.6 (peer dependency). No longer compatible with Appium 3.
* Drops Node 20. The minimum is now ^22.22.2 || ^24.15.0 || >=26.0.0, matching Appium 4's engine range.
* Driver API: createSession takes a single w3cCapabilities argument, following the Appium 4 base driver. This only matters to anyone subclassing the driver.
* Default exports removed: the package no longer has a default export. Use the named export instead: import {ChromiumDriver} from 'appium-chromium-driver'.
* Command methods live on the prototype: findElOrEls is attached to ChromiumDriver.prototype (with declare module typings) rather than being an instance field, so subclasses can call super for it.

### Features

* add Appium 4 support ([#481](https://github.com/appium/appium-chromium-driver/issues/481)) ([6dad41b](https://github.com/appium/appium-chromium-driver/commit/6dad41b85ff61db22579157c3357653a2adba810))

## [3.2.0](https://github.com/appium/appium-chromium-driver/compare/v3.1.2...v3.2.0) (2026-10-30)

### Features

* detect browser version via Windows registry before static path fallback ([#476](https://github.com/appium/appium-chromium-driver/issues/476)) ([3208b9b](https://github.com/appium/appium-chromium-driver/commit/3208b9b2c569df6f65daee8697429b9371ee355e))

## [3.1.2](https://github.com/appium/appium-chromium-driver/compare/v3.1.1...v3.1.2) (2026-10-21)

### Bug Fixes

* **chrome:** detect the Chrome that ChromeDriver will launch on Windows ([#474](https://github.com/appium/appium-chromium-driver/issues/474)) ([e52b461](https://github.com/appium/appium-chromium-driver/commit/e52b461ff11fb6c665760f16649ea60585b62e6c)), closes [#423](https://github.com/appium/appium-chromium-driver/issues/423)

## [3.1.1](https://github.com/appium/appium-chromium-driver/compare/v3.1.0...v3.1.1) (2026-09-19)

### Bug Fixes

* configure supported locator strategies ([#470](https://github.com/appium/appium-chromium-driver/issues/470)) ([cb2f7b7](https://github.com/appium/appium-chromium-driver/commit/cb2f7b7ad2bc9ae153affe088f5ac2c039ba0f90))

## [3.1.0](https://github.com/appium/appium-chromium-driver/compare/v3.0.13...v3.1.0) (2026-09-14)

### Features

* add support for Appium protocol methods + search by image ([#468](https://github.com/appium/appium-chromium-driver/issues/468)) ([1af381f](https://github.com/appium/appium-chromium-driver/commit/1af381ff77e708825376e0e7bdac973679e076b0))

## [3.0.13](https://github.com/appium/appium-chromium-driver/compare/v3.0.12...v3.0.13) (2026-09-12)

### Bug Fixes

* improve autodownload behavior in Edge ([#467](https://github.com/appium/appium-chromium-driver/issues/467)) ([b3e4ae1](https://github.com/appium/appium-chromium-driver/commit/b3e4ae1474febd0f9a315f3fa7b96f85c05a16aa))

## [3.0.12](https://github.com/appium/appium-chromium-driver/compare/v3.0.11...v3.0.12) (2026-09-10)

### Miscellaneous Chores

* **ci:** publish via bundled dependencies instead of npm-shrinkwrap ([#466](https://github.com/appium/appium-chromium-driver/issues/466)) ([0d1d785](https://github.com/appium/appium-chromium-driver/commit/0d1d7853bca7ef3546e4237d1d40e5395b2dddf4))

## [3.0.11](https://github.com/appium/appium-chromium-driver/compare/v3.0.10...v3.0.11) (2026-09-01)

### Miscellaneous Chores

* bump support & other deps ([#465](https://github.com/appium/appium-chromium-driver/issues/465)) ([a3678cc](https://github.com/appium/appium-chromium-driver/commit/a3678cc25a378a557d7a884483719c4ebefcd005))

## [3.0.10](https://github.com/appium/appium-chromium-driver/compare/v3.0.9...v3.0.10) (2026-08-30)

### Miscellaneous Chores

* **deps:** bump @appium/strongbox from 1.1.3 to 2.0.0 ([#464](https://github.com/appium/appium-chromium-driver/issues/464)) ([0d81f05](https://github.com/appium/appium-chromium-driver/commit/0d81f0506cc4855645154607446a104de86ec6fb))

## [3.0.9](https://github.com/appium/appium-chromium-driver/compare/v3.0.8...v3.0.9) (2026-08-30)

### Miscellaneous Chores

* **deps-dev:** bump @appium/docutils from 2.5.2 to 3.0.0 ([#463](https://github.com/appium/appium-chromium-driver/issues/463)) ([b5abd1d](https://github.com/appium/appium-chromium-driver/commit/b5abd1da7687a5e45fd2ec813b55c57f0c4c8aef))

## [3.0.8](https://github.com/appium/appium-chromium-driver/compare/v3.0.7...v3.0.8) (2026-08-03)

### Miscellaneous Chores

* Integrate oxc and release configs ([#461](https://github.com/appium/appium-chromium-driver/issues/461)) ([379af68](https://github.com/appium/appium-chromium-driver/commit/379af68625f09ca5163c7db2f8386759b764dd84))

## [3.0.7](https://github.com/appium/appium-chromium-driver/compare/v3.0.6...v3.0.7) (2026-07-29)

### Miscellaneous Chores

* **deps:** bump appium-chromedriver from 8.4.22 to 9.0.3 ([#460](https://github.com/appium/appium-chromium-driver/issues/460)) ([d2b4010](https://github.com/appium/appium-chromium-driver/commit/d2b4010ad7dc5e9adcbd94982268eacbf10ba80f))

## [3.0.6](https://github.com/appium/appium-chromium-driver/compare/v3.0.5...v3.0.6) (2026-07-28)

### Miscellaneous Chores

* Update .editorconfig for JavaScript and TypeScript files ([7a5327a](https://github.com/appium/appium-chromium-driver/commit/7a5327accc5e763ee3780395ea8953b543590e16))

## [3.0.5](https://github.com/appium/appium-chromium-driver/compare/v3.0.4...v3.0.5) (2026-07-02)

### Miscellaneous Chores

* **deps-dev:** bump @types/sinon from 21.0.1 to 22.0.0 ([#448](https://github.com/appium/appium-chromium-driver/issues/448)) ([91696ad](https://github.com/appium/appium-chromium-driver/commit/91696ad07c44ba1f70d83f16328adcfa0b2a0498))

## [3.0.4](https://github.com/appium/appium-chromium-driver/compare/v3.0.3...v3.0.4) (2026-07-01)

### Miscellaneous Chores

* downgrade conventional-changelog-conventionalcommits to v9 ([#449](https://github.com/appium/appium-chromium-driver/issues/449)) ([3d61710](https://github.com/appium/appium-chromium-driver/commit/3d6171037c2f54561393e2a300aa561274658c05))

## [3.0.3](https://github.com/appium/appium-chromium-driver/compare/v3.0.2...v3.0.3) (2026-06-30)

## [3.0.2](https://github.com/appium/appium-chromium-driver/compare/v3.0.1...v3.0.2) (2026-06-22)

### Miscellaneous Chores

* **deps-dev:** bump @types/node from 25.9.4 to 26.0.0 ([#441](https://github.com/appium/appium-chromium-driver/issues/441)) ([b845c6c](https://github.com/appium/appium-chromium-driver/commit/b845c6c7783a15194b901a2c7634ba73c3e0bab3))

## [3.0.1](https://github.com/appium/appium-chromium-driver/compare/v3.0.0...v3.0.1) (2026-06-14)

### Bug Fixes

* ESM package manifest ([#439](https://github.com/appium/appium-chromium-driver/issues/439)) ([95349a2](https://github.com/appium/appium-chromium-driver/commit/95349a2a0a5713e7ad17deb865f3ab564127959f))

## [3.0.0](https://github.com/appium/appium-chromium-driver/compare/v2.2.5...v3.0.0) (2026-06-13)

### ⚠ BREAKING CHANGES

* Migrate the package to native ESM ("type": "module", exports map, NodeNext TypeScript output, .js import extensions, appium/driver.js / appium/support.js subpath imports). Consumers using require() against deep or internal paths must switch to ESM import or use the published exports entry point.
* Chromedriver binaries are no longer stored under node_modules/appium-chromedriver/chromedriver. The default storage location is now the Appium strongbox cache (chromedrivers suffix), consistent with how MSEdge drivers are stored (msedgedrivers). Users who pre-installed Chromedriver into the old path must run appium driver run chromium install-chromedriver again or set appium:executableDir / CHROMEDRIVER_EXECUTABLE_DIR explicitly.

### Features

* Migrate package to ESM ([#438](https://github.com/appium/appium-chromium-driver/issues/438)) ([329ad8d](https://github.com/appium/appium-chromium-driver/commit/329ad8df4746c71312a1d1d280e51ae3c95ab366))

## [2.2.5](https://github.com/appium/appium-chromium-driver/compare/v2.2.4...v2.2.5) (2026-05-12)

### Miscellaneous Chores

* Enable strict TS mode ([#437](https://github.com/appium/appium-chromium-driver/issues/437)) ([09da304](https://github.com/appium/appium-chromium-driver/commit/09da304913cf23c36ebd3ede4738f9eaf1fcb7bf))

## [2.2.4](https://github.com/appium/appium-chromium-driver/compare/v2.2.3...v2.2.4) (2026-05-06)

### Miscellaneous Chores

* **deps-dev:** bump sinon from 21.1.2 to 22.0.0 ([#436](https://github.com/appium/appium-chromium-driver/issues/436)) ([61213df](https://github.com/appium/appium-chromium-driver/commit/61213dfa154fdac45a538321ef5f11c0f47b2c80))

### Code Refactoring

* Split edge-related entities into logical domains ([#434](https://github.com/appium/appium-chromium-driver/issues/434)) ([38c6c8e](https://github.com/appium/appium-chromium-driver/commit/38c6c8ead4987287741aad7e61f7062874f4e13a))

## [2.2.3](https://github.com/appium/appium-chromium-driver/compare/v2.2.2...v2.2.3) (2026-04-30)

### Bug Fixes

* fix lint ([#433](https://github.com/appium/appium-chromium-driver/issues/433)) ([c1322bf](https://github.com/appium/appium-chromium-driver/commit/c1322bf6516326de0aaa0680d0d3fc5c75dc73f2))

## [2.2.2](https://github.com/appium/appium-chromium-driver/compare/v2.2.1...v2.2.2) (2026-04-29)

### Bug Fixes

* prevent caps warning messages ([#432](https://github.com/appium/appium-chromium-driver/issues/432)) ([29fe75d](https://github.com/appium/appium-chromium-driver/commit/29fe75ddbf41de16571c1cfb14c8d040204819ee))

## [2.2.1](https://github.com/appium/appium-chromium-driver/compare/v2.2.0...v2.2.1) (2026-04-26)

### Miscellaneous Chores

* **dev-deps:** Remove  @types/bluebird ([#429](https://github.com/appium/appium-chromium-driver/issues/429)) ([ccb0c58](https://github.com/appium/appium-chromium-driver/commit/ccb0c58134d0eca9da393856eece8ffa52859ddc))

## [2.2.0](https://github.com/appium/appium-chromium-driver/compare/v2.1.8...v2.2.0) (2026-04-25)

### Features

* add msedge driver auto download ([#428](https://github.com/appium/appium-chromium-driver/issues/428)) ([a98c8c7](https://github.com/appium/appium-chromium-driver/commit/a98c8c70523b3c28b7f0099f9998f2fce41365aa))

## [2.1.8](https://github.com/appium/appium-chromium-driver/compare/v2.1.7...v2.1.8) (2026-04-11)

### Bug Fixes

* autodownloadEnabled ([#421](https://github.com/appium/appium-chromium-driver/issues/421)) ([62c7b41](https://github.com/appium/appium-chromium-driver/commit/62c7b41228983e9c531e501e5c115842db80c4a0))

## [2.1.7](https://github.com/appium/appium-chromium-driver/compare/v2.1.6...v2.1.7) (2026-04-11)

### Miscellaneous Chores

* **deps-dev:** bump typescript from 5.9.3 to 6.0.2 ([#418](https://github.com/appium/appium-chromium-driver/issues/418)) ([5249a5d](https://github.com/appium/appium-chromium-driver/commit/5249a5d6b868574ef6ca3195ad99b238b76e367d))

## [2.1.6](https://github.com/appium/appium-chromium-driver/compare/v2.1.5...v2.1.6) (2026-02-16)

### Bug Fixes

* format ([#417](https://github.com/appium/appium-chromium-driver/issues/417)) ([e99d899](https://github.com/appium/appium-chromium-driver/commit/e99d899c98bb45c79af63fc99fd2abfee01311b4))

## [2.1.5](https://github.com/appium/appium-chromium-driver/compare/v2.1.4...v2.1.5) (2026-01-31)

### Miscellaneous Chores

* **deps-dev:** bump asyncbox from 3.0.0 to 6.1.0 ([#416](https://github.com/appium/appium-chromium-driver/issues/416)) ([1f66d2e](https://github.com/appium/appium-chromium-driver/commit/1f66d2ecd67c692301a970654f88dd7ab094282c))

## [2.1.4](https://github.com/appium/appium-chromium-driver/compare/v2.1.3...v2.1.4) (2026-01-28)

### Bug Fixes

* lint ([0bb4cc5](https://github.com/appium/appium-chromium-driver/commit/0bb4cc58dea1a935b6b469c0a8df4055c415fa78))

## [2.1.3](https://github.com/appium/appium-chromium-driver/compare/v2.1.2...v2.1.3) (2026-01-27)

### Miscellaneous Chores

* **deps-dev:** bump @appium/eslint-config-appium-ts ([#415](https://github.com/appium/appium-chromium-driver/issues/415)) ([f588fd0](https://github.com/appium/appium-chromium-driver/commit/f588fd03d59976677cde6dd5dd8b0f81e4be8750))

## [2.1.2](https://github.com/appium/appium-chromium-driver/compare/v2.1.1...v2.1.2) (2026-01-23)

### Miscellaneous Chores

* Migrate index to typescript ([4884187](https://github.com/appium/appium-chromium-driver/commit/4884187305ed68eb6fd81e1f02a8c17f04a4dd8b))

## [2.1.1](https://github.com/appium/appium-chromium-driver/compare/v2.1.0...v2.1.1) (2026-01-23)

### Miscellaneous Chores

* Exclude tests from published dist ([10e9d72](https://github.com/appium/appium-chromium-driver/commit/10e9d72e44d1fe1c35b516daaf393ef3ed3b7ff3))

## [2.1.0](https://github.com/appium/appium-chromium-driver/compare/v2.0.5...v2.1.0) (2025-12-18)

### Features

* Migrate driver sources to typescript ([#411](https://github.com/appium/appium-chromium-driver/issues/411)) ([2f84ea5](https://github.com/appium/appium-chromium-driver/commit/2f84ea5f2f356f8c44bb61d774232f7d1bf02897))

## [2.0.5](https://github.com/appium/appium-chromium-driver/compare/v2.0.4...v2.0.5) (2025-12-13)

### Miscellaneous Chores

* **deps-dev:** bump @types/node from 24.10.3 to 25.0.1 ([#408](https://github.com/appium/appium-chromium-driver/issues/408)) ([6189cba](https://github.com/appium/appium-chromium-driver/commit/6189cba3a186a97a1ade3f3d40d5864818b6fda0))

## [2.0.4](https://github.com/appium/appium-chromium-driver/compare/v2.0.3...v2.0.4) (2025-12-04)

### Miscellaneous Chores

* remvoe NPM_TOKEN to release it via npm ([96733ea](https://github.com/appium/appium-chromium-driver/commit/96733ea006f0d3c8e51b2f8d570a03e0410d8da5))

## [2.0.3](https://github.com/appium/appium-chromium-driver/compare/v2.0.2...v2.0.3) (2025-11-15)

### Miscellaneous Chores

* publish via trusted publisher and modify a bit to pass build ([#404](https://github.com/appium/appium-chromium-driver/issues/404)) ([1855c76](https://github.com/appium/appium-chromium-driver/commit/1855c76706bdc5e7e2072ed42ecbde274566568f))

## [2.0.2](https://github.com/appium/appium-chromium-driver/compare/v2.0.1...v2.0.2) (2025-08-24)

### Miscellaneous Chores

* **deps-dev:** bump rimraf from 5.0.10 to 6.0.1 ([#383](https://github.com/appium/appium-chromium-driver/issues/383)) ([8231986](https://github.com/appium/appium-chromium-driver/commit/8231986094e5fecdb8ca449f03c55af426c83742))

## [2.0.1](https://github.com/appium/appium-chromium-driver/compare/v2.0.0...v2.0.1) (2025-08-23)

### Miscellaneous Chores

* **deps-dev:** bump chai from 5.3.2 to 6.0.0 ([#398](https://github.com/appium/appium-chromium-driver/issues/398)) ([be4f406](https://github.com/appium/appium-chromium-driver/commit/be4f40611cb75331f7d9f483084040357cbd45fc))

## [2.0.0](https://github.com/appium/appium-chromium-driver/compare/v1.5.1...v2.0.0) (2025-08-17)

### ⚠ BREAKING CHANGES

* Required Node.js version has been bumped to ^20.19.0 || ^22.12.0 || >=24.0.0
* Required npm version has been bumped to >=10
* Required Appium server version has been bumped to >=3.0.0-rc.2

### Features

* Update server compatibility ([#397](https://github.com/appium/appium-chromium-driver/issues/397)) ([98c5017](https://github.com/appium/appium-chromium-driver/commit/98c5017deeec3847f609b97f003155d5ff956996))

### Miscellaneous Chores

* **deps-dev:** bump @types/node from 22.15.34 to 24.0.8 ([#395](https://github.com/appium/appium-chromium-driver/issues/395)) ([b242b23](https://github.com/appium/appium-chromium-driver/commit/b242b23643f1595cbf294b03fb541a9c85ef01ef))
* **deps-dev:** bump conventional-changelog-conventionalcommits ([#389](https://github.com/appium/appium-chromium-driver/issues/389)) ([0da8ca2](https://github.com/appium/appium-chromium-driver/commit/0da8ca2536a87ae94e1b4de823c07605b49941a9))

## [1.5.1](https://github.com/appium/appium-chromium-driver/compare/v1.5.0...v1.5.1) (2025-02-22)

### Bug Fixes

* Pass reqBasePath to chromeOptions ([#387](https://github.com/appium/appium-chromium-driver/issues/387)) ([bea2bf8](https://github.com/appium/appium-chromium-driver/commit/bea2bf8e6f4d78e71bac32308b70837c944b62cd))

## [1.5.0](https://github.com/appium/appium-chromium-driver/compare/v1.4.5...v1.5.0) (2025-01-24)

### Features

* Replace renovate with dependabot ([#380](https://github.com/appium/appium-chromium-driver/issues/380)) ([d9b36a4](https://github.com/appium/appium-chromium-driver/commit/d9b36a4ca806d88df2ba99b033ba6f080b673811))

### Miscellaneous Chores

* Bump appium-chromedriver ([#386](https://github.com/appium/appium-chromium-driver/issues/386)) ([36da185](https://github.com/appium/appium-chromium-driver/commit/36da185a1e85fc0356b9226025c2a7f1a72becb7))
* Bump eslint ([#384](https://github.com/appium/appium-chromium-driver/issues/384)) ([62eab1a](https://github.com/appium/appium-chromium-driver/commit/62eab1a7e3f9a2f6ea248f993209a1dfa8c66b74))
* **deps-dev:** bump @types/node from 20.17.12 to 22.10.5 ([#382](https://github.com/appium/appium-chromium-driver/issues/382)) ([8d3a63f](https://github.com/appium/appium-chromium-driver/commit/8d3a63f37d65a7b76d7acdc399343a15b955593b))
* **deps:** pin dependencies ([#375](https://github.com/appium/appium-chromium-driver/issues/375)) ([c1248b4](https://github.com/appium/appium-chromium-driver/commit/c1248b4fd1adf02e1c3f7f2140a68fa1fe057e62))
* **deps:** pin dependencies ([#379](https://github.com/appium/appium-chromium-driver/issues/379)) ([0455dab](https://github.com/appium/appium-chromium-driver/commit/0455dab7338921cdd3615cbffafcd906b5013e96))

## [1.4.5](https://github.com/appium/appium-chromium-driver/compare/v1.4.4...v1.4.5) (2024-12-03)

### Miscellaneous Chores

* **deps:** update dependency mocha to v11 ([#377](https://github.com/appium/appium-chromium-driver/issues/377)) ([f64fa03](https://github.com/appium/appium-chromium-driver/commit/f64fa03c1f624dda7c2391f14d0b935bd5e509c3))

## [1.4.4](https://github.com/appium/appium-chromium-driver/compare/v1.4.3...v1.4.4) (2024-10-26)

### Miscellaneous Chores

* remove package-lock.json ([#371](https://github.com/appium/appium-chromium-driver/issues/371)) ([2264507](https://github.com/appium/appium-chromium-driver/commit/22645079cac9548a4018a874949672c9d7deb76d))
* **workflows:** update actions/setup-node digest to 39370e3 ([ff114ff](https://github.com/appium/appium-chromium-driver/commit/ff114ff46811efe4a312baf0ccc0d9a75aa442fd))

## [1.4.3](https://github.com/appium/appium-chromium-driver/compare/v1.4.2...v1.4.3) (2024-10-24)

### Miscellaneous Chores

* **deps:** update dependency @types/node to v20.17.0 ([6e71c57](https://github.com/appium/appium-chromium-driver/commit/6e71c571ddf96b0a021ebbc19dbc03635eb3bd27))

## [1.4.2](https://github.com/appium/appium-chromium-driver/compare/v1.4.1...v1.4.2) (2024-10-24)

### Miscellaneous Chores

* **workflows:** update actions/checkout digest to 11bd719 ([a9a9ac3](https://github.com/appium/appium-chromium-driver/commit/a9a9ac374c7eaa3ab3d206c90ccb38e3a2298842))

## [1.4.1](https://github.com/appium/appium-chromium-driver/compare/v1.4.0...v1.4.1) (2024-10-23)

### Miscellaneous Chores

* **deps:** update dependency @types/node to v20.16.15 ([9208c73](https://github.com/appium/appium-chromium-driver/commit/9208c73631ecc503f8c14aec947e6510bdf3f6b8))

## [1.4.0](https://github.com/appium/appium-chromium-driver/compare/v1.3.57...v1.4.0) (2024-10-23)

### Features

* add install-chromedriver command ([#366](https://github.com/appium/appium-chromium-driver/issues/366)) ([4fb78e4](https://github.com/appium/appium-chromium-driver/commit/4fb78e4a412713ef96a004ca6f4f2af9de9f7c50))

## [1.3.57](https://github.com/appium/appium-chromium-driver/compare/v1.3.56...v1.3.57) (2024-10-22)

### Bug Fixes

* **deps:** update dependency appium-chromedriver to v6.1.0 ([4fac9e1](https://github.com/appium/appium-chromium-driver/commit/4fac9e1693fe04e9bec36c7c15283e4a2492cfc2))

## [1.3.56](https://github.com/appium/appium-chromium-driver/compare/v1.3.55...v1.3.56) (2024-10-22)

### Miscellaneous Chores

* **deps:** update dependency @types/node to v20.16.14 ([882cb9b](https://github.com/appium/appium-chromium-driver/commit/882cb9b53f8d9e1aa150ea10a0e58fae568a3287))

## [1.3.55](https://github.com/appium/appium-chromium-driver/compare/v1.3.54...v1.3.55) (2024-10-19)

### Miscellaneous Chores

* **deps:** update dependency @types/node to v20.16.13 ([9491f98](https://github.com/appium/appium-chromium-driver/commit/9491f98c73ec78a333e39df4af75cc3b43188262))
* **deps:** update dependency semantic-release to v24.1.3 ([#365](https://github.com/appium/appium-chromium-driver/issues/365)) ([7ad4a31](https://github.com/appium/appium-chromium-driver/commit/7ad4a314a8043d49ded356a4974a268a55b6c1cd))

## [1.3.54](https://github.com/appium/appium-chromium-driver/compare/v1.3.53...v1.3.54) (2024-10-17)

### Miscellaneous Chores

* **deps:** update dependency @types/node to v20.16.12 ([2b54b55](https://github.com/appium/appium-chromium-driver/commit/2b54b557bfa858117925162d7933eaff81c9ffe6))

## [1.3.53](https://github.com/appium/appium-chromium-driver/compare/v1.3.52...v1.3.53) (2024-10-17)

### Bug Fixes

* **deps:** update dependency appium-chromedriver to v6.0.8 ([e30191f](https://github.com/appium/appium-chromium-driver/commit/e30191f130a3ac7b81a2a526a1323cb5e9d7f2b6))

## [1.3.52](https://github.com/appium/appium-chromium-driver/compare/v1.3.51...v1.3.52) (2024-10-10)

### Bug Fixes

* **deps:** update dependency appium-chromedriver to v6.0.7 ([#360](https://github.com/appium/appium-chromium-driver/issues/360)) ([604c79b](https://github.com/appium/appium-chromium-driver/commit/604c79bc67f802b755bbeda34ccb2daba0a9c621))

## [1.3.51](https://github.com/appium/appium-chromium-driver/compare/v1.3.50...v1.3.51) (2024-10-09)

### Miscellaneous Chores

* **deps:** update dependency typescript to v5.6.3 ([ad115a0](https://github.com/appium/appium-chromium-driver/commit/ad115a028038a01ebfaa95329b407cc563c9229f))

## [1.3.50](https://github.com/appium/appium-chromium-driver/compare/v1.3.49...v1.3.50) (2024-10-09)

### Bug Fixes

* **deps:** update dependency appium-chromedriver to v6.0.6 ([#359](https://github.com/appium/appium-chromium-driver/issues/359)) ([653776a](https://github.com/appium/appium-chromium-driver/commit/653776a7860cbc7a3d3187bded16ffb033b55969))

## [1.3.49](https://github.com/appium/appium-chromium-driver/compare/v1.3.48...v1.3.49) (2024-10-08)

### Miscellaneous Chores

* **deps:** update definitelytyped ([3baa7f1](https://github.com/appium/appium-chromium-driver/commit/3baa7f10d1efe20f2117c1556fd6e309feb9fde2))

## [1.3.48](https://github.com/appium/appium-chromium-driver/compare/v1.3.47...v1.3.48) (2024-10-08)

### Miscellaneous Chores

* **workflows:** update actions/checkout digest to eef6144 ([f4514e8](https://github.com/appium/appium-chromium-driver/commit/f4514e839dcd36f38cd37626da58df7ba41df8f7))

## [1.3.47](https://github.com/appium/appium-chromium-driver/compare/v1.3.46...v1.3.47) (2024-10-04)

### Miscellaneous Chores

* **deps:** update npm to v10.9.0 ([7aee913](https://github.com/appium/appium-chromium-driver/commit/7aee913df820622ed22c61b4bf34b98958081c19))

## [1.3.46](https://github.com/appium/appium-chromium-driver/compare/v1.3.45...v1.3.46) (2024-10-03)

### Bug Fixes

* **deps:** update dependency appium-chromedriver to v6.0.5 ([#354](https://github.com/appium/appium-chromium-driver/issues/354)) ([3cab9a6](https://github.com/appium/appium-chromium-driver/commit/3cab9a674fdb225e387a867ad5e67881a46a09a2))

## [1.3.45](https://github.com/appium/appium-chromium-driver/compare/v1.3.44...v1.3.45) (2024-10-02)

### Bug Fixes

* **deps:** update dependency appium-chromedriver to v6.0.4 ([2e83482](https://github.com/appium/appium-chromium-driver/commit/2e834823e58df148a038326d29231e23b563b019))

## [1.3.44](https://github.com/appium/appium-chromium-driver/compare/v1.3.43...v1.3.44) (2024-09-28)

### Miscellaneous Chores

* **deps:** update dependency @types/node to v20.16.10 ([412855b](https://github.com/appium/appium-chromium-driver/commit/412855b2ff6157664b48e2584efb9c53710d7302))

## [1.3.43](https://github.com/appium/appium-chromium-driver/compare/v1.3.42...v1.3.43) (2024-09-28)

### Miscellaneous Chores

* **deps:** update dependency semantic-release to v24.1.2 ([#352](https://github.com/appium/appium-chromium-driver/issues/352)) ([ee97ffb](https://github.com/appium/appium-chromium-driver/commit/ee97ffbc4a88048fe5af82aaa4d964f37702b5a7))

## [1.3.42](https://github.com/appium/appium-chromium-driver/compare/v1.3.41...v1.3.42) (2024-09-27)

### Bug Fixes

* bump minimum appium version with bidi fix ([#350](https://github.com/appium/appium-chromium-driver/issues/350)) ([724a112](https://github.com/appium/appium-chromium-driver/commit/724a11273c9dc51ab73ee411c50a001031680873))

## [1.3.41](https://github.com/appium/appium-chromium-driver/compare/v1.3.40...v1.3.41) (2024-09-26)

### Miscellaneous Chores

* **deps:** update dependency @types/node to v20.16.9 ([663863e](https://github.com/appium/appium-chromium-driver/commit/663863e96c3dfb062de0ae14990627717519550c))
* **deps:** update dependency eslint to v8.57.1 ([7cf4528](https://github.com/appium/appium-chromium-driver/commit/7cf45288e75cffff92cdd47fff8494fbde43bd48))
* **deps:** update dependency typescript to v5.6.2 ([26bd43a](https://github.com/appium/appium-chromium-driver/commit/26bd43ac6582c1f27e18a5e6680cf7fe35605029))

## [1.3.40](https://github.com/appium/appium-chromium-driver/compare/v1.3.39...v1.3.40) (2024-09-25)

### Miscellaneous Chores

* **deps:** update dependency @types/node to v20.16.7 ([6957cbe](https://github.com/appium/appium-chromium-driver/commit/6957cbe091dedc8f254673feddca9cebef006bed))

## [1.3.39](https://github.com/appium/appium-chromium-driver/compare/v1.3.38...v1.3.39) (2024-09-25)

### Bug Fixes

* **deps:** update dependency appium-chromedriver to v6.0.3 ([5109f3c](https://github.com/appium/appium-chromium-driver/commit/5109f3cf8d4b080d71e431655349a3893a02c8bd))

## [1.3.38](https://github.com/appium/appium-chromium-driver/compare/v1.3.37...v1.3.38) (2024-09-25)

### Miscellaneous Chores

* **deps:** update dependency webdriverio to v9 ([#330](https://github.com/appium/appium-chromium-driver/issues/330)) ([db020a4](https://github.com/appium/appium-chromium-driver/commit/db020a4f3e90b49ffcd97915a41608dd48a3c28e))

## [1.3.37](https://github.com/appium/appium-chromium-driver/compare/v1.3.36...v1.3.37) (2024-09-24)

### Miscellaneous Chores

* **deps:** update definitelytyped ([01329cf](https://github.com/appium/appium-chromium-driver/commit/01329cf6f455b655b6cdbbbff90e8279daf0cbef))
* **workflows:** update actions/setup-node digest to 0a44ba7 ([#345](https://github.com/appium/appium-chromium-driver/issues/345)) ([c92b8cf](https://github.com/appium/appium-chromium-driver/commit/c92b8cffe2c206ad4b64ebf0e1a72c8472696279))

## [1.3.36](https://github.com/appium/appium-chromium-driver/compare/v1.3.35...v1.3.36) (2024-09-18)

### Bug Fixes

* **deps:** update dependency appium-chromedriver to v5.6.78 ([#342](https://github.com/appium/appium-chromium-driver/issues/342)) ([b3dab55](https://github.com/appium/appium-chromium-driver/commit/b3dab554564e7da355d9a625a7ccd7506bf906c9))
* **deps:** update dependency appium-chromedriver to v6 ([#344](https://github.com/appium/appium-chromium-driver/issues/344)) ([76ef32d](https://github.com/appium/appium-chromium-driver/commit/76ef32d68a52091872e8f818e50fbb666e7df98f))

### Miscellaneous Chores

* **deps:** update dependency @types/node to v20.16.5 ([3d3feb9](https://github.com/appium/appium-chromium-driver/commit/3d3feb9a2f94ad7ba42a05eaf4f205cc80c4932d))
* **deps:** update npm to v10.8.3 ([ac3e25e](https://github.com/appium/appium-chromium-driver/commit/ac3e25e474388329a8a16501cb818e7f2fdcb22c))

## [1.3.35](https://github.com/appium/appium-chromium-driver/compare/v1.3.34...v1.3.35) (2024-09-11)

### Miscellaneous Chores

* **deps:** update dependency @types/node to v20.16.4 ([fd4cf7d](https://github.com/appium/appium-chromium-driver/commit/fd4cf7dcd8f16b58597d6c881a8a04ecb1bbaf81))
* **deps:** update dependency semantic-release to v24.1.1 ([c72b1bc](https://github.com/appium/appium-chromium-driver/commit/c72b1bcdf9eeaf059033a1593dd12c18ad0467b4))

## [1.3.34](https://github.com/appium/appium-chromium-driver/compare/v1.3.33...v1.3.34) (2024-09-04)

### Bug Fixes

* **deps:** update dependency appium-chromedriver to v5.6.75 ([#337](https://github.com/appium/appium-chromium-driver/issues/337)) ([b6abece](https://github.com/appium/appium-chromium-driver/commit/b6abece0a83ae7ea1e35b2050bb798faf7397355))

## [1.3.33](https://github.com/appium/appium-chromium-driver/compare/v1.3.32...v1.3.33) (2024-09-01)

### Bug Fixes

* **deps:** update dependency appium-chromedriver to v5.6.73 ([#334](https://github.com/appium/appium-chromium-driver/issues/334)) ([d698b18](https://github.com/appium/appium-chromium-driver/commit/d698b18615f94ccf7e3e9c0f21885fa905a95a39))
* **deps:** update dependency appium-chromedriver to v5.6.74 ([#335](https://github.com/appium/appium-chromium-driver/issues/335)) ([6779a13](https://github.com/appium/appium-chromium-driver/commit/6779a1345bd4130158e4d66a00cb6b308138204a))

### Miscellaneous Chores

* **deps:** update dependency semantic-release to v24.1.0 ([#328](https://github.com/appium/appium-chromium-driver/issues/328)) ([2a39573](https://github.com/appium/appium-chromium-driver/commit/2a3957373180449037391639909336eb06ef5e61))
* **deps:** update dependency webdriverio to v8.40.5 ([#332](https://github.com/appium/appium-chromium-driver/issues/332)) ([d33550c](https://github.com/appium/appium-chromium-driver/commit/d33550c3d317482a49ada9731d967105ce11df8b))
* **workflows:** update actions/checkout digest to 692973e ([#316](https://github.com/appium/appium-chromium-driver/issues/316)) ([aab4d1c](https://github.com/appium/appium-chromium-driver/commit/aab4d1cb2f9007e9a18a6e37a1369756029ba4f1))

## [1.3.32](https://github.com/appium/appium-chromium-driver/compare/v1.3.31...v1.3.32) (2024-08-23)

### Miscellaneous Chores

* **deps:** update dependency mocha to v10.7.3 ([57b0f47](https://github.com/appium/appium-chromium-driver/commit/57b0f47bab56ff16ef0985965f3847909a87649f))
* **deps:** update dependency rimraf to v5.0.10 ([535c1a7](https://github.com/appium/appium-chromium-driver/commit/535c1a7ab805cc45f81a10023861aec99d5fa165))
* **deps:** update dependency typescript to v5.5.4 ([178b481](https://github.com/appium/appium-chromium-driver/commit/178b4817c298b574604f3e68c5a937815036db6a))
* **deps:** update dependency webdriverio to v8.40.3 ([43221de](https://github.com/appium/appium-chromium-driver/commit/43221de1386e289d10a2925313b4cc0616f9892a))
* **deps:** update npm to v10.8.2 ([72c3147](https://github.com/appium/appium-chromium-driver/commit/72c3147b682a877cd3190f9582afb04df9f3acf8))

## [1.3.31](https://github.com/appium/appium-chromium-driver/compare/v1.3.30...v1.3.31) (2024-08-22)

### Miscellaneous Chores

* **deps:** update definitelytyped ([2a23203](https://github.com/appium/appium-chromium-driver/commit/2a2320377e5755efb5093e199622684c9643497a))

## [1.3.30](https://github.com/appium/appium-chromium-driver/compare/v1.3.29...v1.3.30) (2024-08-22)

### Bug Fixes

* **deps:** update dependency appium-chromedriver to v5.6.72 ([#326](https://github.com/appium/appium-chromium-driver/issues/326)) ([a15c785](https://github.com/appium/appium-chromium-driver/commit/a15c785b361f0016ea369abda0cc1d7a048a08ca))

## [1.3.29](https://github.com/appium/appium-chromium-driver/compare/v1.3.28...v1.3.29) (2024-07-25)

### Bug Fixes

* **deps:** update dependency appium-chromedriver to v5.6.63 ([#322](https://github.com/appium/appium-chromium-driver/issues/322)) ([a24edb2](https://github.com/appium/appium-chromium-driver/commit/a24edb2217e52421cb774cffadffb23cab59cdaf))
* **deps:** update dependency appium-chromedriver to v5.6.65 ([#323](https://github.com/appium/appium-chromium-driver/issues/323)) ([4ffc77f](https://github.com/appium/appium-chromium-driver/commit/4ffc77f0fbb03095f0df554746685b3c3527ef1a))
* **deps:** update dependency appium-chromedriver to v5.6.66 ([#325](https://github.com/appium/appium-chromium-driver/issues/325)) ([6d73093](https://github.com/appium/appium-chromium-driver/commit/6d73093aa1138ed5dd47b8b53ef370c8dd26c6cf))

### Miscellaneous Chores

* **deps:** update dependency mocha to v10.6.0 ([f4f8476](https://github.com/appium/appium-chromium-driver/commit/f4f84765ebd273ca439b1f1e2e4146a1418d2a49))

## [1.3.28](https://github.com/appium/appium-chromium-driver/compare/v1.3.27...v1.3.28) (2024-07-11)

### Bug Fixes

* **deps:** update dependency appium-chromedriver to v5.6.62 ([#318](https://github.com/appium/appium-chromium-driver/issues/318)) ([28f7178](https://github.com/appium/appium-chromium-driver/commit/28f7178b5de0d52c7ca1200f97c6f6067c1b27b8))

### Miscellaneous Chores

* **deps:** update dependency chai and chai-as-promised to v8 ([#315](https://github.com/appium/appium-chromium-driver/issues/315)) ([c2559aa](https://github.com/appium/appium-chromium-driver/commit/c2559aa2690bf17961008406b26d4476e3a2680d))
* **workflows:** update actions/setup-node digest to 1e60f62 ([#321](https://github.com/appium/appium-chromium-driver/issues/321)) ([8ad9a2e](https://github.com/appium/appium-chromium-driver/commit/8ad9a2e6b7a2883675627b48b862bf1fb19235a0))

## [1.3.27](https://github.com/appium/appium-chromium-driver/compare/v1.3.26...v1.3.27) (2024-07-04)

### Miscellaneous Chores

* **deps:** update dependency webdriverio to v8.39.1 ([#303](https://github.com/appium/appium-chromium-driver/issues/303)) ([bd1aef7](https://github.com/appium/appium-chromium-driver/commit/bd1aef778fc925dd0870ad4019b7eec6a91b98d8))

## [1.3.26](https://github.com/appium/appium-chromium-driver/compare/v1.3.25...v1.3.26) (2024-06-12)

### Bug Fixes

* **deps:** update dependency appium-chromedriver to v5.6.57 ([#313](https://github.com/appium/appium-chromium-driver/issues/313)) ([cf4875e](https://github.com/appium/appium-chromium-driver/commit/cf4875e21da6579c92526438f9a93d744939f590))

### Miscellaneous Chores

* **deps:** pin dependency asyncbox to 3.0.0 ([#310](https://github.com/appium/appium-chromium-driver/issues/310)) ([5cb35b3](https://github.com/appium/appium-chromium-driver/commit/5cb35b3a0286b0a42d3f9dfbe001366b8b3cfe93))
* **deps:** update dependency @appium/types to v0.17.0 ([#235](https://github.com/appium/appium-chromium-driver/issues/235)) ([4799bdd](https://github.com/appium/appium-chromium-driver/commit/4799bddb7146785475bc7874cc72472987423a6d))
* **deps:** update dependency conventional-changelog-conventionalcommits to v8 ([#307](https://github.com/appium/appium-chromium-driver/issues/307)) ([024e7f3](https://github.com/appium/appium-chromium-driver/commit/024e7f3069670feaa4a5e3a2a3de3123946a7117))

## [1.3.25](https://github.com/appium/appium-chromium-driver/compare/v1.3.24...v1.3.25) (2024-05-21)


### Bug Fixes

* **deps:** update dependency appium-chromedriver to v5.6.44 ([#301](https://github.com/appium/appium-chromium-driver/issues/301)) ([d9e5dc6](https://github.com/appium/appium-chromium-driver/commit/d9e5dc666398a00022a453c9eb3d6921adc563f7))
* **deps:** update dependency appium-chromedriver to v5.6.45 ([#305](https://github.com/appium/appium-chromium-driver/issues/305)) ([c8f3514](https://github.com/appium/appium-chromium-driver/commit/c8f35142063d6fecabfd9ff8b9f316979ead4b77))
* **deps:** update dependency appium-chromedriver to v5.6.48 ([#306](https://github.com/appium/appium-chromium-driver/issues/306)) ([43bc8e5](https://github.com/appium/appium-chromium-driver/commit/43bc8e5e21cd7ddea60bb08291ee86397dd7270e))


### Miscellaneous Chores

* **deps:** update dependency semantic-release to v23.1.1 ([216f542](https://github.com/appium/appium-chromium-driver/commit/216f542f30873efa3ea33094148542caee01f707))
* **workflows:** update actions/checkout digest to a5ac7e5 ([#304](https://github.com/appium/appium-chromium-driver/issues/304)) ([1f15124](https://github.com/appium/appium-chromium-driver/commit/1f15124c870dc2fe31f5fc5af3c8810feb0fc96d))

## [1.3.24](https://github.com/appium/appium-chromium-driver/compare/v1.3.23...v1.3.24) (2024-03-30)


### Bug Fixes

* **deps:** update dependency appium-chromedriver to v5.6.40 ([#289](https://github.com/appium/appium-chromium-driver/issues/289)) ([202191a](https://github.com/appium/appium-chromium-driver/commit/202191aee59d625ac1271a3db66977aac9f63387))
* **deps:** update dependency appium-chromedriver to v5.6.41 ([#294](https://github.com/appium/appium-chromium-driver/issues/294)) ([f0badc9](https://github.com/appium/appium-chromium-driver/commit/f0badc91c090ddc9f7c1df571bb2f09775e3ffb4))


### Miscellaneous Chores

* **deps:** update definitelytyped ([eb354a1](https://github.com/appium/appium-chromium-driver/commit/eb354a10a6dc63f4d2a10c4a15818617dafe11ec))
* **deps:** update dependency @tsconfig/node14 to v14.1.2 ([436a7a0](https://github.com/appium/appium-chromium-driver/commit/436a7a0eb72bbaa6587d6cc3633fb5b23b93bfc8))
* **deps:** update dependency @types/node to v20.12.2 ([d213528](https://github.com/appium/appium-chromium-driver/commit/d213528278bb60e340951416a1bc0e22837fc618))
* **deps:** update dependency mocha to v10.4.0 ([b8f95b6](https://github.com/appium/appium-chromium-driver/commit/b8f95b622152d767c8e8fb754bfea4fbab51c72d))
* **deps:** update dependency semantic-release to v23.0.6 ([#293](https://github.com/appium/appium-chromium-driver/issues/293)) ([40aeb70](https://github.com/appium/appium-chromium-driver/commit/40aeb70a1b8ad59dcf75a82fb8ca4ec2f16bc921))
* **deps:** update dependency typescript to v5.4.3 ([e7dccf6](https://github.com/appium/appium-chromium-driver/commit/e7dccf6f14ef332f9e8380f8bd9a70b03a3ccf1a))
* **deps:** update dependency webdriverio to v8.35.1 ([#291](https://github.com/appium/appium-chromium-driver/issues/291)) ([2165127](https://github.com/appium/appium-chromium-driver/commit/2165127deeb17c44ecfab28a175e4fe6032feac8))

## [1.3.23](https://github.com/appium/appium-chromium-driver/compare/v1.3.22...v1.3.23) (2024-03-19)


### Miscellaneous Chores

* **deps:** update dependency semantic-release to v23.0.5 ([#287](https://github.com/appium/appium-chromium-driver/issues/287)) ([ab73451](https://github.com/appium/appium-chromium-driver/commit/ab734514328fde7ee15a4fa35618d7871dd10046))

## [1.3.22](https://github.com/appium/appium-chromium-driver/compare/v1.3.21...v1.3.22) (2024-03-16)


### Miscellaneous Chores

* **deps:** update dependency webdriverio to v8.34.1 ([97ab808](https://github.com/appium/appium-chromium-driver/commit/97ab80834ba7f7fa32579666acd5a54340e090f8))

## [1.3.21](https://github.com/appium/appium-chromium-driver/compare/v1.3.20...v1.3.21) (2024-03-15)


### Bug Fixes

* **deps:** update dependency appium-chromedriver to v5.6.38 ([0098137](https://github.com/appium/appium-chromium-driver/commit/0098137805581066bbb19cf633c752a018c54404))
* **deps:** update dependency appium-chromedriver to v5.6.39 ([6937948](https://github.com/appium/appium-chromium-driver/commit/6937948703a56121cf36101fcbecdb119b212b2a))


### Miscellaneous Chores

* **deps:** update dependency @types/node to v20.11.26 ([ab387c9](https://github.com/appium/appium-chromium-driver/commit/ab387c99cbce6ea11e60bb23acc01e8cbdecb2c7))
* **deps:** update dependency @types/node to v20.11.27 ([b7cff35](https://github.com/appium/appium-chromium-driver/commit/b7cff35b06b18c71c28f90913c93d45a50ea46e8))
* **deps:** update dependency semantic-release to v23.0.3 ([#285](https://github.com/appium/appium-chromium-driver/issues/285)) ([cf03839](https://github.com/appium/appium-chromium-driver/commit/cf038395077833dd4675b8301ae97c0974fd9df1))

## [1.3.20](https://github.com/appium/appium-chromium-driver/compare/v1.3.19...v1.3.20) (2024-03-09)


### Miscellaneous Chores

* **deps:** update dependency @types/node to v20.11.25 ([c1e1d6b](https://github.com/appium/appium-chromium-driver/commit/c1e1d6b08404625e30a229eaf7f9652a08037300))

## [1.3.19](https://github.com/appium/appium-chromium-driver/compare/v1.3.18...v1.3.19) (2024-03-09)


### Miscellaneous Chores

* **deps:** update dependency webdriverio to v8.33.1 ([5308ddb](https://github.com/appium/appium-chromium-driver/commit/5308ddbfa620602295b80a366b566db0a0a5b8ed))

## [1.3.18](https://github.com/appium/appium-chromium-driver/compare/v1.3.17...v1.3.18) (2024-03-07)


### Miscellaneous Chores

* **deps:** update dependency typescript to v5.4.2 ([e9052d6](https://github.com/appium/appium-chromium-driver/commit/e9052d6eb60211920c54dac135982a402bdf344c))

## [1.3.17](https://github.com/appium/appium-chromium-driver/compare/v1.3.16...v1.3.17) (2024-03-05)


### Miscellaneous Chores

* **deps:** update dependency @types/node to v20.11.24 ([c26ecb9](https://github.com/appium/appium-chromium-driver/commit/c26ecb94fa34507fcbc9ab1c9380b3cf25e04adf))

## [1.3.16](https://github.com/appium/appium-chromium-driver/compare/v1.3.15...v1.3.16) (2024-03-05)


### Miscellaneous Chores

* **deps:** update dependency webdriverio to v8.32.4 ([#276](https://github.com/appium/appium-chromium-driver/issues/276)) ([0b7f9f1](https://github.com/appium/appium-chromium-driver/commit/0b7f9f176a7e76ab719c9dda238ecb4c6d6518c5))

## [1.3.15](https://github.com/appium/appium-chromium-driver/compare/v1.3.14...v1.3.15) (2024-02-29)


### Bug Fixes

* **deps:** update dependency appium-chromedriver to v5.6.34 ([#270](https://github.com/appium/appium-chromium-driver/issues/270)) ([2008949](https://github.com/appium/appium-chromium-driver/commit/2008949c2385d6c05db8014668189545300d8799))
* **deps:** update dependency appium-chromedriver to v5.6.35 ([#272](https://github.com/appium/appium-chromium-driver/issues/272)) ([ec268ce](https://github.com/appium/appium-chromium-driver/commit/ec268cef64506c0a1098379884bddf053043f22d))


### Miscellaneous Chores

* **deps:** update definitelytyped ([2d84572](https://github.com/appium/appium-chromium-driver/commit/2d8457232316ff898cbd30e685bbd5d41e896463))
* **deps:** update dependency eslint to v8.57.0 ([6bb2c7a](https://github.com/appium/appium-chromium-driver/commit/6bb2c7a4356810c0328af6d7c4b00fae0b50b775))
* **deps:** update dependency mocha to v10.3.0 ([be844a7](https://github.com/appium/appium-chromium-driver/commit/be844a7129041e62a649da25debc733a1fdd7e75))
* **deps:** update npm to v10.5.0 ([4c16d02](https://github.com/appium/appium-chromium-driver/commit/4c16d028a5024f61a58e697ea4f1b924f6cb2360))

## [1.3.14](https://github.com/appium/appium-chromium-driver/compare/v1.3.13...v1.3.14) (2024-02-21)


### Miscellaneous Chores

* **deps:** update dependency webdriverio to v8.32.3 ([#267](https://github.com/appium/appium-chromium-driver/issues/267)) ([8706fc8](https://github.com/appium/appium-chromium-driver/commit/8706fc81029a984b10e232e807d9481aa76bef6b))

## [1.3.13](https://github.com/appium/appium-chromium-driver/compare/v1.3.12...v1.3.13) (2024-02-21)


### Bug Fixes

* **deps:** update dependency appium-chromedriver to v5.6.32 ([#265](https://github.com/appium/appium-chromium-driver/issues/265)) ([b22ea2f](https://github.com/appium/appium-chromium-driver/commit/b22ea2f91b8c396abd6e2db97f0ffb63445a1c1c))
* **deps:** update dependency appium-chromedriver to v5.6.33 ([#268](https://github.com/appium/appium-chromium-driver/issues/268)) ([8b87194](https://github.com/appium/appium-chromium-driver/commit/8b871949e9d1fec95229b3fa29727f6ff426b6a8))


### Miscellaneous Chores

* **deps:** update dependency webdriverio to v8.32.2 ([#266](https://github.com/appium/appium-chromium-driver/issues/266)) ([e01d32e](https://github.com/appium/appium-chromium-driver/commit/e01d32e3743e71579d6171adfedf9c635f0f70b7))

## [1.3.12](https://github.com/appium/appium-chromium-driver/compare/v1.3.11...v1.3.12) (2024-02-16)


### Miscellaneous Chores

* **deps:** update dependency @types/node to v20.11.19 ([948487a](https://github.com/appium/appium-chromium-driver/commit/948487a16b29f198f528d4dc53474b4b64de5e11))

## [1.3.11](https://github.com/appium/appium-chromium-driver/compare/v1.3.10...v1.3.11) (2024-02-16)


### Miscellaneous Chores

* **deps:** update dependency webdriverio to v8.32.1 ([#264](https://github.com/appium/appium-chromium-driver/issues/264)) ([a605f3e](https://github.com/appium/appium-chromium-driver/commit/a605f3e39183dd3487cabc2236bb618357031a69))

## [1.3.10](https://github.com/appium/appium-chromium-driver/compare/v1.3.9...v1.3.10) (2024-02-15)


### Miscellaneous Chores

* **deps:** update dependency semantic-release to v23.0.2 ([d3dfe8b](https://github.com/appium/appium-chromium-driver/commit/d3dfe8b8a7f34d2390d85d695214aad47ae0354d))

## [1.3.9](https://github.com/appium/appium-chromium-driver/compare/v1.3.8...v1.3.9) (2024-02-15)


### Miscellaneous Chores

* **deps:** update dependency webdriverio to v8.30.0 ([#259](https://github.com/appium/appium-chromium-driver/issues/259)) ([bfb550e](https://github.com/appium/appium-chromium-driver/commit/bfb550edd43a84194f15abf4db0f7d3b3749036d))
* **deps:** update dependency webdriverio to v8.32.0 ([2beb730](https://github.com/appium/appium-chromium-driver/commit/2beb730e30bc55175229bdb0647770da89f1dc11))
* **workflows:** update actions/setup-node digest to 60edb5d ([23536b0](https://github.com/appium/appium-chromium-driver/commit/23536b0dc201db332f18a91355f7ba633cbda3d9))

## [1.3.8](https://github.com/appium/appium-chromium-driver/compare/v1.3.7...v1.3.8) (2024-02-02)


### Bug Fixes

* **deps:** update dependency appium-chromedriver to v5.6.31 ([#256](https://github.com/appium/appium-chromium-driver/issues/256)) ([44074de](https://github.com/appium/appium-chromium-driver/commit/44074de1c57dd5f1347b8e2565d52f7e0feca2aa))


### Miscellaneous Chores

* **deps:** update dependency webdriverio to v8.29.1 ([#252](https://github.com/appium/appium-chromium-driver/issues/252)) ([3f95cce](https://github.com/appium/appium-chromium-driver/commit/3f95cce54cfff5a87a617afa4ffea65bd44ddb1a))
* **deps:** update dependency webdriverio to v8.29.3 ([#257](https://github.com/appium/appium-chromium-driver/issues/257)) ([1e30696](https://github.com/appium/appium-chromium-driver/commit/1e306963c72bd97881173372607dc36fdf8c6575))
* **deps:** update dependency webdriverio to v8.29.7 ([1ca53f1](https://github.com/appium/appium-chromium-driver/commit/1ca53f1e4f298176e909d1906dd98c814344b441))
* **deps:** update npm to v10.4.0 ([0b88972](https://github.com/appium/appium-chromium-driver/commit/0b88972233bc56190a10c84bb8a4b202167b3149))

## [1.3.7](https://github.com/appium/appium-chromium-driver/compare/v1.3.6...v1.3.7) (2024-01-25)


### Bug Fixes

* **deps:** update dependency appium-chromedriver to v5.6.30 ([#254](https://github.com/appium/appium-chromium-driver/issues/254)) ([5bed67e](https://github.com/appium/appium-chromium-driver/commit/5bed67eee4378776d0ab0edae0af89631aad0b9a))

## [1.3.6](https://github.com/appium/appium-chromium-driver/compare/v1.3.5...v1.3.6) (2024-01-20)


### Miscellaneous Chores

* **deps:** update dependency webdriverio to v8.28.8 ([b753059](https://github.com/appium/appium-chromium-driver/commit/b7530596cf2388b12fd221244c3264cf7e629f8b))

## [1.3.5](https://github.com/appium/appium-chromium-driver/compare/v1.3.4...v1.3.5) (2024-01-17)


### Bug Fixes

* **deps:** update dependency appium-chromedriver to v5.6.29 ([#250](https://github.com/appium/appium-chromium-driver/issues/250)) ([0913298](https://github.com/appium/appium-chromium-driver/commit/09132985dfa11bc446be1e1f8189553612d9ebe3))


### Miscellaneous Chores

* **deps:** update dependency @types/node to v20.11.5 ([47188ad](https://github.com/appium/appium-chromium-driver/commit/47188ade2f581de7f6036576f7878a86f5f56be9))
* **deps:** update dependency chai to v4.4.1 ([#247](https://github.com/appium/appium-chromium-driver/issues/247)) ([79f585a](https://github.com/appium/appium-chromium-driver/commit/79f585abe3f469031cc0e9044480b16f05a783d9))
* **deps:** update dependency semantic-release to v23 ([#248](https://github.com/appium/appium-chromium-driver/issues/248)) ([20d6862](https://github.com/appium/appium-chromium-driver/commit/20d6862348b689d1f1de23d1c3aae981960c4cb3))
* **deps:** update npm to v10.3.0 ([ffd77dd](https://github.com/appium/appium-chromium-driver/commit/ffd77dd618bec8df54c53c8b8df231be47cff8a4))

## [1.3.4](https://github.com/appium/appium-chromium-driver/compare/v1.3.3...v1.3.4) (2024-01-14)


### Bug Fixes

* **deps:** update dependency appium-chromedriver to v5.6.28 ([#249](https://github.com/appium/appium-chromium-driver/issues/249)) ([c5f293b](https://github.com/appium/appium-chromium-driver/commit/c5f293bb7fdf91382cf055362e576456d318194e))


### Miscellaneous Chores

* **deps:** update dependency webdriverio to v8.27.2 ([#246](https://github.com/appium/appium-chromium-driver/issues/246)) ([3c2bd3a](https://github.com/appium/appium-chromium-driver/commit/3c2bd3ac43812101f9477d3abf407b20d0bfe1b6))

## [1.3.3](https://github.com/appium/appium-chromium-driver/compare/v1.3.2...v1.3.3) (2024-01-10)


### Miscellaneous Chores

* **deps:** update dependency @types/node to v20.10.7 ([a17a7ca](https://github.com/appium/appium-chromium-driver/commit/a17a7caa961da692e6c109484d3301e7c1521477))
* **deps:** update dependency @types/node to v20.10.8 ([0444098](https://github.com/appium/appium-chromium-driver/commit/0444098b52cd4c559ef4f57b20dd421c8c8979cc))

## [1.3.2](https://github.com/appium/appium-chromium-driver/compare/v1.3.1...v1.3.2) (2024-01-06)


### Miscellaneous Chores

* **deps:** update dependency webdriverio to v8.27.0 ([6a7ddf0](https://github.com/appium/appium-chromium-driver/commit/6a7ddf005e67ca086eab12848eab9ebef8f43feb))

## [1.3.1](https://github.com/appium/appium-chromium-driver/compare/v1.3.0...v1.3.1) (2024-01-06)


### Miscellaneous Chores

* **deps:** update dependency chai to v4.4.0 ([#241](https://github.com/appium/appium-chromium-driver/issues/241)) ([885e12d](https://github.com/appium/appium-chromium-driver/commit/885e12d11060fca125965cf94de67741d0f4471b))

## [1.3.0](https://github.com/appium/appium-chromium-driver/compare/v1.2.68...v1.3.0) (2024-01-04)


### Features

* add webdriver bidi support ([c262131](https://github.com/appium/appium-chromium-driver/commit/c262131ad7f3113aac39dd78f731d8bd39b2fdad))

## [1.2.68](https://github.com/appium/appium-chromium-driver/compare/v1.2.67...v1.2.68) (2023-12-30)


### Miscellaneous Chores

* **deps:** update dependency @types/node to v20.10.6 ([a38e7a3](https://github.com/appium/appium-chromium-driver/commit/a38e7a3c42147c6a579e64dce48fad17974f8476))

## [1.2.67](https://github.com/appium/appium-chromium-driver/compare/v1.2.66...v1.2.67) (2023-12-22)


### Miscellaneous Chores

* **deps:** update dependency webdriverio to v7.34.0 ([75c902e](https://github.com/appium/appium-chromium-driver/commit/75c902e67dfe28fc3d08a51ef8c6407c14395b86))

## [1.2.66](https://github.com/appium/appium-chromium-driver/compare/v1.2.65...v1.2.66) (2023-12-20)


### Bug Fixes

* **deps:** update dependency appium-chromedriver to v5.6.27 ([983e663](https://github.com/appium/appium-chromium-driver/commit/983e66333af3f9f97d2b0c445fa92a07b822dbe1))

## [1.2.65](https://github.com/appium/appium-chromium-driver/compare/v1.2.64...v1.2.65) (2023-12-19)


### Miscellaneous Chores

* **workflows:** update actions/setup-node digest to b39b52d ([21af1df](https://github.com/appium/appium-chromium-driver/commit/21af1df7910c9e0a635be777c609ff748e8ff7af))

## [1.2.64](https://github.com/appium/appium-chromium-driver/compare/v1.2.63...v1.2.64) (2023-12-18)


### Miscellaneous Chores

* **deps:** update dependency @types/node to v20.10.5 ([1e380fa](https://github.com/appium/appium-chromium-driver/commit/1e380fa1f6d74472e91cbb9412210482fda864da))

## [1.2.63](https://github.com/appium/appium-chromium-driver/compare/v1.2.62...v1.2.63) (2023-12-16)


### Miscellaneous Chores

* **deps:** update dependency eslint to v8.56.0 ([3e19bf6](https://github.com/appium/appium-chromium-driver/commit/3e19bf6c5328e2d10c2685b16beeedffa1818745))

## [1.2.62](https://github.com/appium/appium-chromium-driver/compare/v1.2.61...v1.2.62) (2023-12-12)


### Miscellaneous Chores

* **deps:** update dependency semantic-release to v22.0.12 ([c81d16e](https://github.com/appium/appium-chromium-driver/commit/c81d16ea82b083443f866456d5c596bc1ae1dd6f))

## [1.2.61](https://github.com/appium/appium-chromium-driver/compare/v1.2.60...v1.2.61) (2023-12-09)


### Miscellaneous Chores

* **deps:** update dependency typescript to v5.3.3 ([6816975](https://github.com/appium/appium-chromium-driver/commit/6816975539255cf72f4deaf2b37c1a442aee3d99))

## [1.2.60](https://github.com/appium/appium-chromium-driver/compare/v1.2.59...v1.2.60) (2023-12-09)


### Miscellaneous Chores

* **deps:** update dependency ts-node to v10.9.2 ([43b4634](https://github.com/appium/appium-chromium-driver/commit/43b46342c29ce36ea0b8853407708aab402d8e04))

## [1.2.59](https://github.com/appium/appium-chromium-driver/compare/v1.2.58...v1.2.59) (2023-12-07)


### Bug Fixes

* **deps:** update dependency appium-chromedriver to v5.6.26 ([4e8f82b](https://github.com/appium/appium-chromium-driver/commit/4e8f82b2092ab4dd90a645c5bd482c9f06f48a13))

## [1.2.58](https://github.com/appium/appium-chromium-driver/compare/v1.2.57...v1.2.58) (2023-12-07)


### Miscellaneous Chores

* **deps:** update dependency @types/node to v20.10.4 ([bed20a6](https://github.com/appium/appium-chromium-driver/commit/bed20a6dc437adb29e90afddd56dfc8fb3acb79b))

## [1.2.57](https://github.com/appium/appium-chromium-driver/compare/v1.2.56...v1.2.57) (2023-12-07)


### Miscellaneous Chores

* **deps:** update dependency semantic-release to v22.0.10 ([91f7128](https://github.com/appium/appium-chromium-driver/commit/91f7128f27e31704dc519eafab36b833028b705b))
* **deps:** update npm to v10.2.5 ([e7b06b6](https://github.com/appium/appium-chromium-driver/commit/e7b06b6fab1d66446cf962639cad657a6e176954))

## [1.2.56](https://github.com/appium/appium-chromium-driver/compare/v1.2.55...v1.2.56) (2023-12-05)


### Miscellaneous Chores

* **deps:** update dependency semantic-release to v22.0.9 ([df7eb47](https://github.com/appium/appium-chromium-driver/commit/df7eb47b0f894267d8e0b2a922ba07a12355f19e))

## [1.2.55](https://github.com/appium/appium-chromium-driver/compare/v1.2.54...v1.2.55) (2023-12-05)


### Miscellaneous Chores

* **deps:** update dependency @appium/types to v0.14.3 ([0db4a90](https://github.com/appium/appium-chromium-driver/commit/0db4a907e87cdaa8eba06edabf3bd0adfc9e276b))

## [1.2.54](https://github.com/appium/appium-chromium-driver/compare/v1.2.53...v1.2.54) (2023-12-04)


### Miscellaneous Chores

* **deps:** update dependency @types/node to v20.10.3 ([298dc78](https://github.com/appium/appium-chromium-driver/commit/298dc78e91666c45775bc5f6aa53156799d4445d))
* **deps:** update dependency eslint to v8.55.0 ([9fd759a](https://github.com/appium/appium-chromium-driver/commit/9fd759a3136023cb9559380ea790c71f378ceff4))

## [1.2.53](https://github.com/appium/appium-chromium-driver/compare/v1.2.52...v1.2.53) (2023-12-02)


### Miscellaneous Chores

* **deps:** update dependency @types/node to v20.10.2 ([72bb47b](https://github.com/appium/appium-chromium-driver/commit/72bb47bc7aafa144821e3bb278f9ff5b1cd7bb4e))

## [1.2.52](https://github.com/appium/appium-chromium-driver/compare/v1.2.51...v1.2.52) (2023-12-02)


### Miscellaneous Chores

* update build.yml ([#220](https://github.com/appium/appium-chromium-driver/issues/220)) ([4c8a97f](https://github.com/appium/appium-chromium-driver/commit/4c8a97f05a5228a5915a2587699c8a1ed41aa282))

## [1.2.51](https://github.com/appium/appium-chromium-driver/compare/v1.2.50...v1.2.51) (2023-11-30)


### Miscellaneous Chores

* **deps:** update dependency @types/node to v20.10.1 ([2989718](https://github.com/appium/appium-chromium-driver/commit/2989718be9c58dc8b8190367027853413d19ee19))

## [1.2.50](https://github.com/appium/appium-chromium-driver/compare/v1.2.49...v1.2.50) (2023-11-24)


### Miscellaneous Chores

* **deps:** update dependency @types/node to v20.10.0 ([fe581ac](https://github.com/appium/appium-chromium-driver/commit/fe581ac0e0e205772976295ce95402a55bc2fc52))

## [1.2.49](https://github.com/appium/appium-chromium-driver/compare/v1.2.48...v1.2.49) (2023-11-24)


### Miscellaneous Chores

* **deps:** update dependency @types/node to v20.9.5 ([47d2374](https://github.com/appium/appium-chromium-driver/commit/47d23745976b3c57e23deea84a5b669a31520c11))

## [1.2.48](https://github.com/appium/appium-chromium-driver/compare/v1.2.47...v1.2.48) (2023-11-22)


### Miscellaneous Chores

* **deps:** update definitelytyped ([0fe5e1d](https://github.com/appium/appium-chromium-driver/commit/0fe5e1d4447c56690d0753c0034f059ac61f6ab5))

## [1.2.47](https://github.com/appium/appium-chromium-driver/compare/v1.2.46...v1.2.47) (2023-11-21)


### Miscellaneous Chores

* **deps:** update definitelytyped ([8121fc6](https://github.com/appium/appium-chromium-driver/commit/8121fc6f87cf86cb44081b9ae3d4d9f3d0751af4))

## [1.2.46](https://github.com/appium/appium-chromium-driver/compare/v1.2.45...v1.2.46) (2023-11-19)


### Miscellaneous Chores

* **deps:** update dependency @types/node to v20.9.2 ([9e3df92](https://github.com/appium/appium-chromium-driver/commit/9e3df92e8932f201f2cd99ed6ab148f0500ac1b4))

## [1.2.45](https://github.com/appium/appium-chromium-driver/compare/v1.2.44...v1.2.45) (2023-11-18)


### Miscellaneous Chores

* **deps:** update dependency eslint to v8.54.0 ([ae3abd8](https://github.com/appium/appium-chromium-driver/commit/ae3abd81c6e61a76aa1025f1a74fc02d05318615))

## [1.2.44](https://github.com/appium/appium-chromium-driver/compare/v1.2.43...v1.2.44) (2023-11-17)


### Miscellaneous Chores

* **deps:** update dependency semantic-release to v22.0.8 ([8bf9ecf](https://github.com/appium/appium-chromium-driver/commit/8bf9ecf3d592eb87f247543c925a658b04140b78))

## [1.2.43](https://github.com/appium/appium-chromium-driver/compare/v1.2.42...v1.2.43) (2023-11-17)


### Miscellaneous Chores

* **deps:** update dependency @types/node to v20.9.1 ([8f08e8a](https://github.com/appium/appium-chromium-driver/commit/8f08e8ab40135a21df7877c018408a40768148a7))

## [1.2.42](https://github.com/appium/appium-chromium-driver/compare/v1.2.41...v1.2.42) (2023-11-16)


### Miscellaneous Chores

* **deps:** update npm to v10.2.4 ([cb93916](https://github.com/appium/appium-chromium-driver/commit/cb93916c4d6be6de559dd972ceeb5d12a29f223d))

## [1.2.41](https://github.com/appium/appium-chromium-driver/compare/v1.2.40...v1.2.41) (2023-11-15)


### Miscellaneous Chores

* **deps:** update dependency @appium/types to v0.14.2 ([434b194](https://github.com/appium/appium-chromium-driver/commit/434b194b47119cefb917e332ff0cc4003faedc27))

## [1.2.40](https://github.com/appium/appium-chromium-driver/compare/v1.2.39...v1.2.40) (2023-11-11)


### Bug Fixes

* **deps:** update dependency appium-chromedriver to v5.6.24 ([1cfffe0](https://github.com/appium/appium-chromium-driver/commit/1cfffe0fb9d00877ebc0d0921bec544aa456ead4))

## [1.2.39](https://github.com/appium/appium-chromium-driver/compare/v1.2.38...v1.2.39) (2023-11-08)


### Miscellaneous Chores

* use omit to prune dev and peer ([#205](https://github.com/appium/appium-chromium-driver/issues/205)) ([de29b16](https://github.com/appium/appium-chromium-driver/commit/de29b16132581d80823f44afdea3575f52c4fc64))

## [1.2.38](https://github.com/appium/appium-chromium-driver/compare/v1.2.37...v1.2.38) (2023-11-08)


### Miscellaneous Chores

* **deps:** update dependency @types/node to v20.9.0 ([a96b9ce](https://github.com/appium/appium-chromium-driver/commit/a96b9ce39a93c3660fceea4a61eee6df65215d62))

## [1.2.37](https://github.com/appium/appium-chromium-driver/compare/v1.2.36...v1.2.37) (2023-11-08)


### Miscellaneous Chores

* **deps:** update definitelytyped ([df75f45](https://github.com/appium/appium-chromium-driver/commit/df75f450794c1d2d43991d47b3bdf3deb6331b79))

## [1.2.36](https://github.com/appium/appium-chromium-driver/compare/v1.2.35...v1.2.36) (2023-11-07)


### Bug Fixes

* **deps:** update dependency appium-chromedriver to v5.6.23 ([e6f7fec](https://github.com/appium/appium-chromium-driver/commit/e6f7fec582ecc800b296203105912fde39190c1a))

## [1.2.35](https://github.com/appium/appium-chromium-driver/compare/v1.2.34...v1.2.35) (2023-11-07)


### Miscellaneous Chores

* **deps:** update dependency semantic-release to v22.0.7 ([ef7285b](https://github.com/appium/appium-chromium-driver/commit/ef7285be00e39f114d0f16f08314d49c04bac0d7))

## [1.2.34](https://github.com/appium/appium-chromium-driver/compare/v1.2.33...v1.2.34) (2023-11-07)


### Miscellaneous Chores

* **deps:** update dependency @types/chai-as-promised to v7.1.8 ([2727759](https://github.com/appium/appium-chromium-driver/commit/2727759cc7840160d95853031b1d9ea652ac904d))

## [1.2.33](https://github.com/appium/appium-chromium-driver/compare/v1.2.32...v1.2.33) (2023-11-04)


### Miscellaneous Chores

* **deps:** update dependency eslint to v8.53.0 ([16e853c](https://github.com/appium/appium-chromium-driver/commit/16e853c8ebc4a4f0efd653fc5c104d6993ed65e0))

## [1.2.32](https://github.com/appium/appium-chromium-driver/compare/v1.2.31...v1.2.32) (2023-11-03)


### Miscellaneous Chores

* **deps:** update npm to v10.2.3 ([821b000](https://github.com/appium/appium-chromium-driver/commit/821b000a4b640563eff600b317167304beb66a42))

## [1.2.31](https://github.com/appium/appium-chromium-driver/compare/v1.2.30...v1.2.31) (2023-11-02)


### Bug Fixes

* **deps:** update dependency appium-chromedriver to v5.6.22 ([237c9d0](https://github.com/appium/appium-chromium-driver/commit/237c9d0e0860b4c296c4f6464dc151996a42eb85))

## [1.2.30](https://github.com/appium/appium-chromium-driver/compare/v1.2.29...v1.2.30) (2023-11-01)


### Bug Fixes

* **deps:** update dependency appium-chromedriver to v5.6.21 ([64062b4](https://github.com/appium/appium-chromium-driver/commit/64062b444cb5cb8727489da6a8901c3a9e83abd4))

## [1.2.29](https://github.com/appium/appium-chromium-driver/compare/v1.2.28...v1.2.29) (2023-11-01)


### Miscellaneous Chores

* **deps:** update npm to v10.2.2 ([c9c3cd1](https://github.com/appium/appium-chromium-driver/commit/c9c3cd15fd3f8dc424dc119f1e4ffb2052694bc9))

## [1.2.28](https://github.com/appium/appium-chromium-driver/compare/v1.2.27...v1.2.28) (2023-10-31)


### Miscellaneous Chores

* **deps:** update dependency @types/node to v20.8.10 ([34482b0](https://github.com/appium/appium-chromium-driver/commit/34482b0db2b73d4350b4bb1ffcb394c0c960be62))

## [1.2.27](https://github.com/appium/appium-chromium-driver/compare/v1.2.26...v1.2.27) (2023-10-31)


### Bug Fixes

* **deps:** update dependency appium-chromedriver to v5.6.20 ([6db45fd](https://github.com/appium/appium-chromium-driver/commit/6db45fda9d322c54442bdfd3bc5e8dd60079bec7))


### Miscellaneous Chores

* **deps:** update dependency @types/node to v20 ([#188](https://github.com/appium/appium-chromium-driver/issues/188)) ([fc05c8b](https://github.com/appium/appium-chromium-driver/commit/fc05c8b613cdfaa5c7dda8f137fa2ce7eb5dcc4e))
* **deps:** update dependency @types/node to v20.8.9 ([0c62b01](https://github.com/appium/appium-chromium-driver/commit/0c62b015208d7d35d87dc3d5fdd14a39ec6df052))
* **deps:** update dependency semantic-release to v22.0.6 ([#193](https://github.com/appium/appium-chromium-driver/issues/193)) ([1c3bbcf](https://github.com/appium/appium-chromium-driver/commit/1c3bbcf0e4ba98aa0fba0acb42d91f664da0d76f))

## [1.2.26](https://github.com/appium/appium-chromium-driver/compare/v1.2.25...v1.2.26) (2023-10-25)


### Miscellaneous Chores

* **deps:** update dependency semantic-release to v22 ([#156](https://github.com/appium/appium-chromium-driver/issues/156)) ([9445ced](https://github.com/appium/appium-chromium-driver/commit/9445cedb06b461fe394091484c7786a2b550417e))

## [1.2.25](https://github.com/appium/appium-chromium-driver/compare/v1.2.24...v1.2.25) (2023-10-25)


### Miscellaneous Chores

* **workflows:** update actions/setup-node action to v4 ([#189](https://github.com/appium/appium-chromium-driver/issues/189)) ([4233c0a](https://github.com/appium/appium-chromium-driver/commit/4233c0a0835f07abbfb78d26a0b107155de263d5))

## [1.2.24](https://github.com/appium/appium-chromium-driver/compare/v1.2.23...v1.2.24) (2023-10-24)


### Miscellaneous Chores

* **deps:** update dependency eslint to v8.52.0 ([256a085](https://github.com/appium/appium-chromium-driver/commit/256a0850be876e85c13741bcdaebbe29c623a3b7))

## [1.2.23](https://github.com/appium/appium-chromium-driver/compare/v1.2.22...v1.2.23) (2023-10-24)


### Bug Fixes

* **deps:** update dependency appium-chromedriver to v5.6.19 ([f312055](https://github.com/appium/appium-chromium-driver/commit/f312055b20bbb67bac23b34c6cbd8044f8066be8))

## [1.2.22](https://github.com/appium/appium-chromium-driver/compare/v1.2.21...v1.2.22) (2023-10-24)


### Miscellaneous Chores

* **workflows:** update actions/setup-node digest to 1a4442c ([c47727b](https://github.com/appium/appium-chromium-driver/commit/c47727b0fff5f300a5657587f45caae4bc761162))

## [1.2.21](https://github.com/appium/appium-chromium-driver/compare/v1.2.20...v1.2.21) (2023-10-20)


### Miscellaneous Chores

* **deps:** update dependency @appium/types to v0.14.1 ([4415ad9](https://github.com/appium/appium-chromium-driver/commit/4415ad948cd7b902ea78e550db3687a4f21b3738))

## [1.2.20](https://github.com/appium/appium-chromium-driver/compare/v1.2.19...v1.2.20) (2023-10-20)


### Bug Fixes

* **deps:** update dependency appium-chromedriver to v5.6.18 ([#183](https://github.com/appium/appium-chromium-driver/issues/183)) ([0e949bf](https://github.com/appium/appium-chromium-driver/commit/0e949bf41185615605812411669a4a192bfe1465))

## [1.2.19](https://github.com/appium/appium-chromium-driver/compare/v1.2.18...v1.2.19) (2023-10-20)


### Miscellaneous Chores

* **deps:** update definitelytyped ([294ce02](https://github.com/appium/appium-chromium-driver/commit/294ce021057c8b6ef8cf114164735b6e122524b9))
* **deps:** update dependency @appium/types to v0.14.0 ([#180](https://github.com/appium/appium-chromium-driver/issues/180)) ([0285adf](https://github.com/appium/appium-chromium-driver/commit/0285adfd5e86a52003010566d0b0fd2371e363c6))
* **workflows:** update actions/checkout digest to b4ffde6 ([98a2b73](https://github.com/appium/appium-chromium-driver/commit/98a2b736e7a2cd4b33ac255ad3b4478f7f3f7ab1))

## [1.2.18](https://github.com/appium/appium-chromium-driver/compare/v1.2.17...v1.2.18) (2023-10-19)


### Miscellaneous Chores

* **deps:** update dependency @appium/eslint-config-appium to v8.0.5 ([1bee558](https://github.com/appium/appium-chromium-driver/commit/1bee55801ba52abbb1230ae71066f5e7af370ebc))

## [1.2.17](https://github.com/appium/appium-chromium-driver/compare/v1.2.16...v1.2.17) (2023-10-18)


### Bug Fixes

* **deps:** update dependency appium-chromedriver to v5.6.14 ([a1109b9](https://github.com/appium/appium-chromium-driver/commit/a1109b9415bd35de655b7b5affa66c365eec9325))

## [1.2.16](https://github.com/appium/appium-chromium-driver/compare/v1.2.15...v1.2.16) (2023-10-13)


### Miscellaneous Chores

* **deps:** update definitelytyped ([b955f18](https://github.com/appium/appium-chromium-driver/commit/b955f1852450e48aaac11fec53ee5dcdc9323856))

## [1.2.15](https://github.com/appium/appium-chromium-driver/compare/v1.2.14...v1.2.15) (2023-10-11)


### Bug Fixes

* **deps:** update dependency appium-chromedriver to v5.6.13 ([918053d](https://github.com/appium/appium-chromium-driver/commit/918053df325f8b1150d6e2f1f009dbaaff4d9698))

## [1.2.14](https://github.com/appium/appium-chromium-driver/compare/v1.2.13...v1.2.14) (2023-10-10)


### Miscellaneous Chores

* **deps:** update definitelytyped ([e4e619e](https://github.com/appium/appium-chromium-driver/commit/e4e619efe043f0f7239031714851fa483ca7867f))

## [1.2.13](https://github.com/appium/appium-chromium-driver/compare/v1.2.12...v1.2.13) (2023-10-07)


### Miscellaneous Chores

* **deps:** update npm to v9.9.0 ([8520627](https://github.com/appium/appium-chromium-driver/commit/85206278c2188db312b1c4ed18c8ccafeb16bf02))

## [1.2.12](https://github.com/appium/appium-chromium-driver/compare/v1.2.11...v1.2.12) (2023-10-07)


### Miscellaneous Chores

* **deps:** update dependency webdriverio to v7.33.0 ([93bb37b](https://github.com/appium/appium-chromium-driver/commit/93bb37b28ae1bc736ad80218896f9e9f517b55f5))

## [1.2.11](https://github.com/appium/appium-chromium-driver/compare/v1.2.10...v1.2.11) (2023-10-07)


### Miscellaneous Chores

* **deps:** update dependency @types/node to v18.18.4 ([9fa0464](https://github.com/appium/appium-chromium-driver/commit/9fa04648d5d2feb17cb137496b218261cec97ad1))

## [1.2.10](https://github.com/appium/appium-chromium-driver/compare/v1.2.9...v1.2.10) (2023-10-07)


### Miscellaneous Chores

* **deps:** update dependency eslint to v8.51.0 ([08fe017](https://github.com/appium/appium-chromium-driver/commit/08fe017cf25c0964f3d95aa467c49774c6b0478e))

## [1.2.9](https://github.com/appium/appium-chromium-driver/compare/v1.2.8...v1.2.9) (2023-10-05)


### Bug Fixes

* **deps:** update dependency appium-chromedriver to v5.6.12 ([f536ff1](https://github.com/appium/appium-chromium-driver/commit/f536ff15d3e339c9a81533d9e5afb480cf5077b3))

## [1.2.8](https://github.com/appium/appium-chromium-driver/compare/v1.2.7...v1.2.8) (2023-10-03)


### Miscellaneous Chores

* **deps:** update dependency @types/node to v18.18.3 ([c9e02ce](https://github.com/appium/appium-chromium-driver/commit/c9e02ce6e18dd82560947567b93c778132024027))
* **deps:** update dependency chai to v4.3.10 ([3ae0819](https://github.com/appium/appium-chromium-driver/commit/3ae0819ce211feb291528925dd7450407bec1917))

## [1.2.7](https://github.com/appium/appium-chromium-driver/compare/v1.2.6...v1.2.7) (2023-09-29)


### Miscellaneous Chores

* **deps:** update dependency @types/node to v18.18.1 ([7cdd76c](https://github.com/appium/appium-chromium-driver/commit/7cdd76c5519e0e132847a1148da6d85113d8deb2))

## [1.2.6](https://github.com/appium/appium-chromium-driver/compare/v1.2.5...v1.2.6) (2023-09-27)


### Miscellaneous Chores

* **deps:** update dependency @types/mocha to v10.0.2 ([676cc6c](https://github.com/appium/appium-chromium-driver/commit/676cc6c20dd81e83e49bc037cff00d494b9473d8))

## [1.2.5](https://github.com/appium/appium-chromium-driver/compare/v1.2.4...v1.2.5) (2023-09-27)


### Miscellaneous Chores

* **deps:** update dependency rimraf to v5.0.5 ([f66032f](https://github.com/appium/appium-chromium-driver/commit/f66032fbc815bcb95aeb336c6a5f9687d544de88))

## [1.2.4](https://github.com/appium/appium-chromium-driver/compare/v1.2.3...v1.2.4) (2023-09-24)


### Bug Fixes

* release package ([#163](https://github.com/appium/appium-chromium-driver/issues/163)) ([bc91e45](https://github.com/appium/appium-chromium-driver/commit/bc91e45e5bb9e40fe676691df3276fc635556340))


### Miscellaneous Chores

* **deps:** update dependency @types/node to v18.17.19 ([775480a](https://github.com/appium/appium-chromium-driver/commit/775480ac2fc36f287445f327061b492b9c5b1fc9))

## [1.2.3](https://github.com/appium/appium-chromium-driver/compare/v1.2.2...v1.2.3) (2023-09-23)


### Miscellaneous Chores

* **workflows:** update actions/checkout digest to 8ade135 ([3ee4a88](https://github.com/appium/appium-chromium-driver/commit/3ee4a88a6f36a8cf833b9c9fc9a33504aa46aa46))

## [1.2.2](https://github.com/appium/appium-chromium-driver/compare/v1.2.1...v1.2.2) (2023-09-23)


### Miscellaneous Chores

* **deps:** update dependency eslint to v8.50.0 ([7299f93](https://github.com/appium/appium-chromium-driver/commit/7299f93e873397a6a54a955cfa34eacad02e8e28))

## [1.2.1](https://github.com/appium/appium-chromium-driver/compare/v1.2.0...v1.2.1) (2023-09-22)


### Bug Fixes

* **deps:** update dependency appium-chromedriver to v5.6.11 ([#160](https://github.com/appium/appium-chromium-driver/issues/160)) ([05f9f5b](https://github.com/appium/appium-chromium-driver/commit/05f9f5b3120bf05bf6c719d759fc17646cdd29f2))

## [1.2.0](https://github.com/appium/appium-chromium-driver/compare/v1.1.59...v1.2.0) (2023-09-20)


### Features

* add mac as an option for platformNames ([#158](https://github.com/appium/appium-chromium-driver/issues/158)) ([046c98a](https://github.com/appium/appium-chromium-driver/commit/046c98ab8f16a7e05af37ebccbc6d3f7e3189cdd))

## [1.1.59](https://github.com/appium/appium-chromium-driver/compare/v1.1.58...v1.1.59) (2023-09-18)


### Bug Fixes

* **deps:** update dependency appium-chromedriver to v5.6.10 ([#157](https://github.com/appium/appium-chromium-driver/issues/157)) ([18d414c](https://github.com/appium/appium-chromium-driver/commit/18d414cce1497e794932b67cbe948bea510a9bd1))

## [1.1.58](https://github.com/appium/appium-chromium-driver/compare/v1.1.57...v1.1.58) (2023-09-16)


### Miscellaneous Chores

* **deps:** update definitelytyped ([9b85391](https://github.com/appium/appium-chromium-driver/commit/9b853918573edc1747b6be2cac6d4a0cd9e070d9))
* **deps:** update dependency @types/node to v18.17.17 ([dfe012d](https://github.com/appium/appium-chromium-driver/commit/dfe012d9f44bd1d065bd3c05dc0e1a2103b99830))
* **deps:** update dependency semantic-release to v21.1.2 ([9a1a5c7](https://github.com/appium/appium-chromium-driver/commit/9a1a5c728a865fdaf0fc7d461582611f3e12c724))

## [1.1.57](https://github.com/appium/appium-chromium-driver/compare/v1.1.56...v1.1.57) (2023-09-13)


### Miscellaneous Chores

* **workflows:** update actions/checkout action to v4 ([#148](https://github.com/appium/appium-chromium-driver/issues/148)) ([0cd0287](https://github.com/appium/appium-chromium-driver/commit/0cd02877f259e55813b3c39b701767ced277739c))

## [1.1.56](https://github.com/appium/appium-chromium-driver/compare/v1.1.55...v1.1.56) (2023-09-13)


### Bug Fixes

* **deps:** update dependency appium-chromedriver to v5.6.9 ([a594e58](https://github.com/appium/appium-chromium-driver/commit/a594e5800ff8c1a9033008665350c28dadfa31ca))

## [1.1.55](https://github.com/appium/appium-chromium-driver/compare/v1.1.54...v1.1.55) (2023-09-09)


### Miscellaneous Chores

* **deps:** update dependency eslint to v8.49.0 ([2047f9f](https://github.com/appium/appium-chromium-driver/commit/2047f9f2b863533c4c556f802c52a6c9a96c3e41))

## [1.1.54](https://github.com/appium/appium-chromium-driver/compare/v1.1.53...v1.1.54) (2023-09-09)


### Miscellaneous Chores

* **deps:** update definitelytyped ([aeb0886](https://github.com/appium/appium-chromium-driver/commit/aeb08869c30f55fd068c6c16bffbf82dab8f1cb3))

## [1.1.53](https://github.com/appium/appium-chromium-driver/compare/v1.1.52...v1.1.53) (2023-09-09)


### Miscellaneous Chores

* **deps:** update dependency conventional-changelog-conventionalcommits to v7.0.2 ([75cdae0](https://github.com/appium/appium-chromium-driver/commit/75cdae01436c2d7c0408a1305c8504e7c5b3b24d))

## [1.1.52](https://github.com/appium/appium-chromium-driver/compare/v1.1.51...v1.1.52) (2023-08-30)


### Bug Fixes

* **deps:** update dependency appium-chromedriver to v5.6.8 ([b7e21c0](https://github.com/appium/appium-chromium-driver/commit/b7e21c0fe3e1d13b26f666c096a06ad8aa1cc79b))


### Miscellaneous Chores

* **deps:** update dependency rimraf to v5 ([#77](https://github.com/appium/appium-chromium-driver/issues/77)) ([73f98f3](https://github.com/appium/appium-chromium-driver/commit/73f98f3a0602e2698a2d5664b1c97c64b5f45b7c))

## [1.1.51](https://github.com/appium/appium-chromium-driver/compare/v1.1.50...v1.1.51) (2023-08-28)


### Miscellaneous Chores

* **deps:** update dependency eslint to v8.48.0 ([e7eeb78](https://github.com/appium/appium-chromium-driver/commit/e7eeb7818f37df9bbf4ea7f8a6ecc10401ee3d6b))

## [1.1.50](https://github.com/appium/appium-chromium-driver/compare/v1.1.49...v1.1.50) (2023-08-28)


### Miscellaneous Chores

* **deps:** update dependency @types/node to v18.17.12 ([#138](https://github.com/appium/appium-chromium-driver/issues/138)) ([b43b326](https://github.com/appium/appium-chromium-driver/commit/b43b326b4434a435a8851b15379e3c326c099f26))
* **deps:** update dependency conventional-changelog-conventionalcommits to v7 ([#144](https://github.com/appium/appium-chromium-driver/issues/144)) ([6d973de](https://github.com/appium/appium-chromium-driver/commit/6d973dec0fc62e9482be6759969f30d7ff32b839))

## [1.1.49](https://github.com/appium/appium-chromium-driver/compare/v1.1.48...v1.1.49) (2023-08-25)


### Bug Fixes

* **deps:** update dependency appium-chromedriver to v5.6.6 ([#141](https://github.com/appium/appium-chromium-driver/issues/141)) ([0bacc86](https://github.com/appium/appium-chromium-driver/commit/0bacc86c8c5360c0151caf14b19a78aea28a38b6))

## [1.1.48](https://github.com/appium/appium-chromium-driver/compare/v1.1.47...v1.1.48) (2023-08-25)


### Miscellaneous Chores

* **deps:** pin dependency semantic-release to 21.1.1 ([#139](https://github.com/appium/appium-chromium-driver/issues/139)) ([2ca9306](https://github.com/appium/appium-chromium-driver/commit/2ca9306ba3b5d110a306d8011ceaa668eeb6fed6))
* **deps:** update dependency chai to v4.3.8 ([d7a94e6](https://github.com/appium/appium-chromium-driver/commit/d7a94e62ac340010973af1785d109909b577229f))
* **deps:** update dependency typescript to v5.2.2 ([#142](https://github.com/appium/appium-chromium-driver/issues/142)) ([f8c969c](https://github.com/appium/appium-chromium-driver/commit/f8c969c4b41258f693d42a1a96b363cc13ad3827))
* **workflows:** update actions/checkout digest to f43a0e5 ([#137](https://github.com/appium/appium-chromium-driver/issues/137)) ([3864061](https://github.com/appium/appium-chromium-driver/commit/3864061188aeae6676b97bb5e602f60d3e763ac8))

## [1.1.47](https://github.com/appium/appium-chromium-driver/compare/v1.1.46...v1.1.47) (2023-08-25)


### Miscellaneous Chores

* bump semantics releases ([#136](https://github.com/appium/appium-chromium-driver/issues/136)) ([f611bf2](https://github.com/appium/appium-chromium-driver/commit/f611bf226b6e275b2de550249179aeb03a65f276))

## [1.1.46](https://github.com/appium/appium-chromium-driver/compare/v1.1.45...v1.1.46) (2023-08-24)


### Miscellaneous Chores

* **deps:** update dependency @tsconfig/node14 to v14 ([#110](https://github.com/appium/appium-chromium-driver/issues/110)) ([21f8a3e](https://github.com/appium/appium-chromium-driver/commit/21f8a3e8bd291067b4afe0e1b9c18b8dc7352e99))
* **deps:** update dependency @types/node to v18.17.9 ([#134](https://github.com/appium/appium-chromium-driver/issues/134)) ([dab1a2a](https://github.com/appium/appium-chromium-driver/commit/dab1a2acf29f00b9e356dd5b986850f85b46965e))

## [1.1.45](https://github.com/appium/appium-chromium-driver/compare/v1.1.44...v1.1.45) (2023-08-24)


### Miscellaneous Chores

* **deps:** update dependency @appium/types to v0.13.4 ([#132](https://github.com/appium/appium-chromium-driver/issues/132)) ([7228356](https://github.com/appium/appium-chromium-driver/commit/7228356f95015afd3f59efc763a4953fe8294070))

## [1.1.44](https://github.com/appium/appium-chromium-driver/compare/v1.1.43...v1.1.44) (2023-08-23)


### Bug Fixes

* **deps:** update dependency appium-chromedriver to v5.6.5 ([#133](https://github.com/appium/appium-chromium-driver/issues/133)) ([e8ad0d7](https://github.com/appium/appium-chromium-driver/commit/e8ad0d77e2299f6de26b7fe90bf2a25be7ede84b))

## [1.1.43](https://github.com/appium/appium-chromium-driver/compare/v1.1.42...v1.1.43) (2023-08-22)


### Miscellaneous Chores

* **deps:** update dependency webdriverio to v7.32.4 ([b27e3ff](https://github.com/appium/appium-chromium-driver/commit/b27e3ffd5537593190893c1c6e3935510ad801d0))
* **workflows:** update actions/setup-node digest to 5e21ff4 ([fc79b61](https://github.com/appium/appium-chromium-driver/commit/fc79b6152415d2db0f345d97630c93cb43141018))

## [1.1.42](https://github.com/appium/appium-chromium-driver/compare/v1.1.41...v1.1.42) (2023-08-16)


### Miscellaneous Chores

* **deps:** update dependency eslint to v8.47.0 ([c89d974](https://github.com/appium/appium-chromium-driver/commit/c89d97425375717d8ecc7796eeec96957c6482fe))

## [1.1.41](https://github.com/appium/appium-chromium-driver/compare/v1.1.40...v1.1.41) (2023-08-16)


### Bug Fixes

* **deps:** update dependency appium-chromedriver to v5.6.4 ([03e5c4a](https://github.com/appium/appium-chromium-driver/commit/03e5c4ad8657e153e4a1137eaf26ccd514301aec))

## [1.1.40](https://github.com/appium/appium-chromium-driver/compare/v1.1.39...v1.1.40) (2023-08-15)


### Bug Fixes

* **deps:** update dependency appium-chromedriver to v5.6.3 ([#129](https://github.com/appium/appium-chromium-driver/issues/129)) ([29b10ae](https://github.com/appium/appium-chromium-driver/commit/29b10aef6f9144432e4bcf4b7f59b2d58486132b))


### Miscellaneous Chores

* **deps:** update dependency @types/node to v18.17.5 ([85df008](https://github.com/appium/appium-chromium-driver/commit/85df008cbf2f3a0e5b9620602ed694d549c932b9))
* **workflows:** update actions/setup-node digest to bea5baf ([#128](https://github.com/appium/appium-chromium-driver/issues/128)) ([7f58935](https://github.com/appium/appium-chromium-driver/commit/7f5893556d18fcaabcca1e895aa9d61738c20289))

## [1.1.39](https://github.com/appium/appium-chromium-driver/compare/v1.1.38...v1.1.39) (2023-08-09)


### Bug Fixes

* **deps:** update dependency appium-chromedriver to v5.6.2 ([d2e9070](https://github.com/appium/appium-chromium-driver/commit/d2e9070a922be4fd5b2dec3e8ff7d3ee1fc34028))


### Miscellaneous Chores

* **deps:** update dependency @types/node to v18.17.4 ([e9bef42](https://github.com/appium/appium-chromium-driver/commit/e9bef4252a3497ac1fbf110758bee800081e5ecf))

## [1.1.38](https://github.com/appium/appium-chromium-driver/compare/v1.1.37...v1.1.38) (2023-08-04)


### Miscellaneous Chores

* **deps:** update dependency @appium/types to v0.13.2 ([f56cef1](https://github.com/appium/appium-chromium-driver/commit/f56cef1245c9a3f18876aea8203aabc25bf2bb0e))

## [1.1.37](https://github.com/appium/appium-chromium-driver/compare/v1.1.36...v1.1.37) (2023-08-04)


### Miscellaneous Chores

* **deps:** update dependency eslint to v8.46.0 ([6c36db7](https://github.com/appium/appium-chromium-driver/commit/6c36db7ea04cad8a2e640d310958705b70d45f2c))

## [1.1.36](https://github.com/appium/appium-chromium-driver/compare/v1.1.35...v1.1.36) (2023-08-04)


### Bug Fixes

* **deps:** update dependency appium-chromedriver to v5.5.3 ([5606526](https://github.com/appium/appium-chromium-driver/commit/5606526f1dd30b81b252959e48b262141fa8b5a9))


### Miscellaneous Chores

* **deps:** update dependency @types/node to v18.16.20 ([bbf09c5](https://github.com/appium/appium-chromium-driver/commit/bbf09c5b10b0e21117a884aeecb269bf5a68774a))

## [1.1.35](https://github.com/appium/appium-chromium-driver/compare/v1.1.34...v1.1.35) (2023-08-03)


### Bug Fixes

* Cannot find module '@appium/types' ([#118](https://github.com/appium/appium-chromium-driver/issues/118)) ([e9783b4](https://github.com/appium/appium-chromium-driver/commit/e9783b4177fda092b1079f8d362929b2eee1be20))

## [1.1.34](https://github.com/appium/appium-chromium-driver/compare/v1.1.33...v1.1.34) (2023-08-03)


### Miscellaneous Chores

* **deps:** update dependency webdriverio to v7.32.3 ([de9368e](https://github.com/appium/appium-chromium-driver/commit/de9368e195b9455f9568118188e3243d1dcdfa73))

## [1.1.33](https://github.com/appium/appium-chromium-driver/compare/v1.1.32...v1.1.33) (2023-08-02)


### Miscellaneous Chores

* **deps:** update dependency @appium/eslint-config-appium to v8.0.4 ([e98e825](https://github.com/appium/appium-chromium-driver/commit/e98e8254bd6ef65bd4094a74b145c5d818b544ff))

## [1.1.32](https://github.com/appium/appium-chromium-driver/compare/v1.1.31...v1.1.32) (2023-08-02)


### Miscellaneous Chores

* **workflows:** update actions/setup-node digest to e33196f ([b421bd4](https://github.com/appium/appium-chromium-driver/commit/b421bd40a7695df54f58189ec0c7459382f42b8f))

## [1.1.31](https://github.com/appium/appium-chromium-driver/compare/v1.1.30...v1.1.31) (2023-07-01)


### Bug Fixes

* **deps:** update dependency appium-chromedriver to v5.5.1 ([1c6d714](https://github.com/appium/appium-chromium-driver/commit/1c6d714b78004d8f6f0f9d0b0c41f162b6fb18f0))

## [1.1.30](https://github.com/appium/appium-chromium-driver/compare/v1.1.29...v1.1.30) (2023-07-01)


### Miscellaneous Chores

* **deps:** update dependency eslint to v8.44.0 ([86d9f7a](https://github.com/appium/appium-chromium-driver/commit/86d9f7ae8b21fd339b57f62e86eaee6fabfb0dab))

## [1.1.29](https://github.com/appium/appium-chromium-driver/compare/v1.1.28...v1.1.29) (2023-07-01)


### Miscellaneous Chores

* **deps:** update dependency @types/node to v18.16.19 ([5a87a9f](https://github.com/appium/appium-chromium-driver/commit/5a87a9f2fb0d42c7ea44a611dda3047d84c0858d))
* **deps:** update dependency typescript to v5.1.5 ([a8f66fa](https://github.com/appium/appium-chromium-driver/commit/a8f66faf0e2ee1111133222e5f748f5dc70b1193))
* **deps:** update dependency typescript to v5.1.6 ([10a9fad](https://github.com/appium/appium-chromium-driver/commit/10a9fad619c0810940c34b26a5f98d978a633bff))

## [1.1.28](https://github.com/appium/appium-chromium-driver/compare/v1.1.27...v1.1.28) (2023-06-23)


### Miscellaneous Chores

* **deps:** update dependency webdriverio to v7.32.0 ([#108](https://github.com/appium/appium-chromium-driver/issues/108)) ([7580429](https://github.com/appium/appium-chromium-driver/commit/7580429b4ab96faadb28230cfbc06ba0a3261fa1))

## [1.1.27](https://github.com/appium/appium-chromium-driver/compare/v1.1.26...v1.1.27) (2023-06-18)


### Miscellaneous Chores

* **deps:** update dependency conventional-changelog-conventionalcommits to v6.1.0 ([#107](https://github.com/appium/appium-chromium-driver/issues/107)) ([e15a9e8](https://github.com/appium/appium-chromium-driver/commit/e15a9e8367a7f0ad52ed6a8134f49e9a3cbb32ed))

## [1.1.26](https://github.com/appium/appium-chromium-driver/compare/v1.1.25...v1.1.26) (2023-06-17)


### Miscellaneous Chores

* **deps:** update dependency eslint to v8.43.0 ([#106](https://github.com/appium/appium-chromium-driver/issues/106)) ([fac6e19](https://github.com/appium/appium-chromium-driver/commit/fac6e190077896fa5a617eb5604f45e718bef0ee))

## [1.1.25](https://github.com/appium/appium-chromium-driver/compare/v1.1.24...v1.1.25) (2023-06-16)


### Miscellaneous Chores

* **workflows:** update actions/setup-node action to v3 ([#104](https://github.com/appium/appium-chromium-driver/issues/104)) ([5e6f92b](https://github.com/appium/appium-chromium-driver/commit/5e6f92b982788b845d539e644108c292db546531))

## [1.1.24](https://github.com/appium/appium-chromium-driver/compare/v1.1.23...v1.1.24) (2023-06-16)


### Miscellaneous Chores

* **workflows:** update actions/checkout action to v3 ([#103](https://github.com/appium/appium-chromium-driver/issues/103)) ([48671aa](https://github.com/appium/appium-chromium-driver/commit/48671aac05427c898db23ba392b85c9c56614a20))

## [1.1.23](https://github.com/appium/appium-chromium-driver/compare/v1.1.22...v1.1.23) (2023-06-15)


### Bug Fixes

* **deps:** update dependency appium-chromedriver to v5.4.4 ([#97](https://github.com/appium/appium-chromium-driver/issues/97)) ([91fe2ef](https://github.com/appium/appium-chromium-driver/commit/91fe2ef6c33ed4c7aa78ab1f1d6a9b9d5f0842d1))

## [1.1.22](https://github.com/appium/appium-chromium-driver/compare/v1.1.21...v1.1.22) (2023-06-14)


### Miscellaneous Chores

* **deps:** update dependency @types/node to v18.16.18 ([#102](https://github.com/appium/appium-chromium-driver/issues/102)) ([1b26b7d](https://github.com/appium/appium-chromium-driver/commit/1b26b7dfd5622d09328d453df0bd577602f0b9a3))

## [1.1.21](https://github.com/appium/appium-chromium-driver/compare/v1.1.20...v1.1.21) (2023-06-10)


### Miscellaneous Chores

* **workflows:** update actions/checkout digest to c85c95e ([7f5a428](https://github.com/appium/appium-chromium-driver/commit/7f5a428ecc35c057fe8f48fe8259589d04386418))

## [1.1.20](https://github.com/appium/appium-chromium-driver/compare/v1.1.19...v1.1.20) (2023-06-07)


### Miscellaneous Chores

* **deps:** update dependency conventional-changelog-conventionalcommits to v6 ([#100](https://github.com/appium/appium-chromium-driver/issues/100)) ([f3b98f0](https://github.com/appium/appium-chromium-driver/commit/f3b98f043725668af7a61490c9fbe0f652493b44))

## [1.1.19](https://github.com/appium/appium-chromium-driver/compare/v1.1.18...v1.1.19) (2023-06-05)


### Miscellaneous Chores

* **deps:** update dependency typescript to v5 ([#61](https://github.com/appium/appium-chromium-driver/issues/61)) ([3d0ed7d](https://github.com/appium/appium-chromium-driver/commit/3d0ed7d5bbe1fdfe88a71f8ff429ef696354ad11))

## [1.1.18](https://github.com/appium/appium-chromium-driver/compare/v1.1.17...v1.1.18) (2023-06-03)


### Miscellaneous Chores

* **deps:** update dependency eslint to v8.41.0 ([a2896ba](https://github.com/appium/appium-chromium-driver/commit/a2896bac5bdbee1c550d63c71b7159b679b3a093))
* **deps:** update dependency eslint to v8.42.0 ([876801a](https://github.com/appium/appium-chromium-driver/commit/876801a14a8ad210511c78185dc6f8439b28ef05))

## [1.1.17](https://github.com/appium/appium-chromium-driver/compare/v1.1.16...v1.1.17) (2023-05-27)


### Miscellaneous Chores

* **deps:** update dependency @types/node to v18.16.16 ([f7c2dac](https://github.com/appium/appium-chromium-driver/commit/f7c2dac74608c7230c9806259077515dc1d28383))

## [1.1.16](https://github.com/appium/appium-chromium-driver/compare/v1.1.15...v1.1.16) (2023-05-22)


### Miscellaneous Chores

* **deps:** update dependency @types/node to v18.16.14 ([61f236b](https://github.com/appium/appium-chromium-driver/commit/61f236b1000aca88e19acfdef592e5016f57d6ef))

## [1.1.15](https://github.com/appium/appium-chromium-driver/compare/v1.1.14...v1.1.15) (2023-05-18)


### Miscellaneous Chores

* **deps:** update dependency @types/node to v18.16.13 ([c2f07ba](https://github.com/appium/appium-chromium-driver/commit/c2f07ba6b0d89ee93e4b4554a76ebf3ef61f743d))

## [1.1.14](https://github.com/appium/appium-chromium-driver/compare/v1.1.13...v1.1.14) (2023-05-18)


### Bug Fixes

* **deps:** update dependency appium-chromedriver to v5.4.2 ([8e6889a](https://github.com/appium/appium-chromium-driver/commit/8e6889aa4389017c1fe8f6b71b14791c21e6badb))

## [1.1.13](https://github.com/appium/appium-chromium-driver/compare/v1.1.12...v1.1.13) (2023-05-16)


### Miscellaneous Chores

* **deps:** update dependency @types/node to v18.16.10 ([c870b49](https://github.com/appium/appium-chromium-driver/commit/c870b49afdbc3d7ac23cb996b059e7f12f30b629))

## [1.1.12](https://github.com/appium/appium-chromium-driver/compare/v1.1.11...v1.1.12) (2023-05-13)


### Miscellaneous Chores

* **deps:** update dependency @types/node to v18.16.9 ([5e1a13a](https://github.com/appium/appium-chromium-driver/commit/5e1a13adf0f6b07ae4445d3aa1fa73245b1cb75f))

## [1.1.11](https://github.com/appium/appium-chromium-driver/compare/v1.1.10...v1.1.11) (2023-05-10)


### Miscellaneous Chores

* **deps:** update dependency @types/node to v18.16.7 ([bda2cf0](https://github.com/appium/appium-chromium-driver/commit/bda2cf0eff4057787c1e261e56f09474f9f8efc0))

## [1.1.10](https://github.com/appium/appium-chromium-driver/compare/v1.1.9...v1.1.10) (2023-05-09)


### Miscellaneous Chores

* **deps:** update dependency @types/node to v18.16.6 ([b069462](https://github.com/appium/appium-chromium-driver/commit/b06946226cc0a0ccd76e82dcd0681a0197acb88c))

## [1.1.9](https://github.com/appium/appium-chromium-driver/compare/v1.1.8...v1.1.9) (2023-05-06)


### Miscellaneous Chores

* **deps:** update dependency eslint to v8.40.0 ([7f81cc0](https://github.com/appium/appium-chromium-driver/commit/7f81cc0c85b87aa4585bf35ec7fcae8f897453dc))

## [1.1.8](https://github.com/appium/appium-chromium-driver/compare/v1.1.7...v1.1.8) (2023-05-06)


### Miscellaneous Chores

* **deps:** update dependency @types/node to v18.16.5 ([f6d1cab](https://github.com/appium/appium-chromium-driver/commit/f6d1cabf0f2709f91909046c9730a30047166bd4))

## [1.1.7](https://github.com/appium/appium-chromium-driver/compare/v1.1.6...v1.1.7) (2023-05-05)


### Miscellaneous Chores

* **deps:** update definitelytyped ([db0e534](https://github.com/appium/appium-chromium-driver/commit/db0e5348ccfdd58cbdae172ef1c0d1f4310e579e))

## [1.1.6](https://github.com/appium/appium-chromium-driver/compare/v1.1.5...v1.1.6) (2023-04-26)


### Miscellaneous Chores

* **deps:** update dependency @types/node to v18.16.1 ([0fa1a42](https://github.com/appium/appium-chromium-driver/commit/0fa1a42580b166783e78d6b2bd04b35ee6d236b1))

## [1.1.5](https://github.com/appium/appium-chromium-driver/compare/v1.1.4...v1.1.5) (2023-04-23)


### Miscellaneous Chores

* **deps:** update dependency @types/node to v18.16.0 ([e546883](https://github.com/appium/appium-chromium-driver/commit/e5468835d0b3686af745add9c76a3fd489e3fadc))

## [1.1.4](https://github.com/appium/appium-chromium-driver/compare/v1.1.3...v1.1.4) (2023-04-22)


### Miscellaneous Chores

* **deps:** update dependency eslint to v8.39.0 ([40582af](https://github.com/appium/appium-chromium-driver/commit/40582af8a5da6a62b0979f2a9ad9cceeebe4198f))

## [1.1.3](https://github.com/appium/appium-chromium-driver/compare/v1.1.2...v1.1.3) (2023-04-18)


### Miscellaneous Chores

* **deps:** update dependency webdriverio to v7.31.1 ([ca0e88f](https://github.com/appium/appium-chromium-driver/commit/ca0e88f36d715d035b6a532a7b8aea374df2acd5))

## [1.1.2](https://github.com/appium/appium-chromium-driver/compare/v1.1.1...v1.1.2) (2023-04-14)


### Miscellaneous Chores

* **workflows:** update actions/checkout digest to 8e5e7e5 ([8fb77eb](https://github.com/appium/appium-chromium-driver/commit/8fb77ebfea19044f30b3d25d85f36e21caf72c85))

## [1.1.1](https://github.com/appium/appium-chromium-driver/compare/v1.1.0...v1.1.1) (2023-04-13)


### Miscellaneous Chores

* **deps:** update dependency eslint to v8.38.0 ([4199ab8](https://github.com/appium/appium-chromium-driver/commit/4199ab86516f4eb08d3e8eba8eed38484cd87f28))

## [1.1.0](https://github.com/appium/appium-chromium-driver/compare/v1.0.58...v1.1.0) (2023-04-13)


### Features

* partial msedge support ([#76](https://github.com/appium/appium-chromium-driver/issues/76)) ([975de43](https://github.com/appium/appium-chromium-driver/commit/975de4362e7a782e366c3514f0d5c64dd75cef16))

## [1.0.58](https://github.com/appium/appium-chromium-driver/compare/v1.0.57...v1.0.58) (2023-04-13)


### Miscellaneous Chores

* **workflows:** update actions/checkout digest to 83b7061 ([69c26a6](https://github.com/appium/appium-chromium-driver/commit/69c26a6e1d856be2ae583699fce5d452c6b66226))

## [1.0.57](https://github.com/appium/appium-chromium-driver/compare/v1.0.56...v1.0.57) (2023-04-06)


### Bug Fixes

* **deps:** update dependency appium-chromedriver to v5.3.2 ([#41](https://github.com/appium/appium-chromium-driver/issues/41)) ([539134f](https://github.com/appium/appium-chromium-driver/commit/539134f377bd4340970a3fd696df2c328ce34103))

## [1.0.56](https://github.com/appium/appium-chromium-driver/compare/v1.0.55...v1.0.56) (2023-04-05)


### Miscellaneous Chores

* **deps:** update dependency @appium/eslint-config-appium to v8.0.3 ([c39633d](https://github.com/appium/appium-chromium-driver/commit/c39633d50937b61b3a195ed5ccca0b463320712d))

## [1.0.55](https://github.com/appium/appium-chromium-driver/compare/v1.0.54...v1.0.55) (2023-03-30)


### Miscellaneous Chores

* **deps:** update dependency eslint to v8.37.0 ([8e0d072](https://github.com/appium/appium-chromium-driver/commit/8e0d072ed73636f2ba29b334ac59ac7382c9b2ae))

## [1.0.54](https://github.com/appium/appium-chromium-driver/compare/v1.0.53...v1.0.54) (2023-03-29)


### Miscellaneous Chores

* **deps:** update dependency @appium/eslint-config-appium to v8.0.2 ([30af5a8](https://github.com/appium/appium-chromium-driver/commit/30af5a87086f444e8879d7d5290cc93ac00c1fa6))

## [1.0.53](https://github.com/appium/appium-chromium-driver/compare/v1.0.52...v1.0.53) (2023-03-29)


### Miscellaneous Chores

* **deps:** update dependency @types/node to v18.15.11 ([f5ba417](https://github.com/appium/appium-chromium-driver/commit/f5ba41768043153a4e2e4d28eb7f0e63418dd1ad))

## [1.0.52](https://github.com/appium/appium-chromium-driver/compare/v1.0.51...v1.0.52) (2023-03-26)


### Miscellaneous Chores

* **deps:** update dependency @semantic-release/changelog to v6.0.3 ([d4b66ca](https://github.com/appium/appium-chromium-driver/commit/d4b66caf2a5e43bf3f6ccac29431c88df1fcb3f7))

## [1.0.51](https://github.com/appium/appium-chromium-driver/compare/v1.0.50...v1.0.51) (2023-03-26)


### Miscellaneous Chores

* **deps:** update dependency @types/node to v18.15.10 ([fb77165](https://github.com/appium/appium-chromium-driver/commit/fb77165d71b6e7f7438f215b41295e1106f420de))

## [1.0.50](https://github.com/appium/appium-chromium-driver/compare/v1.0.49...v1.0.50) (2023-03-24)


### Miscellaneous Chores

* **deps:** update dependency @types/node to v18.15.5 ([159ee61](https://github.com/appium/appium-chromium-driver/commit/159ee61944615b92993d494ab6a24fda8ee61578))
* **deps:** update dependency @types/node to v18.15.7 ([a897a9b](https://github.com/appium/appium-chromium-driver/commit/a897a9bafbe447a0111c3b95c8b674f7e6db81e5))
* **workflows:** update actions/checkout digest ([bb24b06](https://github.com/appium/appium-chromium-driver/commit/bb24b0617364682bc78e38d2a44ac161632acc50))

## [1.0.49](https://github.com/appium/appium-chromium-driver/compare/v1.0.48...v1.0.49) (2023-03-23)


### Miscellaneous Chores

* **deps:** update dependency rimraf to v4.4.1 ([25c3cd7](https://github.com/appium/appium-chromium-driver/commit/25c3cd72854e20ad85b658e2cb1419d4e2e1b618))

## [1.0.48](https://github.com/appium/appium-chromium-driver/compare/v1.0.47...v1.0.48) (2023-03-18)


### Miscellaneous Chores

* **deps:** update dependency semantic-release to v20.1.3 ([69c74f5](https://github.com/appium/appium-chromium-driver/commit/69c74f52c8907584ba604971edb332e00d6bb155))

## [1.0.47](https://github.com/appium/appium-chromium-driver/compare/v1.0.46...v1.0.47) (2023-03-16)


### Miscellaneous Chores

* **deps:** update npm to v8.19.4 ([3173d52](https://github.com/appium/appium-chromium-driver/commit/3173d520e31b5c8322cbd1070a4d8d234ec6baf5))

## [1.0.46](https://github.com/appium/appium-chromium-driver/compare/v1.0.45...v1.0.46) (2023-03-16)


### Miscellaneous Chores

* **workflows:** update actions/checkout digest to 24cb908 ([7f24196](https://github.com/appium/appium-chromium-driver/commit/7f2419643810cf2c5d08463746721f01b538c11d))

## [1.0.45](https://github.com/appium/appium-chromium-driver/compare/v1.0.44...v1.0.45) (2023-03-14)


### Miscellaneous Chores

* **deps:** update dependency @types/node to v18.15.1 ([42220a5](https://github.com/appium/appium-chromium-driver/commit/42220a5fbf6994d05c718fcde79a57ef42026ce9))
* **deps:** update dependency @types/node to v18.15.3 ([de5a293](https://github.com/appium/appium-chromium-driver/commit/de5a2931e2a70d1aba7839fb1d38d6d7d901fb63))
* **deps:** update dependency eslint to v8.36.0 ([ccca02d](https://github.com/appium/appium-chromium-driver/commit/ccca02da6592468aef5d70b371866dd45bd2c0b6))

## [1.0.44](https://github.com/appium/appium-chromium-driver/compare/v1.0.43...v1.0.44) (2023-03-10)


### Miscellaneous Chores

* **deps:** update dependency @types/node to v18.15.0 ([497c8a5](https://github.com/appium/appium-chromium-driver/commit/497c8a56e4c822f6d2946f5435b59e312d69fc2f))

## [1.0.43](https://github.com/appium/appium-chromium-driver/compare/v1.0.42...v1.0.43) (2023-03-09)


### Miscellaneous Chores

* **deps:** update dependency rimraf to v4.4.0 ([a5ca4a5](https://github.com/appium/appium-chromium-driver/commit/a5ca4a5c9ab8705c3b8bb3397ff0398c4744e0b7))

## [1.0.42](https://github.com/appium/appium-chromium-driver/compare/v1.0.41...v1.0.42) (2023-03-09)


### Miscellaneous Chores

* **deps:** update dependency @appium/eslint-config-appium to v8.0.1 ([15c1d95](https://github.com/appium/appium-chromium-driver/commit/15c1d95709867b39794e58ce20243cac3e19dd3e))

## [1.0.41](https://github.com/appium/appium-chromium-driver/compare/v1.0.40...v1.0.41) (2023-03-08)


### Miscellaneous Chores

* **deps:** update dependency webdriverio to v7.30.2 ([b1fb4b5](https://github.com/appium/appium-chromium-driver/commit/b1fb4b5e4da5c38b0467704d1d513b6a555eee41))

## [1.0.40](https://github.com/appium/appium-chromium-driver/compare/v1.0.39...v1.0.40) (2023-03-07)


### Miscellaneous Chores

* **deps:** update dependency rimraf to v4.3.1 ([c7acdc1](https://github.com/appium/appium-chromium-driver/commit/c7acdc1e14fc0a58d8bcae4574bad683306b76d0))

## [1.0.39](https://github.com/appium/appium-chromium-driver/compare/v1.0.38...v1.0.39) (2023-03-04)


### Miscellaneous Chores

* **deps:** update dependency @types/node to v18.14.6 ([0ca5587](https://github.com/appium/appium-chromium-driver/commit/0ca5587a7020ed7f2448233300ddd768804836ab))

## [1.0.38](https://github.com/appium/appium-chromium-driver/compare/v1.0.37...v1.0.38) (2023-03-04)


### Miscellaneous Chores

* **deps:** update dependency rimraf to v4.3.0 ([199a74d](https://github.com/appium/appium-chromium-driver/commit/199a74def747eecd6e13a6cc39e8a09c3243f8eb))

## [1.0.37](https://github.com/appium/appium-chromium-driver/compare/v1.0.36...v1.0.37) (2023-03-04)


### Miscellaneous Chores

* **deps:** update dependency semantic-release to v20.1.1 ([87e50f4](https://github.com/appium/appium-chromium-driver/commit/87e50f4dc88ea2fc7c4a6053acfbec6d57796603))

## [1.0.36](https://github.com/appium/appium-chromium-driver/compare/v1.0.35...v1.0.36) (2023-03-03)


### Miscellaneous Chores

* **deps:** update dependency rimraf to v4.1.4 ([46d88b7](https://github.com/appium/appium-chromium-driver/commit/46d88b786ed1ff4a6f8cc5b8445fdb110c5fa983))

## [1.0.35](https://github.com/appium/appium-chromium-driver/compare/v1.0.34...v1.0.35) (2023-03-02)


### Miscellaneous Chores

* **deps:** update dependency @types/node to v18.14.4 ([ac7df8f](https://github.com/appium/appium-chromium-driver/commit/ac7df8f7e08269e551c8778a5933386d356f240d))
* **deps:** update dependency rimraf to v4.1.3 ([a9d1425](https://github.com/appium/appium-chromium-driver/commit/a9d1425c0e2849bff2d9efaab91ae52a96d9968a))

## [1.0.34](https://github.com/appium/appium-chromium-driver/compare/v1.0.33...v1.0.34) (2023-02-27)


### Miscellaneous Chores

* **deps:** update dependency @types/node to v18.14.2 ([467c685](https://github.com/appium/appium-chromium-driver/commit/467c6856fea0556124467311b4fabbd9b7333a29))

## [1.0.33](https://github.com/appium/appium-chromium-driver/compare/v1.0.32...v1.0.33) (2023-02-26)


### Miscellaneous Chores

* **deps:** update dependency eslint to v8.35.0 ([4affb7d](https://github.com/appium/appium-chromium-driver/commit/4affb7d82098b2423d22eac06ab2c19b636c2621))

## [1.0.32](https://github.com/appium/appium-chromium-driver/compare/v1.0.31...v1.0.32) (2023-02-23)


### Bug Fixes

* **deps:** update dependency appium-chromedriver to v5.2.17 ([ab049b2](https://github.com/appium/appium-chromium-driver/commit/ab049b298896f03b586aa6b5b377fd0800385bcd))

## [1.0.31](https://github.com/appium/appium-chromium-driver/compare/v1.0.30...v1.0.31) (2023-02-23)


### Miscellaneous Chores

* **deps:** update dependency @types/node to v18.14.1 ([bb17634](https://github.com/appium/appium-chromium-driver/commit/bb176349062138258fd79ac73aec0c94b92d8d04))
* **deps:** update dependency eslint to v8.34.0 ([3eaf94e](https://github.com/appium/appium-chromium-driver/commit/3eaf94ee2b7234904c47b9b34e3929130386d041))

## [1.0.30](https://github.com/appium/appium-chromium-driver/compare/v1.0.29...v1.0.30) (2023-02-10)


### Miscellaneous Chores

* **deps:** update dependency webdriverio to v7.30.1 ([11fe8ff](https://github.com/appium/appium-chromium-driver/commit/11fe8ff8d64b9e36a038cf56f218636420b2ed23))

## [1.0.29](https://github.com/appium/appium-chromium-driver/compare/v1.0.28...v1.0.29) (2023-02-08)


### Miscellaneous Chores

* **deps:** update dependency @types/node to v18.13.0 ([40c8688](https://github.com/appium/appium-chromium-driver/commit/40c8688a4d408760b35405b7e694f73dbdadea6c))

## [1.0.27](https://github.com/appium/appium-chromium-driver/compare/v1.0.26...v1.0.27) (2023-02-05)


### Miscellaneous Chores

* **deps:** update dependency @types/node to v18.11.19 ([4202f89](https://github.com/appium/appium-chromium-driver/commit/4202f89985504a590482360d78d6abccef7b7e86))

## [1.0.26](https://github.com/appium/appium-chromium-driver/compare/v1.0.25...v1.0.26) (2023-02-03)


### Bug Fixes

* **deps:** update dependency appium-chromedriver to v5.2.16 ([#34](https://github.com/appium/appium-chromium-driver/issues/34)) ([fcc551a](https://github.com/appium/appium-chromium-driver/commit/fcc551a92a841030636b999124af7a6039491d55))

## [1.0.25](https://github.com/appium/appium-chromium-driver/compare/v1.0.24...v1.0.25) (2023-01-31)


### Miscellaneous Chores

* **deps:** update dependency typescript to v4.9.5 ([9cdcb8c](https://github.com/appium/appium-chromium-driver/commit/9cdcb8c5538a80af809c0a512d92d62a67704ab8))

## [1.0.24](https://github.com/appium/appium-chromium-driver/compare/v1.0.23...v1.0.24) (2023-01-29)


### Miscellaneous Chores

* **deps:** update dependency eslint to v8.33.0 ([#32](https://github.com/appium/appium-chromium-driver/issues/32)) ([e2495ff](https://github.com/appium/appium-chromium-driver/commit/e2495fff713173408e48ea4433f62c479e269003))

## [1.0.23](https://github.com/appium/appium-chromium-driver/compare/v1.0.22...v1.0.23) (2023-01-25)


### Miscellaneous Chores

* **deps:** update dependency semantic-release to v20.1.0 ([bc3cca9](https://github.com/appium/appium-chromium-driver/commit/bc3cca9356161f69c4e5074905803a7d7eb79fcc))

## [1.0.22](https://github.com/appium/appium-chromium-driver/compare/v1.0.21...v1.0.22) (2023-01-24)


### Miscellaneous Chores

* **deps:** update dependency semantic-release to v20.0.4 ([f74bc5d](https://github.com/appium/appium-chromium-driver/commit/f74bc5d1d011d452f0f1aea207b5356b9bb2b7d0))

## [1.0.21](https://github.com/appium/appium-chromium-driver/compare/v1.0.20...v1.0.21) (2023-01-24)


### Miscellaneous Chores

* **deps:** update dependency rimraf to v4.1.2 ([37b7365](https://github.com/appium/appium-chromium-driver/commit/37b7365e91268d0a57724cdef4eccc43dc48919c))

## [1.0.20](https://github.com/appium/appium-chromium-driver/compare/v1.0.19...v1.0.20) (2023-01-23)


### Miscellaneous Chores

* **deps:** update dependency semantic-release to v20.0.3 ([#28](https://github.com/appium/appium-chromium-driver/issues/28)) ([ada6882](https://github.com/appium/appium-chromium-driver/commit/ada68825ee6d4607f5685fe22c10ffdd0ffbcc68))

## [1.0.19](https://github.com/appium/appium-chromium-driver/compare/v1.0.18...v1.0.19) (2023-01-22)


### Miscellaneous Chores

* **deps:** update dependency rimraf to v4 ([#25](https://github.com/appium/appium-chromium-driver/issues/25)) ([ea02444](https://github.com/appium/appium-chromium-driver/commit/ea024441cafc3914991f1540f7ae34f111fc7c95))

## [1.0.18](https://github.com/appium/appium-chromium-driver/compare/v1.0.17...v1.0.18) (2023-01-20)


### Bug Fixes

* **deps:** update dependency appium-chromedriver to v5.2.15 ([18b4a37](https://github.com/appium/appium-chromium-driver/commit/18b4a37a48f65e61fe9a3c338c0833c32dcdaa59))

## [1.0.17](https://github.com/appium/appium-chromium-driver/compare/v1.0.16...v1.0.17) (2023-01-20)


### Miscellaneous Chores

* **deps:** update dependency webdriverio to v7.30.0 ([e08107a](https://github.com/appium/appium-chromium-driver/commit/e08107a34e441be23ee402b3e06145d1f864a1f8))

## [1.0.16](https://github.com/appium/appium-chromium-driver/compare/v1.0.15...v1.0.16) (2023-01-17)


### Miscellaneous Chores

* **deps:** update dependency semantic-release to v20 ([b97add0](https://github.com/appium/appium-chromium-driver/commit/b97add09b4b0e5630065cbeb2f8cca7c13005bb3))
* use nodejs 18 ([1cb00a7](https://github.com/appium/appium-chromium-driver/commit/1cb00a7316f4bc75406f01e69a17255b8c6d3a89))

## [1.0.15](https://github.com/appium/appium-chromium-driver/compare/v1.0.14...v1.0.15) (2023-01-15)


### Miscellaneous Chores

* **deps:** update dependency eslint to v8.32.0 ([924904c](https://github.com/appium/appium-chromium-driver/commit/924904cecbdcf22c7aad131541319f0f80278f33))

## [1.0.14](https://github.com/appium/appium-chromium-driver/compare/v1.0.13...v1.0.14) (2023-01-06)


### Miscellaneous Chores

* **workflows:** update actions/setup-node digest to 64ed1c7 ([e8fa1cd](https://github.com/appium/appium-chromium-driver/commit/e8fa1cd8458f9097ac63150596da5ab0aa0785a6))

## [1.0.13](https://github.com/appium/appium-chromium-driver/compare/v1.0.12...v1.0.13) (2023-01-06)


### Miscellaneous Chores

* **workflows:** update actions/checkout digest to ac59398 ([9361695](https://github.com/appium/appium-chromium-driver/commit/9361695edb8fc307b0ad4904da261cc01939abf2))

## [1.0.12](https://github.com/appium/appium-chromium-driver/compare/v1.0.11...v1.0.12) (2022-12-31)


### Miscellaneous Chores

* **deps:** update dependency eslint to v8.31.0 ([5c00dcc](https://github.com/appium/appium-chromium-driver/commit/5c00dcc2cc7f4d2fffbb07f2431a48febdedf8d9))

## [1.0.11](https://github.com/appium/appium-chromium-driver/compare/v1.0.10...v1.0.11) (2022-12-30)


### Miscellaneous Chores

* **deps:** update dependency webdriverio to v7.29.1 ([a64ccd5](https://github.com/appium/appium-chromium-driver/commit/a64ccd5cb87efa3e6493bf56248e1b678876ae3d))

## [1.0.10](https://github.com/appium/appium-chromium-driver/compare/v1.0.9...v1.0.10) (2022-12-27)


### Miscellaneous Chores

* **deps:** update dependency @types/node to v18.11.18 ([db22dee](https://github.com/appium/appium-chromium-driver/commit/db22dee53474accafdd61d6368624febd92c231d))

## [1.0.9](https://github.com/appium/appium-chromium-driver/compare/v1.0.8...v1.0.9) (2022-12-25)


### Miscellaneous Chores

* **deps:** update dependency webdriverio to v7.28.1 ([434c289](https://github.com/appium/appium-chromium-driver/commit/434c289b7b64c2ba5055872d0b5db7fa1516f8c3))

## [1.0.8](https://github.com/appium/appium-chromium-driver/compare/v1.0.7...v1.0.8) (2022-12-23)


### Bug Fixes

* **deps:** update dependency appium-chromedriver to v5.2.12 ([0fa23bc](https://github.com/appium/appium-chromium-driver/commit/0fa23bc39fba8b6e7f174c47bc79f4e1b80def42))

## [1.0.7](https://github.com/appium/appium-chromium-driver/compare/v1.0.6...v1.0.7) (2022-12-18)


### Miscellaneous Chores

* **deps:** update dependency @types/node to v18.11.17 ([ebba617](https://github.com/appium/appium-chromium-driver/commit/ebba617088c078a71a53868efe1707fb29075ed6))

## [1.0.6](https://github.com/appium/appium-chromium-driver/compare/v1.0.5...v1.0.6) (2022-12-18)


### Miscellaneous Chores

* **deps:** update dependency webdriverio to v7.28.0 ([a056fb6](https://github.com/appium/appium-chromium-driver/commit/a056fb65245cfc070d24bf194395fbbffb911727))

## [1.0.5](https://github.com/appium/appium-chromium-driver/compare/v1.0.4...v1.0.5) (2022-12-17)


### Miscellaneous Chores

* **deps:** update dependency eslint to v8.30.0 ([74b7b78](https://github.com/appium/appium-chromium-driver/commit/74b7b78f7249a340fd9b603fea23ffa135089fc5))

## [1.0.4](https://github.com/appium/appium-chromium-driver/compare/v1.0.3...v1.0.4) (2022-12-17)


### Miscellaneous Chores

* **deps:** update dependency @types/node to v18.11.16 ([42d6ec1](https://github.com/appium/appium-chromium-driver/commit/42d6ec12a3206111b06dbaa183fb99b9b2085139))

## [1.0.3](https://github.com/appium/appium-chromium-driver/compare/v1.0.2...v1.0.3) (2022-12-15)


### Bug Fixes

* the driver does not officially support Android browsers ([f7cd301](https://github.com/appium/appium-chromium-driver/commit/f7cd301bd347a183b2e08bc1a48eb64b377aeb9c))

## [1.0.2](https://github.com/appium/appium-chromium-driver/compare/v1.0.1...v1.0.2) (2022-12-14)


### Bug Fixes

* **deps:** update dependency appium-chromedriver to v5.2.11 ([e747bf2](https://github.com/appium/appium-chromium-driver/commit/e747bf2d38e274c1d064b509ad2ef6626a827642))

## [1.0.1](https://github.com/appium/appium-chromium-driver/compare/v1.0.0...v1.0.1) (2022-12-14)


### Miscellaneous Chores

* **deps:** update dependency @appium/eslint-config-appium to v8 ([70e0107](https://github.com/appium/appium-chromium-driver/commit/70e0107d93119c135f8bde11a3c479f4759c89dd))
* **workflows:** update actions/checkout action to v3 ([23a907a](https://github.com/appium/appium-chromium-driver/commit/23a907a3f7586f92e01cb0e98dde4a0b627e2f23))
* **workflows:** update actions/setup-node action to v3 ([7a93416](https://github.com/appium/appium-chromium-driver/commit/7a93416d10e8bb16fd9617e48a6a2a8a5f8ad5e1))

## 1.0.0 (2022-12-14)


### Bug Fixes

* bump appium 2 beta ([08d48fa](https://github.com/appium/appium-chromium-driver/commit/08d48fac787d22e76efa0baadd1a45ab8feaea8e))
* correctly remove bundleId from driver as well as constraints ([5de4d3e](https://github.com/appium/appium-chromium-driver/commit/5de4d3e7b6c9f7c2dc9d2e378ab4a246345dba11))
* export ChromeDriver ([29804d7](https://github.com/appium/appium-chromium-driver/commit/29804d7e984c0d1241ef5fae6e64c08f00e575ea))
* rename driver and get e2e test working ([5bb8576](https://github.com/appium/appium-chromium-driver/commit/5bb8576c14a50ae800a331512f1ce9425ae932e4))
* work on createSession ([3399a19](https://github.com/appium/appium-chromium-driver/commit/3399a1924af19123da5a43e7fc9fd9ce8a90b528))


### Miscellaneous Chores

* **deps:** pin dependencies ([e470153](https://github.com/appium/appium-chromium-driver/commit/e47015340411c37bdc40a3ed4665067226b5f39a))
* **deps:** pin dependencies ([147c5eb](https://github.com/appium/appium-chromium-driver/commit/147c5eb6cb8098fab89535e801f102380444ac84))
* **deps:** pin dependencies ([089b574](https://github.com/appium/appium-chromium-driver/commit/089b574f76749bdd718d8d4058369a792c56648f))
* scaffold out build system ([837a20f](https://github.com/appium/appium-chromium-driver/commit/837a20f93ade5a029646d10a0740c8b118b0e8e9))
* update package-lock ([99a23a0](https://github.com/appium/appium-chromium-driver/commit/99a23a0339d45a34a33e2bd92d74c4f76b65ad71))
* work on starting cd ([7073add](https://github.com/appium/appium-chromium-driver/commit/7073addd8e98a51460c66fb20134bf3c899d82dc))
* **workflows:** update actions/checkout digest to 755da8c ([206a455](https://github.com/appium/appium-chromium-driver/commit/206a45558f9a3810448fc222d6aecf14d2dedc40))
