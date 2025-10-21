import { defineConfig } from 'cypress'
import cypressMochawesomeReporter from 'cypress-mochawesome-reporter/plugin.js'

export default defineConfig({
    e2e: {
        baseUrl: 'http://localhost:5173',
        supportFile: 'cypress/support/e2e.js',
        specPattern: 'cypress/e2e/**/*.cy.{js,jsx,ts,tsx}',
        viewportWidth: 1280,
        viewportHeight: 720,
        video: true,
        videoCompression: 32,
        screenshotOnRunFailure: true,
        defaultCommandTimeout: 10000,
        requestTimeout: 10000,
        responseTimeout: 10000,
        pageLoadTimeout: 30000,
        taskTimeout: 60000,
        retries: {
            runMode: 2,
            openMode: 1,
        },
        chromeWebSecurity: false,

        async setupNodeEvents(on, config) {
            // ✅ Replace require() with ESM import
            await cypressMochawesomeReporter(on)

            // Custom tasks
            on('task', {
                log(message) {
                    console.log(message)
                    return null
                },
                clearTestData() {
                    // Add logic to clear test data
                    return null
                },
            })

            // Browser launch options
            on('before:browser:launch', (browser, launchOptions) => {
                if (browser.name === 'chrome') {
                    launchOptions.args.push('--disable-dev-shm-usage')
                    launchOptions.args.push('--no-sandbox')
                    launchOptions.args.push('--disable-gpu')
                }
                return launchOptions
            })

            return config
        },
    },

    component: {
        devServer: {
            framework: 'react',
            bundler: 'vite',
        },
        specPattern: 'cypress/component/**/*.cy.{js,jsx,ts,tsx}',
        supportFile: 'cypress/support/component.js',
        indexHtmlFile: 'cypress/support/component-index.html',
    },

    env: {
        coverage: false,
        grep: '',
        grepTags: '',
        grepUntagged: false,
    },
})
