# 🧪 Automated Test Scenarios

<details>
<summary><strong>📂 Suite: apiEn</strong></summary>

- 📄 **File**: `en.ts`
  - 🧪 **Describe**: API: EN Severity Limits by Stationing Range
  - 🔍 **Scenarios**:
    - should return a non-empty response
    - should match expected Gauge limits
    - should match expected GaugeNominalMeanToPeak limits
    - should match expected GaugeMeanToPeak limits
    - should match expected Cant limits
    - should match expected TwistBase1 limits
    - should match expected TwistBase2 limits
    - should match expected TwistBase3 limits
    - should match expected HorizontalAlignment D1Limits
    - should match expected HorizontalAlignment D2Limits
    - should match expected HorizontalAlignment VersineBase1Limits
    - should match expected HorizontalAlignment VersineBase2Limits
    - should match expected VerticalAlignment D1Limits
    - should match expected VerticalAlignment D2Limits
    - should match expected VerticalAlignment VersineBase1Limits
    - should match expected VerticalAlignment VersineBase2Limits

</details>

<details>
<summary><strong>📂 Suite: apiSrt</strong></summary>

- 📄 **File**: `srt.ts`
  - 🧪 **Describe**: API: SRT Severity Limits by Stationing Range
  - 🔍 **Scenarios**:
    - should return a non-empty response
    - should match expected Gauge limits
    - should match expected GaugeNominalMeanToPeak limits
    - should match expected GaugeMeanToPeak limits
    - should match expected Cant limits
    - should match expected TwistBase1 limits
    - should match expected TwistBase2 limits
    - should match expected TwistBase3 limits
    - should match expected HorizontalAlignment D1Limits
    - should match expected HorizontalAlignment D2Limits
    - should match expected HorizontalAlignment VersineBase1Limits
    - should match expected HorizontalAlignment VersineBase2Limits
    - should match expected VerticalAlignment D1Limits
    - should match expected VerticalAlignment D2Limits
    - should match expected VerticalAlignment VersineBase1Limits
    - should match expected VerticalAlignment VersineBase2Limits

</details>

<details>
<summary><strong>📂 Suite: login</strong></summary>

- 📄 **File**: `loginpage.js`
  - 🧪 **Describe**: Login
  - 🔍 **Scenarios**:
    - check page title & should login with valid credentials
    - logout from Amberg RMS

</details>

<details>
<summary><strong>📂 Suite: projecttree</strong></summary>

- 📄 **File**: `projectTree.js`
  - 🧪 **Describe**: Projecttree 
  - 🔍 **Scenarios**:
    - should add a new project
    - should search by project name & go to details of a project
    - Project name found
    - Add Line Section
    - Line Section created successfully alert getting
    - Line Section details check
    - Update Line Section
    - Line Section edited successfully alert getting
    - Add Track
    - Track created successfully alert getting
    - Track details check
    - Track Name found
    - Update Track
    - Track Name found
    - Add Design
    - Design created successfully alert getting
    - Design details check
    - Design Name found
    - Design Update
    - Adding New Speed Information
    - Speed created successfully alert getting
    - Updating Speed Information
    - Speed updated successfully alert getting
    - Deleting Speed Information
    - Speed updated successfully alert getting
    - Add Job
    - Job created successfully alert getting
    - Job details check
    - Job Name found
    - Open Job Editing Pop-up
    - Updating Job Information
    - Job updated successfully alert getting
    - Delete Job
    - Job deleted successfully alert getting
    - Delete Design Entry
    - Design deleted successfully alert getting
    - Delete Track Entry
    - Track deleted successfully alert getting
    - Delete Line Section Entry
    - Line Section deleted successfully alert getting
    - Delete Project
    - Project deleted successfully alert getting

</details>

<details>
<summary><strong>📂 Suite: exportimport</strong></summary>

- 📄 **File**: `ExportImport.js`
  - 🧪 **Describe**: Import & Export Project Tests
  - 🔍 **Scenarios**:
    - Import a New Project
    - Complete Import of New Project
    - Import an Existing Project
    - Complete Import of Existing Project
    - Navigate to Project Page
    - Export Project with Structure & Design
    - Export Project with Structure, Design, and Measurements

</details>

<details>
<summary><strong>📂 Suite: importanalysis</strong></summary>

- 📄 **File**: `importAnalysis.js`
  - 🧪 **Describe**: Import & Analysis Tests
  - 🔍 **Scenarios**:
    - Navigate to Create Analysis Page
    - Create New Analysis
    - Create Analysis with Monitoring
    - Edit Existing Analysis
    - Delete Existing Analysis

</details>

<details>
<summary><strong>📂 Suite: analysischeck</strong></summary>

- 📄 **File**: `analysisCheck.js`
  - 🧪 **Describe**: Analysis Workflow
  - 🔍 **Scenarios**:
    - Should import a project
    - Should confirm project import
    - Should navigate to create analysis page
    - Should create analysis with monitoring
    - Should navigate to measurement page
    - Should navigate to configuration page

</details>

<details>
<summary><strong>📂 Suite: settings1</strong></summary>

- 📄 **File**: `settings.js`
  - 🧪 **Describe**: Settings 
  - 🔍 **Scenarios**:
    - Settings - Configuration Template
    - Settings - Language Settings

</details>

<details>
<summary><strong>📂 Suite: settings2</strong></summary>

- 📄 **File**: `unitSettings.js`
  - 🧪 **Describe**: Unit settings
  - 🔍 **Scenarios**:
    - Verify the table columns of the Unit Settings dialogue
    - Verify the rows of the Unit Settings dialogue
    - Verify that the right side of the Unit Settings dialogue contains buttons for Templates
    - Verify that the table in the Unit Settings dialogue has the same columns as described above
    - Verify that the table in the Unit Settings dialogue has the same rows as described above
    - Verify that clicking on a Template button changes the unit format in the table
    - Verify that when changes are detected, the user is asked to confirm his action before discarding changes
    - Verify that the top bar is displayed correctly in the Unit Settings edit page
    - Exhausted combination check in unit settings
    - Verify that the top bar is displayed correctly in the Unit Settings view page
    - Verify that clicking on the back arrow button in the Unit Settings view page returns to the previous page

</details>

<details>
<summary><strong>📂 Suite: inputfieldformat</strong></summary>

- 📄 **File**: `inputFieldFormat.js`
  - 🧪 **Describe**: KmHm input field test
  - 🔍 **Scenarios**:
    - should validate km+m letter input for Start.Stationing
    - should validate km+m + icon input for Start.Stationing
    - should validate characters after + icon for Start.Stationing
    - should validate out of range value for Start.Stationing
    - should validate km+m letter input for End.Stationing
    - should validate km+m + icon input for End.Stationing
    - should validate characters after + icon for End.Stationing
    - should validate out of range value for End.Stationing

</details>

<details>
<summary><strong>📂 Suite: customerinfo</strong></summary>

- 📄 **File**: `customerServiceProviderInfo.ts`
  - 🧪 **Describe**: General info check in project configuration
  - 🔍 **Scenarios**:
    - check customer information
    - edit customer information
    - updated customer info check
    - check service provider information
    - edit service provider information
    - updated service provider info check

</details>

<details>
<summary><strong>📂 Suite: generalinfoparams</strong></summary>

- 📄 **File**: `generalInfoParams.ts`
  - 🧪 **Describe**: General Information & Parameters Configuration Validation
  - 🔍 **Scenarios**:
    - Should display required field validation messages when all mandatory fields are empty
    - Should remove validation error when valid configuration name is entered
    - Should show range validation error when invalid sampling step value is entered
    - Should remove validation errors when valid sampling step value is entered
    - Should show minimum value validation error when curvature threshold is below threshold
    - Should remove validation errors when valid curvature threshold value is entered
    - Should successfully save configuration when all fields have valid values
    - Should display updated values correctly in the configuration view page

</details>

<details>
<summary><strong>📂 Suite: speedzone1</strong></summary>

- 📄 **File**: `speedZone.ts`
  - 🧪 **Describe**: Speed Zone Configuration Management
  - 🔍 **Scenarios**:
    - Should create a new speed zone with validation checks and proper configuration
    - Should verify speed zone impact on defect limit tables and adjust maximum values across all defect types
    - Should successfully delete an existing speed zone and verify its removal from configuration
    - Should enforce maximum limit of 10 speed zones and display appropriate validation message

</details>

<details>
<summary><strong>📂 Suite: speedzone2</strong></summary>

- 📄 **File**: `adjustSpeedZones.ts`
  - 🧪 **Describe**: Adjust Speedzone 
  - 🔍 **Scenarios**:
    - Should delete speed zone from middle position (Zone C) in edit mode
    - Should verify min and max values are correctly adjusted after middle zone deletion
    - Should verify deleted speed zone is removed from all limit tables with proper value adjustments
    - Should save speed zone configuration changes and display success message
    - Should verify speed zone adjustments are reflected in view mode after save
    - Should verify deleted speed zone C is removed from all limit tables in view mode
    - Should delete all remaining speed zones and verify none exist

</details>

<details>
<summary><strong>📂 Suite: Severity Levels Configuration</strong></summary>

- 📄 **File**: `severityLevels.ts`
  - 🧪 **Describe**: Severity Levels: End-to-End UI flow and field validations
  - 🔍 **Scenarios**:
    - Given no severity levels, when a new severity is added, then abbreviation is auto-generated
    - Given an incomplete severity level fields, when attempting to save, then validation errors are shown
    - Given a new severity level is added, when viewing the config, then severity info is displayed correctly
    - Given a severity level is added, when viewing limit tables, then severity is visible in all columns
    - Given maximum severity levels exist, when clicking Add button, then add button should be disabled
    - Given custom severity levels exist, when all custom severity levels are deleted, then the Add button should be re-enabled

</details>

<details>
<summary><strong>📂 Suite: gaugedefect</strong></summary>

- 📄 **File**: `gaugeDefect.ts`
  - 🧪 **Describe**: Gauge Defect Configuration Management and Validation
  - 🔍 **Scenarios**:
    - Should validate nominal gauge input field with required and range validation
    - Should enable mean to peak section and display related input fields when checkbox is checked
    - Should validate base length input field with required and range validation
    - Should validate limit input field with required and min-max validation
    - Should make minimum input fields readonly when symmetric limits checkbox is enabled
    - Should create separate tabs for straight and curve when consider curvature is enabled
    - Should create separate tabs for timber and concrete when consider sleeper type is enabled
    - Should create combined tabs when both consider curvature and sleeper type are enabled
    - Should display validation errors and error indicators when attempting to save without required limit values
    - Should remove validation errors when all required limit values are filled
    - Should successfully save configuration and display updated values in view mode

</details>

<details>
<summary><strong>📂 Suite: gaugechange</strong></summary>

- 📄 **File**: `gaugeChange.ts`
  - 🧪 **Describe**: Gauge Change Configuration Management and Validation
  - 🔍 **Scenarios**:
    - Should validate gauge change input field with required text
    - Add 3 gauge change base
    - Update a gauge change base
    - Delete a gauge change base

</details>

<details>
<summary><strong>📂 Suite: cantdefect</strong></summary>

- 📄 **File**: `cantDefect.ts`
  - 🧪 **Describe**: Cant Defect Configuration Management and Validation
  - 🔍 **Scenarios**:
    - Should validate cant base input field with required and range validation
    - Should validate base length input field with required and range validation
    - Should create separate tabs for straight and curve when consider curvature is enabled
    - Should display validation errors and error indicators when attempting to save without required limit values
    - Should remove validation errors when all required limit values are filled
    - Should successfully save configuration and display updated values of cant defect in view mode

</details>

<details>
<summary><strong>📂 Suite: twist</strong></summary>

- 📄 **File**: `twist.ts`
  - 🧪 **Describe**: Twist Defect Configuration - Complete Management and Validation Tests
  - 🔍 **Scenarios**:
    - Should validate twist base 1 input field with required field and range validation
    - Should successfully add new twist bases and validate input requirements
    - Should create individual tabs for each twist base configuration
    - Should create separate straight and curve tabs when consider curvature is enabled
    - Should display comprehensive validation errors when attempting to save without required limit values
    - Should successfully remove all validation errors when all required limit values are properly filled
    - Should successfully save twist configuration and display all updated values in view mode
    - Should successfully delete twist bases and remove corresponding limit tabs
    - Should hide all limit tabs when Dynamic EN13848 calculation is enabled
    - Should successfully save twist configuration and hide all limit tabs when Dynamic EN13848 calculation is enabled

</details>

<details>
<summary><strong>📂 Suite: horizontalalignment</strong></summary>

- 📄 **File**: `horizontalAlignment.ts`
  - 🧪 **Describe**: Horizontal Alignment Configuration Management and Validation
  - 🔍 **Scenarios**:
    - Should uncheck Symmetric limit and save config
    - Update D1 Value and save config
    - Update D2 Value and save config
    - Update Horizontal Versine Value and save config
    - Add chord length and save config
    - Update to free ratio and save config
    - Remove Alignment D2 and save config
    - Remove Horizontal Versine and save config

</details>

<details>
<summary><strong>📂 Suite: verticalalignment</strong></summary>

- 📄 **File**: `verticalAlignment.ts`
  - 🧪 **Describe**: Vertical Alignment Configuration Management and Validation
  - 🔍 **Scenarios**:
    - Should uncheck Symmetric limit and save config
    - Update D1 Value and save config
    - Update D2 Value and save config
    - Update Horizontal Versine Value and save config
    - Add chord length and save config
    - Update to free ratio and save config
    - Remove Alignment D2 and save config
    - Remove Vertical Versine and save config

</details>

<details>
<summary><strong>📂 Suite: createTemplate</strong></summary>

- 📄 **File**: `createTemplate.ts`
  - 🧪 **Describe**: Template Manager: Create, Export, and Delete Configuration Template
  - 🔍 **Scenarios**:
    - should create a new configuration template
    - should verify the created template configuration
    - should export the configuration template
    - should delete the test template

</details>

<details>
<summary><strong>📂 Suite: importTemplate</strong></summary>

- 📄 **File**: `importTemplate.ts`
  - 🧪 **Describe**: Template Manager: Import and Validate Configuration Template
  - 🔍 **Scenarios**:
    - should import a configuration template
    - should verify the imported template configuration

</details>

<details>
<summary><strong>📂 Suite: useTemplate</strong></summary>

- 📄 **File**: `useTemplate.ts`
  - 🧪 **Describe**: Template Manager: Use and Validate Configuration Templates
  - 🔍 **Scenarios**:
    - should not show the current template in the use template dropdown
    - should select SRT Thailand template and enable the Reset button
    - should validate configuration values for SRT Thailand template
    - should reset the config and check the impact
    - should save the configuration and show update message

</details>

<details>
<summary><strong>📂 Suite: en13848</strong></summary>

- 📄 **File**: `en13848.ts`
  - 🧪 **Describe**: EN-13848 Project Configuration: Value Consistency Checks
  - 🔍 **Scenarios**:
    - should match General Information and parameters with expected values
    - should match Speed Zones with expected values
    - should match Severity Levels with expected values
    - should match Gauge Defect configuration with expected values
    - should match Gauge Change configuration with expected values
    - should match Cant Defect configuration with expected values
    - should match Twist Defect configuration with expected values
    - should match Horizontal Alignment configuration with expected values
    - should match Vertical Alignment configuration with expected values
    - should match Track Quality Index (TQI) configuration with expected values

</details>

<details>
<summary><strong>📂 Suite: trackversineconfig1</strong></summary>

- 📄 **File**: `TrackCalculationParam.js`
  - 🧪 **Describe**: Track Calculation Parameter fields value testing
  - 🔍 **Scenarios**:
    - Add New Project Process
    - Go to Project Config Page
    - Verify all the input fields in Edit Configuration
    - Identify and verify all the mandatory fields
    - checking values in VIEW
    - Delete Project:

</details>

<details>
<summary><strong>📂 Suite: trackversineconfig2</strong></summary>

- 📄 **File**: `VersineCalc.js`
  - 🧪 **Describe**: Versine Calculation Parameter fields value testing
  - 🔍 **Scenarios**:
    - Login to Amberg RMS
    - Add New Project Process
    - Go to Project Config Page
    - Identify and verify all the mandatory fields
    - Versine Calculation - Horizontal Versine value validation
    - Versine Calculation - Vertical Versine value validation
    - Versine Calculation-> Method of Versine Calculation select

</details>

<details>
<summary><strong>📂 Suite: tqi</strong></summary>

- 📄 **File**: `tqi.ts`
  - 🧪 **Describe**: Twist Defect Configuration - Complete Management and Validation Tests
  - 🔍 **Scenarios**:
    - Should validate Length of Segment field
    - Should update TQI Calculation method
    - Update Input parameters
    - Update TQI Name

</details>

<details>
<summary><strong>📂 Suite: globalconfig1</strong></summary>

- 📄 **File**: `configValueMatchEN.js`
  - 🧪 **Describe**: Config value match of EN-13848 in Amberg RMS
  - 🔍 **Scenarios**:
    - Track calculations parameter match
    - Versine calculations parameter match
    - Speed zone parameter match
    - Speed dependent limits parameter match
    - GAUGE DEFECT LIMITS parameter match
    - Limit table speed zone parameter match
    - Limit alert Min severity 1 parameter match
    - Limit alert Max severity 1 parameter match
    - Intervention Limit Min severity 2 parameter match
    - Intervention Limit Max severity 2 parameter match
    - Immediate Action Min severity 3
    - Immediate Action Max severity 3
    - CANT DEFECT LIMITS
    - CANT Limit tables Speed Zone
    - Cant Limit alert Min severity 1 parameter match
    - Cant Limit alert Max severity 1 parameter match
    - Cant Intervention Min severity 2 parameter match
    - Cant Intervention Max severity 2 parameter match
    - cant Immediate Action Min severity 3
    - cant Immediate Action Max severity 3
    - Twist limits
    - Twist Limit tables Speed Zone
    - Twist Min severity 1 parameter match
    - Twist Max severity 1 parameter match
    - Twist Intervention Min severity 2 parameter match
    - Twist Intervention Max severity 2 parameter match
    - Twist Immediate Action Min severity 3
    - Twist Immediate Action Max severity 3
    - HORIZONTAL ALIGNMENT LIMITS
    - Horizontal Limit tables Speed Zone
    - Horizontal Min severity 1 parameter match
    - Horizontal Max severity 1 parameter match
    - Horizontal Intervention Min severity 2 parameter match
    - Horizontal Intervention Max severity 2 parameter match
    - Horizontal Immediate Action Min severity 3
    - Horizontal Immediate Action Max severity 3
    - VERTICAL ALIGNMENT LIMITS
    - VERTICAL Limit tables Speed Zone
    - Vertical Min severity 1 parameter match
    - Vertical Max severity 1 parameter match
    - Vertical Intervention Min severity 2 parameter match
    - Vertical Intervention Max severity 2 parameter match
    - Vertical Immediate Action Min severity 3
    - Vertical Immediate Action Max severity 3
    - Track Quality Index
    - Min tqi Index
    - Max tqi Index

</details>

<details>
<summary><strong>📂 Suite: globalconfig2</strong></summary>

- 📄 **File**: `updateValuesofGCEN.js`
  - 🧪 **Describe**: Update values of EN-13848 in Amberg RMS
  - 🔍 **Scenarios**:
    - HORIZONTAL ALIGNMENT LIMITS and Alignment D2 with Limit parameters Symmetric limits
    - VERTICAL ALIGNMENT LIMITS and Longitudinal Level D2 with Limit parameters Symmetric limits
    - Save changes and Verify Horizontal and Vertical Value with view
    - Verify Vertical Value with view

</details>

<details>
<summary><strong>📂 Suite: globalconfig3</strong></summary>

- 📄 **File**: `configValueMatchSRT.js`
  - 🧪 **Describe**: Config value match of SRT Thailand in Amberg RMS
  - 🔍 **Scenarios**:
    - Track calculations parameter match
    - Versine calculations parameter match
    - Defect Calculation: Speed Zone and Curvature Threshold
    - Gauge Limit table : all four tables
    - Cant Defect Limits
    - Cant Defect Limits : Limit Table
    - Twist Limits : Limit Table
    - Horizontal Alignment Limits
    - Horizontal Alignment: Straight & Curve table
    - Vertical Alignment Limits
    - Vertical Alignment Limit Table

</details>

<details>
<summary><strong>📂 Suite: tqiconfig1</strong></summary>

- 📄 **File**: `TQIConfig.js`
  - 🧪 **Describe**: TQI Configuration Testing
  - 🔍 **Scenarios**:
    - Login to Amberg RMS
    - Add New Project Process
    - Go to Project Config Page
    - Evaluation Method -> Discrete - Verify in view
    - Evaluation Method -> Moving - Verify in view
    - No TQI Calculation - select -> Verify in view
    - Save selecting Isolated defects - Alert -> Verify in view
    - Save selecting Isolated defects - Intervention -> Verify in view
    - Save selecting Isolated defects - Immediate action limit -> Verify in view
    - Save selecting - Five Parameter Track - Alert -> Verify in view
    - Save selecting - Five Parameter Track - Intervention -> Verify in view
    - Save selecting - Five Parameter Track - Immediate -> Verify in view
    - Save selecting Track Roughness Index (Amtrak)- Verify with view
    - Save selecting FRA TQI- Verify with view
    - Save selecting TUG TQI --> Alert Limit - Verify with view
    - Save selecting TUG TQI --> Intervention Limit - Verify with view
    - Save selecting TUG TQI --> Immediate action Limit - Verify with view
    - Validation for Combined Standard Deviation (after EN13848-6) - Sum of Gaugem Cant, Alignment & Longitudinal level will be 1
    - Validation for Combined Standard Deviation (after EN13848-6) - Does not accept negative values
    - Save selecting Combined Standard Deviation (after EN13848-6)
    - Save selecting The Chinese TQI- Verify with view
    - Save selecting J Synthetic Coefficient- Verify with view
    - Save selecting SRT TQI (Thailand) --> Alert Limit - Verify with view
    - Save selecting SRT TQI (Thailand)--> Intervention Limit - Verify with view
    - Save selecting SRT TQI (Thailand)--> Immediate action Limit - Verify with view
    - Length of segment/window -> Must be greater than sampling step - Verify in view
    - Delete Project

</details>

<details>
<summary><strong>📂 Suite: tqiconfig2</strong></summary>

- 📄 **File**: `TQIQualityClass.js`
  - 🧪 **Describe**: TQI Quality Class Testing
  - 🔍 **Scenarios**:
    - Go to Project Config Page
    - Track Quality Classes - > Max > Min validation - input 1 & 2
    - Track Quality Classes - > Max> Min validation - input 3 & 4
    - Verify in view
    - Delete Project

</details>

<details>
<summary><strong>📂 Suite: twistdefect1</strong></summary>

- 📄 **File**: `TwistLimitTable.js`
  - 🧪 **Describe**: Defect Calculation -Twist Limits Table Testing
  - 🔍 **Scenarios**:
    - Login to Amberg RMS
    - Add New Project Process
    - Go to Project Config Page
    - User Defined - Limit Table - No checkbox  -> 1 table
    - User Defined - Limit Table - No checkbox  -> (max > min)
    - User Defined - Limit Table - No checkbox  ->  checking views
    - delete the project created lately

</details>

<details>
<summary><strong>📂 Suite: twistdefect2</strong></summary>

- 📄 **File**: `TwistLimitTableSymmetric.js`
  - 🧪 **Describe**: Defect Calculation -Twist Limits Table Testing
  - 🔍 **Scenarios**:
    - Login to Amberg RMS
    - Add New Project Process
    - Go to Project Config Page
    - User Defined - Limit Table - Symmetric Limits  - 1 table should be visible
    - User Defined - Limit Table - Symmetric Limits  - Editing Min value will be a mupltiplication of max*-1
    - User Defined - Limit Table - Symmetric Limits  - checking Min value will be a mupltiplication of max*-1
    - delete the project created lately

</details>

<details>
<summary><strong>📂 Suite: twistdefect3</strong></summary>

- 📄 **File**: `TwistLimitTableCurvature.js`
  - 🧪 **Describe**: Defect Calculation -Twist Limits Table Testing
  - 🔍 **Scenarios**:
    - Login to Amberg RMS
    - Add New Project Process
    - Go to Project Config Page
    - User Defined - Limit Table - Consider Curvature - 2 tables verification
    - User Defined - Limit Table - Consider Curvature - Twist: Straight -> max > min validation
    - User Defined - Limit Table - Consider Curvature - Twist: Curve -> max > min validation
    - User Defined - Limit Table - Consider Curvature - Twist: Straight Table -> max > min validation checking from view
    - User Defined - Limit Table - Consider Curvature - Twist: Curve Table -> max > min validation checking from view
    - delete the project created lately

</details>

<details>
<summary><strong>📂 Suite: twistdefect4</strong></summary>

- 📄 **File**: `TwistLimitTableSymmetricCurvature.js`
  - 🧪 **Describe**: Defect Calculation -Twist Limits Table Testing
  - 🔍 **Scenarios**:
    - Login to Amberg RMS
    - Add New Project Process
    - Go to Project Config Page
    - User Defined - Limit Table - Symmetric Limits, Consider Curvature - 2 tables verification
    - User Defined - Limit Table - Symmetric Limits, Consider Curvature - Twist: Straight -> max > min validation
    - User Defined - Limit Table - Symmetric Limits, Consider Curvature - Twist: Curve -> max > min validation
    - User Defined - Limit Table - Symmetric Limits, Consider Curvature - Twist: Straight Table -> max > min validation checking from view
    - User Defined - Limit Table - Symmetric Limits, Consider Curvature - Twist: Curve Table -> max > min validation checking from view
    - delete the project created lately

</details>

<details>
<summary><strong>📂 Suite: twistdefect5</strong></summary>

- 📄 **File**: `TwistLimitTableEN13848.js`
  - 🧪 **Describe**: Defect Calculation -Twist Limits Table Testing
  - 🔍 **Scenarios**:
    - Login to Amberg RMS
    - Add New Project Process
    - Go to Project Config Page
    - Automatically calculated according to EN13848 (dynamic) - no table
    - Automatically calculated according to EN13848 (dynamic) - checking view
    - delete the project created lately

</details>

<details>
<summary><strong>📂 Suite: gaugedefect1</strong></summary>

- 📄 **File**: `GaugeDefectLimits.js`
  - 🧪 **Describe**: Defect Calculation -Gauge Defect Limits Table Testing
  - 🔍 **Scenarios**:
    - Login to Amberg RMS
    - Add New Project Process
    - Go to Project Config Page
    - Curvature threshold radius - Value must be greater than [sampling step]
    - Select Nominal gauge to peak value(G) - Compare with view
    - Mean to peak (Gm) - Value must be greater than [sampling step] with view
    - Limit Table (Mean to peak Selected) - No checkbox (Limit Parameter) 1 table, max > min validation
    - Limit Table (Mean to peak Selected) - No checkbox (Limit Parameter) edit all values
    - Limit Table (Mean to peak Selected) - No checkbox (Limit Parameter) checking views
    - delete the project created lately

</details>

<details>
<summary><strong>📂 Suite: gaugedefect2</strong></summary>

- 📄 **File**: `GaugeDefectLimitsSymmetric.js`
  - 🧪 **Describe**: Defect Calculation -Gauge Defect Limits Table Testing
  - 🔍 **Scenarios**:
    - Login to Amberg RMS
    - Add New Project Process
    - Go to Project Config Page
    - Limit Table (Mean to peak Selected) - Symmetric Limits(Limit Parameter) Min value will be a mupltiplication of max*-1
    - delete the project created lately

</details>

<details>
<summary><strong>📂 Suite: gaugedefect3</strong></summary>

- 📄 **File**: `GaugeDefectLimitsConsiderCurvature.js`
  - 🧪 **Describe**: Defect Calculation -Gauge Defect Limits Table Testing
  - 🔍 **Scenarios**:
    - Login to Amberg RMS
    - Add New Project Process
    - Go to Project Config Page
    - Limit Table (Mean to peak Selected) - Consider Curvature (Limit Parameter) -> all 0 verification
    - Limit Table (Mean to peak Selected) - Consider Curvature (Limit Parameter) -> max > min validation
    - delete the project created lately

</details>

<details>
<summary><strong>📂 Suite: gaugedefect4</strong></summary>

- 📄 **File**: `GaugeDefectsLimitsSymmetricCurvature.js`
  - 🧪 **Describe**: Defect Calculation -Gauge Defect Limits Table Testing
  - 🔍 **Scenarios**:
    - Login to Amberg RMS
    - Add New Project Process
    - Go to Project Config Page
    - Limit Table (Mean to peak Selected) - Symmetric Limits, Consider Curvature (Limit Parameter) -> max > min validation
    - delete the project created lately

</details>

<details>
<summary><strong>📂 Suite: gaugedefect5</strong></summary>

- 📄 **File**: `GaugeDefectLimitsSleeper.js`
  - 🧪 **Describe**: Defect Calculation -Gauge Defect Limits Table Testing
  - 🔍 **Scenarios**:
    - Login to Amberg RMS
    - Add New Project Process
    - Go to Project Config Page
    - Limit Table - Sleeper Type(need to select) -> max > min validation
    - delete the project created lately

</details>

<details>
<summary><strong>📂 Suite: gaugedefect6</strong></summary>

- 📄 **File**: `GaugeDefectLimitsCurvatureSleeper.js`
  - 🧪 **Describe**: Defect Calculation -Gauge Defect Limits Table Testing
  - 🔍 **Scenarios**:
    - Login to Amberg RMS
    - Add New Project Process
    - Go to Project Config Page
    - Limit Table - Consider curvature(need to select), Consider Sleeper Type  -> max > min validation
    - delete the project created lately

</details>

<details>
<summary><strong>📂 Suite: gaugedefect7</strong></summary>

- 📄 **File**: `GaugeDefectLimitsSymmetricCurvatureSleeper.js`
  - 🧪 **Describe**: Defect Calculation -Gauge Defect Limits Table Testing
  - 🔍 **Scenarios**:
    - Login to Amberg RMS
    - Add New Project Process
    - Go to Project Config Page
    - Limit Table - Symmetric limits, Consider curvature, Consider Sleeper Type(need to select)  -> max > min validation
    - delete the project created lately

</details>

<details>
<summary><strong>📂 Suite: horizontaldefect1</strong></summary>

- 📄 **File**: `HorizontalDefectD1.js`
  - 🧪 **Describe**: Defect Calculation - Horizontal Alignment D1 Limit Table Testing
  - 🔍 **Scenarios**:
    - Login to Amberg RMS
    - Add New Project Process
    - Go to Project Config Page
    - Defect Calculation - Horizontal Alignment D1 Limit Table Testing - No checbox - 1 table validation
    - Defect Calculation - Horizontal Alignment D1 Limit Table Testing - No checbox - max > min & edit all values
    - Defect Calculation - Horizontal Alignment D1 Limit Table Testing - No checbox - checking views
    - delete the project created lately

</details>

<details>
<summary><strong>📂 Suite: horizontaldefect2</strong></summary>

- 📄 **File**: `HorizontalDefectD1Symmetric.js`
  - 🧪 **Describe**: Defect Calculation - Horizontal Alignment D1 Limit Table Testing
  - 🔍 **Scenarios**:
    - Login to Amberg RMS
    - Add New Project Process
    - Go to Project Config Page
    - Defect Calculation - Horizontal Alignment D1 Limit Table Testing - Symmetric Limits  - Min value will be a mupltiplication of max*-1
    - Defect Calculation - Horizontal Alignment D1 Limit Table Testing - Symmetric Limits  - Min value will be a mupltiplication of max*-1 - checking views
    - delete the project created lately

</details>

<details>
<summary><strong>📂 Suite: horizontaldefect3</strong></summary>

- 📄 **File**: `HorizontalDefectD1Curvature.js`
  - 🧪 **Describe**: Defect Calculation - Horizontal Alignment D1 Limit Table Testing
  - 🔍 **Scenarios**:
    - Login to Amberg RMS
    - Add New Project Process
    - Go to Project Config Page
    - Defect Calculation - Horizontal Alignment D1 Limit Table Testing - Consider Curvature -> 2 tables validation
    - Defect Calculation - Horizontal Alignment D1 Limit Table Testing - Consider Curvature -> edit and max > min validation
    - Defect Calculation - Horizontal Alignment D1 Limit Table Testing - Consider Curvature - checking views
    - delete the project created lately

</details>

<details>
<summary><strong>📂 Suite: horizontaldefect4</strong></summary>

- 📄 **File**: `HorizontalDefectD1SymCur.js`
  - 🧪 **Describe**: Defect Calculation - Horizontal Alignment D1 Limit Table Testing
  - 🔍 **Scenarios**:
    - Login to Amberg RMS
    - Add New Project Process
    - Go to Project Config Page
    - Defect Calculation - Horizontal Alignment D1 Limit Table Testing - Symmetric Limits, Consider Curvature -> 2 tables validation
    - Defect Calculation - Horizontal Alignment D1 Limit Table Testing - Symmetric Limits, Consider Curvature -> edit and max > min validation
    - Defect Calculation - Horizontal Alignment D1 Limit Table Testing - Symmetric Limits, Consider Curvature - checking views
    - delete the project created lately

</details>

<details>
<summary><strong>📂 Suite: horizontaldefect5</strong></summary>

- 📄 **File**: `HorizontalDefectD2.js`
  - 🧪 **Describe**: Defect Calculation - Horizontal Alignment D2 Limit Table Testing
  - 🔍 **Scenarios**:
    - Login to Amberg RMS
    - Add New Project Process
    - Go to Project Config Page
    - Defect Calculation - Horizontal Alignment D2 Limit Table Testing - No checbox - 1 table validation
    - Defect Calculation - Horizontal Alignment D2 Limit Table Testing - No checbox - max > min & edit all values
    - Defect Calculation - Horizontal Alignment D2 Limit Table Testing - No checbox - checking views
    - delete the project created lately

</details>

<details>
<summary><strong>📂 Suite: horizontaldefect6</strong></summary>

- 📄 **File**: `HorizontalDefectD2Symmetric.js`
  - 🧪 **Describe**: Defect Calculation - Horizontal Alignment D2 Limit Table Testing
  - 🔍 **Scenarios**:
    - Login to Amberg RMS
    - Add New Project Process
    - Go to Project Config Page
    - Defect Calculation - Horizontal Alignment D2 Limit Table Testing - Symmetric Limits  - Min value will be a mupltiplication of max*-1
    - Defect Calculation - Horizontal Alignment D2 Limit Table Testing - Symmetric Limits  - Min value will be a mupltiplication of max*-1 - checking views
    - delete the project created lately

</details>

<details>
<summary><strong>📂 Suite: horizontaldefect7</strong></summary>

- 📄 **File**: `HorizontalDefectD2Curvature.js`
  - 🧪 **Describe**: Defect Calculation - Horizontal Alignment D2 Limit Table Testing
  - 🔍 **Scenarios**:
    - Login to Amberg RMS
    - Add New Project Process
    - Go to Project Config Page
    - Defect Calculation - Horizontal Alignment D2 Limit Table Testing - Consider Curvature -> 2 tables validation
    - Defect Calculation - Horizontal Alignment D2 Limit Table Testing - Consider Curvature -> edit and max > min validation
    - Defect Calculation - Horizontal Alignment D2 Limit Table Testing - Consider Curvature - checking views
    - delete the project created lately

</details>

<details>
<summary><strong>📂 Suite: horizontaldefect8</strong></summary>

- 📄 **File**: `HorizontalDefectD2SymCur.js`
  - 🧪 **Describe**: Defect Calculation - Horizontal Alignment D2 Limit Table Testing
  - 🔍 **Scenarios**:
    - Login to Amberg RMS
    - Add New Project Process
    - Go to Project Config Page
    - Defect Calculation - Horizontal Alignment D2 Limit Table Testing - Symmetric Limits, Consider Curvature -> 2 tables validation
    - Defect Calculation - Horizontal Alignment D2 Limit Table Testing - Symmetric Limits, Consider Curvature -> edit and max > min validation
    - Defect Calculation - Horizontal Alignment D2 Limit Table Testing - Symmetric Limits, Consider Curvature - checking views
    - delete the project created lately

</details>

<details>
<summary><strong>📂 Suite: horizontaldefect9</strong></summary>

- 📄 **File**: `HorizontalDefectVersine.js`
  - 🧪 **Describe**: Defect Calculation - Horizontal Versine Limit Table Testing
  - 🔍 **Scenarios**:
    - Login to Amberg RMS
    - Add New Project Process
    - Go to Project Config Page
    - Defect Calculation - Horizontal Versine(Mean to Peak) Limit Table Testing - No checkbox - Value must be in the range & 1 table validation
    - Defect Calculation - Horizontal Versine (Mean to Peak) Limit Table Testing - No checbox - max > min & edit all values
    - Defect Calculation - Horizontal Versine (Mean to Peak) Limit Table Testing - No checbox - checking views
    - delete the project created lately

</details>

<details>
<summary><strong>📂 Suite: horizontaldefect10</strong></summary>

- 📄 **File**: `HorizontalDefectVersineSymmetric.js`
  - 🧪 **Describe**: Defect Calculation - Horizontal Versine(Mean to Peak) Limit Table Testing
  - 🔍 **Scenarios**:
    - Login to Amberg RMS
    - Add New Project Process
    - Go to Project Config Page
    - Defect Calculation - Horizontal Versine(Mean to Peak) Limit Table Testing - Symmetric Limits  - Min value will be a mupltiplication of max*-1
    - Defect Calculation - Horizontal Versine(Mean to Peak) Limit Table Testing - Symmetric Limits  - Min value will be a mupltiplication of max*-1 - checking views
    - delete the project created lately

</details>

<details>
<summary><strong>📂 Suite: horizontaldefect11</strong></summary>

- 📄 **File**: `HorizontalDefectVersineCurvature.js`
  - 🧪 **Describe**: Defect Calculation - Horizontal Alignment Versine Limit Table Testing
  - 🔍 **Scenarios**:
    - Login to Amberg RMS
    - Add New Project Process
    - Go to Project Config Page
    - Defect Calculation - Horizontal Alignment Versine Limit Table Testing - Consider Curvature -> 2 tables validation
    - Defect Calculation - Horizontal Alignment Versine Limit Table Testing - Consider Curvature -> edit and max > min validation
    - Defect Calculation - Horizontal Alignment Versine Limit Table Testing - Consider Curvature - checking views
    - delete the project created lately

</details>

<details>
<summary><strong>📂 Suite: horizontaldefect12</strong></summary>

- 📄 **File**: `HorizontalDefectVersineSymCur.js`
  - 🧪 **Describe**: Defect Calculation - Horizontal Alignment Versine Limit Table Testing
  - 🔍 **Scenarios**:
    - Login to Amberg RMS
    - Add New Project Process
    - Go to Project Config Page
    - Defect Calculation - Horizontal Alignment Versine Limit Table Testing - Symmetric Limits, Consider Curvature -> 2 tables validation
    - Defect Calculation - Horizontal Alignment Versine Limit Table Testing - Symmetric Limits, Consider Curvature -> edit and max > min validation
    - Defect Calculation - Horizontal Alignment Versine Limit Table Testing - Consider Curvature - checking views
    - delete the project created lately

</details>

<details>
<summary><strong>📂 Suite: cantdefect1</strong></summary>

- 📄 **File**: `CantDefect.js`
  - 🧪 **Describe**: Defect Calculation - Cant defect limit table
  - 🔍 **Scenarios**:
    - Cant Mean to Peak value is greater than SAMPLING STEP
    - Delete few zones
    - Limit Table without any checkbox
    - Cant Defect Table With Symmetric Limits checkbox marked
    - Cant Defect Table with Curvature Limit checkbox marked - 2 tables exist verification
    - Cant Defect Table with Curvature Limit checkbox marked max > min validation & view check

</details>

<details>
<summary><strong>📂 Suite: cantdefect2</strong></summary>

- 📄 **File**: `SymmetricCurvature.js`
  - 🧪 **Describe**: Defect Calculation - Cant defect limit table
  - 🔍 **Scenarios**:
    - Delete few zones
    - Cant Defect Table with Symmetric & Curvature Limit checkbox marked - 2 tables exist verification
    - Cant Defect Table with Symmetric & Curvature Limit both checkbox marked max > min validation & view check

</details>

<details>
<summary><strong>📂 Suite: verticaldefect1</strong></summary>

- 📄 **File**: `VerticalDefectD1.js`
  - 🧪 **Describe**: Defect Calculation - Vertical Alignment D1 Limit Table Testing
  - 🔍 **Scenarios**:
    - Login to Amberg RMS
    - Add New Project Process
    - Project created successfully alert getting
    - Go to Project Config Page
    - Defect Calculation - Vertical Alignment D1 Limit Table Testing - No checkbox -> 1 table validation
    - Defect Calculation - Vertical Alignment D1 Limit Table Testing - No Checkbox -> edit and max > min validation
    - Defect Calculation - Vertical Alignment D1 Limit Table Testing - No Checkbox - checking views
    - delete the project created lately

</details>

<details>
<summary><strong>📂 Suite: verticaldefect2</strong></summary>

- 📄 **File**: `VerticalDefectD1Sym.js`
  - 🧪 **Describe**: Defect Calculation - Vertical Alignment D1 Limit Table Testing
  - 🔍 **Scenarios**:
    - Login to Amberg RMS
    - Add New Project Process
    - Go to Project Config Page
    - Defect Calculation - Vertical Alignment D1 Limit Table Testing - Symmetric Limits -> 1 table validation
    - Defect Calculation - Vertical Alignment D1 Limit Table Testing - Symmetric Limits -> edit and max > 0 validation
    - Defect Calculation - Vertical Alignment D1 Limit Table Testing - Symmetric Limits - Min value will be a mupltiplication of max*-1 checking from views
    - delete the project created lately

</details>

<details>
<summary><strong>📂 Suite: verticaldefect3</strong></summary>

- 📄 **File**: `VerticalDefectD1Cur.js`
  - 🧪 **Describe**: Defect Calculation - Vertical Alignment D1 Limit Table Testing
  - 🔍 **Scenarios**:
    - Login to Amberg RMS
    - Add New Project Process
    - Go to Project Config Page
    - Defect Calculation - Vertical Alignment D1 Limit Table Testing - Consider Curvature -> 2 tables validation
    - Defect Calculation - Vertical Alignment D1 Limit Table Testing - Consider Curvature -> edit and max > min validation
    - Defect Calculation - Vertical Alignment D1 Limit Table Testing - Consider Curvature - checking from views
    - delete the project created lately

</details>

<details>
<summary><strong>📂 Suite: verticaldefect4</strong></summary>

- 📄 **File**: `VerticalDefectD1SymCur.js`
  - 🧪 **Describe**: Defect Calculation - Vertical Alignment D1 Limit Table Testing
  - 🔍 **Scenarios**:
    - Login to Amberg RMS
    - Add New Project Process
    - Go to Project Config Page
    - Defect Calculation - Vertical Alignment D1 Limit Table Testing - Symmetric Limits, Consider Curvature -> 2 tables validation
    - Defect Calculation - Vertical Alignment D1 Limit Table Testing - Symmetric Limits, Consider Curvature -> edit and max > min validation
    - Defect Calculation - Vertical Alignment D1 Limit Table Testing - Symmetric Limits, Consider Curvature - checking from views
    - delete the project created lately

</details>

<details>
<summary><strong>📂 Suite: verticaldefect5</strong></summary>

- 📄 **File**: `VerticalDefectD2.js`
  - 🧪 **Describe**: Defect Calculation - Vertical Alignment D2 Limit Table Testing
  - 🔍 **Scenarios**:
    - Login to Amberg RMS
    - Add New Project Process
    - Go to Project Config Page
    - Defect Calculation - Vertical Alignment D2 Limit Table Testing - No checkbox -> 1 table validation
    - Defect Calculation - Vertical Alignment D2 Limit Table Testing - No Checkbox -> edit and max > min validation
    - Defect Calculation - Vertical Alignment D2 Limit Table Testing - No Checkbox - checking views
    - delete the project created lately

</details>

<details>
<summary><strong>📂 Suite: verticaldefect6</strong></summary>

- 📄 **File**: `VerticalDefectD2Sym.js`
  - 🧪 **Describe**: Defect Calculation - Vertical Alignment D2 Limit Table Testing
  - 🔍 **Scenarios**:
    - Login to Amberg RMS
    - Add New Project Process
    - Go to Project Config Page
    - Defect Calculation - Vertical Alignment D2 Limit Table Testing - Symmetric Limits -> 1 table validation
    - Defect Calculation - Vertical Alignment D2 Limit Table Testing - Symmetric Limits -> edit and max > 0 validation
    - Defect Calculation - Vertical Alignment D2 Limit Table Testing - Symmetric Limits - Min value will be a mupltiplication of max*-1 checking from views
    - delete the project created lately

</details>

<details>
<summary><strong>📂 Suite: verticaldefect7</strong></summary>

- 📄 **File**: `VerticalDefectD2Cur.js`
  - 🧪 **Describe**: Defect Calculation - Vertical Alignment D2 Limit Table Testing
  - 🔍 **Scenarios**:
    - Login to Amberg RMS
    - Add New Project Process
    - Go to Project Config Page
    - Defect Calculation - Vertical Alignment D2 Limit Table Testing - Consider Curvature -> 2 tables validation
    - Defect Calculation - Vertical Alignment D2 Limit Table Testing - Consider Curvature -> edit and max > min validation
    - Defect Calculation - Vertical Alignment D2 Limit Table Testing - Consider Curvature - checking from views
    - delete the project created lately

</details>

<details>
<summary><strong>📂 Suite: verticaldefect8</strong></summary>

- 📄 **File**: `VerticalDefectD2SymCur.js`
  - 🧪 **Describe**: Defect Calculation - Vertical Alignment D2 Limit Table Testing
  - 🔍 **Scenarios**:
    - Login to Amberg RMS
    - Add New Project Process
    - Go to Project Config Page
    - Defect Calculation - Vertical Alignment D2 Limit Table Testing - Symmetric Limits, Consider Curvature -> 2 tables validation
    - Defect Calculation - Vertical Alignment D2 Limit Table Testing - Symmetric Limits, Consider Curvature -> edit and max > min validation
    - Defect Calculation - Vertical Alignment D2 Limit Table Testing - Symmetric Limits, Consider Curvature - checking from views
    - delete the project created lately

</details>

<details>
<summary><strong>📂 Suite: verticaldefect9</strong></summary>

- 📄 **File**: `VerticalDefectVersine.js`
  - 🧪 **Describe**: Defect Calculation - Vertical Alignment Versine Limit Table Testing
  - 🔍 **Scenarios**:
    - Login to Amberg RMS
    - Add New Project Process
    - Go to Project Config Page
    - Defect Calculation - Vertical Alignment Versine Limit Table Testing - No checkbox -> 1 table validation
    - Defect Calculation - Vertical Alignment Versine (Mean to peak) - Value must be in the range
    - Defect Calculation - Vertical Alignment Versine Limit Table Testing - No Checkbox -> edit and max > min validation
    - Defect Calculation - Vertical Alignment Versine Limit Table Testing - No Checkbox - checking views
    - delete the project created lately

</details>

<details>
<summary><strong>📂 Suite: verticaldefect10</strong></summary>

- 📄 **File**: `VerticalDefectVersineSym.js`
  - 🧪 **Describe**: Defect Calculation - Vertical Alignment Versine Limit Table Testing
  - 🔍 **Scenarios**:
    - Login to Amberg RMS
    - Add New Project Process
    - Go to Project Config Page
    - Defect Calculation - Vertical Alignment Versine Limit Table Testing - Symmetric Limits -> 1 table validation
    - Defect Calculation - Vertical Alignment Versine Limit Table Testing - Symmetric Limits -> edit and max > 0 validation
    - Defect Calculation - Vertical Alignment Versine Limit Table Testing - Symmetric Limits - Min value will be a mupltiplication of max*-1 checking from views
    - delete the project created lately

</details>

<details>
<summary><strong>📂 Suite: verticaldefect11</strong></summary>

- 📄 **File**: `VerticalDefectVersineCur.js`
  - 🧪 **Describe**: Defect Calculation - Vertical Alignment Versine Limit Table Testing
  - 🔍 **Scenarios**:
    - Login to Amberg RMS
    - Add New Project Process
    - Go to Project Config Page
    - Defect Calculation - Vertical Alignment Versine Limit Table Testing - Consider Curvature -> 2 tables validation
    - Defect Calculation - Vertical Alignment Versine Limit Table Testing - Consider Curvature -> edit and max > min validation
    - Defect Calculation - Vertical Alignment Versine Limit Table Testing - Consider Curvature - checking from views
    - delete the project created lately

</details>

<details>
<summary><strong>📂 Suite: verticaldefect12</strong></summary>

- 📄 **File**: `VerticalDefectVersineSymCur.js`
  - 🧪 **Describe**: Defect Calculation - Vertical Alignment Versine Limit Table Testing
  - 🔍 **Scenarios**:
    - Login to Amberg RMS
    - Add New Project Process
    - Go to Project Config Page
    - Defect Calculation - Vertical Alignment Versine Limit Table Testing - Symmetric Limits, Consider Curvature -> 2 tables validation
    - Defect Calculation - Vertical Alignment Versine Limit Table Testing - Symmetric Limits, Consider Curvature -> edit and max > min validation
    - Defect Calculation - Vertical Alignment Versine Limit Table Testing - Symmetric Limits, Consider Curvature - checking from views
    - delete the project created lately

</details>

<details>
<summary><strong>📂 Suite: measurementdefecttable1</strong></summary>

- 📄 **File**: `defectTable.js`
  - 🧪 **Describe**: Measurement Inspection page - Defect Table
  - 🔍 **Scenarios**:
    - should select a defect in defect table and verify changes in the chart and map
    - should verify the validity column when unchecking the checkbox
    - should verify the filters functionality
    - should compare the twist value with the configuration

</details>

<details>
<summary><strong>📂 Suite: measurementdefecttable2</strong></summary>

- 📄 **File**: `defectTableChartReport.js`
  - 🧪 **Describe**: Measurement - defect table, chart report
  - 🔍 **Scenarios**:
    - Navigate to defect tabular report and validate localization
    - Validate severity level checkboxes - at least one must be selected
    - Validate validity level checkboxes - at least one must be selected
    - Check report notification for defect tabular report
    - Navigate to defects chart report and validate localization
    - Validate custom scale in localization direction
    - Validate custom scale of defects
    - Validate custom scale of signal/measurement
    - Check report notification for defects chart report

</details>

<details>
<summary><strong>📂 Suite: measurementdefecttable3</strong></summary>

- 📄 **File**: `jumpLocal.js`
  - 🧪 **Describe**: Measurement - jump localization
  - 🔍 **Scenarios**:
    - Unit validation
    - Range validation with outside of range value
    - Range validation within the range

</details>

<details>
<summary><strong>📂 Suite: measurementeventtable1</strong></summary>

- 📄 **File**: `eventsTable.js`
  - 🧪 **Describe**: Events table check in measurement
  - 🔍 **Scenarios**:
    - Create a single-range event i.e end turnout
    - Create a double-range event i.e Check-rail guard
    - Select any event on the events table: The maps will show the same localization of the selected event
    - Click the right arrow on top and verify that the next defect is selected (if any)
    - Click the left arrow on top and verify that the previous defect is selected  (if any)
    - Delete event

</details>

<details>
<summary><strong>📂 Suite: measurementeventtable2</strong></summary>

- 📄 **File**: `eventsreport.js`
  - 🧪 **Describe**: Report check in measurement
  - 🔍 **Scenarios**:
    - Events Report : Start localization- Min value is stationing range start
    - Events Report : Start localization- Max value is stationing range end and must be smaller than end localization
    - Events Report : End localization- Min value must be greater than start localization
    - Events Report : End localization- Max value is stationing range end and must be greater than start localization
    - Events Report : Select Placement - at least one must be selected
    - TQI Report : Start localization- Min value is stationing range start
    - TQI Report : Start localization- Max value is stationing range end and must be smaller than end localization
    - TQI Report : End localization- Min value must be greater than start localization
    - TQI Report : End localization- Max value is stationing range end and must be greater than start localization
    - Measurement Chart Report : Start localization- Min value is stationing range start
    - Measurement Chart Report : Start localization- Max value is stationing range end and must be smaller than end localization
    - Measurement Chart Report : End localization- Min value must be greater than start localization
    - Measurement Chart Report : End localization- Max value is stationing range end and must be greater than start localization
    - Measurement Chart Report : Set scale in Localization Direction : Custom scale - any positive integer  checked with = 0
    - Measurement Chart Report : Set scale in Localization Direction : Custom scale - any positive integer  checked with = -1
    - Measurement Chart Report : Set scale in Localization Direction : Custom scale - any positive integer  checked with = 1.5
    - Measurement Chart Report : Select atleast one scale parameter to be able to create report successfully
    - ASCII/CSV Export : Start localization- Min value is stationing range start
    - ASCII/CSV Export : Start localization- Max value is stationing range end and must be smaller than end localization
    - ASCII/CSV Export : End localization- Min value must be greater than start localization
    - ASCII/CSV Export : End localization- Max value is stationing range end and must be greater than start localization
    - KML Export : Start localization- Min value is stationing range start
    - KML Export : Start localization- Max value is stationing range end and must be smaller than end localization
    - KML Export : End localization- Min value must be greater than start localization
    - KML Export : End localization- Max value is stationing range end and must be greater than start localization

</details>

<details>
<summary><strong>📂 Suite: measurementeventtable3</strong></summary>

- 📄 **File**: `skiplocal.js`
  - 🧪 **Describe**: Skip Stationing
  - 🔍 **Scenarios**:
    - Enter a value within the range and click the right or left arrow
    - Verify the closest defect is highlighted in the defects table
    - Enter a value outside the range and See Localization must be within range error
    - If negative value is given then there should be an value must be greater than 0 toast message
    - Min value: Localization start (appears under the range selector)
    - Max value: Localization end (appears under the range selector)

</details>

<details>
<summary><strong>📂 Suite: templatemanager1</strong></summary>

- 📄 **File**: `templateManager-generalInfo.js`
  - 🧪 **Describe**: Configuration Template Manager
  - 🔍 **Scenarios**:
    - configuration template manager: create template
    - configuration template manager: template page validation
    - configuration template manager: default template disabled btn check
    - check customer information
    - edit customer information
    - updated customer info check
    - check service provider information
    - edit service provider information
    - updated service provider info check

</details>

<details>
<summary><strong>📂 Suite: templatemanager2</strong></summary>

- 📄 **File**: `templateManager-trackVersineConfig.js`
  - 🧪 **Describe**: Configuration Template Manager
  - 🔍 **Scenarios**:
    - Track calculation parameters - empty values
    - Track calculation parameters - zero values
    - Track calculation parameters - valid values
    - Versine Calculation - chord length
    - Versine Calculation - different method of calculation

</details>

<details>
<summary><strong>📂 Suite: templatemanager3</strong></summary>

- 📄 **File**: `templateManager-speedZones.js`
  - 🧪 **Describe**: Configuration Template Manager
  - 🔍 **Scenarios**:
    - configuration template manager: create template
    - Add a speed zone
    - Check the impact & adjust maxvalue in limit tables
    - Delete a speed zone
    - Maximum 10 speed zones
    - delete a few speed zones
    - Delete a speed zone from middle
    - Verify the speed zones are adjusted accordingly
    - Verify the speed zone row is deleted from all the limit tables and adjusted accordingly
    - Save the changes
    - Verify the speed zones are adjusted accordingly in the view
    - Verify the speed zone row is deleted & limit tables are adjusted accordingly in the view
    - Delete all speed zone
    - Speed dependent limits
    - verify the curvature threshold with value greater than sampling step

</details>

<details>
<summary><strong>📂 Suite: templatemanager4</strong></summary>

- 📄 **File**: `templateManager-gaugeDefect.js`
  - 🧪 **Describe**: Configuration Template Manager
  - 🔍 **Scenarios**:
    - configuration template manager: create template
    - Gauge: All tables check with necessary combination
    - mean to peak validation check

</details>

<details>
<summary><strong>📂 Suite: templatemanager5</strong></summary>

- 📄 **File**: `templateManager-cantDefect.js`
  - 🧪 **Describe**: Configuration Template Manager
  - 🔍 **Scenarios**:
    - configuration template manager: create template
    - Cant: All tables check with necessary combination
    - mean to peak validation check

</details>

<details>
<summary><strong>📂 Suite: templatemanager6</strong></summary>

- 📄 **File**: `templateManager-twistLimit.js`
  - 🧪 **Describe**: Configuration Template Manager
  - 🔍 **Scenarios**:
    - configuration template manager: create template
    - Twist: All tables check with necessary combination

</details>

<details>
<summary><strong>📂 Suite: templatemanager7</strong></summary>

- 📄 **File**: `templateManager-horizontalDefect.js`
  - 🧪 **Describe**: Configuration Template Manager
  - 🔍 **Scenarios**:
    - configuration template manager: create template
    - Horizontal: All tables check with necessary combination
    - mean to peak validation check

</details>

<details>
<summary><strong>📂 Suite: templatemanager8</strong></summary>

- 📄 **File**: `templateManager-verticalDefect.js`
  - 🧪 **Describe**: Configuration Template Manager
  - 🔍 **Scenarios**:
    - configuration template manager: create template
    - Vertical: All tables check with necessary combination
    - mean to peak validation check

</details>

<details>
<summary><strong>📂 Suite: templatemanager9</strong></summary>

- 📄 **File**: `templateManager-tqiConfig.js`
  - 🧪 **Describe**: Configuration Template Manager
  - 🔍 **Scenarios**:
    - Evaluation method - Identify and verify all the mandatory fields
    - Evaluation Method -> Moving - Verify in view
    - No TQI Calculation - select -> Verify in view
    - Save selecting Isolated defects - Alert -> Verify in view
    - Save selecting Isolated defects - Intervention -> Verify in view
    - Save selecting Isolated defects - Immediate action limit -> Verify in view
    - Save selecting - Five Parameter Track - Alert -> Verify in view
    - Save selecting - Five Parameter Track - Intervention -> Verify in view
    - Save selecting - Five Parameter Track - Immediate action limit -> Verify in view
    - Save selecting Track Roughness Index (Amtrak)- Verify with view
    - Save selecting FRA TQI- Verify with view
    - Save selecting TUG TQI --> Alert Limit - Verify with view
    - Save selecting TUG TQI --> Intervention Limit - Verify with view
    - Save selecting TUG TQI --> Immediate action Limit - Verify with view
    - Validation for Combined Standard Deviation (after EN13848-6) - Sum of Gaugem Cant, Alignment & Longitudinal level will be 1
    - Validation for Combined Standard Deviation (after EN13848-6) - Does not accept negative values
    - Save selecting Combined Standard Deviation (after EN13848-6)
    - Save selecting The Chinese TQI- Verify with view
    - Save selecting J Synthetic Coefficient- Verify with view
    - Save selecting SRT TQI (Thailand) --> Alert Limit - Verify with view
    - Save selecting SRT TQI (Thailand)--> Intervention Limit - Verify with view
    - Save selecting SRT TQI (Thailand)--> Immediate action Limit - Verify with view
    - Length of segment/window -> Must be greater than sampling step - Verify in view
    - Track Quality Classes - > Max > Min validation - input 1 & 2
    - Track Quality Classes - > Max> Min validation - input 3 & 4
    - Verify in view

</details>

<details>
<summary><strong>📂 Suite: reprocessing</strong></summary>

- 📄 **File**: `reprocessing.js`
  - 🧪 **Describe**: Reprocessing Triggers
  - 🔍 **Scenarios**:
    - Edit Speed
    - Edit Sleeper
    - Edit measurement

</details>

<details>
<summary><strong>📂 Suite: measurementchartreport</strong></summary>

- 📄 **File**: `measurementChartReport.js`
  - 🧪 **Describe**: Measurement Chart Report Test
  - 🔍 **Scenarios**:
    - should display all default parameters with default scale values in the draggable list
    - should validate and change the scale value of parameters
    - should save scale values in local storage after submission
    - should verify inactive list and add a parameter from it
    - should delete a parameter from the draggable list and check the inactive list
    - should drag and drop a parameter
    - should delete all parameters from the draggable list and check validation
    - should check the functionality of the restore button
    - should generate the measurement chart report

</details>

<details>
<summary><strong>📂 Suite: measurementchartreport1</strong></summary>

- 📄 **File**: `measurementChartReportConfigChange.js`
  - 🧪 **Describe**: Measurement Chart Report Test
  - 🔍 **Scenarios**:
    - should save the default parameters to local storage
    - should change the horizontal alignment from config
    - should not display the updated params but params from local storage
    - should display parameters containing horizontal alignment D1

</details>

<details>
<summary><strong>📂 Suite: tabularreport</strong></summary>

- 📄 **File**: `tabularReport.js`
  - 🧪 **Describe**: Tabular Report Test
  - 🔍 **Scenarios**:
    - should display all default parameters in the draggable list
    - should delete a parameter from the draggable list and check the inactive list
    - should verify inactive list and add a parameter from it
    - should drag and drop a parameter
    - should save the updated order in localstorage
    - should delete all parameters from the draggable list and check validation
    - should check the functionality of the restore button
    - should generate the tabular report

</details>

<details>
<summary><strong>📂 Suite: tabularreport1</strong></summary>

- 📄 **File**: `tabularReportConfigChange.js`
  - 🧪 **Describe**: Tabular Report Test
  - 🔍 **Scenarios**:
    - should save default parameters to local storage
    - should change horizontal alignment from config
    - should display updated parameters replacing params from local storage
    - should display updated default parameters after resetting the list

</details>

<details>
<summary><strong>📂 Suite: defectchartreport</strong></summary>

- 📄 **File**: `defectChartReport.js`
  - 🧪 **Describe**: Defect Chart Report Test
  - 🔍 **Scenarios**:
    - should display all default parameters in the draggable list
    - should delete a parameter from the draggable list and check the inactive list
    - should verify inactive list and add a parameter from it
    - should drag and drop a parameter
    - should save the updated order in localstorage
    - should delete all parameters from the draggable list and check validation
    - should check the functionality of the restore button
    - should generate the defect chart report

</details>

<details>
<summary><strong>📂 Suite: defectchartreport1</strong></summary>

- 📄 **File**: `defectChartReportConfigChange.js`
  - 🧪 **Describe**: Defect Chart Report Test
  - 🔍 **Scenarios**:
    - should save default parameters to local storage
    - should change horizontal alignment from config
    - should display updated parameters replacing params from local storage
    - should display updated default parameters after resetting the list

</details>

<details>
<summary><strong>📂 Suite: trackdatacsv</strong></summary>

- 📄 **File**: `trackDataCSV.js`
  - 🧪 **Describe**: Track Data & Defects CSV Report Test
  - 🔍 **Scenarios**:
    - should display all default parameters in the draggable list
    - should delete a parameter from the draggable list and check the inactive list
    - should verify inactive list and add a parameter from it
    - should drag and drop a parameter
    - should save the updated order in localstorage
    - should delete all parameters from the draggable list and check validation
    - should check the functionality of the restore button
    - should generate the csv

</details>

<details>
<summary><strong>📂 Suite: trackdatacsv1</strong></summary>

- 📄 **File**: `trackDataCSVConfigChange.js`
  - 🧪 **Describe**: Track Data & Defects CSV Report Test
  - 🔍 **Scenarios**:
    - should save default parameters to local storage
    - should change horizontal alignment from configuration
    - should not display updated parameters but parameters from local storage
    - should display updated default parameters after resetting the list

</details>

<details>
<summary><strong>📂 Suite: helpers</strong></summary>

- 📄 **File**: `deleteProjects.js`
  - 🧪 **Describe**: Delete Projects
  - 🔍 **Scenarios**:
    - login
    - actually deleting project

- 📄 **File**: `deleteProject1.js`
  - 🧪 **Describe**: Deleting a Project in Amberg RMS
  - 🔍 **Scenarios**:
    - Login to Amberg RMS
    - Delete Project

</details>

<details>
<summary><strong>📂 Suite: dummy</strong></summary>

- 📄 **File**: `dummy.js`
  - 🧪 **Describe**: Defect Calculation - Gauge Defect Limits Table Testing
  - 🔍 **Scenarios**:
    - Add New Project Process
    - Go to Project Config Page
    - Curvature threshold radius - Value must be greater than [sampling step]
    - Select Nominal gauge to peak value(G) - Compare with view
    - Mean to peak (Gm) - Value must be greater than [sampling step] with view
    - Limit Table (Mean to peak Selected) - No checkbox (Limit Parameter) 1 table, max > min validation
    - Limit Table (Mean to peak Selected) - No checkbox (Limit Parameter) edit all values
    - Limit Table (Mean to peak Selected) - No checkbox (Limit Parameter) checking views
    - delete the project created lately

</details>

