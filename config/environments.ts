export const environments = {
    dev: {
        baseURL: 'https://www.saucedemo.com',
    },
    stage: {
        baseURL: 'https://stage.example.com',
    },
    prod: {
        baseURL: 'https://www.example.com',
    },
};

export type Environment = keyof typeof environments;