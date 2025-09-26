# l3-automationtest-amberg-engr

# Project Setup

Clone the Project and switch to the stg branch.

To install all the dependencies, execute the following command. Make sure you have nodejs installed on your machine.

```sh
npm install



```

# Available environment variables

We use three environment variables to manage different environments:

1. dev - http://dev-amberg.seliselocal.com/
2. stg - https://stage-amberg.selise.biz/
3. local - https://application.amberg.rms:6400/

# Run all the suites (bash)

To run all the suites at once, use the following command: `./run-all-suites.sh`, and provide the envName (dev/stage/local) as an argument. By default, it will run on the stage, and there is no need to provide any environment. If you want to run in the dev environment, use the following command. This command essentially executes all the suites one by one in a loop.

```sh
./run-all-suites.sh envName


```

Replace envName with dev, stg or local.

# Run all the suites (Powershell - for windows)

To run all the suites in PowerShell, open the PowerShell terminal and execute the following command: `powershell -ExecutionPolicy Bypass -File .\run-all-suites.ps1`, You can optionally provide the environment (dev/stage/local) as an argument. By default, the script runs in the stage environment, so specifying an environment is not necessary.

```sh
powershell -ExecutionPolicy Bypass -File .\run-all-suites.ps1 envName


```

This command executes all the test suites sequentially in a loop.

# Run all the suites (Bat script - for windows)

```sh
.\run-all-suites.bat envName


```

# Run the Single Test Suites

To run all suites one by one, you can use the following type of commands.

```sh
npm run login envName



```

Replace "login" with the names of the other suites, and you're good to go.

If you're running this project for the first time, you'll need to set up the WebDriverIO configuration when running any suite. Please select all the default options during the configuration setup.

# Run in Jenkins

Just execute the following bash script to run all the suites. It is recommended to use the local (installer) environment. You can do so with the following command:

```sh
./run-all-suites.sh envName


```

If we want to execute the bat script, we have to select 'Execute Windows batch command' in build step and execute this command:

```sh
.\run-all-suites.bat envName


```

# Generate JUnit Report

The JUnit report will be generated after all the test suites have been completed.

# Generate Allure Report

To generate an Allure report and view it in HTML format after running all the test suites, you need to execute the following command.

```sh
npm run publish

```

# Generate Test Mapping

```sh
npm run generate-test-mapping
```

# Generate Allure Report From jUnit XML

```sh
npm run publish-from-xml
```
