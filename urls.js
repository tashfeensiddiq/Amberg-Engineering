class EnvironmentConfig {
    constructor() {
        this.dev = process.env.DEV_URL;
        this.stage = process.env.STAGE_URL;
        this.local = process.env.LOCAL_URL;
        this.dev_api = process.env.DEV_API_URL;
        this.stage_api = process.env.STAGE_API_URL;
        this.local_api = process.env.LOCAL_API_URL;
    }
}
export default new EnvironmentConfig();