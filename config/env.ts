import dotenv from 'dotenv';

dotenv.config();

// if(!process.env.APP_URL || !process.env.userId || !process.env.passwd) {
//     throw new Error('Environment variables APP_URL, userId, and passwd must be set');
// }


// export const config = {
//     url: process.env.APP_URL!,
//     username: process.env.userId!,
//     password: process.env.passwd!
// };


function getEnvVariable(name: string): string {
    const value = process.env[name];
    if (!value) {
        throw new Error(`Required environment variable '${name}' is not set.`);
    }
    return value;
}

export const config = {
    url: getEnvVariable('APP_URL'),
    username: getEnvVariable('userId'),
    password: getEnvVariable('passwd'),
    owm_url: getEnvVariable('OWM_URL'),
    owm_key: getEnvVariable('OWM_KEY')
};
