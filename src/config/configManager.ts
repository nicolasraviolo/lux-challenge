import * as dotenv from 'dotenv';
import * as path from 'path';

// Load the .env file from the root of the project
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

export type Environment = 'local' | 'staging' | 'production';

interface EnvConfig {
    baseUrl: string;
}

// Dictionary containing the exact URLs required by the challenge
const environments: Record<Environment, EnvConfig> = {
    local: { baseUrl: 'http://localhost:4000/fashionhub/' },
    staging: { baseUrl: 'https://staging-env/fashionhub/' },
    production: { baseUrl: 'https://pocketaces2.github.io/fashionhub/' }
};

export class ConfigManager {
    /**
     * Resolves the base URL by evaluating the CLI first, then the .env file fallback.
     * @returns The base URL string for the active environment.
     */
    public static getBaseUrl(): string {
        const envFromCLI = process.env.TEST_ENV;
        const envFromFile = process.env.DEFAULT_ENV;

        let activeEnv: Environment = 'local'; // Safety fallback

        if (envFromCLI && this.isValidEnv(envFromCLI)) {
            console.log(`[Config] 🚀 Running on environment (CLI): ${envFromCLI}`);
            activeEnv = envFromCLI as Environment;
        } else if (envFromFile && this.isValidEnv(envFromFile)) {
            console.log(`[Config] 📄 Running on environment (.env): ${envFromFile}`);
            activeEnv = envFromFile as Environment;
        } else {
            console.warn(`[Config] ⚠️ Environment not defined or invalid. Using 'local' by default.`);
        }

        return environments[activeEnv].baseUrl;

    }

    /**
     * Type Guard to ensure the provided string is a valid Environment.
     */
    private static isValidEnv(env: string): boolean {
        return ['local', 'staging', 'production'].includes(env);
    }
    public static getTestUser(): string {
        return process.env.TEST_USER || 'demouser2';
    }

    public static getTestPassword(): string {
        return process.env.TEST_PASSWORD || 'fashion1232';

    }
    public static getDisplayName(): string {
        return process.env.TEST_USER_DISPLAY_NAME || 'testUser';
    }
}