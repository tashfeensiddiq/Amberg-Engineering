# Test Mapping

<table>
<thead>
<tr>
<th width="120">Suite Name</th>
<th width="180">File Name</th>
<th width="200">Describe Block</th>
<th>It Blocks</th>
</tr>
</thead>
<tbody>
<tr>
<td>apiEn</td>
<td>en.ts</td>
<td>API: EN Severity Limits by Stationing Range</td>
<td>• should return a non-empty response<br>• should match expected Gauge limits<br>• should match expected GaugeNominalMeanToPeak limits<br>• should match expected GaugeMeanToPeak limits<br>• should match expected Cant limits<br>• should match expected TwistBase1 limits<br>• should match expected TwistBase2 limits<br>• should match expected TwistBase3 limits<br>• should match expected HorizontalAlignment D1Limits<br>• should match expected HorizontalAlignment D2Limits<br>• should match expected HorizontalAlignment VersineBase1Limits<br>• should match expected HorizontalAlignment VersineBase2Limits<br>• should match expected VerticalAlignment D1Limits<br>• should match expected VerticalAlignment D2Limits<br>• should match expected VerticalAlignment VersineBase1Limits<br>• should match expected VerticalAlignment VersineBase2Limits</td>
</tr>
<tr>
<td>apiSrt</td>
<td>srt.ts</td>
<td>API: SRT Severity Limits by Stationing Range</td>
<td>• should return a non-empty response<br>• should match expected Gauge limits<br>• should match expected GaugeNominalMeanToPeak limits<br>• should match expected GaugeMeanToPeak limits<br>• should match expected Cant limits<br>• should match expected TwistBase1 limits<br>• should match expected TwistBase2 limits<br>• should match expected TwistBase3 limits<br>• should match expected HorizontalAlignment D1Limits<br>• should match expected HorizontalAlignment D2Limits<br>• should match expected HorizontalAlignment VersineBase1Limits<br>• should match expected HorizontalAlignment VersineBase2Limits<br>• should match expected VerticalAlignment D1Limits<br>• should match expected VerticalAlignment D2Limits<br>• should match expected VerticalAlignment VersineBase1Limits<br>• should match expected VerticalAlignment VersineBase2Limits</td>
</tr>
<tr>
<td>login</td>
<td>loginpage.js</td>
<td>Login</td>
<td>• check page title & should login with valid credentials<br>• logout from Amberg RMS</td>
</tr>
<tr>
<td>projecttree</td>
<td>projectTree.js</td>
<td>Projecttree </td>
<td>• should add a new project<br>• should search by project name & go to details of a project<br>• Project name found<br>• Add Line Section<br>• Line Section created successfully alert getting<br>• Line Section details check<br>• Update Line Section<br>• Line Section edited successfully alert getting<br>• Add Track<br>• Track created successfully alert getting<br>• Track details check<br>• Track Name found<br>• Update Track<br>• Track Name found<br>• Add Design<br>• Design created successfully alert getting<br>• Design details check<br>• Design Name found<br>• Design Update<br>• Adding New Speed Information<br>• Speed created successfully alert getting<br>• Updating Speed Information<br>• Speed updated successfully alert getting<br>• Deleting Speed Information<br>• Speed updated successfully alert getting<br>• Add Job<br>• Job created successfully alert getting<br>• Job details check<br>• Job Name found<br>• Open Job Editing Pop-up<br>• Updating Job Information<br>• Job updated successfully alert getting<br>• Delete Job<br>• Job deleted successfully alert getting<br>• Delete Design Entry<br>• Design deleted successfully alert getting<br>• Delete Track Entry<br>• Track deleted successfully alert getting<br>• Delete Line Section Entry<br>• Line Section deleted successfully alert getting<br>• Delete Project<br>• Project deleted successfully alert getting</td>
</tr>
<tr>
<td>exportimport</td>
<td>ExportImport.js</td>
<td>Import & Export Project Tests</td>
<td>• Import a New Project<br>• Complete Import of New Project<br>• Import an Existing Project<br>• Complete Import of Existing Project<br>• Navigate to Project Page<br>• Export Project with Structure & Design<br>• Export Project with Structure, Design, and Measurements</td>
</tr>
<tr>
<td>importanalysis</td>
<td>importAnalysis.js</td>
<td>Import & Analysis Tests</td>
<td>• Navigate to Create Analysis Page<br>• Create New Analysis<br>• Create Analysis with Monitoring<br>• Edit Existing Analysis<br>• Delete Existing Analysis</td>
</tr>
<tr>
<td>analysischeck</td>
<td>analysisCheck.js</td>
<td>Analysis Workflow</td>
<td>• Should import a project<br>• Should confirm project import<br>• Should navigate to create analysis page<br>• Should create analysis with monitoring<br>• Should navigate to measurement page<br>• Should navigate to configuration page</td>
</tr>
<tr>
<td>settings1</td>
<td>settings.js</td>
<td>Settings </td>
<td>• Settings - Configuration Template<br>• Settings - Language Settings</td>
</tr>
<tr>
<td>settings2</td>
<td>unitSettings.js</td>
<td>Unit settings</td>
<td>• Verify the table columns of the Unit Settings dialogue<br>• Verify the rows of the Unit Settings dialogue<br>• Verify that the right side of the Unit Settings dialogue contains buttons for Templates<br>• Verify that the table in the Unit Settings dialogue has the same columns as described above<br>• Verify that the table in the Unit Settings dialogue has the same rows as described above<br>• Verify that clicking on a Template button changes the unit format in the table<br>• Verify that when changes are detected, the user is asked to confirm his action before discarding changes<br>• Verify that the top bar is displayed correctly in the Unit Settings edit page<br>• Exhausted combination check in unit settings<br>• Verify that the top bar is displayed correctly in the Unit Settings view page<br>• Verify that clicking on the back arrow button in the Unit Settings view page returns to the previous page</td>
</tr>
<tr>
<td>inputfie<br>ldformat</td>
<td>inputFieldFormat.js</td>
<td>KmHm input field test</td>
<td>• should validate km+m letter input for Start.Stationing<br>• should validate km+m + icon input for Start.Stationing<br>• should validate characters after + icon for Start.Stationing<br>• should validate out of range value for Start.Stationing<br>• should validate km+m letter input for End.Stationing<br>• should validate km+m + icon input for End.Stationing<br>• should validate characters after + icon for End.Stationing<br>• should validate out of range value for End.Stationing</td>
</tr>
<tr>
<td>customerinfo</td>
<td>customerServiceProvider<br>Info.ts</td>
<td>General info check in project configuration</td>
<td>• check customer information<br>• edit customer information<br>• updated customer info check<br>• check service provider information<br>• edit service provider information<br>• updated service provider info check</td>
</tr>
<tr>
<td>generali<br>nfoparams</td>
<td>generalInfoParams.ts</td>
<td>General Information & Parameters Configuration Validation</td>
<td>• Should display required field validation messages when all mandatory fields are empty<br>• Should remove validation error when valid configuration name is entered<br>• Should show range validation error when invalid sampling step value is entered<br>• Should remove validation errors when valid sampling step value is entered<br>• Should show minimum value validation error when curvature threshold is below threshold<br>• Should remove validation errors when valid curvature threshold value is entered<br>• Should successfully save configuration when all fields have valid values<br>• Should display updated values correctly in the configuration view page</td>
</tr>
<tr>
<td>speedzone1</td>
<td>speedZone.ts</td>
<td>Speed Zone Configuration Management</td>
<td>• Should create a new speed zone with validation checks and proper configuration<br>• Should verify speed zone impact on defect limit tables and adjust maximum values across all defect types<br>• Should successfully delete an existing speed zone and verify its removal from configuration<br>• Should enforce maximum limit of 10 speed zones and display appropriate validation message</td>
</tr>
<tr>
<td>speedzone2</td>
<td>adjustSpeedZones.ts</td>
<td>Adjust Speedzone </td>
<td>• Should delete speed zone from middle position (Zone C) in edit mode<br>• Should verify min and max values are correctly adjusted after middle zone deletion<br>• Should verify deleted speed zone is removed from all limit tables with proper value adjustments<br>• Should save speed zone configuration changes and display success message<br>• Should verify speed zone adjustments are reflected in view mode after save<br>• Should verify deleted speed zone C is removed from all limit tables in view mode<br>• Should delete all remaining speed zones and verify none exist</td>
</tr>
<tr>
<td>severitylevels</td>
<td>severityLevels.ts</td>
<td>Severity Levels Configuration Management and Validation</td>
<td>• Should add new severity level and auto-generate abbreviation from name<br>• Should validate new severity level requires values in all limit tables before saving<br>• Should display new severity level information correctly in view mode<br>• Should show new severity level in all limit table columns in view mode<br>• Should disable add button when maximum severity levels reached<br>• Should allow deletion of all custom severity levels and re-enable add button</td>
</tr>
<tr>
<td>gaugedefect</td>
<td>gaugeDefect.ts</td>
<td>Gauge Defect Configuration Management and Validation</td>
<td>• Should validate nominal gauge input field with required and range validation<br>• Should enable mean to peak section and display related input fields when checkbox is checked<br>• Should validate base length input field with required and range validation<br>• Should validate limit input field with required and min-max validation<br>• Should make minimum input fields readonly when symmetric limits checkbox is enabled<br>• Should create separate tabs for straight and curve when consider curvature is enabled<br>• Should create separate tabs for timber and concrete when consider sleeper type is enabled<br>• Should create combined tabs when both consider curvature and sleeper type are enabled<br>• Should display validation errors and error indicators when attempting to save without required limit values<br>• Should remove validation errors when all required limit values are filled<br>• Should successfully save configuration and display updated values in view mode</td>
</tr>
<tr>
<td>gaugechange</td>
<td>gaugeChange.ts</td>
<td>Gauge Change Configuration Management and Validation</td>
<td>• Should validate gauge change input field with required text<br>• Add 3 gauge change base<br>• Update a gauge change base<br>• Delete a gauge change base</td>
</tr>
<tr>
<td>cantdefect</td>
<td>cantDefect.ts</td>
<td>Cant Defect Configuration Management and Validation</td>
<td>• Should validate cant base input field with required and range validation<br>• Should validate base length input field with required and range validation<br>• Should create separate tabs for straight and curve when consider curvature is enabled<br>• Should display validation errors and error indicators when attempting to save without required limit values<br>• Should remove validation errors when all required limit values are filled<br>• Should successfully save configuration and display updated values of cant defect in view mode</td>
</tr>
<tr>
<td>twist</td>
<td>twist.ts</td>
<td>Twist Defect Configuration - Complete Management and Validation Tests</td>
<td>• Should validate twist base 1 input field with required field and range validation<br>• Should successfully add new twist bases and validate input requirements<br>• Should create individual tabs for each twist base configuration<br>• Should create separate straight and curve tabs when consider curvature is enabled<br>• Should display comprehensive validation errors when attempting to save without required limit values<br>• Should successfully remove all validation errors when all required limit values are properly filled<br>• Should successfully save twist configuration and display all updated values in view mode<br>• Should successfully delete twist bases and remove corresponding limit tabs<br>• Should hide all limit tabs when Dynamic EN13848 calculation is enabled<br>• Should successfully save twist configuration and hide all limit tabs when Dynamic EN13848 calculation is enabled</td>
</tr>
<tr>
<td>horizonta<br>lalignment</td>
<td>horizontalAlignment.ts</td>
<td>Horizontal Alignment Configuration Management and Validation</td>
<td>• Should uncheck Symmetric limit and save config<br>• Update D1 Value and save config<br>• Update D2 Value and save config<br>• Update Horizontal Versine Value and save config<br>• Add chord length and save config<br>• Update to free ratio and save config<br>• Remove Alignment D2 and save config<br>• Remove Horizontal Versine and save config</td>
</tr>
<tr>
<td>vertical<br>alignment</td>
<td>verticalAlignment.ts</td>
<td>Vertical Alignment Configuration Management and Validation</td>
<td>• Should uncheck Symmetric limit and save config<br>• Update D1 Value and save config<br>• Update D2 Value and save config<br>• Update Horizontal Versine Value and save config<br>• Add chord length and save config<br>• Update to free ratio and save config<br>• Remove Alignment D2 and save config<br>• Remove Vertical Versine and save config</td>
</tr>
<tr>
<td>createTemplate</td>
<td>createTemplate.ts</td>
<td>Template Manager: Create, Export, and Delete Configuration Template</td>
<td>• should create a new configuration template<br>• should verify the created template configuration<br>• should export the configuration template<br>• should delete the test template</td>
</tr>
<tr>
<td>importTemplate</td>
<td>importTemplate.ts</td>
<td>Template Manager: Import and Validate Configuration Template</td>
<td>• should import a configuration template<br>• should verify the imported template configuration</td>
</tr>
<tr>
<td>useTemplate</td>
<td>useTemplate.ts</td>
<td>Template Manager: Use and Validate Configuration Templates</td>
<td>• should not show the current template in the use template dropdown<br>• should select SRT Thailand template and enable the Reset button<br>• should validate configuration values for SRT Thailand template<br>• should reset the config and check the impact<br>• should save the configuration and show update message</td>
</tr>
<tr>
<td>en13848</td>
<td>en13848.ts</td>
<td>EN-13848 Project Configuration: Value Consistency Checks</td>
<td>• should match General Information and parameters with expected values<br>• should match Speed Zones with expected values<br>• should match Severity Levels with expected values<br>• should match Gauge Defect configuration with expected values<br>• should match Gauge Change configuration with expected values<br>• should match Cant Defect configuration with expected values<br>• should match Twist Defect configuration with expected values<br>• should match Horizontal Alignment configuration with expected values<br>• should match Vertical Alignment configuration with expected values<br>• should match Track Quality Index (TQI) configuration with expected values</td>
</tr>
<tr>
<td>trackvers<br>ineconfig1</td>
<td>TrackCalculationParam.js</td>
<td>Track Calculation Parameter fields value testing</td>
<td>• Add New Project Process<br>• Go to Project Config Page<br>• Verify all the input fields in Edit Configuration<br>• Identify and verify all the mandatory fields<br>• checking values in VIEW<br>• Delete Project:</td>
</tr>
<tr>
<td>trackvers<br>ineconfig2</td>
<td>VersineCalc.js</td>
<td>Versine Calculation Parameter fields value testing</td>
<td>• Login to Amberg RMS<br>• Add New Project Process<br>• Go to Project Config Page<br>• Identify and verify all the mandatory fields<br>• Versine Calculation - Horizontal Versine value validation<br>• Versine Calculation - Vertical Versine value validation<br>• Versine Calculation-> Method of Versine Calculation select</td>
</tr>
<tr>
<td>globalconfig1</td>
<td>configValueMatchEN.js</td>
<td>Config value match of EN-13848 in Amberg RMS</td>
<td>• Track calculations parameter match<br>• Versine calculations parameter match<br>• Speed zone parameter match<br>• Speed dependent limits parameter match<br>• GAUGE DEFECT LIMITS parameter match<br>• Limit table speed zone parameter match<br>• Limit alert Min severity 1 parameter match<br>• Limit alert Max severity 1 parameter match<br>• Intervention Limit Min severity 2 parameter match<br>• Intervention Limit Max severity 2 parameter match<br>• Immediate Action Min severity 3<br>• Immediate Action Max severity 3<br>• CANT DEFECT LIMITS<br>• CANT Limit tables Speed Zone<br>• Cant Limit alert Min severity 1 parameter match<br>• Cant Limit alert Max severity 1 parameter match<br>• Cant Intervention Min severity 2 parameter match<br>• Cant Intervention Max severity 2 parameter match<br>• cant Immediate Action Min severity 3<br>• cant Immediate Action Max severity 3<br>• Twist limits<br>• Twist Limit tables Speed Zone<br>• Twist Min severity 1 parameter match<br>• Twist Max severity 1 parameter match<br>• Twist Intervention Min severity 2 parameter match<br>• Twist Intervention Max severity 2 parameter match<br>• Twist Immediate Action Min severity 3<br>• Twist Immediate Action Max severity 3<br>• HORIZONTAL ALIGNMENT LIMITS<br>• Horizontal Limit tables Speed Zone<br>• Horizontal Min severity 1 parameter match<br>• Horizontal Max severity 1 parameter match<br>• Horizontal Intervention Min severity 2 parameter match<br>• Horizontal Intervention Max severity 2 parameter match<br>• Horizontal Immediate Action Min severity 3<br>• Horizontal Immediate Action Max severity 3<br>• VERTICAL ALIGNMENT LIMITS<br>• VERTICAL Limit tables Speed Zone<br>• Vertical Min severity 1 parameter match<br>• Vertical Max severity 1 parameter match<br>• Vertical Intervention Min severity 2 parameter match<br>• Vertical Intervention Max severity 2 parameter match<br>• Vertical Immediate Action Min severity 3<br>• Vertical Immediate Action Max severity 3<br>• Track Quality Index<br>• Min tqi Index<br>• Max tqi Index</td>
</tr>
<tr>
<td>globalconfig2</td>
<td>updateValuesofGCEN.js</td>
<td>Update values of EN-13848 in Amberg RMS</td>
<td>• HORIZONTAL ALIGNMENT LIMITS and Alignment D2 with Limit parameters Symmetric limits<br>• VERTICAL ALIGNMENT LIMITS and Longitudinal Level D2 with Limit parameters Symmetric limits<br>• Save changes and Verify Horizontal and Vertical Value with view<br>• Verify Vertical Value with view</td>
</tr>
<tr>
<td>globalconfig3</td>
<td>configValueMatchSRT.js</td>
<td>Config value match of SRT Thailand in Amberg RMS</td>
<td>• Track calculations parameter match<br>• Versine calculations parameter match<br>• Defect Calculation: Speed Zone and Curvature Threshold<br>• Gauge Limit table : all four tables<br>• Cant Defect Limits<br>• Cant Defect Limits : Limit Table<br>• Twist Limits : Limit Table<br>• Horizontal Alignment Limits<br>• Horizontal Alignment: Straight & Curve table<br>• Vertical Alignment Limits<br>• Vertical Alignment Limit Table</td>
</tr>
<tr>
<td>tqiconfig1</td>
<td>TQIConfig.js</td>
<td>TQI Configuration Testing</td>
<td>• Login to Amberg RMS<br>• Add New Project Process<br>• Go to Project Config Page<br>• Evaluation Method -> Discrete - Verify in view<br>• Evaluation Method -> Moving - Verify in view<br>• No TQI Calculation - select -> Verify in view<br>• Save selecting Isolated defects - Alert -> Verify in view<br>• Save selecting Isolated defects - Intervention -> Verify in view<br>• Save selecting Isolated defects - Immediate action limit -> Verify in view<br>• Save selecting - Five Parameter Track - Alert -> Verify in view<br>• Save selecting - Five Parameter Track - Intervention -> Verify in view<br>• Save selecting - Five Parameter Track - Immediate -> Verify in view<br>• Save selecting Track Roughness Index (Amtrak)- Verify with view<br>• Save selecting FRA TQI- Verify with view<br>• Save selecting TUG TQI --> Alert Limit - Verify with view<br>• Save selecting TUG TQI --> Intervention Limit - Verify with view<br>• Save selecting TUG TQI --> Immediate action Limit - Verify with view<br>• Validation for Combined Standard Deviation (after EN13848-6) - Sum of Gaugem Cant, Alignment & Longitudinal level will be 1<br>• Validation for Combined Standard Deviation (after EN13848-6) - Does not accept negative values<br>• Save selecting Combined Standard Deviation (after EN13848-6)<br>• Save selecting The Chinese TQI- Verify with view<br>• Save selecting J Synthetic Coefficient- Verify with view<br>• Save selecting SRT TQI (Thailand) --> Alert Limit - Verify with view<br>• Save selecting SRT TQI (Thailand)--> Intervention Limit - Verify with view<br>• Save selecting SRT TQI (Thailand)--> Immediate action Limit - Verify with view<br>• Length of segment/window -> Must be greater than sampling step - Verify in view<br>• Delete Project</td>
</tr>
<tr>
<td>tqiconfig2</td>
<td>TQIQualityClass.js</td>
<td>TQI Quality Class Testing</td>
<td>• Go to Project Config Page<br>• Track Quality Classes - > Max > Min validation - input 1 & 2<br>• Track Quality Classes - > Max> Min validation - input 3 & 4<br>• Verify in view<br>• Delete Project</td>
</tr>
<tr>
<td>twistdefect1</td>
<td>TwistLimitTable.js</td>
<td>Defect Calculation -Twist Limits Table Testing</td>
<td>• Login to Amberg RMS<br>• Add New Project Process<br>• Go to Project Config Page<br>• User Defined - Limit Table - No checkbox  -> 1 table<br>• User Defined - Limit Table - No checkbox  -> (max > min)<br>• User Defined - Limit Table - No checkbox  ->  checking views<br>• delete the project created lately</td>
</tr>
<tr>
<td>twistdefect2</td>
<td>TwistLimitTable<br>Symmetric.js</td>
<td>Defect Calculation -Twist Limits Table Testing</td>
<td>• Login to Amberg RMS<br>• Add New Project Process<br>• Go to Project Config Page<br>• User Defined - Limit Table - Symmetric Limits  - 1 table should be visible<br>• User Defined - Limit Table - Symmetric Limits  - Editing Min value will be a mupltiplication of max*-1<br>• User Defined - Limit Table - Symmetric Limits  - checking Min value will be a mupltiplication of max*-1<br>• delete the project created lately</td>
</tr>
<tr>
<td>twistdefect3</td>
<td>TwistLimitTable<br>Curvature.js</td>
<td>Defect Calculation -Twist Limits Table Testing</td>
<td>• Login to Amberg RMS<br>• Add New Project Process<br>• Go to Project Config Page<br>• User Defined - Limit Table - Consider Curvature - 2 tables verification<br>• User Defined - Limit Table - Consider Curvature - Twist: Straight -> max > min validation<br>• User Defined - Limit Table - Consider Curvature - Twist: Curve -> max > min validation<br>• User Defined - Limit Table - Consider Curvature - Twist: Straight Table -> max > min validation checking from view<br>• User Defined - Limit Table - Consider Curvature - Twist: Curve Table -> max > min validation checking from view<br>• delete the project created lately</td>
</tr>
<tr>
<td>twistdefect4</td>
<td>TwistLimitTableSymmetric<br>Curvature.js</td>
<td>Defect Calculation -Twist Limits Table Testing</td>
<td>• Login to Amberg RMS<br>• Add New Project Process<br>• Go to Project Config Page<br>• User Defined - Limit Table - Symmetric Limits, Consider Curvature - 2 tables verification<br>• User Defined - Limit Table - Symmetric Limits, Consider Curvature - Twist: Straight -> max > min validation<br>• User Defined - Limit Table - Symmetric Limits, Consider Curvature - Twist: Curve -> max > min validation<br>• User Defined - Limit Table - Symmetric Limits, Consider Curvature - Twist: Straight Table -> max > min validation checking from view<br>• User Defined - Limit Table - Symmetric Limits, Consider Curvature - Twist: Curve Table -> max > min validation checking from view<br>• delete the project created lately</td>
</tr>
<tr>
<td>twistdefect5</td>
<td>TwistLimitTableEN13848.js</td>
<td>Defect Calculation -Twist Limits Table Testing</td>
<td>• Login to Amberg RMS<br>• Add New Project Process<br>• Go to Project Config Page<br>• Automatically calculated according to EN13848 (dynamic) - no table<br>• Automatically calculated according to EN13848 (dynamic) - checking view<br>• delete the project created lately</td>
</tr>
<tr>
<td>gaugedefect1</td>
<td>GaugeDefectLimits.js</td>
<td>Defect Calculation -Gauge Defect Limits Table Testing</td>
<td>• Login to Amberg RMS<br>• Add New Project Process<br>• Go to Project Config Page<br>• Curvature threshold radius - Value must be greater than [sampling step]<br>• Select Nominal gauge to peak value(G) - Compare with view<br>• Mean to peak (Gm) - Value must be greater than [sampling step] with view<br>• Limit Table (Mean to peak Selected) - No checkbox (Limit Parameter) 1 table, max > min validation<br>• Limit Table (Mean to peak Selected) - No checkbox (Limit Parameter) edit all values<br>• Limit Table (Mean to peak Selected) - No checkbox (Limit Parameter) checking views<br>• delete the project created lately</td>
</tr>
<tr>
<td>gaugedefect2</td>
<td>GaugeDefectLimits<br>Symmetric.js</td>
<td>Defect Calculation -Gauge Defect Limits Table Testing</td>
<td>• Login to Amberg RMS<br>• Add New Project Process<br>• Go to Project Config Page<br>• Limit Table (Mean to peak Selected) - Symmetric Limits(Limit Parameter) Min value will be a mupltiplication of max*-1<br>• delete the project created lately</td>
</tr>
<tr>
<td>gaugedefect3</td>
<td>GaugeDefectLimitsConsider<br>Curvature.js</td>
<td>Defect Calculation -Gauge Defect Limits Table Testing</td>
<td>• Login to Amberg RMS<br>• Add New Project Process<br>• Go to Project Config Page<br>• Limit Table (Mean to peak Selected) - Consider Curvature (Limit Parameter) -> all 0 verification<br>• Limit Table (Mean to peak Selected) - Consider Curvature (Limit Parameter) -> max > min validation<br>• delete the project created lately</td>
</tr>
<tr>
<td>gaugedefect4</td>
<td>GaugeDefectsLimits<br>SymmetricCurvature.js</td>
<td>Defect Calculation -Gauge Defect Limits Table Testing</td>
<td>• Login to Amberg RMS<br>• Add New Project Process<br>• Go to Project Config Page<br>• Limit Table (Mean to peak Selected) - Symmetric Limits, Consider Curvature (Limit Parameter) -> max > min validation<br>• delete the project created lately</td>
</tr>
<tr>
<td>gaugedefect5</td>
<td>GaugeDefectLimits<br>Sleeper.js</td>
<td>Defect Calculation -Gauge Defect Limits Table Testing</td>
<td>• Login to Amberg RMS<br>• Add New Project Process<br>• Go to Project Config Page<br>• Limit Table - Sleeper Type(need to select) -> max > min validation<br>• delete the project created lately</td>
</tr>
<tr>
<td>gaugedefect6</td>
<td>GaugeDefectLimits<br>CurvatureSleeper.js</td>
<td>Defect Calculation -Gauge Defect Limits Table Testing</td>
<td>• Login to Amberg RMS<br>• Add New Project Process<br>• Go to Project Config Page<br>• Limit Table - Consider curvature(need to select), Consider Sleeper Type  -> max > min validation<br>• delete the project created lately</td>
</tr>
<tr>
<td>gaugedefect7</td>
<td>GaugeDefectLimits<br>SymmetricCurvature<br>Sleeper.js</td>
<td>Defect Calculation -Gauge Defect Limits Table Testing</td>
<td>• Login to Amberg RMS<br>• Add New Project Process<br>• Go to Project Config Page<br>• Limit Table - Symmetric limits, Consider curvature, Consider Sleeper Type(need to select)  -> max > min validation<br>• delete the project created lately</td>
</tr>
<tr>
<td>horizont<br>aldefect1</td>
<td>HorizontalDefectD1.js</td>
<td>Defect Calculation - Horizontal Alignment D1 Limit Table Testing</td>
<td>• Login to Amberg RMS<br>• Add New Project Process<br>• Go to Project Config Page<br>• Defect Calculation - Horizontal Alignment D1 Limit Table Testing - No checbox - 1 table validation<br>• Defect Calculation - Horizontal Alignment D1 Limit Table Testing - No checbox - max > min & edit all values<br>• Defect Calculation - Horizontal Alignment D1 Limit Table Testing - No checbox - checking views<br>• delete the project created lately</td>
</tr>
<tr>
<td>horizont<br>aldefect2</td>
<td>HorizontalDefectD1<br>Symmetric.js</td>
<td>Defect Calculation - Horizontal Alignment D1 Limit Table Testing</td>
<td>• Login to Amberg RMS<br>• Add New Project Process<br>• Go to Project Config Page<br>• Defect Calculation - Horizontal Alignment D1 Limit Table Testing - Symmetric Limits  - Min value will be a mupltiplication of max*-1<br>• Defect Calculation - Horizontal Alignment D1 Limit Table Testing - Symmetric Limits  - Min value will be a mupltiplication of max*-1 - checking views<br>• delete the project created lately</td>
</tr>
<tr>
<td>horizont<br>aldefect3</td>
<td>HorizontalDefectD1<br>Curvature.js</td>
<td>Defect Calculation - Horizontal Alignment D1 Limit Table Testing</td>
<td>• Login to Amberg RMS<br>• Add New Project Process<br>• Go to Project Config Page<br>• Defect Calculation - Horizontal Alignment D1 Limit Table Testing - Consider Curvature -> 2 tables validation<br>• Defect Calculation - Horizontal Alignment D1 Limit Table Testing - Consider Curvature -> edit and max > min validation<br>• Defect Calculation - Horizontal Alignment D1 Limit Table Testing - Consider Curvature - checking views<br>• delete the project created lately</td>
</tr>
<tr>
<td>horizont<br>aldefect4</td>
<td>HorizontalDefectD1Sym<br>Cur.js</td>
<td>Defect Calculation - Horizontal Alignment D1 Limit Table Testing</td>
<td>• Login to Amberg RMS<br>• Add New Project Process<br>• Go to Project Config Page<br>• Defect Calculation - Horizontal Alignment D1 Limit Table Testing - Symmetric Limits, Consider Curvature -> 2 tables validation<br>• Defect Calculation - Horizontal Alignment D1 Limit Table Testing - Symmetric Limits, Consider Curvature -> edit and max > min validation<br>• Defect Calculation - Horizontal Alignment D1 Limit Table Testing - Symmetric Limits, Consider Curvature - checking views<br>• delete the project created lately</td>
</tr>
<tr>
<td>horizont<br>aldefect5</td>
<td>HorizontalDefectD2.js</td>
<td>Defect Calculation - Horizontal Alignment D2 Limit Table Testing</td>
<td>• Login to Amberg RMS<br>• Add New Project Process<br>• Go to Project Config Page<br>• Defect Calculation - Horizontal Alignment D2 Limit Table Testing - No checbox - 1 table validation<br>• Defect Calculation - Horizontal Alignment D2 Limit Table Testing - No checbox - max > min & edit all values<br>• Defect Calculation - Horizontal Alignment D2 Limit Table Testing - No checbox - checking views<br>• delete the project created lately</td>
</tr>
<tr>
<td>horizont<br>aldefect6</td>
<td>HorizontalDefectD2<br>Symmetric.js</td>
<td>Defect Calculation - Horizontal Alignment D2 Limit Table Testing</td>
<td>• Login to Amberg RMS<br>• Add New Project Process<br>• Go to Project Config Page<br>• Defect Calculation - Horizontal Alignment D2 Limit Table Testing - Symmetric Limits  - Min value will be a mupltiplication of max*-1<br>• Defect Calculation - Horizontal Alignment D2 Limit Table Testing - Symmetric Limits  - Min value will be a mupltiplication of max*-1 - checking views<br>• delete the project created lately</td>
</tr>
<tr>
<td>horizont<br>aldefect7</td>
<td>HorizontalDefectD2<br>Curvature.js</td>
<td>Defect Calculation - Horizontal Alignment D2 Limit Table Testing</td>
<td>• Login to Amberg RMS<br>• Add New Project Process<br>• Go to Project Config Page<br>• Defect Calculation - Horizontal Alignment D2 Limit Table Testing - Consider Curvature -> 2 tables validation<br>• Defect Calculation - Horizontal Alignment D2 Limit Table Testing - Consider Curvature -> edit and max > min validation<br>• Defect Calculation - Horizontal Alignment D2 Limit Table Testing - Consider Curvature - checking views<br>• delete the project created lately</td>
</tr>
<tr>
<td>horizont<br>aldefect8</td>
<td>HorizontalDefectD2Sym<br>Cur.js</td>
<td>Defect Calculation - Horizontal Alignment D2 Limit Table Testing</td>
<td>• Login to Amberg RMS<br>• Add New Project Process<br>• Go to Project Config Page<br>• Defect Calculation - Horizontal Alignment D2 Limit Table Testing - Symmetric Limits, Consider Curvature -> 2 tables validation<br>• Defect Calculation - Horizontal Alignment D2 Limit Table Testing - Symmetric Limits, Consider Curvature -> edit and max > min validation<br>• Defect Calculation - Horizontal Alignment D2 Limit Table Testing - Symmetric Limits, Consider Curvature - checking views<br>• delete the project created lately</td>
</tr>
<tr>
<td>horizont<br>aldefect9</td>
<td>HorizontalDefect<br>Versine.js</td>
<td>Defect Calculation - Horizontal Versine Limit Table Testing</td>
<td>• Login to Amberg RMS<br>• Add New Project Process<br>• Go to Project Config Page<br>• Defect Calculation - Horizontal Versine(Mean to Peak) Limit Table Testing - No checkbox - Value must be in the range & 1 table validation<br>• Defect Calculation - Horizontal Versine (Mean to Peak) Limit Table Testing - No checbox - max > min & edit all values<br>• Defect Calculation - Horizontal Versine (Mean to Peak) Limit Table Testing - No checbox - checking views<br>• delete the project created lately</td>
</tr>
<tr>
<td>horizonta<br>ldefect10</td>
<td>HorizontalDefectVersine<br>Symmetric.js</td>
<td>Defect Calculation - Horizontal Versine(Mean to Peak) Limit Table Testing</td>
<td>• Login to Amberg RMS<br>• Add New Project Process<br>• Go to Project Config Page<br>• Defect Calculation - Horizontal Versine(Mean to Peak) Limit Table Testing - Symmetric Limits  - Min value will be a mupltiplication of max*-1<br>• Defect Calculation - Horizontal Versine(Mean to Peak) Limit Table Testing - Symmetric Limits  - Min value will be a mupltiplication of max*-1 - checking views<br>• delete the project created lately</td>
</tr>
<tr>
<td>horizonta<br>ldefect11</td>
<td>HorizontalDefectVersine<br>Curvature.js</td>
<td>Defect Calculation - Horizontal Alignment Versine Limit Table Testing</td>
<td>• Login to Amberg RMS<br>• Add New Project Process<br>• Go to Project Config Page<br>• Defect Calculation - Horizontal Alignment Versine Limit Table Testing - Consider Curvature -> 2 tables validation<br>• Defect Calculation - Horizontal Alignment Versine Limit Table Testing - Consider Curvature -> edit and max > min validation<br>• Defect Calculation - Horizontal Alignment Versine Limit Table Testing - Consider Curvature - checking views<br>• delete the project created lately</td>
</tr>
<tr>
<td>horizonta<br>ldefect12</td>
<td>HorizontalDefectVersine<br>SymCur.js</td>
<td>Defect Calculation - Horizontal Alignment Versine Limit Table Testing</td>
<td>• Login to Amberg RMS<br>• Add New Project Process<br>• Go to Project Config Page<br>• Defect Calculation - Horizontal Alignment Versine Limit Table Testing - Symmetric Limits, Consider Curvature -> 2 tables validation<br>• Defect Calculation - Horizontal Alignment Versine Limit Table Testing - Symmetric Limits, Consider Curvature -> edit and max > min validation<br>• Defect Calculation - Horizontal Alignment Versine Limit Table Testing - Consider Curvature - checking views<br>• delete the project created lately</td>
</tr>
<tr>
<td>cantdefect1</td>
<td>CantDefect.js</td>
<td>Defect Calculation - Cant defect limit table</td>
<td>• Cant Mean to Peak value is greater than SAMPLING STEP<br>• Delete few zones<br>• Limit Table without any checkbox<br>• Cant Defect Table With Symmetric Limits checkbox marked<br>• Cant Defect Table with Curvature Limit checkbox marked - 2 tables exist verification<br>• Cant Defect Table with Curvature Limit checkbox marked max > min validation & view check</td>
</tr>
<tr>
<td>cantdefect2</td>
<td>SymmetricCurvature.js</td>
<td>Defect Calculation - Cant defect limit table</td>
<td>• Delete few zones<br>• Cant Defect Table with Symmetric & Curvature Limit checkbox marked - 2 tables exist verification<br>• Cant Defect Table with Symmetric & Curvature Limit both checkbox marked max > min validation & view check</td>
</tr>
<tr>
<td>verticaldefect1</td>
<td>VerticalDefectD1.js</td>
<td>Defect Calculation - Vertical Alignment D1 Limit Table Testing</td>
<td>• Login to Amberg RMS<br>• Add New Project Process<br>• Project created successfully alert getting<br>• Go to Project Config Page<br>• Defect Calculation - Vertical Alignment D1 Limit Table Testing - No checkbox -> 1 table validation<br>• Defect Calculation - Vertical Alignment D1 Limit Table Testing - No Checkbox -> edit and max > min validation<br>• Defect Calculation - Vertical Alignment D1 Limit Table Testing - No Checkbox - checking views<br>• delete the project created lately</td>
</tr>
<tr>
<td>verticaldefect2</td>
<td>VerticalDefectD1Sym.js</td>
<td>Defect Calculation - Vertical Alignment D1 Limit Table Testing</td>
<td>• Login to Amberg RMS<br>• Add New Project Process<br>• Go to Project Config Page<br>• Defect Calculation - Vertical Alignment D1 Limit Table Testing - Symmetric Limits -> 1 table validation<br>• Defect Calculation - Vertical Alignment D1 Limit Table Testing - Symmetric Limits -> edit and max > 0 validation<br>• Defect Calculation - Vertical Alignment D1 Limit Table Testing - Symmetric Limits - Min value will be a mupltiplication of max*-1 checking from views<br>• delete the project created lately</td>
</tr>
<tr>
<td>verticaldefect3</td>
<td>VerticalDefectD1Cur.js</td>
<td>Defect Calculation - Vertical Alignment D1 Limit Table Testing</td>
<td>• Login to Amberg RMS<br>• Add New Project Process<br>• Go to Project Config Page<br>• Defect Calculation - Vertical Alignment D1 Limit Table Testing - Consider Curvature -> 2 tables validation<br>• Defect Calculation - Vertical Alignment D1 Limit Table Testing - Consider Curvature -> edit and max > min validation<br>• Defect Calculation - Vertical Alignment D1 Limit Table Testing - Consider Curvature - checking from views<br>• delete the project created lately</td>
</tr>
<tr>
<td>verticaldefect4</td>
<td>VerticalDefectD1SymCur.js</td>
<td>Defect Calculation - Vertical Alignment D1 Limit Table Testing</td>
<td>• Login to Amberg RMS<br>• Add New Project Process<br>• Go to Project Config Page<br>• Defect Calculation - Vertical Alignment D1 Limit Table Testing - Symmetric Limits, Consider Curvature -> 2 tables validation<br>• Defect Calculation - Vertical Alignment D1 Limit Table Testing - Symmetric Limits, Consider Curvature -> edit and max > min validation<br>• Defect Calculation - Vertical Alignment D1 Limit Table Testing - Symmetric Limits, Consider Curvature - checking from views<br>• delete the project created lately</td>
</tr>
<tr>
<td>verticaldefect5</td>
<td>VerticalDefectD2.js</td>
<td>Defect Calculation - Vertical Alignment D2 Limit Table Testing</td>
<td>• Login to Amberg RMS<br>• Add New Project Process<br>• Go to Project Config Page<br>• Defect Calculation - Vertical Alignment D2 Limit Table Testing - No checkbox -> 1 table validation<br>• Defect Calculation - Vertical Alignment D2 Limit Table Testing - No Checkbox -> edit and max > min validation<br>• Defect Calculation - Vertical Alignment D2 Limit Table Testing - No Checkbox - checking views<br>• delete the project created lately</td>
</tr>
<tr>
<td>verticaldefect6</td>
<td>VerticalDefectD2Sym.js</td>
<td>Defect Calculation - Vertical Alignment D2 Limit Table Testing</td>
<td>• Login to Amberg RMS<br>• Add New Project Process<br>• Go to Project Config Page<br>• Defect Calculation - Vertical Alignment D2 Limit Table Testing - Symmetric Limits -> 1 table validation<br>• Defect Calculation - Vertical Alignment D2 Limit Table Testing - Symmetric Limits -> edit and max > 0 validation<br>• Defect Calculation - Vertical Alignment D2 Limit Table Testing - Symmetric Limits - Min value will be a mupltiplication of max*-1 checking from views<br>• delete the project created lately</td>
</tr>
<tr>
<td>verticaldefect7</td>
<td>VerticalDefectD2Cur.js</td>
<td>Defect Calculation - Vertical Alignment D2 Limit Table Testing</td>
<td>• Login to Amberg RMS<br>• Add New Project Process<br>• Go to Project Config Page<br>• Defect Calculation - Vertical Alignment D2 Limit Table Testing - Consider Curvature -> 2 tables validation<br>• Defect Calculation - Vertical Alignment D2 Limit Table Testing - Consider Curvature -> edit and max > min validation<br>• Defect Calculation - Vertical Alignment D2 Limit Table Testing - Consider Curvature - checking from views<br>• delete the project created lately</td>
</tr>
<tr>
<td>verticaldefect8</td>
<td>VerticalDefectD2SymCur.js</td>
<td>Defect Calculation - Vertical Alignment D2 Limit Table Testing</td>
<td>• Login to Amberg RMS<br>• Add New Project Process<br>• Go to Project Config Page<br>• Defect Calculation - Vertical Alignment D2 Limit Table Testing - Symmetric Limits, Consider Curvature -> 2 tables validation<br>• Defect Calculation - Vertical Alignment D2 Limit Table Testing - Symmetric Limits, Consider Curvature -> edit and max > min validation<br>• Defect Calculation - Vertical Alignment D2 Limit Table Testing - Symmetric Limits, Consider Curvature - checking from views<br>• delete the project created lately</td>
</tr>
<tr>
<td>verticaldefect9</td>
<td>VerticalDefectVersine.js</td>
<td>Defect Calculation - Vertical Alignment Versine Limit Table Testing</td>
<td>• Login to Amberg RMS<br>• Add New Project Process<br>• Go to Project Config Page<br>• Defect Calculation - Vertical Alignment Versine Limit Table Testing - No checkbox -> 1 table validation<br>• Defect Calculation - Vertical Alignment Versine (Mean to peak) - Value must be in the range<br>• Defect Calculation - Vertical Alignment Versine Limit Table Testing - No Checkbox -> edit and max > min validation<br>• Defect Calculation - Vertical Alignment Versine Limit Table Testing - No Checkbox - checking views<br>• delete the project created lately</td>
</tr>
<tr>
<td>vertical<br>defect10</td>
<td>VerticalDefectVersine<br>Sym.js</td>
<td>Defect Calculation - Vertical Alignment Versine Limit Table Testing</td>
<td>• Login to Amberg RMS<br>• Add New Project Process<br>• Go to Project Config Page<br>• Defect Calculation - Vertical Alignment Versine Limit Table Testing - Symmetric Limits -> 1 table validation<br>• Defect Calculation - Vertical Alignment Versine Limit Table Testing - Symmetric Limits -> edit and max > 0 validation<br>• Defect Calculation - Vertical Alignment Versine Limit Table Testing - Symmetric Limits - Min value will be a mupltiplication of max*-1 checking from views<br>• delete the project created lately</td>
</tr>
<tr>
<td>vertical<br>defect11</td>
<td>VerticalDefectVersine<br>Cur.js</td>
<td>Defect Calculation - Vertical Alignment Versine Limit Table Testing</td>
<td>• Login to Amberg RMS<br>• Add New Project Process<br>• Go to Project Config Page<br>• Defect Calculation - Vertical Alignment Versine Limit Table Testing - Consider Curvature -> 2 tables validation<br>• Defect Calculation - Vertical Alignment Versine Limit Table Testing - Consider Curvature -> edit and max > min validation<br>• Defect Calculation - Vertical Alignment Versine Limit Table Testing - Consider Curvature - checking from views<br>• delete the project created lately</td>
</tr>
<tr>
<td>vertical<br>defect12</td>
<td>VerticalDefectVersineSym<br>Cur.js</td>
<td>Defect Calculation - Vertical Alignment Versine Limit Table Testing</td>
<td>• Login to Amberg RMS<br>• Add New Project Process<br>• Go to Project Config Page<br>• Defect Calculation - Vertical Alignment Versine Limit Table Testing - Symmetric Limits, Consider Curvature -> 2 tables validation<br>• Defect Calculation - Vertical Alignment Versine Limit Table Testing - Symmetric Limits, Consider Curvature -> edit and max > min validation<br>• Defect Calculation - Vertical Alignment Versine Limit Table Testing - Symmetric Limits, Consider Curvature - checking from views<br>• delete the project created lately</td>
</tr>
<tr>
<td>measurement<br>defecttable1</td>
<td>defectTable.js</td>
<td>Measurement Inspection page - Defect Table</td>
<td>• should select a defect in defect table and verify changes in the chart and map<br>• should verify the validity column when unchecking the checkbox<br>• should verify the filters functionality<br>• should compare the twist value with the configuration</td>
</tr>
<tr>
<td>measurement<br>defecttable2</td>
<td>defectTableChartReport.js</td>
<td>Measurement - defect table, chart report</td>
<td>• Navigate to defect tabular report and validate localization<br>• Validate severity level checkboxes - at least one must be selected<br>• Validate validity level checkboxes - at least one must be selected<br>• Check report notification for defect tabular report<br>• Navigate to defects chart report and validate localization<br>• Validate custom scale in localization direction<br>• Validate custom scale of defects<br>• Validate custom scale of signal/measurement<br>• Check report notification for defects chart report</td>
</tr>
<tr>
<td>measurement<br>defecttable3</td>
<td>jumpLocal.js</td>
<td>Measurement - jump localization</td>
<td>• Unit validation<br>• Range validation with outside of range value<br>• Range validation within the range</td>
</tr>
<tr>
<td>measurement<br>eventtable1</td>
<td>eventsTable.js</td>
<td>Events table check in measurement</td>
<td>• Create a single-range event i.e end turnout<br>• Create a double-range event i.e Check-rail guard<br>• Select any event on the events table: The maps will show the same localization of the selected event<br>• Click the right arrow on top and verify that the next defect is selected (if any)<br>• Click the left arrow on top and verify that the previous defect is selected  (if any)<br>• Delete event</td>
</tr>
<tr>
<td>measurement<br>eventtable2</td>
<td>eventsreport.js</td>
<td>Report check in measurement</td>
<td>• Events Report : Start localization- Min value is stationing range start<br>• Events Report : Start localization- Max value is stationing range end and must be smaller than end localization<br>• Events Report : End localization- Min value must be greater than start localization<br>• Events Report : End localization- Max value is stationing range end and must be greater than start localization<br>• Events Report : Select Placement - at least one must be selected<br>• TQI Report : Start localization- Min value is stationing range start<br>• TQI Report : Start localization- Max value is stationing range end and must be smaller than end localization<br>• TQI Report : End localization- Min value must be greater than start localization<br>• TQI Report : End localization- Max value is stationing range end and must be greater than start localization<br>• Measurement Chart Report : Start localization- Min value is stationing range start<br>• Measurement Chart Report : Start localization- Max value is stationing range end and must be smaller than end localization<br>• Measurement Chart Report : End localization- Min value must be greater than start localization<br>• Measurement Chart Report : End localization- Max value is stationing range end and must be greater than start localization<br>• Measurement Chart Report : Set scale in Localization Direction : Custom scale - any positive integer  checked with = 0<br>• Measurement Chart Report : Set scale in Localization Direction : Custom scale - any positive integer  checked with = -1<br>• Measurement Chart Report : Set scale in Localization Direction : Custom scale - any positive integer  checked with = 1.5<br>• Measurement Chart Report : Select atleast one scale parameter to be able to create report successfully<br>• ASCII/CSV Export : Start localization- Min value is stationing range start<br>• ASCII/CSV Export : Start localization- Max value is stationing range end and must be smaller than end localization<br>• ASCII/CSV Export : End localization- Min value must be greater than start localization<br>• ASCII/CSV Export : End localization- Max value is stationing range end and must be greater than start localization<br>• KML Export : Start localization- Min value is stationing range start<br>• KML Export : Start localization- Max value is stationing range end and must be smaller than end localization<br>• KML Export : End localization- Min value must be greater than start localization<br>• KML Export : End localization- Max value is stationing range end and must be greater than start localization</td>
</tr>
<tr>
<td>measurement<br>eventtable3</td>
<td>skiplocal.js</td>
<td>Skip Stationing</td>
<td>• Enter a value within the range and click the right or left arrow<br>• Verify the closest defect is highlighted in the defects table<br>• Enter a value outside the range and See Localization must be within range error<br>• If negative value is given then there should be an value must be greater than 0 toast message<br>• Min value: Localization start (appears under the range selector)<br>• Max value: Localization end (appears under the range selector)</td>
</tr>
<tr>
<td>template<br>manager1</td>
<td>templateManager-general<br>Info.js</td>
<td>Configuration Template Manager</td>
<td>• configuration template manager: create template<br>• configuration template manager: template page validation<br>• configuration template manager: default template disabled btn check<br>• check customer information<br>• edit customer information<br>• updated customer info check<br>• check service provider information<br>• edit service provider information<br>• updated service provider info check</td>
</tr>
<tr>
<td>template<br>manager2</td>
<td>templateManager-track<br>VersineConfig.js</td>
<td>Configuration Template Manager</td>
<td>• Track calculation parameters - empty values<br>• Track calculation parameters - zero values<br>• Track calculation parameters - valid values<br>• Versine Calculation - chord length<br>• Versine Calculation - different method of calculation</td>
</tr>
<tr>
<td>template<br>manager3</td>
<td>templateManager-speed<br>Zones.js</td>
<td>Configuration Template Manager</td>
<td>• configuration template manager: create template<br>• Add a speed zone<br>• Check the impact & adjust maxvalue in limit tables<br>• Delete a speed zone<br>• Maximum 10 speed zones<br>• delete a few speed zones<br>• Delete a speed zone from middle<br>• Verify the speed zones are adjusted accordingly<br>• Verify the speed zone row is deleted from all the limit tables and adjusted accordingly<br>• Save the changes<br>• Verify the speed zones are adjusted accordingly in the view<br>• Verify the speed zone row is deleted & limit tables are adjusted accordingly in the view<br>• Delete all speed zone<br>• Speed dependent limits<br>• verify the curvature threshold with value greater than sampling step</td>
</tr>
<tr>
<td>template<br>manager4</td>
<td>templateManager-gauge<br>Defect.js</td>
<td>Configuration Template Manager</td>
<td>• configuration template manager: create template<br>• Gauge: All tables check with necessary combination<br>• mean to peak validation check</td>
</tr>
<tr>
<td>template<br>manager5</td>
<td>templateManager-cant<br>Defect.js</td>
<td>Configuration Template Manager</td>
<td>• configuration template manager: create template<br>• Cant: All tables check with necessary combination<br>• mean to peak validation check</td>
</tr>
<tr>
<td>template<br>manager6</td>
<td>templateManager-twist<br>Limit.js</td>
<td>Configuration Template Manager</td>
<td>• configuration template manager: create template<br>• Twist: All tables check with necessary combination</td>
</tr>
<tr>
<td>template<br>manager7</td>
<td>template<br>Manager-horizontal<br>Defect.js</td>
<td>Configuration Template Manager</td>
<td>• configuration template manager: create template<br>• Horizontal: All tables check with necessary combination<br>• mean to peak validation check</td>
</tr>
<tr>
<td>template<br>manager8</td>
<td>templateManager-vertical<br>Defect.js</td>
<td>Configuration Template Manager</td>
<td>• configuration template manager: create template<br>• Vertical: All tables check with necessary combination<br>• mean to peak validation check</td>
</tr>
<tr>
<td>template<br>manager9</td>
<td>templateManager-tqi<br>Config.js</td>
<td>Configuration Template Manager</td>
<td>• Evaluation method - Identify and verify all the mandatory fields<br>• Evaluation Method -> Moving - Verify in view<br>• No TQI Calculation - select -> Verify in view<br>• Save selecting Isolated defects - Alert -> Verify in view<br>• Save selecting Isolated defects - Intervention -> Verify in view<br>• Save selecting Isolated defects - Immediate action limit -> Verify in view<br>• Save selecting - Five Parameter Track - Alert -> Verify in view<br>• Save selecting - Five Parameter Track - Intervention -> Verify in view<br>• Save selecting - Five Parameter Track - Immediate action limit -> Verify in view<br>• Save selecting Track Roughness Index (Amtrak)- Verify with view<br>• Save selecting FRA TQI- Verify with view<br>• Save selecting TUG TQI --> Alert Limit - Verify with view<br>• Save selecting TUG TQI --> Intervention Limit - Verify with view<br>• Save selecting TUG TQI --> Immediate action Limit - Verify with view<br>• Validation for Combined Standard Deviation (after EN13848-6) - Sum of Gaugem Cant, Alignment & Longitudinal level will be 1<br>• Validation for Combined Standard Deviation (after EN13848-6) - Does not accept negative values<br>• Save selecting Combined Standard Deviation (after EN13848-6)<br>• Save selecting The Chinese TQI- Verify with view<br>• Save selecting J Synthetic Coefficient- Verify with view<br>• Save selecting SRT TQI (Thailand) --> Alert Limit - Verify with view<br>• Save selecting SRT TQI (Thailand)--> Intervention Limit - Verify with view<br>• Save selecting SRT TQI (Thailand)--> Immediate action Limit - Verify with view<br>• Length of segment/window -> Must be greater than sampling step - Verify in view<br>• Track Quality Classes - > Max > Min validation - input 1 & 2<br>• Track Quality Classes - > Max> Min validation - input 3 & 4<br>• Verify in view</td>
</tr>
<tr>
<td>reprocessing</td>
<td>reprocessing.js</td>
<td>Reprocessing Triggers</td>
<td>• Edit Speed<br>• Edit Sleeper<br>• Edit measurement</td>
</tr>
<tr>
<td>measurement<br>chartreport</td>
<td>measurementChartReport.js</td>
<td>Measurement Chart Report Test</td>
<td>• should display all default parameters with default scale values in the draggable list<br>• should validate and change the scale value of parameters<br>• should save scale values in local storage after submission<br>• should verify inactive list and add a parameter from it<br>• should delete a parameter from the draggable list and check the inactive list<br>• should drag and drop a parameter<br>• should delete all parameters from the draggable list and check validation<br>• should check the functionality of the restore button<br>• should generate the measurement chart report</td>
</tr>
<tr>
<td>measurement<br>chartreport1</td>
<td>measurementChartReport<br>ConfigChange.js</td>
<td>Measurement Chart Report Test</td>
<td>• should save the default parameters to local storage<br>• should change the horizontal alignment from config<br>• should not display the updated params but params from local storage<br>• should display parameters containing horizontal alignment D1</td>
</tr>
<tr>
<td>tabularreport</td>
<td>tabularReport.js</td>
<td>Tabular Report Test</td>
<td>• should display all default parameters in the draggable list<br>• should delete a parameter from the draggable list and check the inactive list<br>• should verify inactive list and add a parameter from it<br>• should drag and drop a parameter<br>• should save the updated order in localstorage<br>• should delete all parameters from the draggable list and check validation<br>• should check the functionality of the restore button<br>• should generate the tabular report</td>
</tr>
<tr>
<td>tabularreport1</td>
<td>tabularReportConfig<br>Change.js</td>
<td>Tabular Report Test</td>
<td>• should save default parameters to local storage<br>• should change horizontal alignment from config<br>• should display updated parameters replacing params from local storage<br>• should display updated default parameters after resetting the list</td>
</tr>
<tr>
<td>defectch<br>artreport</td>
<td>defectChartReport.js</td>
<td>Defect Chart Report Test</td>
<td>• should display all default parameters in the draggable list<br>• should delete a parameter from the draggable list and check the inactive list<br>• should verify inactive list and add a parameter from it<br>• should drag and drop a parameter<br>• should save the updated order in localstorage<br>• should delete all parameters from the draggable list and check validation<br>• should check the functionality of the restore button<br>• should generate the defect chart report</td>
</tr>
<tr>
<td>defectcha<br>rtreport1</td>
<td>defectChartReportConfig<br>Change.js</td>
<td>Defect Chart Report Test</td>
<td>• should save default parameters to local storage<br>• should change horizontal alignment from config<br>• should display updated parameters replacing params from local storage<br>• should display updated default parameters after resetting the list</td>
</tr>
<tr>
<td>trackdatacsv</td>
<td>trackDataCSV.js</td>
<td>Track Data & Defects CSV Report Test</td>
<td>• should display all default parameters in the draggable list<br>• should delete a parameter from the draggable list and check the inactive list<br>• should verify inactive list and add a parameter from it<br>• should drag and drop a parameter<br>• should save the updated order in localstorage<br>• should delete all parameters from the draggable list and check validation<br>• should check the functionality of the restore button<br>• should generate the csv</td>
</tr>
<tr>
<td>trackdatacsv1</td>
<td>trackDataCSVConfig<br>Change.js</td>
<td>Track Data & Defects CSV Report Test</td>
<td>• should save default parameters to local storage<br>• should change horizontal alignment from configuration<br>• should not display updated parameters but parameters from local storage<br>• should display updated default parameters after resetting the list</td>
</tr>
<tr>
<td>helpers</td>
<td>deleteProjects.js</td>
<td>Delete Projects</td>
<td>• login<br>• actually deleting project</td>
</tr>
<tr>
<td>helpers</td>
<td>deleteProject1.js</td>
<td>Deleting a Project in Amberg RMS</td>
<td>• Login to Amberg RMS<br>• Delete Project</td>
</tr>
<tr>
<td>dummy</td>
<td>dummy.js</td>
<td>Defect Calculation - Gauge Defect Limits Table Testing</td>
<td>• Add New Project Process<br>• Go to Project Config Page<br>• Curvature threshold radius - Value must be greater than [sampling step]<br>• Select Nominal gauge to peak value(G) - Compare with view<br>• Mean to peak (Gm) - Value must be greater than [sampling step] with view<br>• Limit Table (Mean to peak Selected) - No checkbox (Limit Parameter) 1 table, max > min validation<br>• Limit Table (Mean to peak Selected) - No checkbox (Limit Parameter) edit all values<br>• Limit Table (Mean to peak Selected) - No checkbox (Limit Parameter) checking views<br>• delete the project created lately</td>
</tr>
</tbody>
</table>
