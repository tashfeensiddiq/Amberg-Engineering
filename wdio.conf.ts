// import * as allure from 'allure-commandline';
import url from './urls.js';
// import os from 'os';

let ENV = 'stage', API_ENV = 'stage_api';
if(process.argv.includes('dev')){
  ENV = 'dev'
  API_ENV = 'dev_api'
}else if(process.argv.includes('local')){
  ENV = 'local'
  API_ENV = 'local_api'
}
process.env.ENV = ENV;
process.env.API_ENV = API_ENV;

const headless = process.argv.includes('headless');

let props = [];
if (headless) {
  props = [
    'headless',
    '--window-size=1920,1080',
    'disable-gpu',
    '--disable-dev-shm-usage',
    '--no-sandbox',
  ];
}

export const config = {
  // ====================
  // Runner Configuration
  // ====================
  // WebdriverIO supports running e2e tests as well as unit and component tests.
  runner: 'local',
  tsConfigPath: './tsconfig.json',
  //
  // ==================
  // Specify Test Files
  // ==================
  // Define which test specs should run. The pattern is relative to the directory
  // of the configuration file being run.
  //
  // The specs are defined as an array of spec files (optionally using wildcards
  // that will be expanded). The test for each spec file will be run in a separate
  // worker process. In order to have a group of spec files run in the same worker
  // process simply enclose them in an array within the specs array.
  //
  // If you are calling `wdio` from an NPM script (see https://docs.npmjs.com/cli/run-script),
  // then the current working directory is where your `package.json` resides, so `wdio`
  // will be called from there.
  //
  specs: ['./test/specs/**/*.{js,ts}'],
  suites: {
    // api
    apiEn: ['test/specs/api/en.ts'],
    apiSrt: ['./test/specs/api/srt.ts'],
    // project structure
    login: ['./test/specs/ProjectStructure/Login/loginpage.js'],
    projecttree: ['./test/specs/ProjectStructure/ProjectTree/projectTree.js'],
    exportimport: [
      './test/specs/ProjectStructure/ExportImportAnalysis/ExportImport.js',
    ],
    importanalysis: [
      './test/specs/ProjectStructure/ExportImportAnalysis/importAnalysis.js',
    ],
    analysischeck: [
      './test/specs/ProjectStructure/ExportImportAnalysis/analysisCheck.js',
    ],
    settings1: ['./test/specs/ProjectStructure/SystemSettings/settings.js'],
    settings2: ['./test/specs/ProjectStructure/UnitSettings/unitSettings.js'],
    inputfieldformat: [
      './test/specs/ProjectStructure/UnitSettings/inputFieldFormat.js',
    ],
    // configuration
    customerinfo: [
      './test/specs/ProjectConfigurationRework/Sections/CustomerServiceProviderInformation/customerServiceProviderInfo.ts',
    ],
    generalinfoparams: [
      './test/specs/ProjectConfigurationRework/Sections/GeneralInfoParameters/generalInfoParams.ts',
    ],
    speedzone1: ['./test/specs/ProjectConfigurationRework/Sections/SpeedZone/speedZone.ts'],
    speedzone2: ['./test/specs/ProjectConfigurationRework/Sections/SpeedZone/adjustSpeedZones.ts'],
    severitylevels: ['./test/specs/ProjectConfigurationRework/Sections/SeverityLevels/severityLevels.ts'],
    gaugedefect: ['./test/specs/ProjectConfigurationRework/Sections/GaugeDefect/gaugeDefect.ts'],
    gaugechange: ['./test/specs/ProjectConfigurationRework/Sections/GaugeChange/gaugeChange.ts'],
    cantdefect: ['./test/specs/ProjectConfigurationRework/Sections/CantDefect/cantDefect.ts'],
    twist: ['./test/specs/ProjectConfigurationRework/Sections/Twist/twist.ts'],
    horizontalalignment: ['./test/specs/ProjectConfigurationRework/Sections/HorizontalAlignment/horizontalAlignment.ts'],
    verticalalignment: ['./test/specs/ProjectConfigurationRework/Sections/VerticalAlignment/verticalAlignment.ts'],
    tqi: ['./test/specs/ProjectConfigurationRework/Sections/TQI/tqi.ts'],
    //template-manager
    createTemplate: ['./test/specs/ProjectConfigurationRework/Sections/TemplateManager/createTemplate.ts'],
    importTemplate: ['./test/specs/ProjectConfigurationRework/Sections/TemplateManager/importTemplate.ts'],
    useTemplate: ['./test/specs/ProjectConfigurationRework/Sections/TemplateManager/useTemplate.ts'],
    en13848: ['./test/specs/ProjectConfigurationRework/Sections/GlobalConfiguration/en13848.ts'],
    // trackversineconfig1: [
    //   './test/specs/ProjectConfiguration/TrackCalculation/TrackCalculationParam.js',
    // ],
    // trackversineconfig2: [
    //   './test/specs/ProjectConfiguration/VersineCalculation/VersineCalc.js',
    // ],

/*     trackversineconfig1: [
      './test/specs/ProjectConfiguration/TrackCalculation/TrackCalculationParam.js',
    ],
    trackversineconfig2: [
      './test/specs/ProjectConfiguration/VersineCalculation/VersineCalc.js',
    ], */

    // globalconfig1: [
    //   './test/specs/ProjectConfiguration/GlobalConfiguration/configValueMatchEN.js',
    // ],
    // globalconfig2: [
    //   './test/specs/ProjectConfiguration/GlobalConfiguration/updateValuesofGCEN.js',
    // ],
    // globalconfig3: [
    //   './test/specs/ProjectConfiguration/GlobalConfiguration/configValueMatchSRT.js',
    // ],

    // tqiconfig1: ['./test/specs/ProjectConfiguration/TQI/TQIConfig.js'],
    // tqiconfig2: ['./test/specs/ProjectConfiguration/TQI/TQIQualityClass.js'],

    // twistdefect1: [
    //   'test/specs/ProjectConfiguration/DefectCalculation/TwistDefect/TwistLimitTable.js',
    // ],
    // twistdefect2: [
    //   'test/specs/ProjectConfiguration/DefectCalculation/TwistDefect/TwistLimitTableSymmetric.js',
    // ],
    // twistdefect3: [
    //   'test/specs/ProjectConfiguration/DefectCalculation/TwistDefect/TwistLimitTableCurvature.js',
    // ],
    // twistdefect4: [
    //   'test/specs/ProjectConfiguration/DefectCalculation/TwistDefect/TwistLimitTableSymmetricCurvature.js',
    // ],
    // twistdefect5: [
    //   'test/specs/ProjectConfiguration/DefectCalculation/TwistDefect/TwistLimitTableEN13848.js',
    // ],

    // gaugedefect1: [
    //   'test/specs/ProjectConfiguration/DefectCalculation/GaugeDefect/GaugeDefectLimits.js',
    // ],
    // gaugedefect2: [
    //   'test/specs/ProjectConfiguration/DefectCalculation/GaugeDefect/GaugeDefectLimitsSymmetric.js',
    // ],
    // gaugedefect3: [
    //   'test/specs/ProjectConfiguration/DefectCalculation/GaugeDefect/GaugeDefectLimitsConsiderCurvature.js',
    // ],
    // gaugedefect4: [
    //   'test/specs/ProjectConfiguration/DefectCalculation/GaugeDefect/GaugeDefectsLimitsSymmetricCurvature.js',
    // ],
    // gaugedefect5: [
    //   'test/specs/ProjectConfiguration/DefectCalculation/GaugeDefect/GaugeDefectLimitsSleeper.js',
    // ],
    // gaugedefect6: [
    //   'test/specs/ProjectConfiguration/DefectCalculation/GaugeDefect/GaugeDefectLimitsCurvatureSleeper.js',
    // ],
    // gaugedefect7: [
    //   'test/specs/ProjectConfiguration/DefectCalculation/GaugeDefect/GaugeDefectLimitsSymmetricCurvatureSleeper.js',
    // ],

    // horizontaldefect1: [
    //   'test/specs/ProjectConfiguration/DefectCalculation/HorizontalDefects/HorizontalDefectD1.js',
    // ],
    // horizontaldefect2: [
    //   'test/specs/ProjectConfiguration/DefectCalculation/HorizontalDefects/HorizontalDefectD1Symmetric.js',
    // ],
    // horizontaldefect3: [
    //   'test/specs/ProjectConfiguration/DefectCalculation/HorizontalDefects/HorizontalDefectD1Curvature.js',
    // ],
    // horizontaldefect4: [
    //   'test/specs/ProjectConfiguration/DefectCalculation/HorizontalDefects/HorizontalDefectD1SymCur.js',
    // ],
    // horizontaldefect5: [
    //   'test/specs/ProjectConfiguration/DefectCalculation/HorizontalDefects/HorizontalDefectD2.js',
    // ],
    // horizontaldefect6: [
    //   'test/specs/ProjectConfiguration/DefectCalculation/HorizontalDefects/HorizontalDefectD2Symmetric.js',
    // ],
    // horizontaldefect7: [
    //   'test/specs/ProjectConfiguration/DefectCalculation/HorizontalDefects/HorizontalDefectD2Curvature.js',
    // ],
    // horizontaldefect8: [
    //   'test/specs/ProjectConfiguration/DefectCalculation/HorizontalDefects/HorizontalDefectD2SymCur.js',
    // ],
    // horizontaldefect9: [
    //   'test/specs/ProjectConfiguration/DefectCalculation/HorizontalDefects/HorizontalDefectVersine.js',
    // ],
    // horizontaldefect10: [
    //   'test/specs/ProjectConfiguration/DefectCalculation/HorizontalDefects/HorizontalDefectVersineSymmetric.js',
    // ],
    // horizontaldefect11: [
    //   'test/specs/ProjectConfiguration/DefectCalculation/HorizontalDefects/HorizontalDefectVersineCurvature.js',
    // ],
    // horizontaldefect12: [
    //   'test/specs/ProjectConfiguration/DefectCalculation/HorizontalDefects/HorizontalDefectVersineSymCur.js',
    // ],
    // cantdefect1: [
    //   'test/specs/ProjectConfiguration/DefectCalculation/CantDefectTables/CantDefect.js',
    // ],
    // cantdefect2: [
    //   'test/specs/ProjectConfiguration/DefectCalculation/CantDefectTables/SymmetricCurvature.js',
    // ],

    // verticaldefect1: [
    //   'test/specs/ProjectConfiguration/DefectCalculation/VerticalVersine/VerticalDefectD1.js',
    // ],
    // verticaldefect2: [
    //   'test/specs/ProjectConfiguration/DefectCalculation/VerticalVersine/VerticalDefectD1Sym.js',
    // ],
    // verticaldefect3: [
    //   'test/specs/ProjectConfiguration/DefectCalculation/VerticalVersine/VerticalDefectD1Cur.js',
    // ],
    // verticaldefect4: [
    //   'test/specs/ProjectConfiguration/DefectCalculation/VerticalVersine/VerticalDefectD1SymCur.js',
    // ],
    // verticaldefect5: [
    //   'test/specs/ProjectConfiguration/DefectCalculation/VerticalVersine/VerticalDefectD2.js',
    // ],
    // verticaldefect6: [
    //   'test/specs/ProjectConfiguration/DefectCalculation/VerticalVersine/VerticalDefectD2Sym.js',
    // ],
    // verticaldefect7: [
    //   'test/specs/ProjectConfiguration/DefectCalculation/VerticalVersine/VerticalDefectD2Cur.js',
    // ],
    // verticaldefect8: [
    //   'test/specs/ProjectConfiguration/DefectCalculation/VerticalVersine/VerticalDefectD2SymCur.js',
    // ],
    // verticaldefect9: [
    //   'test/specs/ProjectConfiguration/DefectCalculation/VerticalVersine/VerticalDefectVersine.js',
    // ],
    // verticaldefect10: [
    //   'test/specs/ProjectConfiguration/DefectCalculation/VerticalVersine/VerticalDefectVersineSym.js',
    // ],
    // verticaldefect11: [
    //   'test/specs/ProjectConfiguration/DefectCalculation/VerticalVersine/VerticalDefectVersineCur.js',
    // ],
    // verticaldefect12: [
    //   'test/specs/ProjectConfiguration/DefectCalculation/VerticalVersine/VerticalDefectVersineSymCur.js',
    // ],

    // measurement module
    measurementdefecttable1: ['test/specs/Measurement/defectTable.js'],
    measurementdefecttable2: ['test/specs/Measurement/defectTableChartReport.js'],
    measurementdefecttable3: ['test/specs/Measurement/jumpLocal.js'],
    measurementeventtable1: ['test/specs/Measurement/eventsTable.js'],
    measurementeventtable2: ['test/specs/Measurement/eventsreport.js'],
    measurementeventtable3: ['test/specs/Measurement/skiplocal.js'],
    // templatemanager1: [
    //   'test/specs/TemplateManager/templateManager-generalInfo.js',
    // ],
    // templatemanager2: [
    //   'test/specs/TemplateManager/templateManager-trackVersineConfig.js',
    // ],
    // templatemanager3: [
    //   'test/specs/TemplateManager/templateManager-speedZones.js',
    // ],
    // templatemanager4: [
    //   'test/specs/TemplateManager/templateManager-gaugeDefect.js',
    // ],
    // templatemanager5: [
    //   'test/specs/TemplateManager/templateManager-cantDefect.js',
    // ],
    // templatemanager6: [
    //   'test/specs/TemplateManager/templateManager-twistLimit.js',
    // ],
    // templatemanager7: [
    //   'test/specs/TemplateManager/templateManager-horizontalDefect.js',
    // ],
    // templatemanager8: [
    //   'test/specs/TemplateManager/templateManager-verticalDefect.js',
    // ],
    // templatemanager9: [
    //   'test/specs/TemplateManager/templateManager-tqiConfig.js',
    // ],
    reprocessing: ['test/specs/ProjectStructure/ProjectTree/reprocessing.js'],
    measurementchartreport: ['./test/specs/Measurement/Reports/measurementChartReport.js'],
    measurementchartreport1: ['./test/specs/Measurement/Reports/measurementChartReportConfigChange.js'],
    tabularreport: ['./test/specs/Measurement/Reports/tabularReport.js'],
    tabularreport1: ['./test/specs/Measurement/Reports/tabularReportConfigChange.js'],
    defectchartreport: ['./test/specs/Measurement/Reports/defectChartReport.js'],
    defectchartreport1: ['./test/specs/Measurement/Reports/defectChartReportConfigChange.js'],
    trackdatacsv: ['./test/specs/Measurement/Reports/trackDataCSV.js'],
    trackdatacsv1: ['./test/specs/Measurement/Reports/trackDataCSVConfigChange.js'],

    // helper scripts
    helpers: [
      // './test/specs/HelperScripts/deleteProjects.js',
      './test/specs/HelperScripts/deleteProject1.js',
    ],
    dummy: ['./test/specs/HelperScripts/dummy.js'],
  },
  // Patterns to exclude.
  exclude: [
    // 'path/to/excluded/files'
  ],
  //
  // ============
  // Capabilities
  // ============
  // Define your capabilities here. WebdriverIO can run multiple capabilities at the same
  // time. Depending on the number of capabilities, WebdriverIO launches several test
  // sessions. Within your capabilities you can overwrite the spec and exclude options in
  // order to group specific specs to a specific capability.
  //
  // First, you can define how many instances should be started at the same time. Let's
  // say you have 3 different capabilities (Chrome, Firefox, and Safari) and you have
  // set maxInstances to 1; wdio will spawn 3 processes. Therefore, if you have 10 spec
  // files and you set maxInstances to 10, all spec files will get tested at the same time
  // and 30 processes will get spawned. The property handles how many capabilities
  // from the same test should run tests.
  //
  maxInstances: 1,
  //
  // If you have trouble getting all important capabilities together, check out the
  // Sauce Labs platform configurator - a great tool to configure your capabilities:
  // https://saucelabs.com/platform/platform-configurator
  //
  capabilities: [
    {
      // maxInstances can get overwritten per capability. So if you have an in-house Selenium
      // grid with only 5 firefox instances available you can make sure that not more than
      // 5 instances get started at a time.
      maxInstances: 1,
      //
      // browserName: os.platform() === 'win32' ? 'chrome' : 'chrome',
      browserName: 'chrome',
      // browserVersion: 'stable',
      // browserVersion: '128.0.6613.137',
      'goog:chromeOptions': {
        args: props,
      },

      // 'goog:chromeOptions': {
      //   args: ['--window-size=1920,1080'],
      // },

      'ms:edgeOptions': {
        args: ['--start-maximized'],
        // args: ['headless', 'disable-gpu', '--window-size=1920,1080']
      },
      acceptInsecureCerts: true,
      // If outputDir is provided WebdriverIO can capture driver session logs
      // it is possible to configure which logTypes to include/exclude.
      // excludeDriverLogs: ['*'], // pass '*' to exclude all driver session logs
      // excludeDriverLogs: ['bugreport', 'server'],

      // 'wdio:devtoolsOptions': {
      //     defaultViewport: null
      // }
    },
  ],
  //
  // ===================
  // Test Configurations
  // ===================
  // Define all options that are relevant for the WebdriverIO instance here
  //
  // Level of logging verbosity: trace | debug | info | warn | error | silent
  logLevel: 'info',
  //
  // Set specific log levels per logger
  // loggers:
  // - webdriver, webdriverio
  // - @wdio/browserstack-service, @wdio/devtools-service, @wdio/sauce-service
  // - @wdio/mocha-framework, @wdio/jasmine-framework
  // - @wdio/local-runner
  // - @wdio/sumologic-reporter
  // - @wdio/cli, @wdio/config, @wdio/utils
  // Level of logging verbosity: trace | debug | info | warn | error | silent
  // logLevels: {
  //     webdriver: 'info',
  //     '@wdio/appium-service': 'info'
  // },
  //
  // If you only want to run your tests until a specific amount of tests have failed use
  // bail (default is 0 - don't bail, run all tests).
  bail: 0,
  //
  // Set a base URL in order to shorten url command calls. If your `url` parameter starts
  // with `/`, the base url gets prepended, not including the path portion of your baseUrl.
  // If your `url` parameter starts without a scheme or `/` (like `some/path`), the base url
  // gets prepended directly.
  baseUrl: url[process.env.ENV],
  //
  // Default timeout for all waitFor* commands.
  waitforTimeout: 10000,
  //
  // Default timeout in milliseconds for request
  // if browser driver or grid doesn't send response
  connectionRetryTimeout: 120000,
  //
  // Default request retries count
  connectionRetryCount: 3,
  //
  // Test runner services
  // Services take over a specific job you don't want to take care of. They enhance
  // your test setup with almost no effort. Unlike plugins, they don't add new
  // commands. Instead, they hook themselves up into the test process.
  // services: [],
  //
  args: ['--verbose'],
  outputDir: './logs',
  // Framework you want to run your specs with.
  // The following are supported: Mocha, Jasmine, and Cucumber
  // see also: https://webdriver.io/docs/frameworks
  //
  // Make sure you have the wdio adapter package for the specific framework installed
  // before running any tests.
  framework: 'mocha',
  //
  // The number of times to retry the entire specfile when it fails as a whole
  // specFileRetries: 1,
  //
  // Delay in seconds between the spec file retry attempts
  // specFileRetriesDelay: 0,
  //
  // Whether or not retried spec files should be retried immediately or deferred to the end of the queue
  // specFileRetriesDeferred: false,
  //
  // Test reporter for stdout.
  // The only one supported by default is 'dot'
  // see also: https://webdriver.io/docs/dot-reporter

  reporters: [
    'spec',
    [
      'junit',
      {
        outputDir: 'junit-results',
        outputFileFormat: function (options) {
          return `results-${options.cid}.${options.suite[0]}.xml`;
        },
        useFullSuiteTitle: true,
      },
    ],
    // ['allure', {
    //   outputDir: 'allure-results',
    //   outputFileFormat: function (options) {
    //     return `results-${options.cid}.${options.suite[0]}.xml`;
    //   },
    // }]
  ],

  // onComplete: function() {
  //     const reportError = new Error('Could not generate Allure report')
  //     const generation = allure(['generate', 'allure-results', '--clean'])
  //     return new Promise((resolve, reject) => {
  //         const generationTimeout = setTimeout(
  //             () => reject(reportError),
  //             5000)

  //         generation.on('exit', function(exitCode) {
  //             clearTimeout(generationTimeout)
  //             if (exitCode !== 0) {
  //                 return reject(reportError)
  //             }
  //             console.log('Allure report successfully generated')
  //             resolve()
  //         })
  //     })
  // },
  // afterTest: async function(test, context, { error, result, duration, passed, retries }) {
  //     if (error) {
  //         await browser.takeScreenshot();
  //     }
  // },
  //
  // Options to be passed to Mocha.
  // See the full list at http://mochajs.org/
  mochaOpts: {
    ui: 'bdd',
    timeout: 6000000,
    // require: ['tsx/register'],
  },
  //
  // =====
  // Hooks
  // =====
  // WebdriverIO provides several hooks you can use to interfere with the test process in order to enhance
  // it and to build services around it. You can either apply a single function or an array of
  // methods to it. If one of them returns with a promise, WebdriverIO will wait until that promise got
  // resolved to continue.
  /**
   * Gets executed once before all workers get launched.
   * @param {object} config wdio configuration object
   * @param {Array.<Object>} capabilities list of capabilities details
   */
  // onPrepare: function (config, capabilities) {
  // },
  /**
   * Gets executed before a worker process is spawned and can be used to initialise specific service
   * for that worker as well as modify runtime environments in an async fashion.
   * @param  {string} cid      capability id (e.g 0-0)
   * @param  {object} caps     object containing capabilities for session that will be spawn in the worker
   * @param  {object} specs    specs to be run in the worker process
   * @param  {object} args     object that will be merged with the main configuration once worker is initialized
   * @param  {object} execArgv list of string arguments passed to the worker process
   */
  // onWorkerStart: function (cid, caps, specs, args, execArgv) {
  // },
  /**
   * Gets executed just after a worker process has exited.
   * @param  {string} cid      capability id (e.g 0-0)
   * @param  {number} exitCode 0 - success, 1 - fail
   * @param  {object} specs    specs to be run in the worker process
   * @param  {number} retries  number of retries used
   */
  // onWorkerEnd: function (cid, exitCode, specs, retries) {
  // },
  /**
   * Gets executed just before initialising the webdriver session and test framework. It allows you
   * to manipulate configurations depending on the capability or spec.
   * @param {object} config wdio configuration object
   * @param {Array.<Object>} capabilities list of capabilities details
   * @param {Array.<String>} specs List of spec file paths that are to be run
   * @param {string} cid worker id (e.g. 0-0)
   */
  // beforeSession: function (config, capabilities, specs, cid) {
  // },
  /**
   * Gets executed before test execution begins. At this point you can access to all global
   * variables like `browser`. It is the perfect place to define custom commands.
   * @param {Array.<Object>} capabilities list of capabilities details
   * @param {Array.<String>} specs        List of spec file paths that are to be run
   * @param {object}         browser      instance of created browser/device session
   */
  // before: function (capabilities, specs) {
  // },
  /**
   * Runs before a WebdriverIO command gets executed.
   * @param {string} commandName hook command name
   * @param {Array} args arguments that command would receive
   */
  // beforeCommand: function (commandName, args) {
  // },
  /**
   * Hook that gets executed before the suite starts
   * @param {object} suite suite details
   */
  // beforeSuite: function (suite) {
  // },
  /**
   * Function to be executed before a test (in Mocha/Jasmine) starts.
   */
  // beforeTest: function (test, context) {
  // },
  /**
   * Hook that gets executed _before_ a hook within the suite starts (e.g. runs before calling
   * beforeEach in Mocha)
   */
  // beforeHook: function (test, context, hookName) {
  // },
  /**
   * Hook that gets executed _after_ a hook within the suite starts (e.g. runs after calling
   * afterEach in Mocha)
   */
  // afterHook: function (test, context, { error, result, duration, passed, retries }, hookName) {
  // },
  /**
   * Function to be executed after a test (in Mocha/Jasmine only)
   * @param {object}  test             test object
   * @param {object}  context          scope object the test was executed with
   * @param {Error}   result.error     error object in case the test fails, otherwise `undefined`
   * @param {*}       result.result    return object of test function
   * @param {number}  result.duration  duration of test
   * @param {boolean} result.passed    true if test has passed, otherwise false
   * @param {object}  result.retries   information about spec related retries, e.g. `{ attempts: 0, limit: 0 }`
   */
  // afterTest: async function (
  //   test,
  //   context,
  //   { error, result, duration, passed, retries }
  // ) {
  //   if (!passed || error) {
  //     await browser.takeScreenshot();
  //     await browser.saveScreenshot(`screenshots/${test.title}.png`);
  //   }
  // },

  /**
   * Hook that gets executed after the suite has ended
   * @param {object} suite suite details
   */
  // afterSuite: function (suite) {
  // },
  /**
   * Runs after a WebdriverIO command gets executed
   * @param {string} commandName hook command name
   * @param {Array} args arguments that command would receive
   * @param {number} result 0 - command success, 1 - command error
   * @param {object} error error object if any
   */
  // afterCommand: function (commandName, args, result, error) {
  // },
  /**
   * Gets executed after all tests are done. You still have access to all global variables from
   * the test.
   * @param {number} result 0 - test pass, 1 - test fail
   * @param {Array.<Object>} capabilities list of capabilities details
   * @param {Array.<String>} specs List of spec file paths that ran
   */
  // after: function (result, capabilities, specs) {
  // },
  /**
   * Gets executed right after terminating the webdriver session.
   * @param {object} config wdio configuration object
   * @param {Array.<Object>} capabilities list of capabilities details
   * @param {Array.<String>} specs List of spec file paths that ran
   */
  // afterSession: function (config, capabilities, specs) {
  // },
  /**
   * Gets executed after all workers got shut down and the process is about to exit. An error
   * thrown in the onComplete hook will result in the test run failing.
   * @param {object} exitCode 0 - success, 1 - fail
   * @param {object} config wdio configuration object
   * @param {Array.<Object>} capabilities list of capabilities details
   * @param {<Object>} results object containing test results
   */
  // onComplete: function(exitCode, config, capabilities, results) {
  // },
  /**
   * Gets executed when a refresh happens.
   * @param {string} oldSessionId session ID of the old session
   * @param {string} newSessionId session ID of the new session
   */
  // onReload: function(oldSessionId, newSessionId) {
  // }
};
